// Phase 5 buddy check, check 3: the 17 catalogue and art pages. Singletons only by default, "Show every field" opens the rest,
// a page with no singleton shows every field and says so. Also the lag of the tab behind the screen, and the frame of the app with the tab open.
// usage: node check3.mjs <out.json>
import { open, closeAll, loadSource, expRows, diffRows, sleep, fs } from './lib.mjs';
import crypto from 'node:crypto';
const out = process.argv[2]; const src = loadSource(); const IDS = src.pages.map((p) => p.id); const res = { pages: [], problems: [] };
const R = await open({ chart: 'B', tier: 'seeker' }); await R.load(); await R.jr(['catalogue']);
const list = src.pages.filter((p) => p.kind === 'catalogue' || p.kind === 'art');
const pick = async (id) => { await R.page.locator('[data-devbar="panel"] select').selectOption(id); await sleep(200); };
const btn = (re) => R.page.locator('[data-devbar="panel"] button', { hasText: re }).first();
for (const p of list) {
  // a fresh state: follow, then pick
  await pick(p.id); let t = await R.tab(IDS); const h = t.heads[0] || {};
  const single = p.fields.filter((f) => f.singleton).length; const d = [];
  const got = t.rows.filter((r) => r.key.startsWith(p.id + '#'));
  for (const x of diffRows(got, expRows(src, p.id))) d.push('default: ' + x);
  const wantBanner = single ? `Singletons only: ${single} of ${p.fields.length} fields.Show every field` : 'No singleton on this page: every field is shown.';
  if (h.banner !== wantBanner) d.push(`banner "${h.banner}" for "${wantBanner}"`);
  const shownSingle = got.filter((r) => r.singleton).length; if (single && (shownSingle !== single || got.length !== single)) d.push(`${got.length} rows, ${shownSingle} with the singleton chip, for ${single} singletons in the source`);
  let every = null;
  if (single) {
    await btn(/^Show every field$/).click(); await sleep(150); t = await R.tab(IDS); const g2 = t.rows.filter((r) => r.key.startsWith(p.id + '#'));
    for (const x of diffRows(g2, expRows(src, p.id, { mode: 'every' }))) d.push('every field: ' + x);
    every = { rows: g2.length, banner: t.heads[0] && t.heads[0].banner };
    if (!every.banner || !every.banner.startsWith(`Every field shown. ${single} of ${p.fields.length} are singletons.`)) d.push(`banner with every field "${every.banner}"`);
    await btn(/^Singletons only$/).click(); await sleep(150); t = await R.tab(IDS); const g3 = t.rows.filter((r) => r.key.startsWith(p.id + '#')); if (g3.length !== single) d.push(`back to singletons: ${g3.length} rows`);
  } else if (await R.page.locator('[data-devbar="panel"] button', { hasText: /^Show every field$/ }).count()) d.push('a page with no singleton offers "Show every field"');
  res.pages.push({ id: p.id, kind: p.kind, fields: p.fields.length, singletons: single, default_rows: got.length, banner: h.banner, every, d });
  for (const x of d) res.problems.push(`${p.id}: ${x}`);
}
// does "Show every field" stay on from one page to the next, and after a jump from the Flags view?
{
  await pick('reading.catalogue'); await btn(/^Show every field$/).click(); await sleep(150); await pick('compat.reveal'); let t = await R.tab(IDS);
  res.sticky_pick = { step: 'Show every field pressed on reading.catalogue, then compat.reveal picked', banner: t.heads[0].banner, rows: t.rows.length };
  await btn(/^Follow the screen$/).click(); await sleep(500); t = await R.tab(IDS); res.sticky_follow = { step: 'then Follow the screen, on the catalogue', page: t.heads[0].id, banner: t.heads[0].banner, rows: t.rows.length };
  await btn(/^Singletons only$/).click().catch(() => {}); await sleep(150);
  await btn(/^Flags$/).click(); await sleep(200); await R.page.evaluate(() => { const x = [...document.querySelectorAll('[data-devbar="panel"] button[aria-expanded]')].find((q) => /×/.test(q.textContent)); x.click(); }); await sleep(150);
  await R.page.evaluate(() => { document.querySelector('[data-devbar="panel"] button[title="Open this page in the picker"]').click(); }); await sleep(200);
  await btn(/^Follow the screen$/).click(); await sleep(500); t = await R.tab(IDS); res.sticky_jump = { step: 'after one jump from the Flags view, then Follow the screen, on the catalogue', page: t.heads[0].id, banner: t.heads[0].banner, rows: t.rows.length };
  await R.go('app-today', 600); await R.go('app-compat', 900); t = await R.tab(IDS); res.sticky_jump_next = { step: 'then on to another catalogue page (the compatibility door)', page: t.heads[0] && t.heads[0].id, banner: t.heads[0] && t.heads[0].banner, rows: t.rows.length };
  await R.barBtn(/^Chart$/).click(); await sleep(200); await R.barBtn(/^Schema$/).click(); await sleep(600); t = await R.tab(IDS); res.sticky_reset = { step: 'the Schema tab closed and opened again', page: t.heads[0] && t.heads[0].id, banner: t.heads[0] && t.heads[0].banner };
}
// the lag of the tab behind the screen: after Next, how long until the tab names the new page
{
  await R.jr(['elsec', 'fire', 'fn']); await R.rewind(); const lags = [];
  const measure = async (label, nav) => {
    const before = (await R.tab(IDS)).heads.map((h) => h.id).join('+'); const t0 = Date.now(); await nav(); let ms = null;
    for (let i = 0; i < 60; i++) { const now = (await R.tab(IDS)).heads.map((h) => h.id).join('+'); if (now !== before) { ms = Date.now() - t0; break; } await sleep(25); }
    lags.push({ label, ms });
  };
  for (const [name, arg] of [['elsec', ['elsec', 'fire', 'fn']], ['elsec', ['elsec', 'water', 'mech']], ['run', ['run']], ['chapters', ['chapters']], ['blueprint', ['blueprint']]]) {
    await R.jr(arg); await R.rewind(); await sleep(600);
    for (let k = 0; k < 6; k++) { if (!(await R.count('button[aria-label="Next card"]:not([disabled])'))) break; const prog = (await R.fp()).prog; await measure(`${arg.join(' ')} next ${k + 1}`, () => R.next(0)); await sleep(700); if ((await R.fp()).prog === prog) break; }
  }
  for (const r of ['app-today', 'app-day', 'app-month', 'app-year', 'app-guidance', 'app-compat', 'app-profile', 'app-reading']) { await measure(`route ${r}`, () => R.go(r, 0)); await sleep(900); }
  const ok = lags.filter((l) => l.ms != null).map((l) => l.ms).sort((a, b) => a - b);
  res.lag = { changes: ok.length, same_page: lags.filter((l) => l.ms == null).length, median_ms: ok[Math.floor(ok.length / 2)], worst_ms: ok[ok.length - 1], best_ms: ok[0], over_500: ok.filter((x) => x > 500).length, all: lags };
}
// the frame of the app with the Schema tab open and with the Chart tab: the same pixels
{
  const shot = async () => crypto.createHash('md5').update(await R.page.locator('.el-frame').screenshot()).digest('hex').slice(0, 10); res.frame = [];
  for (const r of ['app-reading', 'app-today', 'app-day', 'app-guidance', 'app-pillars', 'app-compat']) { await R.go(r, 3500); const a = await shot(); await R.barBtn(/^Chart$/).click(); await sleep(700); const b = await shot(); await R.barBtn(/^Schema$/).click(); await sleep(900); const c = await shot(); res.frame.push({ route: r, schema: a, chart: b, schema_again: c, same: a === b && b === c }); }
}
res.errs = R.errs; fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log(`catalogue and art pages ${res.pages.length}, right ${res.pages.filter((p) => !p.d.length).length}. with singletons ${res.pages.filter((p) => p.singletons).length}, with none ${res.pages.filter((p) => !p.singletons).length}`);
for (const p of res.pages) console.log(`  ${p.id} (${p.kind}) ${p.singletons} of ${p.fields} singletons, rows by default ${p.default_rows}${p.every ? ', every ' + p.every.rows : ''}${p.d.length ? ' DIFF ' + p.d[0] : ''}`);
console.log(JSON.stringify(res.sticky_pick)); console.log(JSON.stringify(res.sticky_follow)); console.log(JSON.stringify(res.sticky_jump)); console.log(JSON.stringify(res.sticky_jump_next)); console.log(JSON.stringify(res.sticky_reset));
console.log('lag', JSON.stringify({ ...res.lag, all: undefined })); console.log('frame same', res.frame.filter((f) => f.same).length, 'of', res.frame.length, 'errors', R.errs.length);
await R.close(); await closeAll();
