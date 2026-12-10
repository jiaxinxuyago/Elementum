// Second buddy check: the should-fix items S3, S4, S6, S7, S8, S9, the mended rows, some of the notes, and five looks at the panel.
// Everything is read in the UI (the panel's DOM). usage: node sitems.r2.mjs
import { open, closeAll, loadSource, expRows, diffRows, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const res = {};
const R = await open({ chart: 'B', tier: 'advisor', h: 844 }); await R.load(); await R.jr(['catalogue']);
const P = '[data-devbar="panel"]';
const panelShot = async (name) => { await R.page.locator(P).screenshot({ path: `shots/${name}.png` }); const b = await R.page.locator(P).boundingBox(); return { file: `shots/${name}.png`, w: Math.round(b.width), h: Math.round(b.height) }; };
const pick = async (id) => { await R.page.locator(`${P} select`).selectOption(id); await sleep(160); };
const btn = (re) => R.page.locator(`${P} button`, { hasText: re }).first();
const chips = async () => { const t = await R.tab(IDS); const o = {}; for (const f of t.filters) { const m = f.t.match(/^(All|Text|Metrics|Icons|Pictures|Derived|Flagged) (\d+)$/); if (m) o[m[1]] = Number(m[2]); } return { o, t }; };
const scrollTop = () => R.page.evaluate((p) => { document.querySelector(p).scrollTop = 0; }, P);
res.looks = [];

// ── look 1: a catalogue ──
await sleep(600); await scrollTop(); res.looks.push(await panelShot('r2-look-1-catalogue'));

// ── S3: the filter chips count the rows shown, on every page of the map through the picker ──
{
  const grp = (t) => (String(t).startsWith('text') ? 'Text' : { metric: 'Metrics', icon: 'Icons', image: 'Pictures', derived: 'Derived' }[t] || 'other');
  const out = { pages: 0, chip_sets_equal_rows_shown: 0, presses: 0, presses_right: 0, empty_list_under_a_count: [], bad: [], singleton_pages: [] };
  const one = async (p, mode) => {
    const { o, t } = await chips(); const rows = t.rows.filter((r) => r.key.startsWith(p.id + '#')); const binds = rows.flatMap((r) => r.binds);
    const want = { All: binds.length, Text: 0, Metrics: 0, Icons: 0, Pictures: 0, Derived: 0, Flagged: 0 }; for (const b of binds) { if (want[grp(b.type)] != null) want[grp(b.type)]++; if (b.flags.length) want.Flagged++; }
    const eq = Object.keys(want).every((k) => (o[k] || 0) === want[k]); out.pages++; if (eq) out.chip_sets_equal_rows_shown++; else out.bad.push(`${p.id} (${mode}): chips ${JSON.stringify(o)} rows shown ${JSON.stringify(want)}`);
    // against the source too
    const exp = expRows(src, p.id, { mode: mode === 'every' ? 'every' : 'default' }); if (p.id !== 'guidance.chapters.sections' && exp.reduce((n, r) => n + r.binds.length, 0) !== binds.length) out.bad.push(`${p.id} (${mode}): ${binds.length} bindings shown, the source gives ${exp.reduce((n, r) => n + r.binds.length, 0)}`);
    for (const k of ['Text', 'Metrics', 'Icons', 'Pictures', 'Derived', 'Flagged']) {
      if (!o[k]) continue; await btn(new RegExp(`^${k} ${o[k]}$`)).click(); await sleep(70); const t2 = await R.tab(IDS); const n = t2.rows.filter((r) => r.key.startsWith(p.id + '#')).reduce((s, r) => s + r.binds.length, 0); const empty = (t2.heads[0] || {}).empty;
      out.presses++; if (n === o[k] && !empty) out.presses_right++; else { out.bad.push(`${p.id} (${mode}) ${k} ${o[k]}: ${n} bindings listed${empty ? ', "' + empty + '"' : ''}`); if (empty) out.empty_list_under_a_count.push(`${p.id} ${k} ${o[k]}`); }
    }
    await btn(/^All \d+$/).click(); await sleep(60);
    return o;
  };
  for (const p of src.pages) {
    if (p.overlay && p.id === 'app.tabbar') { /* offered in the picker all the same */ }
    await pick(p.id); const single = p.fields.filter((f) => f.singleton).length; const listKind = p.kind === 'catalogue' || p.kind === 'art';
    const o = await one(p, 'default');
    if (listKind && single) { const rec = { id: p.id, fields: p.fields.length, singletons: single, default: o }; await btn(/^Show every field$/).click(); await sleep(120); rec.every = await one(p, 'every'); await btn(/^Singletons only$/).click(); await sleep(100); out.singleton_pages.push(rec); }
  }
  res.S3 = out;
}
// ── S4: "Show every field" goes back off when the page changes, and after a jump ──
{
  const o = []; const state = async (step) => { const t = await R.tab(IDS); const h = t.heads[0] || {}; o.push({ step, page: h.id, banner: h.banner, rows: t.rows.length }); };
  await btn(/^Follow the screen$/).click(); await R.jr(['catalogue']); await sleep(500); await state('Follow, the catalogue');
  await btn(/^Show every field$/).click(); await sleep(150); await state('Show every field pressed');
  await R.go('app-today', 900); await state('on to the Almanac hub (app)'); await R.go('app-compat', 900); await state('on to the compatibility door (app)');
  await R.jr(['catalogue']); await sleep(600); await state('back on the catalogue (app)');
  if (await btn(/^Singletons only$/).count()) { await btn(/^Singletons only$/).click(); await sleep(100); }
  // a jump from the Flags view to a field of a singleton page, then away
  await btn(/^Flags$/).click(); await sleep(200);
  const jumped = await R.page.evaluate((p) => { const folds = [...document.querySelectorAll(`${p} button[aria-expanded]`)]; const f = folds.find((q) => /Text a reader sees that is not in the station/.test(q.textContent)); if (f && f.getAttribute('aria-expanded') !== 'true') f.click(); return !!f; }, P); await sleep(200);
  const target = await R.page.evaluate((p) => { const b = [...document.querySelectorAll(`${p} button[title="Open this page in the picker"]`)].find((x) => /^(reading\.catalogue|compat\.reveal|guidance\.hub|almanac\.hub|compat\.door|profile)\b/.test(x.textContent)); if (!b) return null; const s = b.textContent.slice(0, 60); b.click(); return s; }, P); await sleep(300);
  await state(`jumped from the Flags view to "${target}" (${jumped})`);
  await pick('compat.reveal'); await state('then compat.reveal picked'); await pick('reading.catalogue'); await state('then reading.catalogue picked');
  await btn(/^Follow the screen$/).click(); await sleep(400); await state('then Follow the screen (the catalogue)');
  res.S4 = o;
}
// ── S6: a field in a sideways scroller ──
{
  await R.go('app-today', 500); await R.go('app-guidance', 1500); await sleep(600); const o = [];
  const page = src.pageById['guidance.hub']; await btn(/^Show every field$/).click().catch(() => {}); await sleep(150);
  for (let fi = 0; fi < page.fields.length; fi++) {
    const key = `guidance.hub#${fi}`; const b = R.page.locator(`${P} [data-schema-row="${key}"] > button`); if (!(await b.count())) continue; await b.click(); await sleep(450);
    const got = await R.page.evaluate(([k]) => { const row = document.querySelector(`[data-schema-row="${k}"]`); const box = row.querySelector(':scope > div > div'); const fr = document.querySelector('.el-frame').getBoundingClientRect(); const hl = [...document.querySelectorAll('.devbar-hl')].map((e) => { const r = e.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), inside: r.left >= fr.left - 1 && r.right <= fr.right + 1 && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1 }; }); return { line: (box ? box.textContent : '').replace(/\s+/g, ' ').trim().slice(0, 170), hl, frame: [Math.round(fr.left), Math.round(fr.right)] }; }, [key]);
    o.push({ field: page.fields[fi].field, ...got, boxes_outside_the_frame: got.hl.filter((h) => !h.inside).length });
    if (/Chinese/.test(page.fields[fi].field)) await R.page.screenshot({ path: 'shots/r3-s6-hub-sideways.png' });
    await b.click(); await sleep(80);
  }
  res.S6 = o;
}
// ── look 2: a reader page with a row open (the looser path, S5), then S7 the legend ──
{
  await btn(/^Follow the screen$/).click(); await R.jr(['catalogue']); await sleep(700);
  const t = await R.tab(IDS); const seal = t.rows.find((r) => r.binds[0].field === 'Wheel centre: Day Master seal');
  if (seal) { await R.page.locator(`${P} [data-schema-row="${seal.key}"] > button`).click(); await sleep(400); res.S5_seal = await R.page.evaluate((k) => document.querySelector(`[data-schema-row="${k}"] > div > div`).textContent, seal.key); await R.page.screenshot({ path: 'shots/r3-s5-seal-loose.png' }); await R.page.locator(`${P} [data-schema-row="${seal.key}"] > button`).click(); }
  await R.jr(['elsec', 'fire', 'fn']); await R.next(500); await R.next(700); const t2 = await R.tab(IDS); const k = t2.rows[1] ? t2.rows[1].key : null; if (k) { await R.page.locator(`${P} [data-schema-row="${k}"] > button`).click(); await sleep(400); }
  await scrollTop(); res.looks.push({ ...(await panelShot('r2-look-2-reader-page')), page: t2.heads.map((h) => h.id) });
  if (k) await R.page.locator(`${P} [data-schema-row="${k}"] > button`).click();
  const fold = R.page.locator(`${P} button[aria-expanded]`, { hasText: /What the chips mean/ });
  const L = { exists: (await fold.count()) > 0, closed_by_default: (await fold.getAttribute('aria-expanded')) === 'false' };
  await fold.click(); await sleep(200);
  const txt = await R.page.evaluate((p) => { const b = [...document.querySelectorAll(`${p} button[aria-expanded]`)].find((x) => /What the chips mean/.test(x.textContent)); return b.parentElement.innerText; }, P);
  L.text = txt; L.words = txt.split(/\s+/).length;
  const need = { 'text.teaser': /text\.teaser/, 'text.reading': /text\.reading/, 'text.vocab': /text\.vocab/, 'text.template': /text\.template/, metric: /\bmetric\b/, icon: /\bicon\b/, image: /\bimage\b/, derived: /\bderived\b/, 'new axis': /new axis/, 'special family': /special family/, 'not in station': /not in station/, 'count not proven': /count not proven/, 'axis changed': /axis changed/, 'from Free': /from Free/, 'locked for': /locked for/, singleton: /singleton/, 'all shown': /all shown/, '(n to write)': /\(n to write\)/, ', each year sign': /, each year sign/, 'no axis': /no axis/, 'amber edge': /amber edge/, 'page kind (catalogue, art, reading, flow, utility)': /\bflow\b.*\butility\b/s, 'the page tier chips': /tiers that can stand on this page/i, 'axis kinds': /primitive.*compound.*computed.*calendar/s, 'new · to write, to home, part only': /new · to write.*new · to home.*new · part only/s, 'from code, not walked': /from code/, 'a second block': /second block/i };
  L.explains = Object.fromEntries(Object.entries(need).map(([n, re]) => [n, re.test(txt)]));
  await R.page.evaluate((p) => { const b = [...document.querySelectorAll(`${p} button[aria-expanded]`)].find((x) => /What the chips mean/.test(x.textContent)); const bar = document.querySelector(p); bar.scrollTop += b.getBoundingClientRect().top - bar.getBoundingClientRect().top - 8; }, P); await sleep(150);
  res.looks.push(await panelShot('r2-look-3-legend')); res.S7 = L; await fold.click();
}
// ── S8: "written" for a variable written again each year sign ──
{
  const o = [];
  for (const [pid, v] of [['almanac.year.zodiac.animal', 'tpl_year · animal'], ['almanac.year.zodiac.animal', 'tpl_year · lived.animal'], ['almanac.year.zodiac.open', 'tpl_year · tease']]) {
    const page = src.pageById[pid]; const fi = page.fields.findIndex((f) => f.vars.some((b) => b.var === v)); if (fi < 0) { o.push({ pid, v, found: false }); continue; }
    await pick(pid); const b = R.page.locator(`${P} [data-schema-row="${pid}#${fi}"] > button`); await b.click(); await sleep(250);
    const kv = await R.page.evaluate(([k, vv]) => { const row = document.querySelector(`[data-schema-row="${k}"]`); const out = []; for (const g of row.querySelectorAll('div[style*="grid"]')) { const s = g.querySelectorAll(':scope > span'); if (s.length === 2 && /^(written|units)$/.test(s[0].textContent)) out.push(`${s[0].textContent}: ${s[1].textContent}`); } return out; }, [`${pid}#${fi}`, v]);
    const sv = src.vars[v] || {}; o.push({ pid, v, source: { written: sv.written, units: sv.units, per: sv.per }, tab: kv }); await b.click();
  }
  res.S8 = o; await btn(/^Follow the screen$/).click();
}
// ── S9 and note 10: the Axes view ──
{
  await btn(/^Axes/).click(); await sleep(300); const box = R.page.locator(`${P} input[type="search"]`); const o = {};
  o.note = await R.page.evaluate((p) => document.querySelector(`${p} input[type="search"]`).nextElementSibling.textContent, P);
  const rowsNow = () => R.page.evaluate((p) => [...document.querySelectorAll(`${p} button[aria-expanded]`)].map((b) => b.textContent.slice(0, 40)), P);
  o.search = {}; for (const q of ['丙午', '甲子', 'JIAZI', 'sixty', 'gate']) { await box.fill(q); await sleep(200); const r = await rowsNow(); o.search[q] = { rows: r.length, first: r.slice(0, 3) }; }
  await box.fill('gate'); await sleep(200); await scrollTop(); res.looks.push(await panelShot('r2-look-4-axes-search'));
  // every axis opened: the members line
  await box.fill(''); await sleep(250); const n = await R.page.locator(`${P} button[aria-expanded]`).count(); o.axes_rows = n; o.none_listed = []; o.for_example_none = []; let withRule = 0; let diffs = 0;
  for (let i = 0; i < n; i++) {
    const b = R.page.locator(`${P} button[aria-expanded]`).nth(i); await b.click(); await sleep(35);
    const kv = await R.page.evaluate(([p, k]) => { const b2 = document.querySelectorAll(`${p} button[aria-expanded]`)[k]; const d = b2.parentElement; const o2 = {}; for (const g of d.querySelectorAll('div[style*="grid"]')) { const s = g.querySelectorAll(':scope > span'); if (s.length === 2) o2[s[0].textContent] = s[1].textContent; } return o2; }, [P, i]);
    const a = src.axes[kv.id]; if (/For example: none|For example:\s*$/.test(kv.members || '')) o.for_example_none.push(kv.id); if (/none listed/.test(kv.members || '')) o.none_listed.push(kv.id); if (/For example/.test(kv.members || '')) withRule++;
    if (!a) diffs++;
    await b.click(); await sleep(20);
  }
  o.with_a_rule_and_samples = withRule; o.rows_with_no_axis_in_the_source = diffs;
  res.S9 = o;
}
// ── look 5 and notes 6, 10: the Flags view ──
{
  await btn(/^Flags$/).click(); await sleep(300); const o = {};
  const fold = async (re) => { const f = R.page.locator(`${P} button[aria-expanded]`, { hasText: re }).first(); if ((await f.getAttribute('aria-expanded')) !== 'true') { await f.click(); await sleep(200); } };
  await fold(/Special families and their fields/);
  o.special_line = await R.page.evaluate((p) => { const f = [...document.querySelectorAll(`${p} button[aria-expanded]`)].find((x) => /Special families and their fields/.test(x.textContent)); return { head: f.textContent, first: f.nextElementSibling.firstElementChild.textContent }; }, P);
  await scrollTop(); res.looks.push(await panelShot('r2-look-5-flags'));
  // open the first axis of the first fold, follow its link to the Axes view, come back: folds kept
  const before = await R.page.evaluate((p) => [...document.querySelectorAll(`${p} button[aria-expanded="true"]`)].map((b) => b.textContent.slice(0, 30)), P);
  const ax = R.page.locator(`${P} button[aria-expanded]`, { hasText: /×/ }).first(); await ax.click(); await sleep(150);
  await R.page.locator(`${P} button`, { hasText: /members and variables in the Axes view/ }).first().click(); await sleep(300);
  o.axis_link = await R.page.evaluate((p) => ({ search: document.querySelector(`${p} input[type="search"]`).value, rows: document.querySelectorAll(`${p} button[aria-expanded]`).length, open: document.querySelectorAll(`${p} button[aria-expanded="true"]`).length, show_every_axis: [...document.querySelectorAll(`${p} button`)].some((b) => /show every axis/.test(b.textContent)) }), P);
  await btn(/^Flags$/).click(); await sleep(250); const after = await R.page.evaluate((p) => [...document.querySelectorAll(`${p} button[aria-expanded="true"]`)].map((b) => b.textContent.slice(0, 30)), P);
  o.folds_kept = { before, after_the_axis_link_and_back: after };
  res.flags = o; await btn(/^Page$/).click();
}
// ── the mended rows against the source's own fields of guidance.chapters.chapter, and note 11 ──
{
  await pick('guidance.chapters.sections'); const t = await R.tab(IDS); const got = t.rows.filter((r) => r.key.startsWith('guidance.chapters.sections#'));
  const o = { rows: got.length, source_fields: src.pageById['guidance.chapters.sections'].fields.length, first_14: diffRows(got.slice(0, 14), expRows(src, 'guidance.chapters.sections')), mended: [] };
  const chap = expRows(src, 'guidance.chapters.chapter');
  for (const r of got.slice(14)) { const e = chap.find((x) => x.binds[0].field === r.binds[0].field); const d = e ? diffRows([{ ...r, key: e.key }], [e]) : ['no such field on guidance.chapters.chapter']; o.mended.push({ field: r.binds[0].field, differs_from_the_source_field: d }); }
  o.foot = t.foot; o.head_chips = (t.heads[0] || {}).chips;
  await R.page.locator(`${P} [data-schema-row="guidance.chapters.sections#15"] > button`).click(); await sleep(250); o.note_of_row_15 = await R.page.evaluate(() => { const r = document.querySelector('[data-schema-row="guidance.chapters.sections#15"]'); return r.querySelector(':scope > div').children[1].textContent.slice(0, 200); });
  res.mended = o;
  res.hook_keys = await R.page.evaluate(() => window.__schemaPage().then((x) => Object.keys(x)));
}
res.errs = R.errs; fs.writeFileSync('sitems.r3.json', JSON.stringify(res, null, 1));
const s3 = res.S3; console.log('S3', JSON.stringify({ pages: s3.pages, equal: s3.chip_sets_equal_rows_shown, presses: s3.presses, right: s3.presses_right, empty: s3.empty_list_under_a_count, bad: s3.bad.slice(0, 6) }));
console.log('S3 singleton pages', s3.singleton_pages.map((x) => `${x.id} ${x.singletons}/${x.fields} All ${x.default.All} then ${x.every.All} Flagged ${x.default.Flagged || 0} then ${x.every.Flagged || 0}`).join(' | '));
console.log('S4'); for (const x of res.S4) console.log('  ', JSON.stringify(x));
console.log('S6'); for (const x of res.S6) console.log('  ', JSON.stringify(x).slice(0, 330));
console.log('S5 seal', res.S5_seal); console.log('S7', JSON.stringify({ ...res.S7, text: undefined })); console.log(res.S7.text.slice(0, 2600));
console.log('S8', JSON.stringify(res.S8)); console.log('S9', JSON.stringify(res.S9)); console.log('flags', JSON.stringify(res.flags)); console.log('mended', JSON.stringify(res.mended)); console.log('hook keys', res.hook_keys.join(' ')); console.log('looks', JSON.stringify(res.looks)); console.log('errs', JSON.stringify(res.errs));
await R.close(); await closeAll();
