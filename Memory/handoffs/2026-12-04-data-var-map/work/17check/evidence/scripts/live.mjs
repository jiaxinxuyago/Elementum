import fs from 'node:fs'; import crypto from 'node:crypto';
import { launch, session, sleep } from './lib.mjs';
const [port, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const CHARTS = { yang: { year: 1987, month: 3, day: 12, hour: 7 }, yin: { year: 1972, month: 11, day: 2, hour: 22 }, bal: { year: 1995, month: 5, day: 13, hour: 16 } };
const b = await launch(); const res = {};
const cap = async (P, k) => { await P.page.evaluate(() => document.fonts && document.fonts.ready); await sleep(600); const buf = await P.page.screenshot(); fs.writeFileSync(`${out}/${k}.png`, buf);
  res[k] = { md5: crypto.createHash('md5').update(buf).digest('hex'), txt: await P.page.evaluate(() => { const s = document.querySelector('.jscreen.active'); return [s?.dataset.screen, (s || document.body).innerText.replace(/\s+/g, ' '), document.querySelectorAll('svg.taichi').length]; }) }; };
const cards = async (P, k) => { for (let i = 0; i < 16; i++) { await sleep(900); await cap(P, `${k}_${String(i + 1).padStart(2, '0')}`); const went = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; }); if (!went) break; } };
for (const [cn, birth] of Object.entries(CHARTS)) for (const tier of ['free', 'seeker', 'advisor']) {
  const k = `${cn}-${tier}`;
  const P = await session(b, `http://localhost:${port}/`, { tier, birth, date: '2026-12-07' });
  await P.hash('app-reading', 2800); await cap(P, `${k}-catalogue`);
  res[`${k}-meta`] = await P.page.evaluate(() => ({ chip: document.querySelectorAll('.jscreen.active .ty-chip.door').length, seal: document.querySelectorAll('.jscreen.active .center-seal').length, iddoor: document.querySelectorAll('.v5-iddoor').length, tierCache: localStorage.getItem('elementum_tiercache_v1'), dev: typeof window.__setTier }));
  const ok = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .ty-chip.door'); if (!x) return false; x.click(); return true; });
  if (ok) { await sleep(1500); await cards(P, `${k}-daymaster`); }
  await P.page.reload({ waitUntil: 'load' }); await sleep(1500); await P.hash('app-reading', 2800);
  const ok2 = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .center-seal'); if (!x) return false; x.click(); return true; });
  if (ok2) { await sleep(1500); await cards(P, `${k}-seal`); }
  res[`${k}-errs`] = P.errs; console.log(port, k, 'daymaster', ok, 'seal', ok2, JSON.stringify(res[`${k}-meta`]), 'errs', P.errs.length);
  await P.ctx.close();
}
fs.writeFileSync(`${out}/res.json`, JSON.stringify(res, null, 1)); await b.close();
