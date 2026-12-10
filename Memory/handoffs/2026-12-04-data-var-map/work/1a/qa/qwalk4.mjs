// QA recheck: the fallback year page (2027-02-20, year before and year after), page by page.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const Q = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa1a/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [name, chart, tier] of [['ref', { year: 1995, month: 4, day: 29, hour: 18 }, 'advisor'], ['q5', { year: 1984, month: 7, day: 22, hour: 9 }, 'seeker'], ['q7', { year: 1973, month: 2, day: 9, hour: 21 }, 'advisor']]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.clock.setFixedTime(new Date('2027-02-20T10:00:00'));
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
  await ctx.addInitScript({ path: path.join(HERE, 'qcollect.js') });
  const page = await ctx.newPage(); await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
  await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(600);
  const W = fs.createWriteStream(Q + `x4-${name}-${tier}.jsonl`);
  const go = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  const next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && window.__qa.vis(e)); if (!x) return false; x.click(); return true; });
  for (const k of [0, 2]) {
    await go('app-today', 600); await go('app-year', 1100);
    await page.evaluate((kk) => { const b = [...document.querySelectorAll('.yr-switch button')]; if (b[kk]) b[kk].click(); }, k); await sleep(1000);
    const main = await page.evaluate(() => document.querySelector('main')?.className); let n = 0; const metas = [];
    for (let i = 0; i < 30; i++) { await sleep(350); const items = await page.evaluate(() => window.__qa.collect(null)); const sig = await page.evaluate(() => { const lf = [...document.querySelectorAll('.lf')].find(window.__qa.vis); const m = [...document.querySelectorAll('.lf-meta')].find(window.__qa.vis); const u = lf ? [...lf.querySelectorAll('.al-card, .al-hero')].filter(window.__qa.vis).map((e) => e.className).join(' | ') : ''; return { meta: m ? m.textContent.trim() : '', u }; }); W.write(JSON.stringify({ id: 'almanac.year.fallback', chart: name, tier, date: '2027-02-20', sub: k === 0 ? 'before' : 'after', card: i, main, sig, items }) + '\n'); n++; metas.push(sig.meta.split(' ·')[0]); if (!(await next())) break; }
    console.log(name, tier, k === 0 ? 'before' : 'after', 'main:', main, 'pages', n, metas[0], metas[metas.length - 1]);
  }
  W.end(); await new Promise((r) => W.on('finish', r)); await ctx.close();
}
await browser.close();
