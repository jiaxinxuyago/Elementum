// node stale_section.mjs <base> : the kept section return does not outlive its Codex visit. Open the Codex from Life
// Chapters in Guidance, leave the Codex by the tab bar (not its Back), open the Codex again from the Guidance hub's card,
// then its Back: it must land on the hub, not on Life Chapters. Then the plain case: from Life Chapters and Back.
import { launch, session, sleep } from '../../10/lib.mjs';
const base = process.argv[2]; const b = await launch();
const tap = (P, sel, re) => P.page.evaluate(([s, src]) => { const r = src ? new RegExp(src, 'i') : null; const e = [...document.querySelectorAll(s)].find((x) => (!r || r.test((x.getAttribute('aria-label') || '') + ' ' + x.textContent)) && !x.closest('.jscreen:not(.active)')); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true; }, [sel, re]);
const where = (P) => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null }));
const back = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent); if (x) x.click(); return !!x; });
const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); const r = {};
await P.hash('app-guidance', 2500); await tap(P, '.gh-scene', 'chapters'); await sleep(1800); await P.reveal('.dpp-codex'); await tap(P, '.dpp-codex'); await sleep(1500);
r.opened_from_chapters = await where(P);
r.tabbar = await P.page.evaluate(() => { const bs = [...document.querySelectorAll('nav button, [role="tablist"] button, .rtb button, button[aria-label]')].filter((x) => x.offsetParent && /today|almanac|day/i.test(x.getAttribute('aria-label') || x.textContent)); if (!bs[0]) return null; bs[0].click(); return bs[0].getAttribute('aria-label') || bs[0].textContent; }); await sleep(1500);
r.left_to = await where(P);
await P.hash('app-guidance', 2500); r.hub_card = await tap(P, '.gh-codex'); await sleep(1500); r.opened_again = await where(P);
await back(P); await sleep(1800); r.after_back = await where(P);
await tap(P, '.gh-scene', 'chapters'); await sleep(1800); await P.reveal('.dpp-codex'); await tap(P, '.dpp-codex'); await sleep(1500); await back(P); await sleep(1800); r.plain_after_back = await where(P);
r.page_errors = P.errs.length; console.log(JSON.stringify(r)); await b.close();
