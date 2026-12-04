// QA: the pages an Advisor door adds to a reader (day, month, condition, compatibility measures).
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const Q = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa1a/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [name, chart] of [['ref', { year: 1995, month: 4, day: 29, hour: 18 }], ['q5', { year: 1984, month: 7, day: 22, hour: 9 }]]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
  await ctx.addInitScript({ path: path.join(HERE, 'qcollect.js') });
  const page = await ctx.newPage(); await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
  await page.evaluate(([c]) => { window.__seedBirth(c); window.__setTier('advisor'); }, [chart]); await sleep(600);
  const W = fs.createWriteStream(Q + `x3-${name}-advisor.jsonl`);
  const go = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  const click = async (sel, i = 0, ms = 800) => { const ok = await page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => window.__qa.vis(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]); await sleep(ms); return ok; };
  const next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && window.__qa.vis(e)); if (!x) return false; x.click(); return true; });
  const meta = () => page.evaluate(() => { const m = [...document.querySelectorAll('.lf-meta')].find(window.__qa.vis); return m ? m.textContent.trim() : ''; });
  const snap = async (id, extra) => { const items = await page.evaluate(() => window.__qa.collect(null)); W.write(JSON.stringify({ id, chart: name, tier: 'advisor', date: 'today', ...extra, items }) + '\n'); return items.length; };
  const doorRun = async (id, reach, doorSel) => {
    await reach(); let found = false;
    for (let i = 0; i < 12; i++) { await sleep(350); const has = await page.evaluate((s) => !![...document.querySelectorAll(s)].find((e) => window.__qa.vis(e) && e.getAttribute('aria-expanded') === 'false'), doorSel); if (has) { found = true; break; } if (!(await next())) break; }
    if (!found) { console.log(name, id, 'no door'); return; }
    const before = await meta(); await page.evaluate((s) => { [...document.querySelectorAll(s)].find((e) => window.__qa.vis(e) && e.getAttribute('aria-expanded') === 'false').click(); }, doorSel); await sleep(700);
    const after = await meta(); const out = [];
    await snap(id, { st: 'door-open', k: 0 }); out.push(await meta());
    for (let k = 1; k < 12; k++) { if (!(await next())) break; await sleep(450); const n = await snap(id, { st: 'door-open', k }); out.push((await meta()) + '/' + n); }
    console.log(name, id, '| before:', before, '| after:', after, '| pages walked after the door:', out.join(' ; '));
  };
  const alm = (r, tile) => async () => { await go('app-today', 700); await go(r, 1000); await click(tile, 0, 900); };
  await doorRun('almanac.day.sits', alm('app-day', '.adb-tile-sits'), 'button.al-door');
  await doorRun('almanac.day.cond', alm('app-day', '.adb-tile-cond'), 'button.al-door');
  await doorRun('almanac.month.sits', alm('app-month', '.adb-tile-sits'), 'button.al-door');
  await doorRun('almanac.month.lands', alm('app-month', '.amb-tile-lands'), 'button.al-door');
  const reveal = async () => { await go('app-today', 500); await page.evaluate((x) => window.__seedCompat(x), { year: 1992, month: 11, day: 8, hour: 14 }); await sleep(900); await go('app-compat', 900); if (await page.evaluate(() => !!document.querySelector('.cmp-door .cmp-person'))) await click('.cmp-door .cmp-person', 0, 900); await click('.cmp .cmp-tile-meas', 0, 900); };
  await doorRun('compat.meas', reveal, 'button.cmp-row.door');
  W.end(); await new Promise((r) => W.on('finish', r)); await ctx.close();
}
await browser.close();
