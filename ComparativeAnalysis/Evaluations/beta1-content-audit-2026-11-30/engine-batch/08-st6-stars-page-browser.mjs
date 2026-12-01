// ST-6 and P-3 browser check: the Stars page (advisor tier, dev server on 5179). Prints the "Guests on their way"
// cards and the by-year rows as the screen shows them.
//   node 08-st6-stars-page-browser.mjs [out.png] ['<birth json>']
import path from 'node:path';
import { APP } from './_lib.mjs';
const { chromium } = await import(path.join(APP, '../node_modules/playwright/index.mjs'));
const [out, birthJson = '{"year":1977,"month":5,"day":9,"hour":10,"gender":"female"}', screen = 'stars'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto('http://localhost:5179/', { waitUntil: 'networkidle' });
await p.waitForFunction(() => !!window.__seedBirth, null, { timeout: 15000 });
await p.evaluate((bj) => window.__seedBirth(JSON.parse(bj)), birthJson);
await p.waitForTimeout(1500);
await p.evaluate(() => window.__setTier('advisor'));
await p.evaluate(() => window.__goto('app-reading'));
await p.waitForFunction(() => window.__journeyGo?.route === 'reading', null, { timeout: 15000 });
await p.waitForTimeout(800);
await p.evaluate((s) => window.__journeyGo(s), screen);
await p.waitForTimeout(2000);
// the reader pages one card at a time; open it as one page so every card is on screen
const mode = p.locator('.jscreen.active .lf-mode'); if (await mode.count() && /one page/i.test(await mode.first().innerText())) { await mode.first().click(); await p.waitForTimeout(600); }
console.log(`birth ${birthJson} · screen ${screen}`);
if (screen === 'stars') {
  console.log('decade cards:', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.dp-starcard.come')].map((c) => `${c.querySelector('.dp-star')?.textContent} | ${c.querySelector('.dp-seatmeta')?.textContent}`)), null, 1));
  console.log('by-year rows:', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.dp-starcard.come')].length ? [...([...document.querySelectorAll('.cardstock.dp-seats')].filter((e) => e.getClientRects().length).pop()?.querySelectorAll('.dp-seat') || [])].map((r) => `${r.querySelector('.dp-seatname')?.textContent} | ${r.querySelector('.dp-seatmeta')?.textContent}`) : []), null, 1));
  await p.evaluate(() => [...document.querySelectorAll('.cardstock.dp-seats')].filter((e) => e.getClientRects().length).pop()?.scrollIntoView({ block: 'start' }));
} else {
  console.log((await p.evaluate(() => document.querySelector('.jscreen.active')?.innerText || document.body.innerText)).slice(0, 6000));
}
await p.waitForTimeout(400);
if (out) await p.screenshot({ path: out });
await b.close();
