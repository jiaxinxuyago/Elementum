// DM-1 step 1 browser check: the energy page's "What it means now" box (dev server on 5179).
// Prints, for one birth and energy, whether the box holds a remedy or edge block, and its text.
//   node 10-dm1-energy-page-browser.mjs <out.png|""> <element> '<birth json>'
import path from 'node:path';
import { APP } from './_lib.mjs';
const { chromium } = await import(path.join(APP, '../node_modules/playwright/index.mjs'));
const [out, el = 'water', birthJson = '{"year":1951,"month":2,"day":23,"hour":2,"gender":"male"}'] = process.argv.slice(2);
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
await p.evaluate((e) => window.__journeyGo('element', e), el);
await p.waitForTimeout(1500);
const scr = '.jscreen[data-screen="element"]';
const head = p.locator(`${scr} button`, { hasText: /what it means now/i }).first();
const has = await head.count();
if (has) { await head.click(); await p.waitForTimeout(700); await head.scrollIntoViewIfNeeded(); }
console.log(`birth ${birthJson} · energy page: ${el}`);
console.log('cover:', JSON.stringify(await p.evaluate((s) => document.querySelector(`${s} .ej-ey`)?.textContent, scr)));
console.log('"What it means now" box:', has ? 'present' : 'absent');
console.log('state line:', JSON.stringify(await p.evaluate((s) => [...document.querySelectorAll(`${s} .el-mechturn p`)].map((n) => n.textContent), scr)));
console.log('remedy or edge blocks:', JSON.stringify(await p.evaluate((s) => [...document.querySelectorAll(`${s} .el-remedybox`)].map((n) => `${n.classList.contains('el-edgebox') ? 'EDGE' : 'REMEDY'}: ${n.innerText.replace(/\n+/g, ' ').slice(0, 110)}`), scr)));
if (out) await p.screenshot({ path: out });
await b.close();
