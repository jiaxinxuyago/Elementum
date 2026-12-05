// node doors_any.mjs <base> <out dir> <suffix> : every Codex door a reader can see on each app route, found by its words
// (an element with a pointer cursor whose own words name the Codex), tapped, then the Codex's in-app Back. Advisor,
// 390 x 844 at scale 2, clock 5 December 2026. Also the Codex opened by its address, and from the hour finder's page
// (Back of chart resonance is the other screen main's backFrom serves). Writes anydoors_<suffix>.json.
import fs from 'node:fs';
import { launch, session, sleep } from '../../10/lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const ROUTES = ['app-today', 'app-day', 'app-month', 'app-year', 'app-guidance', 'app-reading', 'app-pillars', 'app-compat', 'app-profile', 'app-draw', 'app-manual', 'app-selfreport', 'app-consultant', 'compat-friends'];
const b = await launch(); const res = {};
const cands = (P) => P.page.evaluate(() => {
  const all = [...document.querySelectorAll('.el-frame *')].filter((e) => e.offsetParent !== null && /codex/i.test(e.textContent || '') && (e.textContent || '').length < 140 && getComputedStyle(e).cursor === 'pointer');
  const inner = all.filter((e) => !all.some((o) => o !== e && e.contains(o)));
  return inner.map((e) => e.textContent.replace(/\s+/g, ' ').trim().slice(0, 60));
});
const tapNth = (P, i) => P.page.evaluate((k) => {
  const all = [...document.querySelectorAll('.el-frame *')].filter((e) => e.offsetParent !== null && /codex/i.test(e.textContent || '') && (e.textContent || '').length < 140 && getComputedStyle(e).cursor === 'pointer');
  const inner = all.filter((e) => !all.some((o) => o !== e && e.contains(o)));
  const e = inner[k]; if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true;
}, i);
const where = (P) => P.page.evaluate(() => ({ hash: location.hash, journey: window.__journeyScreen ?? null, text: ((document.querySelector('.jscreen.active') || document.querySelector('.el-frame') || document.body).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 70) }));
const codexBack = (P) => P.page.evaluate(() => {
  const x = [...document.querySelectorAll('.el-frame button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent);
  if (!x) return null; x.click(); return (x.getAttribute('aria-label') || x.textContent).trim().slice(0, 40);
});
for (const r of ROUTES) {
  let P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash(r, 2200);
  const list = await cands(P); await P.ctx.close();
  res[r] = [];
  for (let i = 0; i < list.length; i++) {
    P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash(r, 2200);
    const row = { door: list[i], tapped: await tapNth(P, i) }; await sleep(1500); row.opened = (await where(P)).hash;
    if (/app-codex/.test(row.opened)) { row.back = await codexBack(P); await sleep(1800); row.after = await where(P); }
    row.page_errors = P.errs.length; res[r].push(row); await P.ctx.close();
    console.log(suffix, r, JSON.stringify(row).slice(0, 260));
  }
  if (!list.length) console.log(suffix, r, 'no Codex door');
}
{ const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash('app-codex', 2200); const back = await codexBack(P); await sleep(1800); res.address = { back, after: await where(P), page_errors: P.errs.length }; console.log(suffix, 'address', JSON.stringify(res.address)); await P.ctx.close(); }
// chart resonance (main's backFrom also serves it): opened from the profile and from the birth chart, then its Back
for (const [from, open] of [['app-profile', /Discover|hour/i], ['app-pillars', /Discover/i]]) {
  const P = await session(b, base, { tier: 'advisor', birth: { year: 1995, month: 4, day: 29, hour: null, hourUnknown: true }, date: '2026-12-05' }); await P.hash(from, 2200);
  const ok = await P.clickText(open, 'button, a, [role="button"], span, div'); await sleep(1500); const opened = (await where(P)).hash;
  let back = null, after = null; if (/chart-resonance/.test(opened)) { back = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent); if (!x) return null; x.click(); return 'Back'; }); await sleep(1500); after = await where(P); }
  res[`resonance_from_${from}`] = { tapped: ok, opened, back, after, page_errors: P.errs.length }; console.log(suffix, 'resonance from', from, JSON.stringify(res[`resonance_from_${from}`]).slice(0, 220)); await P.ctx.close();
}
fs.writeFileSync(`${out}/anydoors_${suffix}.json`, JSON.stringify(res, null, 1));
await b.close();
