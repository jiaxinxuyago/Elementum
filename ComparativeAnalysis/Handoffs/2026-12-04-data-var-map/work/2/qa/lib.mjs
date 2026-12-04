// Shared walker helpers for the 1A field census (port 5190, new design on).
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
export const PORT = 5198;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const CHARTS = {
  ref: { year: 1995, month: 4, day: 29, hour: 18 },
  b: { year: 1990, month: 9, day: 17, hour: 5 },
  bal: { year: 1995, month: 5, day: 13, hour: 16 },
  nohour: { year: 1995, month: 5, day: 5, hour: null, hourUnknown: true },
  c5: { year: 1984, month: 7, day: 22, hour: 9 },
  c6: { year: 1968, month: 12, day: 25, hour: null, hourUnknown: true },
  x1: { year: 1988, month: 2, day: 14, hour: 7 },
  x2: { year: 1979, month: 9, day: 3, hour: 22 },
  x3: { year: 2001, month: 11, day: 27, hour: 13 },
  q1: { year: 1976, month: 3, day: 8, hour: 10 },
  q2: { year: 2003, month: 7, day: 19, hour: 23 },
  q3: { year: 1962, month: 10, day: 30, hour: 2 },
  q4: { year: 1999, month: 1, day: 12, hour: null, hourUnknown: true },
};
export async function open({ date = null, ls = {}, motion = 'reduce' } = {}) {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const errs = []; const S = { browser, errs, ctx: null, page: null, date, ls };
  S.fresh = async (d = S.date) => {
    if (S.ctx) await S.ctx.close();
    S.date = d;
    S.ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: motion });
    if (d) await S.ctx.clock.setFixedTime(new Date(d));
    await S.ctx.addInitScript((kv) => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); } catch {} }, S.ls);
    await S.ctx.addInitScript({ path: path.join(HERE, 'collector.js') });
    await S.ctx.addInitScript((sig) => { window.__qaSig = sig; }, JSON.parse(fs.readFileSync(path.join(HERE, 'signals_fix.json'), 'utf8')).signals);
    await S.ctx.addInitScript({ path: path.join(HERE, 'preds.js') });
    await S.ctx.addInitScript((sels) => { window.__qaSels = sels; }, JSON.parse(fs.readFileSync(path.join(HERE, 'signals.json'), 'utf8')));
    S.page = await S.ctx.newPage();
    S.page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    await S.page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' });
    await S.page.waitForFunction(() => !!window.__seedBirth);
    return S.page;
  };
  S.seed = async (chart, tier) => { await S.page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(500); };
  S.go = async (r, ms = 1000) => { await S.page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  S.jgo = async (...a) => { const ok = await S.page.evaluate(() => typeof window.__journeyGo === 'function'); if (!ok) { await S.go('app-reading', 1200); await S.page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); } await S.page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1100); };
  S.click = async (sel, i = 0, ms = 800) => { const ok = await S.page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => window.__fc.vis(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]); await sleep(ms); return ok; };
  S.count = (sel) => S.page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => window.__fc.vis(e)).length, sel);
  S.next = () => S.page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && window.__fc.vis(e)); if (!x) return false; x.click(); return true; });
  S.rewind = async () => { for (let n = 0; n < 45; n++) { const ok = await S.page.evaluate(() => { const b = [...document.querySelectorAll('button[aria-label="Previous card"]')].find((x) => !x.disabled && window.__fc.vis(x)); if (!b) return false; b.click(); return true; }); if (!ok) break; await sleep(90); } await sleep(350); };
  S.scrollAll = async () => { for (let k = 0; k < 10; k++) { const more = await S.page.evaluate(() => { const sc = window.__fc.scroller(); if (!sc) return false; const before = sc.scrollTop; sc.scrollTop += 600; return sc.scrollTop > before; }); await sleep(160); if (!more) break; } await S.page.evaluate(() => { for (const e of document.querySelectorAll('*')) if (e.scrollTop) e.scrollTop = 0; }); await sleep(120); };
  S.collect = async (scope = null) => { await S.scrollAll(); return S.page.evaluate((s) => window.__fc.collect(s), scope); };
  S.esc = async () => { await S.page.keyboard.press('Escape').catch(() => {}); await sleep(150); };
  S.shot = async (file) => { await S.page.addStyleTag({ content: '.devbar,.dev-bar,[data-devbar]{display:none!important}' }).catch(() => {}); await S.page.screenshot({ path: file }); };
  S.close = async () => { await browser.close(); };
  return S;
}
export { fs, path };
