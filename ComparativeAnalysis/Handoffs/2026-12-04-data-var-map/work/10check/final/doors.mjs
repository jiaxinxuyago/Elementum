// node doors.mjs <base> <out> <suffix> : every Codex door, then the Codex's in-app Back only. Advisor (and Free for some).
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const res = {};
const tap = (P, sel, re = null) => P.page.evaluate(([s, src]) => {
  const r = src ? new RegExp(src, 'i') : null;
  const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent !== null && (!r || r.test((x.getAttribute('aria-label') || '') + ' ' + x.textContent)) && !x.closest('.jscreen:not(.active)'));
  if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true;
}, [sel, re]);
const state = (P) => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null, head: ((document.querySelector('.jscreen.active') || document.querySelector('.el-frame') || document.body).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70) }));
const back = (P) => P.page.evaluate(() => {
  const x = [...document.querySelectorAll('.el-frame button, .el-frame [role=button]')].find((e) => e.offsetParent && /^\s*(back|‹|<)?\s*$|back/i.test((e.getAttribute('aria-label') || '') + ' ' + e.textContent) && e.getBoundingClientRect().top < 140);
  if (!x) return null; x.click(); return ((x.getAttribute('aria-label') || '') + ' ' + x.textContent).trim().slice(0, 30);
});
const inside = async (P, start, tileSel, doorSel, re) => { await P.hash(start, 2300); if (tileSel && !(await tap(P, tileSel))) return 'no tile'; await sleep(1500); if (doorSel !== '.codex-link' && doorSel !== '.gh-codex') await P.reveal(doorSel, 35); return tap(P, doorSel, re); };
const section = async (P, name) => { await P.hash('app-guidance', 2500); if (!(await tap(P, '.gh-scene', name))) return 'no scene'; await sleep(1800); await P.reveal('.dpp-codex', 50); return tap(P, '.dpp-codex'); };
const DOORS = {
  pillars: (P) => inside(P, 'app-pillars', null, '.codex-link'),
  day: (P) => inside(P, 'app-day', '.adb-tile-sits', '.al-door', 'codex'),
  month: (P) => inside(P, 'app-month', '.adb-tile-sits', '.al-door', 'codex'),
  year: (P) => inside(P, 'app-year', '.yc-tile-energy', '.yc-codex'),
  compat: async (P) => { await P.hash('app-compat', 1500); await P.page.evaluate(() => window.__seedCompat?.({ year: 1990, month: 2, day: 3, hour: 7 })); await sleep(1800); if (!(await tap(P, '.cmp-tile-meas'))) return 'no tile'; await sleep(1500); await P.reveal('.cmp-row.door', 35); return tap(P, '.cmp-row.door', 'codex'); },
  guidance_card: async (P) => { await P.hash('app-guidance', 2500); return tap(P, '.gh-codex'); },
  guidance_any: async (P) => { await P.hash('app-guidance', 2500); return tap(P, '.el-frame button, .el-frame [role=button], .el-frame a', 'codex'); },
  chapters: (P) => section(P, 'chapters'),
  stars: (P) => section(P, 'stars'),
  blueprint: (P) => section(P, 'blueprint'),
  reading_chapters: async (P) => { await P.hash('app-reading', 2600); const ok = await P.page.evaluate(() => { if (!window.__journeyGo) return false; window.__journeyGo('chapters'); return true; }); if (!ok) return 'no hook'; await sleep(1600); await P.reveal('.dpp-codex', 50); return tap(P, '.dpp-codex'); },
  word_sheet: async (P) => { await P.hash('app-reading', 2800); if (!(await tap(P, '.role-pill.cond, .role-pill.cat'))) return 'no pill'; await sleep(900); return tap(P, '.wp-codex'); },
};
for (const [door, run] of Object.entries(DOORS)) {
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); const r = {};
  try {
    r.tapped = await run(P); await sleep(1400); r.codex = await state(P);
    if (r.tapped === true && /app-codex/.test(r.codex.hash)) { r.back = await back(P); await sleep(2000); r.after = await state(P); await P.shot(`${out}/door_${door}_${suffix}.png`); }
  } catch (e) { r.error = String(e).slice(0, 160); }
  r.errors = P.errs.length; res[door] = r;
  console.log(suffix, door, r.tapped, r.codex?.hash, '->', r.after?.hash, r.after?.journey, '|', (r.after?.head || '').slice(0, 40));
  await P.ctx.close();
}
// address, and a stale return: Codex from Day, then the address bar to Today, then the address bar to the Codex
{
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash('app-codex', 2200);
  res.address = { back: await back(P) }; await sleep(1800); res.address.after = await state(P);
  await DOORS.day(P); await sleep(1400); res.stale = { codex: await state(P) };
  await P.hash('app-today', 1500); await P.hash('app-codex', 1800); res.stale.back = await back(P); await sleep(1800); res.stale.after = await state(P);
  console.log(suffix, 'address ->', res.address.after.hash, '| stale ->', res.stale.after.hash); await P.ctx.close();
}
// two hops: Codex from Day, Back, then tab bar to Guidance, then the hub's Codex card, Back
{
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await DOORS.day(P); await sleep(1400); await back(P); await sleep(1600);
  res.hop1 = await state(P); await P.hash('app-guidance', 2000); await tap(P, '.gh-codex'); await sleep(1400); await back(P); await sleep(1800); res.hop2 = await state(P);
  console.log(suffix, 'hops', res.hop1.hash, res.hop2.hash); await P.ctx.close();
}
fs.writeFileSync(`${out}/doors_${suffix}.json`, JSON.stringify(res, null, 1));
await b.close();
