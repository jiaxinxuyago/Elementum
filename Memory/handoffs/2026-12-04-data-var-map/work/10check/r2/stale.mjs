import { launch, session, sleep } from './lib.mjs';
const base = process.argv[2]; const b = await launch();
const tap = (P, sel, re) => P.page.evaluate(([s, src]) => { const r = src ? new RegExp(src, 'i') : null; const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent && (!r || r.test(x.textContent)) && !x.closest('.jscreen:not(.active)')); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true; }, [sel, re || null]);
const back = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => e.offsetParent && /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.getBoundingClientRect().top < 140); if (x) x.click(); return !!x; });
const st = (P) => P.page.evaluate(() => location.hash + ' ' + (window.__journeyScreen ?? ''));
const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' });
await P.hash('app-guidance', 2500); await tap(P, '.gh-scene', 'chapters'); await sleep(1800); await P.reveal('.dpp-codex', 50); await tap(P, '.dpp-codex'); await sleep(1400);
const a = await st(P);
// leave the Codex by the tab bar, come back to Guidance hub, open the hub card, Back
await P.page.evaluate(() => { const t = [...document.querySelectorAll('nav button, [role=tablist] button, .tabbar button')].find((x) => x.offsetParent); if (t) t.click(); }); await sleep(1500);
const left = await st(P);
await P.hash('app-guidance', 2200); await tap(P, '.gh-codex'); await sleep(1400); await back(P); await sleep(1800);
console.log('opened from chapters:', a, '| after the tab bar:', left, '| hub card then Back:', await st(P), '| errors', P.errs.length);
await P.ctx.close(); await b.close();
