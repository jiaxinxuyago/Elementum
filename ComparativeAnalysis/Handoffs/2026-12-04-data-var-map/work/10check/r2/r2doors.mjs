import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const b = await launch(); const res = {};
const tap = (P, sel, re) => P.page.evaluate(([s, src]) => { const r = src ? new RegExp(src, 'i') : null; const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent && (!r || r.test(x.textContent + (x.getAttribute('aria-label') || ''))) && !x.closest('.jscreen:not(.active)')); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true; }, [sel, re || null]);
const back = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => e.offsetParent && /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.getBoundingClientRect().top < 140); if (!x) return null; x.click(); return 'Back'; });
const st = (P) => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null, head: ((document.querySelector('.jscreen.active') || document.querySelector('.el-frame') || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, 60) }));
const CASES = {
  guidance_tile: async (P) => { await P.hash('app-guidance', 2500); return tap(P, '.el-frame button, .el-frame [role=button], .el-frame a', 'codex'); },
  word_sheet: async (P) => { await P.hash('app-reading', 2800); if (!(await tap(P, '.role-pill.cond, .role-pill.cat'))) return 'no pill'; await sleep(900); return tap(P, '.wp-codex'); },
  reveal: async (P) => { await P.hash('reveal', 4000); for (let i = 0; i < 40; i++) { if (await tap(P, '.role-pill.cond, .role-pill.cat')) { await sleep(900); if (await tap(P, '.wp-codex')) return true; } await P.page.mouse.click(195, 600); await sleep(700); } return 'no door'; },
  resonance_profile: async (P) => { await P.hash('app-profile', 2000); return tap(P, '.el-frame button, .el-frame a, .el-frame span', 'discover|resonance|find your hour'); },
  resonance_pillars: async (P) => { await P.hash('app-pillars', 2000); return tap(P, '.el-frame .go, .el-frame button', 'discover'); },
};
for (const tier of ['free', 'advisor']) for (const [n, run] of Object.entries(CASES)) {
  const birth = n.startsWith('resonance') ? { year: 1995, month: 4, day: 29, hour: null, hourUnknown: true } : undefined;
  const P = await session(b, base, { tier, date: '2026-12-05', ...(birth ? { birth } : {}) }); const r = {};
  r.tapped = await run(P); await sleep(1500); r.opened = await st(P);
  if (r.tapped === true) { r.back = await back(P); await sleep(1800); r.after = await st(P); await P.shot(`${out}/${tier}_${n}_${suffix}.png`); }
  r.errors = P.errs.length; res[`${tier}_${n}`] = r; console.log(suffix, tier, n, r.tapped, r.opened.hash, '->', r.after?.hash, r.after?.journey, '|', (r.after?.head || '').slice(0, 40), 'err', r.errors);
  await P.ctx.close();
}
fs.writeFileSync(`${out}/r2doors_${suffix}.json`, JSON.stringify(res, null, 1)); await b.close();
