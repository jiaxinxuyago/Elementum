import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'fs';
const [port, out, shotDir] = process.argv.slice(2);
if (shotDir) fs.mkdirSync(shotDir, { recursive: true });
const CH = process.env.CH ? JSON.parse(process.env.CH) : [[1987,3,12,7],[1972,11,2,22],[2001,7,19,13],[1995,5,13,16],[1963,9,8,3],[1979,1,25,11],[1990,6,30,19],[1958,12,1,9],[2004,2,14,15],[1983,10,6,1],[1969,4,21,17],[1998,8,8,8]];
const TIERS = (process.env.TIERS || 'free,advisor').split(',');
const base = { hourWindow: null, hourUnknown: false, location: 'Beijing', gender: 'male', polarity: null, notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const res = [];
// a mark: its side, size, the text right after it, and where it sits against its line
const MARKFN = `(root) => [...root.querySelectorAll('svg.taichi')].map((s) => {
  const r = s.getBoundingClientRect(); const cs = getComputedStyle(s); const par = s.parentElement; const blk = s.closest('p, h2, span.dmp-elline, .dmp-body');
  let nx = s.nextSibling; const after = (nx ? (nx.textContent || '') : '').slice(0, 12);
  const rng = document.createRange(); let tr = null; if (nx && nx.nodeType === 3) { rng.setStart(nx, 0); rng.setEnd(nx, Math.min(1, nx.length)); tr = rng.getBoundingClientRect(); }
  const prevTxt = (() => { const t = blk ? blk.textContent : ''; const idx = blk ? [...blk.querySelectorAll('svg.taichi')].indexOf(s) : -1; return idx; })();
  return { cls: s.getAttribute('class'), w: Math.round(r.width*10)/10, h: Math.round(r.height*10)/10, after, parCls: par.className && par.className.baseVal === undefined ? par.className : par.tagName, blkCls: blk ? (blk.className || blk.tagName) : null, idx: prevTxt,
    gap: tr ? Math.round((tr.left - r.right)*10)/10 : null, dy: tr ? Math.round(((r.top + r.height/2) - (tr.top + tr.height/2))*10)/10 : null, va: cs.verticalAlign, mr: cs.marginRight, disp: cs.display, html: s.outerHTML };
})`;
const walk = async (page, tag) => {
  const rows = [];
  for (let i = 0; i < 16; i++) {
    const r = await page.evaluate((MF) => {
      const mf = eval(MF);
      const s = document.querySelector('.jscreen.active'); const sw = s.querySelector('.scrollwrap');
      const pg = [...s.querySelectorAll('.dmr-page')].find((e) => !e.hasAttribute('data-lf-off'));
      const pr = pg?.getBoundingClientRect(); const foot = s.querySelector('.lf-foot')?.getBoundingClientRect();
      return { screen: s.dataset.screen, cls: (pg?.className || '').replace('paper dmr-page ', ''), h: Math.round(pr?.height || 0), bottom: Math.round(pr?.bottom || 0), footTop: Math.round(foot?.top || 0), over: sw ? sw.scrollHeight - sw.clientHeight : -1, docOver: document.documentElement.scrollHeight - innerHeight, meta: s.querySelector('.lf-meta')?.innerText,
        text: s.innerText, tc: pg ? pg.textContent : '', marks: pg ? mf(pg) : [] };
    }, MARKFN);
    rows.push(r);
    if (shotDir && r.marks.length) { const el = await page.$('.jscreen.active .dmr-page:not([data-lf-off])'); await page.screenshot({ path: `${shotDir}/${tag}_${i}_${r.cls.split(' ')[0]}.png` }); }
    const went = await page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
    if (!went) break; await sleep(450);
  }
  return rows;
};
for (const [y, mo, d, h] of CH) for (const tier of TIERS) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.addInitScript((bd) => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); if (!sessionStorage.getItem('seeded')) { localStorage.setItem('elementum_birthdata_v1', JSON.stringify(bd)); sessionStorage.setItem('seeded', '1'); } } catch {} }, { ...base, year: y, month: mo, day: d, hour: h });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  const open = async () => { await page.goto(`http://localhost:${port}/?n=${Math.random().toString(36).slice(2)}#app-reading`, { waitUntil: 'networkidle' }); await sleep(700); await page.evaluate((t) => window.__setTier(t), tier); await sleep(1500); };
  const tag = `${y}-${mo}-${d}-${h}_${tier}`;
  const r = { chart: `${y}-${mo}-${d} ${h}`, tier };
  await open();
  r.cat = await page.evaluate(() => ({ iddoor: !!document.querySelector('.jscreen.active .v5-iddoor'), cond: document.querySelector('.jscreen.active .role-pill.cond')?.textContent || null, name: document.querySelector('.v5-idnm b')?.textContent }));
  if (r.cat.iddoor) { await page.click('.jscreen.active .v5-iddoor'); await sleep(1500); r.name = await walk(page, tag + '_name'); }
  await open();
  await page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click()); await sleep(1500); r.seal = await walk(page, tag + '_seal');
  await open();
  await page.evaluate(() => window.__journeyGo('daymaster')); await sleep(1800);
  r.dm = { elline: null, overview: null, edge: null };
  for (let i = 0; i < 20; i++) {
    const got = await page.evaluate((MF) => { const mf = eval(MF); const s = document.querySelector('.jscreen.active'); const vis = (e) => e && e.offsetParent !== null && e.getBoundingClientRect().height > 0;
      const el = s.querySelector('.dmp-elline'); const sign = s.querySelector('.dmp-signcard .dmp-body'); const edgeSec = [...s.querySelectorAll('.dmp-sec')].find((x) => /How your edge is built/.test(x.textContent)); const edge = edgeSec?.querySelector('.dmp-body');
      const o = {}; if (vis(el)) o.elline = { t: el.textContent, marks: mf(el) }; if (vis(sign)) o.overview = { t: sign.textContent, marks: mf(sign) }; if (vis(edge)) o.edge = { t: edge.textContent, marks: mf(edge) }; return o; }, MARKFN);
    for (const k of Object.keys(got)) if (!r.dm[k]) { r.dm[k] = got[k]; if (shotDir) await page.screenshot({ path: `${shotDir}/${tag}_old_${k}.png` }); }
    const went = await page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
    if (!went) break; await sleep(450);
  }
  r.errs = errs; res.push(r);
  console.log(r.chart, tier, r.cat.name, r.cat.cond, 'seal pages', (r.seal || []).map((x) => `${x.cls.split(' ')[0]}:${x.marks.length}m${x.over > 0 ? '!+' + x.over : ''}`).join(' '), '| old', r.dm.elline?.marks.length, r.dm.overview?.marks.length, r.dm.edge?.marks.length, errs.length ? 'ERRS' : '');
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
