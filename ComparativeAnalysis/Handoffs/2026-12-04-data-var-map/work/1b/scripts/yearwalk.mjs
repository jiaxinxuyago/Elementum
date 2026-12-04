// Phase 1B: the year catalogue's three readings, each tab, by tile class. Text sampler. Read-only.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [out, diag, pick = '', tiersArg = 'seeker,advisor'] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
const page = await ctx.newPage(); await page.goto('http://localhost:5191/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
const T = {}; const grab = async (lab) => { const ls = await page.evaluate(() => (document.querySelector('#root') || document.body).innerText.split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.length >= 2)); const S = (T[lab] ||= new Set()); ls.forEach((l) => S.add(l)); return ls.length; };
const vis = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('.jscreen:not(.active)'); }).length, sel);
const click = (sel, i = 0) => page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('.jscreen:not(.active)') && !e.disabled; }); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]);
const charts = diag === 'diag' ? [{ year: 1995, month: 4, day: 29, hour: 18 }] : [{ year: 1995, month: 4, day: 29, hour: 18 }, { year: 1990, month: 9, day: 17, hour: 5 }, { year: 1995, month: 5, day: 13, hour: 16 }, { year: 1988, month: 2, day: 14, hour: 7 }, { year: 1979, month: 9, day: 3, hour: 22 }, { year: 2001, month: 11, day: 27, hour: 13 }, { year: 1964, month: 6, day: 30, hour: 2 }, { year: 1983, month: 1, day: 9, hour: 11 }];
const log = []; const sel = pick ? pick.split(',').map(Number) : null; const useCharts = sel ? charts.filter((_, i) => sel.includes(i)) : charts;
for (const c of useCharts) for (const tier of (diag === 'diag' ? ['advisor'] : tiersArg.split(','))) {
  await page.evaluate(([x, t]) => { window.__seedBirth(x); window.__setTier(t); }, [c, tier]); await sleep(500);
  const reset = async (route) => { await page.keyboard.press('Escape').catch(() => {}); await page.evaluate(() => window.__goto('app-profile')); await sleep(450); await page.evaluate((r) => window.__goto(r), route); await sleep(950); };
  const read = async (lab) => { let pages = 0; await grab(lab); for (; pages < 40; pages++) { const more = await click('button[aria-label="Next card"]'); if (!more) break; await sleep(400); await grab(lab); }
    const nd = await vis('.lf button:not([aria-label="Next card"]):not([aria-label="Previous card"])'); let doors = 0;
    for (let i = 0; i < Math.min(nd, 5); i++) { const txt = await page.evaluate((k) => { const v = [...document.querySelectorAll('.lf button:not([aria-label="Next card"]):not([aria-label="Previous card"])')].filter((e) => e.getBoundingClientRect().width > 0 && !e.closest('.jscreen:not(.active)')); const e = v[k]; if (!e) return null; const t2 = (e.textContent || '').trim(); if (/unlock|upgrade|open with|read your sign with|codex|decades and years/i.test(t2)) return null; e.click(); return t2.slice(0, 40); }, i); if (txt) { doors++; await sleep(650); await grab(lab); for (let k = 0; k < 20; k++) { const more = await click('button[aria-label="Next card"]'); if (!more) break; await sleep(380); await grab(lab); } } }
    return `pages=${pages} doors=${doors}/${nd}`; };
  await reset('app-year'); const nt = Math.max(1, await vis('[role="tab"]'));
  for (let t = 0; t < nt; t++) for (const tile of ['energy', 'zodiac', 'measures']) {
    await reset('app-year'); if (nt > 1) { await click('[role="tab"]', t); await sleep(650); }
    const ok = await click(`.yc-tile-${tile}`); await sleep(850); log.push(`${c.year} ${tier} year tab${t} ${tile} opened=${ok} ${ok ? await read('Almanac year, a reading') : ''}`);
  }
  for (const [route, lab] of [['app-day', 'Almanac day, a reading'], ['app-month', 'Almanac month, a reading']]) for (const tile of ['sits', 'cond']) {
    await reset(route); const ok = await click(`.adb-tile-${tile}`); await sleep(850); log.push(`${c.year} ${tier} ${route} ${tile} opened=${ok} ${ok ? await read(lab) : ''}`);
  }
  saveNow();
}
function saveNow() { fs.writeFileSync(out, JSON.stringify({ chart: useCharts.map((c) => `${c.year}-${c.month}-${c.day}`).join(','), tiers: tiersArg.split(','), design: 'on', data: Object.fromEntries(Object.entries(T).map(([l, s]) => [l, { dp2: 1, t: [...s], img: [], use: [] }])), missed: log.filter((l) => /opened=false/.test(l)), errs: [] })); }
saveNow();
console.log(log.slice(0, 12).join('\n')); console.log('lines', Object.values(T).reduce((n, s) => n + s.size, 0), 'runs', log.length, 'not opened', log.filter((l) => /opened=false/.test(l)).length); await b.close();
