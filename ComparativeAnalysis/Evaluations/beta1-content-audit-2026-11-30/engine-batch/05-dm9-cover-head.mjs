// DM-9 (day-master section 2, item 3): the energy page cover prints the pair headline.
// A browser check, not a resolver call. Needs the dev server:
//   cd Elementum_App && VITE_DEVTOOLS=1 npx vite --port 5179
//   node 05-dm9-cover-head.mjs <out.png> [element] ['<birth json>']
// Prints the text of the cover's headline row (.ej-nline) and saves a 390x844 capture.
import path from 'node:path';
import { APP } from './_lib.mjs';
const { chromium } = await import(path.join(APP, '../node_modules/playwright/index.mjs'));
const [out, el = 'fire', birthJson = '{"year":1995,"month":4,"day":29,"hour":18}'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto('http://localhost:5179/', { waitUntil: 'networkidle' });
await p.waitForFunction(() => !!window.__seedBirth, null, { timeout: 15000 });
await p.evaluate((bj) => window.__seedBirth(JSON.parse(bj)), birthJson);
await p.waitForTimeout(1500);
await p.evaluate(() => window.__goto('app-reading'));
await p.waitForFunction(() => window.__journeyGo?.route === 'reading', null, { timeout: 15000 });
await p.waitForTimeout(800);
await p.evaluate((e) => window.__journeyGo('element', e), el);
await p.waitForTimeout(2000);
console.log(`birth ${birthJson} · energy page: ${el}`);
console.log('cover headline row (.ej-nline):', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.ej-nline')].map((n) => n.innerText))));
console.log('pair headline span:', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.ej-nline > span:first-child')].map((n) => n.textContent))));
if (out) await p.screenshot({ path: out });
await b.close();
