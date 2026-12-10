// Phase 5 buddy check, check 4: tap a row. The outline, the "on the page now" text, the opened row's numbers.
// usage: node taps.mjs <out.json>
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const out = process.argv[2]; const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart: 'E', tier: 'advisor' }); await R.load();
const alm = async (route, tile) => { await R.go('app-today', 700); await R.go(route, 950); if (tile) await R.click(tile, 0, 950); };
const nextTo = async (n) => { await R.rewind(); for (let i = 0; i < n; i++) await R.next(450); await sleep(500); };
const PAGES = [
  ['reading.catalogue', async () => { await R.jr(['catalogue']); }],
  ['reading.energy', async () => { await R.jr(['element', 'fire']); }],
  ['reading.energy.fn.measures', async () => { await R.jr(['elsec', 'metal', 'fn']); await nextTo(3); }],
  ['reading.energy.own.hold', async () => { await R.jr(['elsec', 'water', 'mech']); await nextTo(1); }],
  ['reading.dm.core', async () => { await R.jr(['run']); await nextTo(1); }],
  ['reading.daymaster.five', async () => { await R.jr(['catalogue']); await R.click('.v5-iddoor', 0, 1000); for (let i = 0; i < 8; i++) { if (await R.count('.dmp-five')) break; await R.next(450); } }],
  ['revelation.story.energy', async () => { await R.go('app-reading', 600); await R.go('reveal', 800); await R.jwait(); await R.page.evaluate(() => window.__journeyGo('story', 4)); await sleep(900); }],
  ['guidance.hub', async () => { await R.go('app-today', 500); await R.go('app-guidance', 1200); }],
  ['guidance.domains', async () => { await R.jr(['domains']); }],
  ['guidance.domain.open', async () => { await R.jr(['domain', 'Wealth']); }],
  ['guidance.chapters.decade', async () => { await R.jr(['chapters']); for (let i = 0; i < 12; i++) { const t = await R.tab(IDS); if (t.heads[0] && t.heads[0].id === 'guidance.chapters.decade') break; await R.next(500); } }],
  ['guidance.stars.guests', async () => { await R.jr(['stars']); await nextTo(1); }],
  ['guidance.blueprint.structure', async () => { await R.jr(['blueprint']); await nextTo(1); }],
  ['almanac.hub', async () => { await R.go('app-reading', 500); await R.go('app-today', 1200); }],
  ['almanac.day', async () => { await alm('app-day'); }],
  ['almanac.day.sits.open', async () => { await alm('app-day', '.adb-tile-sits'); }],
  ['almanac.month', async () => { await alm('app-month'); }],
  ['almanac.year.energy.signs', async () => { await alm('app-year', '.yc-tile-energy'); for (let i = 0; i < 12; i++) { const t = await R.tab(IDS); if (t.heads[0] && t.heads[0].id === 'almanac.year.energy.signs') break; await R.next(500); } }],
  ['compat.reveal', async () => { await R.go('app-today', 500); await R.page.evaluate(() => window.__seedCompat({ year: 1991, month: 6, day: 30, hour: 20 })); await sleep(900); await R.go('app-compat', 900); if (await R.count('.cmp-door .cmp-person')) await R.click('.cmp-door .cmp-person', 0, 900); }],
  ['profile.chart', async () => { await R.go('app-pillars', 1200); }],
];
// In the page: the checker's own finder of a census path, with the box and the text of what it finds.
const find = (sel) => {
  if (!sel || sel.startsWith('(from code)')) return { n: -1 };
  const V = window.__qa.V; let css; let font = null;
  if (/[[\]]/.test(sel)) css = sel.replace(/ > /g, ' ');
  else { const steps = sel.split(/\s*>\s*|\s+/).filter(Boolean).map((s) => s.replace(/::[a-z-]+$/, '')); css = steps.map((st, i) => { const m = st.match(/^([a-z0-9]+)~(\d+)\/(\d+)/i); if (m) { if (i === steps.length - 1) font = [Number(m[2]), m[3]]; return m[1]; } const [tag, ...cl] = st.split('.'); return tag + cl.map((c) => (/[{#]/.test(c) ? (c.split(/[{#]/)[0].length >= 2 ? `[class*="${c.split(/[{#]/)[0]}"]` : '') : '.' + CSS.escape(c))).join(''); }).join(' '); }
  let els; try { els = [...document.querySelectorAll(css)].filter(V); } catch { return { n: -2 }; }
  if (font) els = els.filter((e) => { const cs = getComputedStyle(e); return Math.round(parseFloat(cs.fontSize)) === font[0] && String(cs.fontWeight) === font[1]; });
  const fr = document.querySelector('.el-frame').getBoundingClientRect();
  return { n: els.length, css, rects: els.slice(0, 12).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }), text: els[0] ? (els[0].matches('input,textarea,select') ? els[0].value || els[0].getAttribute('placeholder') || '' : (els[0].textContent || '').replace(/\s+/g, ' ').trim()).slice(0, 80) : null, tag: els[0] ? els[0].tagName + '.' + (els[0].getAttribute('class') || '') : null, frame: [Math.round(fr.left), Math.round(fr.top), Math.round(fr.width), Math.round(fr.height)] };
};
const res = { taps: [], problems: [] }; let k = 0;
const writtenOf = (v) => (v.type === 'metric' || v.type === 'derived' ? 'worked out in code' : `${v.written ?? 0} of ${v.units ?? 0} ${v.type === 'icon' || v.type === 'image' ? 'made' : 'written'}`);
for (const [want, nav] of PAGES) {
  await R.closeSheets(); await nav(); await sleep(500);
  let t = await R.tab(IDS); const first = t.heads[0] && t.heads[0].id;
  if (first !== want) { res.problems.push(`${want}: the walk stands on ${first || 'no page'}`); if (!first) continue; }
  const pid = first; const page = src.pageById[pid];
  // which rows: one the checker finds on the page, one of another type, and where one exists a row the checker does not find
  const shown = t.rows.filter((r) => r.key.startsWith(pid + '#')).map((r) => Number(r.key.split('#')[1]));
  const found = {}; for (const fi of shown) found[fi] = (await R.page.evaluate(find, page.fields[fi].sel || null)).n;
  const yes = shown.filter((fi) => found[fi] > 0); const no = shown.filter((fi) => found[fi] === 0);
  const picks = []; if (yes.length) picks.push(yes[0]);
  const other = yes.find((fi) => page.fields[fi].type !== page.fields[picks[0]].type && fi !== picks[0]); if (other != null) picks.push(other); else if (yes[1] != null) picks.push(yes[yes.length - 1]);
  if (no.length && res.taps.filter((x) => x.mine.n === 0).length < 8) picks[picks.length > 1 ? 1 : picks.length] = no[0];
  for (const fi of picks.slice(0, 2)) {
    const f = page.fields[fi]; const key = `${pid}#${fi}`; k++;
    await R.page.evaluate(() => { for (const b of document.querySelectorAll('.devbar-hl')) b.remove(); });
    await R.page.locator(`[data-devbar="panel"] [data-schema-row="${key}"] > button`).click();
    await sleep(120);
    const boxes = await R.page.evaluate(() => [...document.querySelectorAll('.devbar-hl')].map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }));
    const m = await R.page.evaluate(find, f.sel || null);
    const row = await R.page.evaluate((key2) => { const T = window.__qa.T; const r = document.querySelector(`[data-devbar="panel"] [data-schema-row="${key2}"]`); const det = r.querySelector(':scope > div'); if (!det) return null; const vars = [...det.querySelectorAll(':scope > div')].filter((d) => d.querySelector(':scope > div[style*="grid"]')).map((d) => { const kv = {}; for (const g of d.querySelectorAll(':scope > div[style*="grid"]')) kv[T(g.children[0])] = T(g.children[1]); const head = d.children[0] && d.children[0].style.display !== 'grid' ? T(d.children[0]) : null; return { head, kv }; }); return { now: T(det.children[0]), vars, last: T(det.lastElementChild), n: det.children.length }; }, key);
    await R.page.screenshot({ path: `shots/tap-${String(k).padStart(2, '0')}.png` });
    const d = [];
    // the outline against the checker's own finding
    if (m.n > 0) {
      if (boxes.length !== Math.min(m.n, 12)) d.push(`outline boxes ${boxes.length} for ${m.n} elements`);
      const near = (b, r) => Math.abs(b[0] - (r[0] - 3)) <= 2 && Math.abs(b[1] - (r[1] - 3)) <= 2 && Math.abs(b[2] - (r[2] + 6)) <= 2 && Math.abs(b[3] - (r[3] + 6)) <= 2;
      if (boxes[0] && !near(boxes[0], m.rects[0])) d.push(`the outline ${boxes[0]} is not on the element ${m.rects[0]}`);
      const [fx, fy, fw, fh] = m.frame; const [bx, by, bw, bh] = boxes[0] || [0, 0, 0, 0];
      if (boxes[0] && (bx + bw < fx || bx > fx + fw || by + bh < fy || by > fy + fh)) d.push(`the outline ${boxes[0]} is outside the phone frame ${m.frame}`);
      if (!row || !/^On the page now/.test(row.now)) d.push(`the row says "${row && row.now}" and the element is there`);
      else { const shownText = row.now.replace(/^On the page now( \(\d+ places\))?: /, ''); if (shownText !== (m.text || '') && !(m.text === '' && /no text|a drawing|picture|\.png|\.jpg|\.webp/.test(shownText)) && !(shownText && m.text && (m.text.startsWith(shownText) || shownText.startsWith(m.text)))) d.push(`"on the page now" reads "${shownText}", the element reads "${m.text}"`); }
    } else {
      if (boxes.length) d.push(`an outline is drawn (${boxes.length}) and the checker finds no element`);
      if (row && /^On the page now/.test(row.now)) d.push(`the row says "${row.now}" and the checker finds no element`);
      if (row && !/not on screen/.test(row.now)) d.push(`the row says "${row.now}"`);
    }
    // the numbers of the opened row against variables.json
    if (!row) d.push('the row did not open'); else {
      if (row.vars.length !== f.vars.length) d.push(`${row.vars.length} variables opened for ${f.vars.length}`);
      f.vars.forEach((b, bi) => { const v = src.vars[b.var]; const kv = (row.vars[bi] || {}).kv || {}; const a = src.axes[b.axis];
        const exp = { name: v.name, forms: String(v.forms ?? 1), alternates: String(v.alternates ?? 1), units: `${v.units ?? 'none'}${v.to_write != null && v.to_write !== v.count ? ` (${v.to_write} of ${v.count} members to write)` : ''}`, written: writtenOf(v), status: v.status };
        for (const [kk, vv] of Object.entries(exp)) if ((kv[kk] || '') !== vv) d.push(`${b.var} ${kk}: tab "${kv[kk]}" source "${vv}"`);
        const axisExp = b.axis === 'NONE' ? 'no axis: a number or a date of this chart, never written' : `${a.display || a.id} × ${b.count} ${a.name}${b.per || v.per ? `. Written again for each year sign (${b.per || v.per})` : ''}`;
        if ((kv.axis || '') !== axisExp) d.push(`${b.var} axis: tab "${kv.axis}" source "${axisExp}"`);
        const srcPath = v.source && (v.source.path || v.source.file || v.source.fn || ''); if (srcPath && !(kv.source || '').includes(String(srcPath).slice(0, 20))) d.push(`${b.var} source: tab "${(kv.source || '').slice(0, 70)}" source ${JSON.stringify(v.source).slice(0, 90)}`);
        if (f.vars.length > 1 && row.vars[bi] && row.vars[bi].head !== b.var) d.push(`variable head "${row.vars[bi].head}" for ${b.var}`);
      });
      if (f.sel && row.last !== f.sel) d.push(`sel shown "${(row.last || '').slice(0, 60)}"`);
    }
    res.taps.push({ k, page: pid, fi, field: f.field, type: f.type, sel: f.sel, mine: { n: m.n, rect: m.rects && m.rects[0], text: m.text, tag: m.tag }, boxes: boxes.slice(0, 3), nBoxes: boxes.length, now: row && row.now, d });
    for (const x of d) res.problems.push(`tap ${k} ${pid} "${f.field}": ${x}`);
    // close the row again
    await R.page.locator(`[data-devbar="panel"] [data-schema-row="${key}"] > button`).click(); await sleep(80);
  }
}
res.errs = R.errs;
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log(`taps ${res.taps.length} on ${new Set(res.taps.map((t) => t.page)).size} pages. found by the checker ${res.taps.filter((t) => t.mine.n > 0).length}, not found ${res.taps.filter((t) => t.mine.n === 0).length}. taps with a difference ${res.taps.filter((t) => t.d.length).length}. errors ${R.errs.length}`);
for (const p of res.problems.slice(0, 40)) console.log('  ' + p.slice(0, 300));
await R.close(); await closeAll();
