import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'fs';
const [port, out, H] = process.argv.slice(2); const height = Number(H || 844);
const CH = process.env.CH ? JSON.parse(process.env.CH) : [[1987,3,12,7],[1972,11,2,22],[2001,7,19,13],[1995,5,13,16],[1963,9,8,3],[1979,1,25,11],[1990,6,30,19],[1958,12,1,9],[2004,2,14,15],[1983,10,6,1],[1969,4,21,17],[1998,8,8,8],[1976,2,29,23],[1966,7,4,5]];
const TIERS = (process.env.TIERS || 'free,advisor').split(',');
const base = { hourWindow: null, hourUnknown: false, location: 'Beijing', gender: 'male', polarity: null, notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const res = [];
const leaves = (root) => [...root.querySelectorAll('p, h2, li, dt, dd, span.paper-ey, .dmp-lit, .dmp-ya, .dmp-name, .mg-lab, button.mg-link, .dmr-chip, small, b, em')].map((e) => ({ cls: e.className || e.tagName, t: e.textContent.trim() }));
const walk = async (page) => {
  const rows = [];
  for (let i = 0; i < 16; i++) {
    const r = await page.evaluate(() => {
      const s = document.querySelector('.jscreen.active'); const sw = s.querySelector('.scrollwrap');
      const pg = [...s.querySelectorAll('.dmr-page')].find((e) => !e.hasAttribute('data-lf-off'));
      const L = pg ? [...pg.querySelectorAll('p, h2, li, dt, dd, span.paper-ey, button.mg-link, .dmr-chip, b')].map((e) => ({ cls: (e.className || e.tagName) + '', t: e.textContent.trim() })) : [];
      const pr = pg?.getBoundingClientRect(); const foot = s.querySelector('.lf-foot')?.getBoundingClientRect();
      return { screen: s.dataset.screen, cls: (pg?.className || '').replace('paper dmr-page ', ''), h: Math.round(pr?.height || 0), bottom: Math.round(pr?.bottom || 0), footTop: Math.round(foot?.top || 0), over: sw ? sw.scrollHeight - sw.clientHeight : -1, next: !!s.querySelector('.lf-next'), meta: s.querySelector('.lf-meta')?.innerText, L };
    });
    rows.push(r);
    const went = await page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
    if (!went) break; await sleep(450);
  }
  return rows;
};
for (const [y, mo, d, h] of CH) for (const tier of TIERS) {
  const ctx = await b.newContext({ viewport: { width: 390, height }, reducedMotion: 'reduce' });
  await ctx.addInitScript((bd) => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); if (!sessionStorage.getItem('seeded')) { localStorage.setItem('elementum_birthdata_v1', JSON.stringify(bd)); sessionStorage.setItem('seeded', '1'); } } catch {} }, { ...base, year: y, month: mo, day: d, hour: h });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  const open = async () => { await page.goto(`http://localhost:${port}/?n=${Math.random().toString(36).slice(2)}#app-reading`, { waitUntil: 'networkidle' }); await sleep(700); await page.evaluate((t) => window.__setTier(t), tier); await sleep(1500); };
  const r = { chart: `${y}-${mo}-${d} ${h}`, tier };
  await open();
  r.cat = await page.evaluate(() => ({ iddoor: !!document.querySelector('.jscreen.active .v5-iddoor'), chipdoor: document.querySelectorAll('.ty-chip.door').length, cond: document.querySelector('.jscreen.active .role-pill.cond')?.textContent || null, name: document.querySelector('.v5-idnm b')?.textContent }));
  if (r.cat.iddoor) { await page.click('.jscreen.active .v5-iddoor'); await sleep(1500); r.name = await walk(page); }
  await open();
  await page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click()); await sleep(1500); r.seal = await walk(page);
  await open();
  await page.evaluate(() => window.__journeyGo('daymaster')); await sleep(1500);
  r.dm = await page.evaluate(() => { const s = document.querySelector('.jscreen.active'); return { screen: s.dataset.screen, secs: [...s.querySelectorAll('.dmp-sec')].map((sec) => ({ cls: sec.className, L: [...sec.querySelectorAll('p, h2, li, span.dmp-lit, span.mg-lab, span.dmp-fd, button.mg-link, span.dmp-ya, b')].map((e) => ({ cls: (e.className || e.tagName) + '', t: e.textContent.trim() })) })) }; });
  r.errs = errs; res.push(r);
  console.log(r.chart, tier, r.cat.name, 'name->', r.name?.[0]?.screen, 'seal->', r.seal?.[0]?.screen, 'pages', (r.name || []).map((x) => `${x.cls}:${x.h}${x.over > 0 ? '!+' + x.over : ''}`).join(' '), errs.length ? 'ERRS' : '');
  await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
