// node reveal_door.mjs <base> <out dir> <suffix> : the Codex opened from the reveal (the word sheet's "Deeper in the Codex"
// on the catalogue the reveal settles on), then the Codex's in-app Back. Advisor, 390 x 844, clock 5 December 2026.
import fs from 'node:fs';
import { launch, session, sleep } from '../../10/lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' });
const where = () => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null, text: ((document.querySelector('.jscreen.active') || document.querySelector('.el-frame') || document.body).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70) }));
const r = {}; await P.hash('reveal', 9000); r.at = await where();
r.pill = await P.page.evaluate(() => { const e = [...document.querySelectorAll('.role-pill.cond, .role-pill.cat')].find((x) => x.offsetParent && !x.closest('.jscreen:not(.active)')); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true; }); await sleep(900);
r.codex_button = await P.page.evaluate(() => { const e = document.querySelector('.wp-codex'); if (!e) return false; e.click(); return true; }); await sleep(1500);
r.opened = await where();
if (/app-codex/.test(r.opened.hash)) { r.back = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent); if (!x) return null; x.click(); return 'Back'; }); await sleep(2000); r.after = await where(); await P.page.screenshot({ path: `${out}/reveal_${suffix}.png` }); }
r.page_errors = P.errs.length; console.log(suffix, 'reveal', JSON.stringify(r)); fs.writeFileSync(`${out}/reveal_${suffix}.json`, JSON.stringify(r, null, 1));
await b.close();
