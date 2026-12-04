import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const date of ['', '2027-02-20T10:00:00', '2026-01-15T10:00:00']) for (const tier of ['free', 'seeker', 'advisor']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  if (date) await ctx.clock.setFixedTime(new Date(date));
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
  const page = await ctx.newPage(); const warns = []; page.on('console', (m) => { if (/\[year\]/.test(m.text())) warns.push(m.text().slice(0, 140)); });
  await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
  await page.evaluate(([t]) => { window.__seedBirth({ year: 1995, month: 4, day: 29, hour: 18 }); window.__setTier(t); }, [tier]); await sleep(500);
  await page.evaluate(() => window.__goto('app-today')); await sleep(700); await page.evaluate(() => window.__goto('app-year')); await sleep(1200);
  const out = [];
  for (const k of [1, 0, 2]) {
    const st = await page.evaluate((kk) => { const b = [...document.querySelectorAll('.yr-switch button')]; const lab = b.map((x) => x.textContent.trim().slice(0, 28) + (x.className ? '[' + x.className + ']' : '')); if (b[kk] && kk !== 1) b[kk].click(); return lab; }, k); await sleep(900);
    const s = await page.evaluate(() => { const m = document.querySelector('main'); const modal = !![...document.querySelectorAll('[role="dialog"]')].find((e) => e.getClientRects().length); return { main: m?.className, tiles: document.querySelectorAll('.yc-tile').length, mantra: !!document.querySelector('.yr-mantra'), h1: document.querySelector('h1')?.textContent.slice(0, 40), modal }; });
    out.push({ k, st: k === 1 ? st : undefined, ...s }); await page.keyboard.press('Escape'); await sleep(200);
  }
  console.log(date || 'today', tier, JSON.stringify(out), warns.slice(0, 2));
  await ctx.close();
}
await browser.close();
