// Phase 1B: the seats list of an energy (elsec 'dom'), reached by the dev hook only. Text sampler. Read-only.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [design, out] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript((d) => { try { localStorage.setItem('elm.dev.device', 'off'); if (d === 'before') localStorage.setItem('elm.dev.design', 'before'); else localStorage.removeItem('elm.dev.design'); } catch {} }, design);
const page = await ctx.newPage(); await page.goto('http://localhost:5191/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
const T = new Set(); const grab = async () => { const ls = await page.evaluate(() => (document.querySelector('#root') || document.body).innerText.split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.length >= 2)); ls.forEach((l) => T.add(l)); };
const charts = [{ year: 1995, month: 4, day: 29, hour: 18 }, { year: 1990, month: 9, day: 17, hour: 5 }, { year: 1988, month: 2, day: 14, hour: 7 }];
let opened = 0;
for (const c of charts) { await page.evaluate((x) => { window.__seedBirth(x); window.__setTier('advisor'); }, c); await sleep(500); await page.evaluate(() => window.__goto('app-reading')); await sleep(1300);
  for (const el of ['wood', 'fire', 'earth', 'metal', 'water']) { await page.evaluate((e) => window.__journeyGo('elsec', e, 'dom'), el); await sleep(900); await grab();
    const n = await page.evaluate(() => [...document.querySelectorAll('.jscreen.active button')].filter((e) => e.getBoundingClientRect().width > 0).length);
    for (let i = 0; i < Math.min(n, 14); i++) { const t = await page.evaluate((k) => { const v = [...document.querySelectorAll('.jscreen.active button')].filter((e) => e.getBoundingClientRect().width > 0); const e = v[k]; if (!e || /back|close|share|upgrade|unlock/i.test((e.getAttribute('aria-label') || '') + e.className + (e.textContent || '').slice(0, 20))) return null; const scr = document.querySelector('.jscreen.active')?.getAttribute('data-screen'); e.click(); return scr; }, i); await sleep(350); await grab(); const scr = await page.evaluate(() => document.querySelector('.jscreen.active')?.getAttribute('data-screen')); if (scr !== 'elsec') { await page.evaluate((e) => window.__journeyGo('elsec', e, 'dom'), el); await sleep(700); } else if (t) opened++; } } }
const dp2 = await page.evaluate(() => document.documentElement.classList.contains('dp2'));
fs.writeFileSync(out, JSON.stringify({ chart: 'ref,1990,x1', tiers: ['advisor'], design, data: { 'Seats of an energy (dev hook elsec dom)': { dp2: dp2 ? 1 : 0, t: [...T], img: [], use: [] } }, missed: [], errs: [] }));
console.log(design, 'lines', T.size, 'clicks', opened, 'dp2', dp2); await b.close();
