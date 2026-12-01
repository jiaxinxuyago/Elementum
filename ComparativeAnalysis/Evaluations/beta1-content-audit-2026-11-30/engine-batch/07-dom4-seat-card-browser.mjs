// DOM-4 browser check: opens each seat card of the golden chart's Water and Wood energies (advisor tier, dev server on 5179)
// and lists the labels the card prints. A seat that rules Health must show no 'The body.' label.
//   node 07-dom4-seat-card-browser.mjs [out.png]
import path from 'node:path';
import { APP } from './_lib.mjs';
const { chromium } = await import(path.join(APP, '../node_modules/playwright/index.mjs'));
const out = process.argv[2];
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto('http://localhost:5179/', { waitUntil: 'networkidle' });
await p.waitForFunction(() => !!window.__seedBirth, null, { timeout: 15000 });
await p.evaluate(() => { try { localStorage.setItem('x', '1'); } catch {} window.__seedBirth({ year: 1995, month: 4, day: 29, hour: 18 }); });
await p.waitForTimeout(1500);
await p.evaluate(() => window.__setTier('advisor'));
await p.evaluate(() => window.__goto('app-reading'));
await p.waitForFunction(() => window.__journeyGo?.route === 'reading', null, { timeout: 15000 });
await p.waitForTimeout(800);
for (const el of ['water', 'wood']) {
  await p.evaluate((e) => window.__journeyGo('elsec', e, 'dom'), el);
  await p.waitForTimeout(1200);
  const n = Math.min(3, await p.locator('.jscreen[data-screen="elsec"] .elpos-row.acc > .elpos-head').count());
  for (let i = 0; i < n; i++) {
    const h = p.locator('.jscreen[data-screen="elsec"] .elpos-row.acc > .elpos-head').nth(i);
    if ((await h.getAttribute('aria-expanded')) !== 'true') { await h.click(); await p.waitForTimeout(500); }
    const deeper = p.locator('.jscreen[data-screen="elsec"] .elpos-row.open .elpos-deeper').first();
    if (await deeper.count() && /deeper layers/i.test(await deeper.innerText())) { await deeper.click(); await p.waitForTimeout(500); }
    const labels = await p.evaluate(() => [...document.querySelectorAll('.jscreen[data-screen="elsec"] .elpos-row.open .elpos-domread b')].map((x) => x.textContent));
    console.log(`${el} · ${(await h.innerText()).replace(/\n/g, ' ')} · card labels: ${labels.join(' ') || '(none: locked or closed)'}`);
    if (el === 'water' && i === 0 && out) { await p.locator('.jscreen[data-screen="elsec"] .elpos-row.open .elpos-domread').last().scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await p.screenshot({ path: out }); }
  }
}
await b.close();
