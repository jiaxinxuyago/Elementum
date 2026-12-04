// Phase 5 buddy check: the checker's own walk. At every stop the Schema tab is read IN THE UI
// (the panel's DOM), compared with the source (Reading/Database/datamap) and with window.__schemaPage().
// usage: node walk.mjs <chart> <tier> <height> <out.jsonl> [parts=all] [date=ISO]
// A stop: do the last step of the navigation, read the tab 250 ms later (early), then about 1.2 s later (late).
import { open, closeAll, loadSource, expRows, diffRows, sleep, fs, PERSONS } from './lib.mjs';
const [chart, tier, hArg, out, partsArg = 'all', dateArg = ''] = process.argv.slice(2);
const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const want = (p) => partsArg === 'all' || partsArg.split(',').includes(p);
const R = await open({ chart, tier, h: Number(hArg), date: dateArg || null }); await R.load();
const W = fs.createWriteStream(out); let n = 0; const walkLog = [];
const mySel = (id) => src.pageById[id].fields.map((f) => f.sel || null);

// In the page: the checker's own reader of a census path (a second opinion on the tab's "on the page").
const myFind = (sels) => sels.map((sel) => {
  if (!sel || sel.startsWith('(from code)')) return -1;
  const V = window.__qa.V; let css; let font = null;
  if (/[[\]]/.test(sel)) css = sel.replace(/ > /g, ' ');
  else {
    const steps = sel.split(/\s*>\s*|\s+/).filter(Boolean).map((s) => s.replace(/::[a-z-]+$/, ''));
    css = steps.map((st, i) => {
      const m = st.match(/^([a-z0-9]+)~(\d+)\/(\d+)/i); if (m) { if (i === steps.length - 1) font = [Number(m[2]), m[3]]; return m[1]; }
      const [tag, ...cl] = st.split('.');
      return tag + cl.map((c) => (/[{#]/.test(c) ? (c.split(/[{#]/)[0].length >= 2 ? `[class*="${c.split(/[{#]/)[0]}"]` : '') : '.' + CSS.escape(c))).join('');
    }).join(' ');
  }
  let els; try { els = [...document.querySelectorAll(css)].filter(V); } catch { return -2; }
  if (font) els = els.filter((e) => { const cs = getComputedStyle(e); return Math.round(parseFloat(cs.fontSize)) === font[0] && String(cs.fontWeight) === font[1]; });
  return els.length;
});

const readAll = async () => {
  const tab = await R.tab(IDS);
  const hook = await R.page.evaluate(() => window.__schemaPage({ probe: true }).catch((e) => ({ error: String(e) })));
  return { tab, hook };
};
const judge = (tab, hook) => {
  const o = { tabIds: (tab.heads || []).map((h) => h.id), second: (tab.heads || []).filter((h) => h.second).map((h) => h.id), select: tab.select, msg: tab.msg, under: tab.under, diffs: [], hookIds: hook.ids || null, hookSecond: hook.second || null, hookUnder: hook.under || null, hookSheet: hook.sheet, at: hook.at, hookErr: hook.error || null };
  if (!tab.bar) { o.diffs.push('no dev bar'); return o; }
  // the tab against the hook
  if (hook.ids && JSON.stringify(o.tabIds) !== JSON.stringify(hook.ids)) o.diffs.push(`ids: tab ${o.tabIds} hook ${hook.ids}`);
  if (hook.rows) {
    const hk = hook.rows.map((r) => `${r.page}#${r.fi}|${r.text}`);
    const tk = tab.rows.flatMap((r) => r.binds.map((b) => `${r.key}|${b.field} - ${b.var} - ${b.tail}`));
    if (JSON.stringify(hk) !== JSON.stringify(tk)) o.diffs.push(`rows: tab ${tk.length} hook ${hk.length}, first difference ${tk.find((x, i) => x !== hk[i]) || hk.find((x, i) => x !== tk[i])}`);
    const hf = {}; for (const r of hook.rows) (hf[`${r.page}#${r.fi}`] ||= r);
    for (const r of tab.rows) { const h = hf[r.key]; if (!h) continue; if ((r.from || '').toLowerCase() !== `from ${h.from}`) o.diffs.push(`${r.key} from: tab ${r.from} hook ${h.from}`); if (r.singleton !== h.singleton || r.all_shown !== h.all_shown) o.diffs.push(`${r.key} singleton or all shown differs from the hook`); if (!!r.locked !== (h.locked.length > 0)) o.diffs.push(`${r.key} lock differs from the hook`); }
  }
  // the tab against the source
  o.pages = {};
  for (const h of tab.heads || []) {
    const got = tab.rows.filter((r) => r.key.startsWith(h.id + '#'));
    const p = src.pageById[h.id];
    const only = h.second ? got.map((r) => Number(r.key.split('#')[1])) : null;
    const d = diffRows(got, expRows(src, h.id, { only }));
    if (h.name !== p.name) d.push(`name: tab "${h.name}" source "${p.name}"`);
    if (h.chips[0] !== p.kind) d.push(`kind: tab "${h.chips[0]}" source "${p.kind}"`);
    const tiers = h.chips.filter((c) => /^(Free|Seeker|Advisor)$/.test(c)).map((c) => c.toLowerCase());
    if (JSON.stringify(tiers) !== JSON.stringify(p.tiers)) d.push(`tiers: tab ${tiers} source ${p.tiers}`);
    if (!h.chips.includes(`${p.fields.length} fields`)) d.push(`field count chip: ${h.chips.join(' / ')} for ${p.fields.length}`);
    if (!!p.from_code !== h.chips.some((c) => /from code/.test(c))) d.push('from code chip differs');
    o.pages[h.id] = { rows: got.length, binds: got.reduce((s, r) => s + r.binds.length, 0), only, banner: h.banner, empty: h.empty, labels: h.labels, fixed: h.fixed, second: h.second, d };
    for (const x of d) o.diffs.push(`${h.id}: ${x}`);
  }
  return o;
};

async function stop(label, exp, nav) {
  R.at = label; const t0 = Date.now();
  if (nav) { try { await nav(); } catch (e) { walkLog.push(`${label}: nav threw ${String(e).slice(0, 120)}`); } }
  await sleep(250);
  const e0 = await R.tab(IDS); const early = { dt: Date.now() - t0, ids: (e0.heads || []).map((h) => h.id), select: e0.select, msg: Object.keys(e0.msg || {}) };
  await sleep(900);
  const fp = await R.fp();
  let { tab, hook } = await readAll(); const dt = Date.now() - t0;
  let j = judge(tab, hook); let again = null;
  if (j.diffs.length || !j.tabIds.length) { await sleep(1500); const fp2 = await R.fp(); const r2 = await readAll(); again = { dt: Date.now() - t0, ...judge(r2.tab, r2.hook), fpSame: JSON.stringify(fp2.cls) === JSON.stringify(fp.cls) }; if (!again.diffs.length && again.tabIds.length) { tab = r2.tab; hook = r2.hook; } }
  const ids = (again && !again.diffs.length ? again.tabIds : j.tabIds);
  // the checker's own count of each field's element, for every page the tab names
  const mine = {}; const on = {};
  const fam = new Set(ids); for (const id of ids) { const pre = id.split('.').slice(0, /^(almanac|reading\.energy)\./.test(id) ? 3 : 2).join('.') + '.'; if (fp.leaf != null || fp.screen === 'daymaster') for (const q of IDS) if (q.startsWith(pre)) fam.add(q); }
  for (const id of fam) mine[id] = await R.page.evaluate(myFind, mySel(id));
  for (const id of ids) { on[id] = {}; for (const r of hook.rows || []) if (r.page === id) on[id][r.fi] = r.on; }
  W.write(JSON.stringify({ n: ++n, run: R.name, label, exp: exp || null, fp, early, dt, j, again, mine, on, filters: tab.filters, foot: tab.foot, w: tab.w }) + '\n');
  return { ids, fp };
}
const step = async (name, fn) => { try { await fn(); } catch (e) { walkLog.push(`${name}: ${String(e && e.message ? e.message : e).slice(0, 200)}`); } await R.closeSheets().catch(() => {}); };
// Every card of the reader on screen, by the Next button. The first card is read as it opened.
async function cards(label, max = 60) {
  await R.rewind();
  const f0 = await R.fp(); if (f0.leaf == null) { walkLog.push(`${label}: no reader opened (route ${f0.hash}, screen ${f0.screen})`); return 0; }
  await stop(`${label} card 1`, { reader: label });
  let k = 1;
  for (; k < max; k++) {
    const can = await R.count('button[aria-label="Next card"]:not([disabled])'); if (!can) break;
    const before = await R.fp();
    await stop(`${label} card ${k + 1}`, { reader: label }, () => R.next(0));
    const after = await R.fp(); if (after.prog && after.prog === before.prog && after.card === before.card) break;
  }
  return k;
}
async function added(label) {
  if (!(await R.clickText('.al-door', /read from|worked|解/, 900))) return 0;
  let k = 0;
  while (k < 16 && (await R.count('button[aria-label="Next card"]:not([disabled])'))) { await stop(`${label} workings ${++k}`, { reader: label }, () => R.next(0)); }
  return k;
}
const sheetOrCards = async (label) => {
  const f = await R.fp();
  if (f.dialogs.includes('Upgrade')) { await stop(`${label}: the tile opens the upgrade sheet`, { id: 'upgrade.sheet' }); await R.closeSheets(); return; }
  if (f.leaf == null) { walkLog.push(`${label}: the tile opens nothing`); return; }
  await cards(label);
};
const adv = tier === 'advisor';
const alm = async (route, tile, yr = 1) => { await R.go('app-today', 700); await R.go(route, 950); if (route === 'app-year' && yr !== 1) await R.click('.yr-switch button', yr, 750); if (tile) await R.click(tile, 0, 950); };

if (want('firstrun')) {
  for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) await step(`firstrun ${st}`, async () => { await stop(`firstrun.${st}`, { id: `firstrun.${st}` }, () => R.go(st, 0)); });
  await step('loading', async () => { await stop('firstrun.loading', { id: 'firstrun.loading' }, () => R.go('loading', 0)); await sleep(1200); });
}
if (want('reveal')) await step('revelation', async () => {
  await R.go('app-reading', 600);
  await stop('revelation.naming', { id: 'revelation.naming' }, () => R.go('reveal', 0));
  await R.jwait();
  for (let k = 0; k < 14; k++) {
    await stop(`revelation story card ${k + 1}`, { story: k }, () => R.page.evaluate((i) => window.__journeyGo('story', i), k));
    const done = await R.page.evaluate(() => { const f = document.querySelector('.mg-fr'); return !f || f.querySelectorAll('.mg-prog i.on').length >= f.querySelectorAll('.mg-prog i').length; }); if (done) break;
  }
});
if (want('reading')) {
  await step('catalogue', async () => { await R.jr(['catalogue'], 0); await stop('reading.catalogue', { id: 'reading.catalogue' }); await stop('reading.catalogue, relations', { id: 'reading.catalogue' }, () => R.click('.mg-seg button', 1, 0)); });
  await step('share card', async () => { await R.jr(['catalogue']); if (await R.count('.mg-wshare')) await stop('reading.share', { id: 'reading.share', under: 'reading.catalogue' }, () => R.click('.mg-wshare', 0, 0)); else walkLog.push('share card: no button'); });
  await step('words sheet', async () => { await R.jr(['catalogue']); if (await R.count('.wordsnote .wn-chips button')) await stop('reading.wordsheet', { id: 'reading.wordsheet', under: 'reading.catalogue' }, () => R.click('.wordsnote .wn-chips button', 1, 0)); else walkLog.push('words sheet: no chip'); });
  await step('upgrade sheet over the catalogue', async () => { await R.jr(['catalogue']); await stop('upgrade.sheet over the catalogue', { id: 'upgrade.sheet', under: 'reading.catalogue' }, () => R.page.evaluate(() => window.__openUpgrade && window.__openUpgrade())); });
  for (const el of ['water', 'metal', 'earth', 'fire', 'wood']) {
    await step(`sheet ${el}`, async () => { await R.jr(['sheet', el], 0); await stop(`reading.sheet ${el}`, { id: 'reading.sheet', under: 'reading.catalogue' }); });
    await step(`energy ${el}`, async () => { await R.jr(['element', el], 0); await stop(`reading.energy ${el}`, { id: 'reading.energy' }); });
    await step(`energy reading ${el}`, async () => { await R.jr(['elsec', el, 'mech']); await cards(`en ${el}`); });
    await step(`function reading ${el}`, async () => { await R.jr(['elsec', el, 'fn']); await cards(`fn ${el}`); });
  }
  await step('day master reading', async () => { await R.jr(['run']); await cards('dm'); });
  await step('day master page', async () => {
    await R.jr(['catalogue']); await R.click('.v5-iddoor', 0, 1000);
    const f = await R.fp(); if (f.screen !== 'daymaster') { walkLog.push(`day master page: the door lands on ${f.screen}`); return; }
    await cards('daymaster');
  });
  await step('birth chart', async () => { await stop('profile.chart', { id: 'profile.chart' }, () => R.go('app-pillars', 0)); });
}
if (want('dmshort')) {
  await step('catalogue', async () => { await R.jr(['catalogue'], 0); await stop('reading.catalogue', { id: 'reading.catalogue' }); });
  await step('day master reading', async () => { await R.jr(['run']); await cards('dm'); });
  await step('birth chart', async () => { await stop('profile.chart', { id: 'profile.chart' }, () => R.go('app-pillars', 0)); });
}
if (want('guidance')) {
  await step('guidance hub', async () => { await R.go('app-today', 500); await stop('guidance.hub', { id: 'guidance.hub' }, () => R.go('app-guidance', 0)); if (await R.count('.gh-unroll')) await stop('guidance.hub, unrolled', { id: 'guidance.hub' }, () => R.click('.gh-unroll', 0, 0)); });
  await step('upgrade sheet over the hub', async () => { await R.go('app-guidance', 1000); await stop('upgrade.sheet over the Guidance hub', { id: 'upgrade.sheet', under: 'guidance.hub' }, () => R.page.evaluate(() => window.__openUpgrade && window.__openUpgrade('The Domains'))); });
  await step('domains', async () => { await R.jr(['domains'], 0); await stop('guidance.domains', { id: 'guidance.domains' }); });
}
if (want('guidance') || want('domain') || partsArg === 'domainrest') {
  const DOMS = partsArg === 'domainrest' ? ['Family', 'Mind', 'Social', 'Growth'] : partsArg === 'all' || want('guidance') ? ['Love', 'Health', 'Career', 'Wealth'] : ['Love', 'Career'];
  for (const d of DOMS) await step(`domain ${d}`, async () => {
    await R.jr(['domain', d]); await cards(`domain ${d} tab 0`);
    await R.rewind(); const nt = await R.count('.jscreen.active .dpp-tab');
    for (let t = 1; t < nt; t++) {
      await R.jr(['domain', d]); await R.rewind(); await R.click('.jscreen.active .dpp-tab', t, 900);
      const f = await R.fp();
      if (f.dialogs.includes('Upgrade')) { await stop(`domain ${d} tab ${t}: the upgrade sheet`, { id: 'upgrade.sheet' }); await R.closeSheets(); continue; }
      await cards(`domain ${d} tab ${t}`);
    }
  });
}
if (want('guidance') || want('chapters')) await step('life chapters', async () => { await R.jr(['chapters']); await cards('chapters'); await R.jr(['chapters']); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await cards('chapters in full'); });
if (want('guidance') || want('stars')) await step('stars', async () => { await R.jr(['stars']); await cards('stars'); });
if (want('guidance') || want('blueprint')) await step('blueprint', async () => { await R.jr(['blueprint']); await cards('blueprint'); });
if (want('guidance')) {
  await step('codex', async () => {
    await R.go('app-today', 400);
    await stop('codex as it opens', { codex: 'opens' }, () => R.go('app-codex', 0));
    // close the open entry, then open another one
    const closed = await R.page.evaluate(() => { const o = [...document.querySelectorAll('[data-codex]')].find((e) => e.querySelector('.mo-in')); const b = o && o.querySelector('button'); if (!b) return false; b.click(); return true; });
    if (closed) await stop('codex, entry closed', { codex: 'closed' }); else walkLog.push('codex: no open entry to close');
    const opened = await R.page.evaluate(() => { const o = [...document.querySelectorAll('[data-codex]')].filter((e) => !e.querySelector('.mo-in') && window.__qa.V(e)); const b = o[2] && o[2].querySelector('button'); if (!b) return false; b.click(); return true; });
    if (opened) await stop('codex, third entry opened', { codex: 'open' }); else walkLog.push('codex: no third entry');
  });
  await step('mentor', async () => { await R.go('app-today', 400); await stop('guidance.mentor', { id: 'guidance.mentor' }, () => R.go('app-consultant', 0)); });
}
if (want('almanac')) {
  await step('almanac hub', async () => { await R.go('app-reading', 500); await stop('almanac.hub', { id: 'almanac.hub' }, () => R.go('app-today', 0)); });
  await step('almanac day', async () => { await R.go('app-today', 700); await stop('almanac.day', { id: 'almanac.day' }, () => R.go('app-day', 0)); });
}
if (want('almanac') || want('almread')) {
  for (const [label, tile] of [['day sits', '.adb-tile-sits'], ['day cond', '.adb-tile-cond']]) await step(label, async () => { await alm('app-day', tile); await sheetOrCards(label); if (adv) await added(label); });
}
if (want('daycond')) await step('day cond', async () => { await alm('app-day', '.adb-tile-cond'); await sheetOrCards('day cond'); if (adv) await added('day cond'); });
if (want('almanac')) await step('almanac month', async () => { await R.go('app-today', 700); await stop('almanac.month', { id: 'almanac.month' }, () => R.go('app-month', 0)); });
if (want('almanac') || want('almread')) {
  for (const [label, tile] of [['month sits', '.adb-tile-sits'], ['month lands', '.amb-tile-lands']]) await step(label, async () => { await alm('app-month', tile); await sheetOrCards(label); if (adv && label.endsWith('sits')) await added(label); });
  for (const yr of (adv ? [1, 0, 2] : [1])) {
    const which = ['before', 'now', 'after'][yr]; let isNew = true;
    await step(`almanac year ${which}`, async () => { await alm('app-year', null, yr); await R.closeSheets(); isNew = (await R.count('main.al.yc')) > 0; if (isNew) await stop(`almanac.year ${which}`, { id: 'almanac.year' }); else { walkLog.push(`almanac.year ${which}: the older year page shows (no reading for that year)`); await stop(`almanac.year ${which}, the older year page`, { none: true }); } });
    if (!isNew) continue;
    for (const [label, tile] of [['year energy', '.yc-tile-energy'], ['year zodiac', '.yc-tile-zodiac'], ['year measures', '.yc-tile-measures']]) await step(`${label} ${which}`, async () => { await alm('app-year', null, yr); await R.closeSheets(); await R.click(tile, 0, 950); await sheetOrCards(`${label} ${which}`); });
  }
}
if (want('meet')) await step('year zodiac, meetings', async () => { await alm('app-year', '.yc-tile-zodiac'); await sheetOrCards('year zodiac now'); });
if (want('compat')) {
  await step('compat door', async () => { await R.go('app-today', 400); await stop('compat.door, empty', { id: 'compat.door' }, () => R.go('app-compat', 0)); });
  await step('add a person', async () => {
    const phase = () => R.page.evaluate(() => { const c = [...document.querySelectorAll('div.cfb')].find((e) => window.__qa.V(e)); return c ? c.getAttribute('data-phase') : null; });
    const at = async (nav) => { await stop('compat.add', { add: true }, nav); const p = await phase(); return p; };
    await R.go('app-compat', 600); await at(() => R.go('compat-friends', 0));
    await R.page.fill('.cfb-field input', 'Ilse').catch(() => {}); await sleep(300); await at(() => R.click('.cfb-next', 0, 0));   // date
    await at(() => R.click('.cfb-next', 0, 0));                                  // hour
    await at(() => R.click('.cfb-link:not(.soft)', 0, 0));                       // hour window
    await R.click('.cfb-opt', 4, 300); await at(() => R.click('.cfb-next', 0, 0));   // gender
    await R.click('.cfb-opt', 2, 300); await at(() => R.click('.cfb-next', 0, 0));   // current (after "Prefer not to specify")
    if (await R.count('.cfb-back')) await stop('compat.add.leave', { id: 'compat.add.leave', under: 'compat.add.current' }, () => R.click('.cfb-back', 0, 0));
  });
  await step('compat reveal', async () => {
    const reveal = async (last = 900) => { await R.go('app-today', 500); await R.page.evaluate((x) => window.__seedCompat(x), PERSONS[chart] || PERSONS.A); await sleep(900); await R.go('app-compat', 900); if (await R.count('.cmp-door .cmp-person')) await R.click('.cmp-door .cmp-person', 0, last); };
    await reveal(0); await stop('compat.reveal', { id: 'compat.reveal' });
    await R.click('.cmp .cmp-tile-fit', 0, 900); await sheetOrCards('compat fit');
    await reveal(); await R.click('.cmp .cmp-tile-meas', 0, 900); await sheetOrCards('compat meas');
    await reveal(); if (await R.count('.cmp .cmp-back')) await stop('compat.door, with a person', { id: 'compat.door' }, () => R.click('.cmp .cmp-back', 0, 0));
  });
}
if (want('profile')) {
  await step('profile', async () => {
    await R.go('app-today', 400); await stop('profile', { id: 'profile' }, () => R.go('app-profile', 0));
    const has = await R.page.evaluate(() => !![...document.querySelectorAll('.el-frame button')].find((e) => window.__qa.V(e) && /sign in|create account|save your|log in/i.test(e.textContent)));
    if (has) await stop('profile.auth', { id: 'profile.auth', under: 'profile' }, () => R.clickText('.el-frame button', /sign in|create account|save your|log in/, 0)); else walkLog.push('profile: no sign-in button');
  });
  await step('hour finder', async () => {
    await R.go('app-profile', 400);
    await stop('profile.hour, as it opens', { hour: true }, () => R.go('chart-resonance', 0));
    for (let k = 1; k <= 14; k++) {
      const can = await R.page.evaluate(() => [...document.querySelectorAll('.el-frame button')].some((e) => window.__qa.V(e) && !/^back$/i.test(e.textContent.trim()) && !e.closest('nav')));
      if (!can) break;
      await stop(`profile.hour, tap ${k}`, { hour: true }, () => R.page.evaluate(() => { const bs = [...document.querySelectorAll('.el-frame button')].filter((e) => window.__qa.V(e) && !/^back$/i.test(e.textContent.trim()) && !e.closest('nav')); const pick = bs.find((e) => /begin|continue|next|see|reveal|→/i.test(e.textContent)) || bs[0]; if (pick) pick.click(); }));
      if ((await R.fp()).hash !== 'chart-resonance') break;
    }
  });
  await step('a route with no page of the map', async () => { await R.go('app-today', 400); await stop('legacy app-manual', { none: true }, () => R.go('app-manual', 0)); await stop('legacy app-selfreport', { none: true }, () => R.go('app-selfreport', 0)); });
  await step('welcome back', async () => {
    await R.go('app-today', 700);
    await stop('upgrade.welcome', { welcome: true }, () => R.page.evaluate(() => { if (typeof window.__welcomeSeeker === 'function') window.__welcomeSeeker(); }));
    await stop('the welcome back screen, tapped away', { id: 'almanac.hub' }, () => R.page.evaluate(() => { const e = [...document.querySelectorAll('.el-frame *')].filter((x) => x.children.length === 0 && /tap to continue/i.test(x.textContent)).pop(); if (e) e.click(); }));
  });
}
W.end(); await new Promise((r) => W.on('finish', r));
fs.writeFileSync(out.replace(/\.jsonl$/, '.log.json'), JSON.stringify({ run: R.name, parts: partsArg, stops: n, walkLog, errs: R.errs, reqs: R.reqs }, null, 1));
console.log(`${R.name} parts=${partsArg} stops ${n} could-not ${walkLog.length} errors ${R.errs.length} map requests ${R.reqs.length}`);
if (walkLog.length) console.log('  ' + walkLog.slice(0, 10).join('\n  '));
await R.close(); await closeAll();
