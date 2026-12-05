// node f1_doors.mjs <base> <out dir> <suffix> : every Codex door of the design pass, then the Codex's own Back button
// (the in-app button only, never the browser's back: the installed app has none). Advisor, 390 x 844, clock 5 December 2026.
// For each door: was it found and tapped, where the Codex opened, and where its Back led (hash, the journey's screen, the
// first words on screen). Writes doors_<suffix>.json and <door>_<suffix>.png (the screen after Back).
import fs from 'node:fs';
import { launch, session, sleep } from '../lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const res = {};
const tapSel = (P, sel, re = null) => P.page.evaluate(([s, src]) => {
  const r = src ? new RegExp(src, 'i') : null;
  const e = [...document.querySelectorAll(s)].find((x) => (!r || r.test((x.getAttribute('aria-label') || '') + ' ' + x.textContent)) && !x.closest('.jscreen:not(.active)'));
  if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true;
}, [sel, re]);
const where = (P) => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null, text: ((document.querySelector('.jscreen.active') || document.querySelector('.el-frame') || document.body).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 90) }));
const codexBack = (P) => P.page.evaluate(() => {
  const root = document.querySelector('[data-codex]')?.closest('.el-frame') || document;
  const x = [...root.querySelectorAll('button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent);
  if (!x) return null; x.click(); return (x.getAttribute('aria-label') || x.textContent).trim().slice(0, 40);
});
const DOORS = {
  pillars: async (P) => { await P.hash('app-pillars', 2000); return tapSel(P, '.codex-link'); },
  day: async (P) => { await P.hash('app-day', 2200); if (!(await tapSel(P, '.adb-tile-sits'))) return false; await sleep(1500); await P.reveal('.al-door', 30); return tapSel(P, '.al-door', 'the codex'); },
  month: async (P) => { await P.hash('app-month', 2200); if (!(await tapSel(P, '.adb-tile-sits'))) return false; await sleep(1500); await P.reveal('.al-door', 30); return tapSel(P, '.al-door', 'the codex'); },
  year: async (P) => { await P.hash('app-year', 2200); if (!(await tapSel(P, '.yc-tile-energy'))) return false; await sleep(1500); await P.reveal('.yc-codex', 30); return tapSel(P, '.yc-codex'); },
  compat: async (P) => { await P.hash('app-compat', 1500); await P.page.evaluate(() => window.__seedCompat?.({ year: 1992, month: 8, day: 14, hour: 9 })); await sleep(1800); if (!(await tapSel(P, '.cmp-tile-meas'))) return false; await sleep(1500); await P.reveal('.cmp-row.door', 30); return tapSel(P, '.cmp-row.door', 'the codex'); },
  guidance_codex: async (P) => { await P.hash('app-guidance', 2500); return tapSel(P, '.el-frame button, .el-frame [role=button]', 'codex'); },   // the first door named Codex on Guidance (the hub's card on the dev link, the tile on elementum.life)
  guidance_hub: async (P) => { await P.hash('app-guidance', 2500); return tapSel(P, '.gh-codex'); },
  chapters: async (P) => { await P.hash('app-guidance', 2500); if (!(await tapSel(P, '.gh-scene', 'chapters'))) return false; await sleep(1800); await P.reveal('.dpp-codex'); return tapSel(P, '.dpp-codex'); },
  stars: async (P) => { await P.hash('app-guidance', 2500); if (!(await tapSel(P, '.gh-scene', 'stars'))) return false; await sleep(1800); await P.reveal('.dpp-codex'); return tapSel(P, '.dpp-codex'); },
  blueprint: async (P) => { await P.hash('app-guidance', 2500); if (!(await tapSel(P, '.gh-scene', 'blueprint'))) return false; await sleep(1800); await P.reveal('.dpp-codex'); return tapSel(P, '.dpp-codex'); },
  word_pop: async (P) => { await P.hash('app-reading', 2800); if (!(await tapSel(P, '.role-pill.cond, .role-pill.cat'))) return false; await sleep(900); return tapSel(P, '.wp-codex'); },
};
for (const [door, run] of Object.entries(DOORS)) {
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' });
  const r = { tapped: false };
  try {
    r.tapped = await run(P); await sleep(1300);
    r.before_tap = null; r.codex = await where(P);
    if (r.tapped && /app-codex/.test(r.codex.hash)) { r.back_button = await codexBack(P); await sleep(2000); r.after_back = await where(P); await P.shot(`${out}/${door}_${suffix}.png`); }
  } catch (e) { r.error = String(e).slice(0, 200); }
  r.page_errors = P.errs.length; res[door] = r; console.log(suffix, door, JSON.stringify({ tapped: r.tapped, codex: r.codex?.hash, back: r.back_button, after: r.after_back?.hash, journey: r.after_back?.journey, text: r.after_back?.text?.slice(0, 50) }));
  await P.ctx.close();
}
// the Codex opened by its address, with nothing to return to
{
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash('app-codex', 2200);
  const r = { codex: await where(P) }; r.back_button = await codexBack(P); await sleep(2000); r.after_back = await where(P); r.page_errors = P.errs.length;
  await P.shot(`${out}/address_${suffix}.png`); res.address = r; console.log(suffix, 'address', JSON.stringify({ back: r.back_button, after: r.after_back.hash, journey: r.after_back.journey }));
  await P.ctx.close();
}
fs.writeFileSync(`${out}/doors_${suffix}.json`, JSON.stringify(res, null, 1));
await b.close();
