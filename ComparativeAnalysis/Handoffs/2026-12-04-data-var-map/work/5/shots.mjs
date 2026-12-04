// Phase 5: six screenshots of the open Schema tab, 390x844 at deviceScaleFactor 2 (the panel's column, cut from a 1280 wide window).
// usage: node shots.mjs [port=5199] [only=name,name]
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.argv[2] || '5199'; const ONLY = process.argv[3] ? process.argv[3].split(',') : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
const page = await ctx.newPage(); const errs = [];
page.on('pageerror', (e) => errs.push(String(e).slice(0, 300))); page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); });
await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' });
await page.waitForFunction(() => !!window.__seedBirth);
await page.evaluate(() => { window.__seedBirth({ year: 1995, month: 4, day: 29, hour: 18 }); window.__setTier('advisor'); }); await sleep(500);
const bar = page.locator('[data-devbar="panel"]');
const go = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jr = async (...a) => { await go('app-reading', 800); await page.waitForFunction(() => typeof window.__journeyGo === 'function'); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1100); };
const next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && !e.closest('.jscreen:not(.active)')); if (!x) return false; x.click(); return true; });
const tab = async (name) => { await bar.locator('button', { hasText: new RegExp('^' + name) }).first().click(); await sleep(500); };
const shot = async (name, full = false) => {
  if (ONLY && !ONLY.includes(name)) return;
  await sleep(500);
  const r = await bar.boundingBox();
  await page.screenshot({ path: path.join(HERE, 'shots', name + '.png'), clip: { x: Math.round(r.x - (390 - r.width) / 2), y: 0, width: 390, height: 844 } });
  if (full) await page.screenshot({ path: path.join(HERE, 'shots', name + '.wide.png') });
  console.log('shot', name, 'panel', Math.round(r.width), 'x', Math.round(r.height));
};
const want = (n) => !ONLY || ONLY.includes(n);
await go('app-reading', 1200); await tab('Schema'); await sleep(1200);
if (want('1-catalogue')) { await jr('catalogue'); await shot('1-catalogue'); }
if (want('2-function-measures')) {
  await jr('elsec', 'fire', 'fn'); for (let k = 0; k < 6; k++) { if (await page.evaluate(() => [...document.querySelectorAll('section.fnp-measures')].some((e) => !e.closest('[data-lf-off]') && e.getBoundingClientRect().width > 1))) break; await next(); await sleep(500); }
  await sleep(600); await bar.locator('[data-schema-row] > button').nth(2).click(); await sleep(400); await shot('2-function-measures', true);
}
if (want('3-almanac-day')) { await go('app-today', 800); await go('app-day', 1300); await shot('3-almanac-day'); }
if (want('4-year-reading')) {
  await go('app-today', 700); await go('app-year', 1200); await page.evaluate(() => document.querySelector('.yc-tile-energy')?.click()); await sleep(1100);
  for (let k = 0; k < 3; k++) { await next(); await sleep(500); }
  await shot('4-year-reading', true);
}
if (want('5-axes')) { await tab('Axes'); await bar.locator('input[type="search"]').fill('measure'); await sleep(300); await bar.locator('button[aria-expanded]', { hasText: /^FUNCTION_MEASURE × 15/ }).first().click().catch(() => {}); await sleep(300); await bar.evaluate((e) => { e.scrollTop = 0; }); await shot('5-axes'); }
if (want('6-flags')) { await tab('Flags'); await sleep(300); const rows = bar.locator('button[aria-expanded]', { hasText: /×/ }); await rows.nth(1).click().catch(() => {}); await sleep(200); await bar.evaluate((e) => { e.scrollTop = 0; }); await shot('6-flags'); }
console.log('errs', errs);
await b.close();
