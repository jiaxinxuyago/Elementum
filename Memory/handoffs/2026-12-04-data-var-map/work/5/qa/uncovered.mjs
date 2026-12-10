// Phase 5 buddy check, check 2: on each card of a reader, is there text on the card that no row of the tab accounts for?
// A text is accounted for when it sits inside an element that the path of some field of the pages the tab names finds
// (the checker's own reader of the path), or when it is one of those pages' interface labels.
// usage: node uncovered.mjs <chart> <tier> <height> <out.json>
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart, tier, h, out] = process.argv.slice(2); const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart, tier, h: Number(h) }); await R.load(); const rows = [];
const probe = ({ sels, labels }) => {
  const V = window.__qa.V; const frame = document.querySelector('.el-frame'); const fr = frame.getBoundingClientRect(); const hit = new Set();
  for (const sel of sels) { if (!sel || sel.startsWith('(from code)')) continue; let css; let font = null;
    if (/[[\]]/.test(sel)) css = sel.replace(/ > /g, ' '); else { const steps = sel.split(/\s*>\s*|\s+/).filter(Boolean).map((s) => s.replace(/::[a-z-]+$/, '')); css = steps.map((st, i) => { const m = st.match(/^([a-z0-9]+)~(\d+)\/(\d+)/i); if (m) { if (i === steps.length - 1) font = [Number(m[2]), m[3]]; return m[1]; } const [tag, ...cl] = st.split('.'); return tag + cl.map((c) => (/[{#]/.test(c) ? (c.split(/[{#]/)[0].length >= 2 ? `[class*="${c.split(/[{#]/)[0]}"]` : '') : '.' + CSS.escape(c))).join(''); }).join(' '); }
    let els; try { els = [...document.querySelectorAll(css)].filter(V); } catch { continue; }
    if (font) els = els.filter((e) => { const cs = getComputedStyle(e); return Math.round(parseFloat(cs.fontSize)) === font[0] && String(cs.fontWeight) === font[1]; });
    for (const e of els) hit.add(e); }
  const lab = labels.map((l) => l.toLowerCase().replace(/\s+/g, ' ').trim()).filter((l) => l.length > 1);
  const outp = []; const w = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t.length < 3 || !/[A-Za-z一-鿿]/.test(t)) continue; const e = n.parentElement; if (!V(e) || e.closest('nav.tabbar, .status2, .lf-meta, .lf-next, .lf-nav')) continue; const r = e.getBoundingClientRect(); if (r.bottom < fr.top || r.top > fr.bottom || r.right < fr.left || r.left > fr.right) continue;
    let cov = false; for (let p = e; p && p !== frame; p = p.parentElement) if (hit.has(p)) { cov = true; break; }
    if (cov) continue; const tl = t.toLowerCase(); if (lab.some((l) => l === tl || l.includes(tl) || (tl.includes(l) && l.length > 5))) continue;
    outp.push({ t: t.slice(0, 70), el: e.tagName.toLowerCase() + '.' + (e.getAttribute('class') || '').split(/\s+/).slice(0, 2).join('.') + ' < ' + (e.parentElement.getAttribute('class') || '').split(/\s+/).slice(0, 2).join('.') }); }
  return outp;
};
const one = async (label) => {
  const t = await R.tab(IDS); const ids = t.heads.map((x) => x.id); const fp = await R.fp();
  const sels = ids.flatMap((id) => src.pageById[id].fields.map((f) => f.sel)); const labels = ids.flatMap((id) => ((src.pageById[id].fixed || {}).labels || []));
  const un = await R.page.evaluate(probe, { sels, labels }); rows.push({ label, prog: fp.prog, ids, un });
};
const cards = async (label) => { await R.rewind(); if ((await R.fp()).leaf == null) return; await sleep(400); await one(`${label} 1`); for (let k = 2; k < 60; k++) { if (!(await R.count('button[aria-label="Next card"]:not([disabled])'))) break; const b = (await R.fp()).prog; await R.next(650); if ((await R.fp()).prog === b) break; await one(`${label} ${k}`); } };
const alm = async (route, tile) => { await R.go('app-today', 700); await R.go(route, 950); await R.click(tile, 0, 950); };
await R.jr(['chapters']); await cards('chapters'); await R.jr(['chapters']); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await cards('chapters in full');
for (const d of ['Career', 'Love', 'Family']) { await R.jr(['domain', d]); await cards(`domain ${d}`); }
await R.jr(['stars']); await cards('stars'); await R.jr(['blueprint']); await cards('blueprint');
for (const [l, r, tl] of [['day sits', 'app-day', '.adb-tile-sits'], ['day cond', 'app-day', '.adb-tile-cond'], ['month sits', 'app-month', '.adb-tile-sits'], ['month lands', 'app-month', '.amb-tile-lands'], ['year energy', 'app-year', '.yc-tile-energy'], ['year zodiac', 'app-year', '.yc-tile-zodiac'], ['year measures', 'app-year', '.yc-tile-measures']]) { await alm(r, tl); await cards(l); }
for (const a of [['elsec', 'fire', 'fn'], ['elsec', 'water', 'mech'], ['run']]) { await R.jr(a); await cards(a.join(' ')); }
const by = {}; for (const r of rows) for (const u of r.un) { const k = `${r.ids.join('+') || 'no page'} | ${u.el}`; const o = (by[k] ||= { n: 0, cards: new Set(), ex: u.t }); o.n++; o.cards.add(r.label); }
fs.writeFileSync(out, JSON.stringify({ run: R.name, cards: rows.length, cards_with_text_not_accounted_for: rows.filter((r) => r.un.length).length, by: Object.fromEntries(Object.entries(by).map(([k, v]) => [k, { n: v.n, cards: [...v.cards].slice(0, 6), example: v.ex }])), rows, errs: R.errs }, null, 1));
console.log(`${R.name}: cards ${rows.length}, with text no row accounts for ${rows.filter((r) => r.un.length).length}`);
for (const [k, v] of Object.entries(by).sort((a, b) => b[1].n - a[1].n).slice(0, 40)) console.log(`  ${String(v.n).padStart(3)} ${k} | "${v.ex}" | ${[...v.cards].slice(0, 3).join(', ')}`);
await R.close(); await closeAll();
