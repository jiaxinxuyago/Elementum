import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'fs'; import crypto from 'crypto';
const [port, outDir] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
const CHARTS = { a: { year: 1987, month: 3, day: 12, hour: 7 }, c: { year: 1972, month: 11, day: 2, hour: 22 }, d: { year: 2001, month: 7, day: 19, hour: 13 }, bal: { year: 1995, month: 5, day: 13, hour: 16 } };
const TIERS = ['free', 'seeker', 'advisor'];
const base = { hourWindow: null, hourUnknown: false, location: 'Beijing', gender: 'male', polarity: null, notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const res = {};
const snap = async (page, key) => {
  await sleep(2200);
  const txt = await page.evaluate(() => { const a = document.querySelector('.jscreen.active'); return (a ? a.innerText : '') + '\n----\n' + document.body.innerText; });
  const shots = [];
  const sc = await page.evaluate(() => { const els = [...document.querySelectorAll('.jscreen.active .scrollwrap, .scrollwrap, main, .screen')].filter((e) => e.scrollHeight > e.clientHeight + 4); const e = els[0]; return e ? Math.ceil(e.scrollHeight / e.clientHeight) : 1; });
  for (let i = 0; i < Math.min(sc, 14); i++) {
    await page.evaluate((i) => { const els = [...document.querySelectorAll('.jscreen.active .scrollwrap, .scrollwrap, main, .screen')].filter((e) => e.scrollHeight > e.clientHeight + 4); const e = els[0]; if (e) e.scrollTop = i * e.clientHeight; }, i);
    await sleep(500);
    const buf = await page.screenshot(); const h = crypto.createHash('md5').update(buf).digest('hex');
    fs.writeFileSync(`${outDir}/${key}_${i}.png`, buf); shots.push(h);
  }
  res[key] = { txt, shots };
};
for (const [cn, c] of Object.entries(CHARTS)) for (const tier of TIERS) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.addInitScript((bd) => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.setItem('elm.dev.design', 'before'); if (!sessionStorage.getItem('seeded')) { localStorage.setItem('elementum_birthdata_v1', JSON.stringify(bd)); sessionStorage.setItem('seeded', '1'); } } catch {} }, { ...base, ...c });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
  const k = `${cn}-${tier}`;
  const open = async (hash) => { await page.goto(`http://localhost:${port}/?n=${Math.random().toString(36).slice(2)}#${hash}`, { waitUntil: "networkidle" }); await sleep(800); await page.evaluate((t) => window.__setTier && window.__setTier(t), tier); await sleep(1200); };
  await open('app-reading'); await snap(page, `${k}-catalogue`);
  res[`${k}-meta`] = await page.evaluate(() => ({ chip: document.querySelectorAll('.ty-chip.door').length, iddoor: document.querySelectorAll('.v5-iddoor').length, seal: document.querySelectorAll('.center-seal').length, setTier: typeof window.__setTier, jg: typeof window.__journeyGo }));
  const chip = await page.$('.ty-chip.door'); if (chip) { await chip.click(); await sleep(1500); { const m = await page.$('.jscreen.active .lf-mode'); if (m) await m.click(); } await snap(page, `${k}-daymaster`); }
  await open('app-reading'); const seal = await page.$('.center-seal'); if (seal) { await seal.click(); await sleep(1500); { const m = await page.$('.jscreen.active .lf-mode'); if (m) await m.click(); } await snap(page, `${k}-seal`); }
  if (tier === 'advisor' || cn === 'a') for (const r of ['app-day', 'app-year', 'app-guidance', 'app-pillars', 'app-profile', 'app-compat']) { await open(r); await snap(page, `${k}-${r}`); }
  res[`${k}-errs`] = errs;
  await ctx.close();
}
fs.writeFileSync(`${outDir}/res.json`, JSON.stringify(res, null, 1));
await b.close();
