// The Guidance hub, three loads of each build (HEAD on 5203, the new build without dev tools on 5201): is the page itself steady?
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import crypto from 'node:crypto';
const seed = JSON.parse(fs.readFileSync('live.json', 'utf8')).seed; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const out = {};
for (const port of [5203, 5201]) { out[port] = []; for (let k = 0; k < 3; k++) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 884 }, reducedMotion: 'reduce', serviceWorkers: 'block' }); await ctx.clock.setFixedTime(new Date('2026-12-04T10:00:00'));
  await ctx.addInitScript((kv) => { for (const [x, v] of Object.entries(kv)) if (localStorage.getItem(x) == null) localStorage.setItem(x, v); }, seed);
  const p = await ctx.newPage(); await p.goto(`http://localhost:${port}/#/app-guidance`, { waitUntil: 'networkidle' }); await sleep(2500 + k * 700);
  const s = await p.screenshot(); out[port].push(crypto.createHash('md5').update(s).digest('hex').slice(0, 8)); await ctx.close(); } }
console.log(JSON.stringify(out)); await b.close();
