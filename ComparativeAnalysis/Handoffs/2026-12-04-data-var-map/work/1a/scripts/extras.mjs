// 1A extras: pages with no reader door that a hook still shows, and the self-check (screenshots, and the browser's own visible text against the collected text).
// usage: node extras.mjs <chart> <tier> <outfile.jsonl> <shots dir>
import { open, CHARTS, sleep, fs } from './lib.mjs';
const [chartName, tier, out, shots] = process.argv.slice(2); fs.mkdirSync(shots, { recursive: true });
const S = await open({}); await S.fresh(); await S.seed(CHARTS[chartName], tier);
const W = fs.createWriteStream(out); const run = { chart: chartName, tier, date: 'today' }; const notes = []; const check = [];
const write = (rec) => W.write(JSON.stringify(rec) + '\n');
const jr = async (...a) => { await S.go('app-reading', 800); await S.page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); await S.page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1100); };
// 1. the returning Seeker welcome (plays after a purchase; the dev hook plays it)
try {
  await S.go('app-reading', 900); await S.page.evaluate(() => { window.__fcOld = new WeakSet(document.body.querySelectorAll('*')); window.__welcomeSeeker && window.__welcomeSeeker(); }); await sleep(1500);
  const cls = await S.page.evaluate(() => { const V = window.__fc.vis; const news = [...document.body.querySelectorAll('*')].filter((e) => !window.__fcOld.has(e) && V(e)); const roots = news.filter((e) => window.__fcOld.has(e.parentElement)); let best = null; for (const r of roots) { const b = r.getBoundingClientRect(); if (!best || b.width * b.height > best.a) best = { e: r, a: b.width * b.height }; } if (!best) return null; best.e.setAttribute('data-fc-scope', '1'); return (best.e.getAttribute('class') || best.e.tagName) + ' :: ' + best.e.textContent.replace(/\s+/g, ' ').slice(0, 120); });
  if (cls) { const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'upgrade.welcome', run, sub: '', sig: { ov: cls }, items }); await S.shot(`${shots}/x-welcome-${tier}.png`); notes.push('welcome overlay: ' + cls); } else notes.push('welcome overlay: nothing new shown');
  await sleep(4000); await S.esc(); await S.page.mouse.click(195, 420).catch(() => {}); await sleep(800);
} catch (e) { notes.push('welcome failed ' + String(e).slice(0, 100)); }
// 2. the energy's domains section: drawn by the journey stage, but does the new design have a door to it?
try {
  for (const el of ['fire', 'earth']) { await jr('elsec', el, 'dom'); const st = await S.page.evaluate(() => ({ scr: window.__journeyScreen, n: document.querySelectorAll('.jscreen.active .elpos-head').length, t: (document.querySelector('.jscreen.active .el-back') || {}).textContent })); notes.push(`elsec dom ${el}: ${JSON.stringify(st)}`); if (st.scr === 'elsec' && st.n) { const items = await S.collect(null); write({ id: 'legacy.energy.domains', run, sub: el, sig: null, items }); } }
} catch (e) { notes.push('elsec dom failed ' + String(e).slice(0, 100)); }
// 3. the self-check on 12 pages: a screenshot, and every line of the browser's visible text looked up in the collected text
const alm = async (r, tile) => { await S.go('app-today', 800); await S.go(r, 1000); if (tile) await S.click(tile, 0, 900); };
const P12 = [
  ['reading.catalogue', async () => { await jr('catalogue'); }, null],
  ['reading.sheet', async () => { await jr('sheet', 'fire'); await sleep(500); }, '.mg-sheet'],
  ['reading.energy', async () => { await jr('element', 'wood'); }, null],
  ['reading.energy.fn.measures', async () => { await jr('elsec', 'wood', 'fn'); await S.rewind(); for (let i = 0; i < 3; i++) { await S.next(); await sleep(350); } }, null],
  ['reading.dm.run', async () => { await jr('run'); await S.rewind(); await S.next(); await sleep(300); await S.next(); await sleep(400); }, null],
  ['guidance.hub', async () => { await S.go('app-today', 400); await S.go('app-guidance', 1300); }, null],
  ['guidance.domain.open', async () => { await jr('domain', 'Career'); await S.rewind(); }, null],
  ['guidance.blueprint.structure', async () => { await jr('blueprint'); await S.rewind(); await S.next(); await sleep(400); }, null],
  ['almanac.hub', async () => { await S.go('app-reading', 400); await S.go('app-today', 1300); }, null],
  ['almanac.day.cond.measures', async () => { await alm('app-day', '.adb-tile-cond'); await S.rewind(); await S.next(); await sleep(400); }, null],
  ['almanac.year', async () => { await alm('app-year'); }, null],
  ['compat.reveal', async () => { await S.go('app-today', 400); await S.page.evaluate((x) => window.__seedCompat(x), { year: 1995, month: 5, day: 5, hour: 12 }); await sleep(900); await S.go('app-compat', 1000); if (await S.count('.cmp-door .cmp-person')) await S.click('.cmp-door .cmp-person', 0, 900); }, null],
  ['compat.meas.measure', async () => { await S.click('.cmp .cmp-tile-meas', 0, 900); await S.rewind(); await S.next(); await sleep(400); }, null],
  ['profile', async () => { await S.go('app-today', 400); await S.go('app-profile', 1200); }, null],
  ['profile.chart', async () => { await S.go('app-pillars', 1200); }, null],
  ['codex.hub', async () => { await S.go('app-today', 300); await S.go('app-codex', 1200); }, null],
];
for (const [pid, reach, scope] of P12) {
  try {
    await reach(); const items = await S.collect(scope); await S.shot(`${shots}/${pid}-${tier}.png`);
    const r = await S.page.evaluate(([sc, texts]) => {
      const V = window.__fc.vis; const root = (sc && document.querySelector(sc)) || document.body; const norm = (s) => s.replace(/\s+/g, ' ').trim();
      const clone = []; const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) { const p = n.parentElement; if (!p || !n.nodeValue.trim() || p.closest('script,style,title,desc,defs,symbol,nav.tabbar')) continue; if (!V(p)) continue; clone.push(norm(n.nodeValue)); }
      const hay = texts.map(norm).join(' \u0001 '); const miss = clone.filter((t) => t.length > 1 && !hay.includes(t));
      const imgs = [...root.querySelectorAll('img')].filter(V).length; const svgs = [...root.querySelectorAll('svg')].filter((e) => !e.ownerSVGElement && V(e) && !e.closest('nav.tabbar')).length;
      const bgs = [...root.querySelectorAll('*')].filter((e) => V(e) && /url\(/.test(getComputedStyle(e).backgroundImage)).length;
      return { textNodes: clone.length, miss, imgs, svgs, bgs };
    }, [scope, items.filter((i) => i.k === 't').map((i) => i.t)]);
    const got = { img: items.filter((i) => i.k === 'g' && i.via === 'img').length, svg: items.filter((i) => i.k === 'i' && !i.p.startsWith('nav.tabbar')).length, bg: new Set(items.filter((i) => i.k === 'g' && i.via === 'bg').map((i) => i.p + i.b.join())).size };
    check.push({ pid, tier, textNodes: r.textNodes, missingText: r.miss.slice(0, 8), domImgs: r.imgs, gotImgs: got.img, domSvgs: r.svgs, gotSvgs: got.svg, domBgs: r.bgs, gotBgs: got.bg, items: items.length });
  } catch (e) { check.push({ pid, tier, error: String(e).slice(0, 140) }); }
}
W.end(); await new Promise((r) => W.on('finish', r));
fs.writeFileSync(out.replace(/\.jsonl$/, '.log.json'), JSON.stringify({ run, parts: 'extras', snaps: 0, log: notes, missed: [], errs: S.errs, doors: [], check }));
console.log('extras', chartName, tier, 'notes', notes.length, 'errs', S.errs.length); for (const n of notes) console.log(' ', n.slice(0, 200)); for (const c of check) console.log(' ', JSON.stringify(c).slice(0, 260));
await S.close();
