// checker's own walker helpers (port 5192). Nothing here is the builder's code.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const CHARTS = { ref: { year: 1995, month: 4, day: 29, hour: 18 }, b: { year: 1990, month: 9, day: 17, hour: 5 }, bal: { year: 1995, month: 5, day: 13, hour: 16 }, nohour: { year: 1988, month: 11, day: 3 } };
export async function boot({ design = 'on' } = {}) {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce', hasTouch: true });
  await ctx.addInitScript((d) => { try { localStorage.setItem('elm.dev.device', 'off'); if (d === 'before') localStorage.setItem('elm.dev.design', 'before'); } catch {} }, design);
  const errs = []; let page = null;
  const W = { b, ctx, errs, stops: [] };
  W.fresh = async () => { if (page) await page.close(); page = await ctx.newPage(); W.page = page; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); await page.goto('http://localhost:5192/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
    await page.addStyleTag({ content: '.qa-cap .jscreen:not(.active){display:none!important} .qa-cap .devbar,.qa-cap .dev-bar,.qa-cap [data-devbar]{display:none!important}' }); };
  W.seed = async (birth, tier) => { await W.fresh(); await page.evaluate(([bb, t]) => { window.__seedBirth(bb); window.__setTier(t); }, [birth, tier]); await sleep(600); };
  W.dp2 = () => page.evaluate(() => document.documentElement.classList.contains('dp2'));
  W.go = async (r, ms = 1100) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  W.jgo = async (...a) => { await W.go('app-reading'); await page.waitForFunction(() => window.__journeyGo?.route === 'reading', null, { timeout: 8000 }).catch(() => {}); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1300); };
  // visible text of the page: inactive journey screens and the dev bar are taken out for the read only
  W.text = () => page.evaluate(() => { const h = document.documentElement; h.classList.add('qa-cap'); const t = document.body.innerText; h.classList.remove('qa-cap'); return t; });
  W.has = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => !e.closest('.jscreen:not(.active)') && e.getClientRects().length > 0).length, sel);
  W.cap = async (stop) => { const t = await W.text(); W.stops.push({ stop, t }); return t; };
  W.click = async (sel, i = 0, ms = 900) => { const ok = await page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => !e.closest('.jscreen:not(.active)') && e.getClientRects().length > 0 && !e.disabled); const e = v[k]; if (!e) return false; e.click(); return true; }, [sel, i]); await sleep(ms); return ok; };
  W.next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && e.getClientRects().length > 0 && !e.closest('.jscreen:not(.active)')); if (!x) return false; x.click(); return true; });
  W.walk = async (stop, max = 40) => { let i = 1; for (;;) { await sleep(300); await W.cap(`${stop} p${i}`); if (!(await W.next()) || i >= max) break; await sleep(550); i++; } return i; };
  W.rewind = async () => { for (let n = 0; n < 45; n++) { const ok = await page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Previous card"]')].find((e) => !e.disabled && e.getClientRects().length > 0 && !e.closest('.jscreen:not(.active)')); if (!x) return false; x.click(); return true; }); if (!ok) break; await sleep(220); } };
  W.shot = (path) => page.screenshot({ path });
  W.close = () => b.close();
  return W;
}
