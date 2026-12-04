// node f15.mjs <base url> <out png> : the dev bar's Schema tab, Flags view (desktop width, the dev bar sits beside the phone)
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const [base, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(base, { waitUntil: 'load' }); await page.waitForFunction(() => !!window.__seedBirth);
await page.evaluate(() => { window.__seedBirth({ year: 1995, month: 4, day: 29, hour: 18 }); window.__goto('app-today'); }); await sleep(1200);
const click = (re) => page.evaluate((src) => { const r = new RegExp(src); const e = [...document.querySelectorAll('[data-devbar] button')].find((x) => r.test(x.textContent.trim())); if (!e) return false; e.click(); return true; }, re.source);
console.log('schema', await click(/^Schema$/)); await sleep(1500); console.log('flags', await click(/^Flags$/)); await sleep(800);
const heads = await page.evaluate(() => [...document.querySelectorAll('[data-devbar] button[aria-expanded]')].map((x) => x.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /New axes|Special|Count not|Axis changed|not in the station/.test(t)));
console.log(JSON.stringify(heads, null, 1));
const t = JSON.parse(fs.readFileSync('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtH/Elementum_App/src/components/dev/dataVarMap.generated.json', 'utf8')).totals.flags;
console.log('totals.flags words:', Object.entries(t).filter(([k]) => k !== 'unit').map(([k, v]) => `${k}: ${v.words}${v.tiers ? ' ' + JSON.stringify(v.tiers) : ''}`).join(' · '));
// open the last fold (text not in the station) so its note shows
await click(/not in the station/); await sleep(500);
const panel = await page.$('[data-devbar="panel"]'); await panel.screenshot({ path: out }); console.log('errors', errs.length);
await b.close();
