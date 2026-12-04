// QA targeted walk: the Day Master page in full (no door taps), the welcome overlay over time, and six screenshots.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const Q = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa1a/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const runs = [['ref', { year: 1995, month: 4, day: 29, hour: 18 }, 'advisor', true], ['q5', { year: 1984, month: 7, day: 22, hour: 9 }, 'seeker', false]];
for (const [name, chart, tier, shots] of runs) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
  await ctx.addInitScript({ path: path.join(HERE, 'qcollect.js') });
  const page = await ctx.newPage(); await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
  await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(600);
  const W = fs.createWriteStream(Q + `x2-${name}-${tier}.jsonl`);
  const go = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  const jr = async (...a) => { await go('app-reading', 800); await page.waitForFunction(() => typeof window.__journeyGo === 'function'); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1000); };
  const click = async (sel, i = 0, ms = 800) => { const ok = await page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => window.__qa.vis(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]); await sleep(ms); return ok; };
  const snap = async (id, extra = {}, scope = null) => { const items = await page.evaluate((s) => window.__qa.collect(s), scope); W.write(JSON.stringify({ id, chart: name, tier, date: 'today', ...extra, items }) + '\n'); };
  const next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && window.__qa.vis(e)); if (!x) return false; x.click(); return true; });
  const hide = () => page.addStyleTag({ content: '.devbar,.dev-bar,[data-devbar]{display:none!important}' }).catch(() => {});
  await jr('catalogue'); await click('.v5-iddoor', 0, 1000);
  for (let i = 0; i < 12; i++) { await sleep(400); const u = await page.evaluate(() => { const lf = [...document.querySelectorAll('.lf')].find(window.__qa.vis); return lf ? [...lf.querySelectorAll('.dmp-sec')].filter(window.__qa.vis).map((e) => e.className).join(' | ') : ''; }); await snap('reading.daymaster', { card: i, sig: { u } }); if (!(await next())) break; }
  if (shots) {
    await hide();
    await jr('catalogue'); await page.screenshot({ path: Q + 'shot1-catalogue.png' });
    await jr('elsec', 'wood', 'fn'); for (let k = 0; k < 3; k++) { await next(); await sleep(400); } await page.screenshot({ path: Q + 'shot2-fn-measures.png' });
    await go('app-today', 700); await go('app-year', 1200); await page.screenshot({ path: Q + 'shot3-year.png', fullPage: false });
    await page.evaluate((x) => window.__seedCompat(x), { year: 1992, month: 11, day: 8, hour: 14 }); await sleep(900); await go('app-compat', 900); await click('.cmp-door .cmp-person', 0, 900); await page.screenshot({ path: Q + 'shot4-compat-reveal.png' });
    await jr('domain', 'Career'); await page.screenshot({ path: Q + 'shot5-domain-open.png' });
    await go('app-today', 700); await go('app-day', 1200); await page.screenshot({ path: Q + 'shot6-day.png' });
  }
  // welcome overlay over time
  await go('app-guidance', 900); await page.evaluate(() => window.__welcomeSeeker && window.__welcomeSeeker());
  for (const ms of [800, 2500, 5000]) { await sleep(ms === 800 ? 800 : ms - 800); const t = await page.evaluate(() => { const all = [...document.querySelectorAll('.el-frame > div')].filter(window.__qa.vis); const o = all.find((e) => /Welcome back/.test(e.textContent)); return o ? [...o.querySelectorAll('*')].filter((e) => window.__qa.vis(e)).map((e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue.trim()).join('')).filter(Boolean) : null; }); W.write(JSON.stringify({ id: 'upgrade.welcome.time', chart: name, tier, ms, texts: t }) + '\n'); }
  W.end(); await new Promise((r) => W.on('finish', r)); await ctx.close();
}
await browser.close(); console.log('done');
