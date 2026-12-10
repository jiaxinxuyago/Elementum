// node f9_f6.mjs <base> <out dir> <suffix> [dev|live] : 390 x 844 at scale 2.
// F9: the Self-Report screen's purchase step (Seeker and Free, who do not own one): its words and two screens (top, the
//     line under "What it tunes").
// F6: the year page. A written year (clock 5 December 2026) with the model failing, and with the reading failing; a year with
//     no reading (clock 1 March 2027, the year before, Seeker and Advisor) as it is and with the model failing too.
//     A failure is made on the dev server only, by serving AlmanacViews.jsx and yearResolve.js with a throw put in front
//     (window.__failModel, window.__failRead). Nothing in the worktree is changed for it.
// Writes f9f6_<suffix>.json and <case>_<suffix>.png.
import fs from 'node:fs';
import { launch, session, sleep } from '../lib.mjs';
const [base, out, suffix, mode = 'dev'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const res = {};
const words = (P) => P.page.evaluate(() => { const t = (document.querySelector('.el-frame') || document.body).innerText.replace(/\s+/g, ' '); return { calibration: (t.match(/A one-time calibration[^.]*\./) || [null])[0], foot: (t.match(/(Feeds directly[^.]*\.|Puts your readings[^.]*\.)/) || [null])[0], mentor_named: /Mentor|consultant/i.test(t) }; });
for (const tier of ['seeker', 'free']) {
  const P = await session(b, base, { tier, date: '2026-12-05' }); await P.hash('app-selfreport', 2500);
  const r = await words(P); await P.shot(`${out}/F9_${tier}_${suffix}.png`);
  await P.scrollTo('.el-frame div[style*="border-top"]'); await P.page.evaluate(() => { const e = [...document.querySelectorAll('.el-frame div')].find((x) => /^(Feeds directly|Puts your readings)/.test(x.textContent.trim())); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(400);
  await P.shot(`${out}/F9_${tier}_foot_${suffix}.png`); r.page_errors = P.errs.length; res[`F9_${tier}`] = r; console.log(suffix, 'F9', tier, JSON.stringify(r));
  await P.ctx.close();
}
const failing = async (P, flags) => {
  const seen = { model: 0, read: 0 };
  await P.ctx.route(/\/src\/components\/dashboard\/almanac\/(AlmanacViews\.jsx|yearResolve\.js)/, async (route) => {
    const r = await route.fetch(); let body = await r.text();
    const a = body.replace(/try \{\s*return resolveAlmanac\(chart, \{\s*kind,\s*date/, "try { if (kind === 'year' && window.__failModel) throw new Error('test: the model fails'); return resolveAlmanac(chart, { kind, date");
    if (a !== body) seen.model++;
    const c = a.replace('export function resolveYear(chart, opts = {}) {', "export function resolveYear(chart, opts = {}) { if (window.__failRead) throw new Error('test: the reading fails');");
    if (c !== a) seen.read++;
    return route.fulfill({ response: r, body: c, headers: { ...r.headers(), 'cache-control': 'no-store' } });
  });
  await P.ctx.addInitScript((f) => { window.__failModel = !!f.model; window.__failRead = !!f.read; }, flags);
  await P.page.reload({ waitUntil: 'load' }); await sleep(1500); return seen;
};
const CASES = [
  ['F6_written_model_fails', 'advisor', '2026-12-05', null, { model: true }],
  ['F6_written_reading_fails', 'advisor', '2026-12-05', null, { read: true }],
  ['F6_written_both_fail', 'advisor', '2026-12-05', null, { model: true, read: true }],
  ['F6_written', 'advisor', '2026-12-05', null, null],
  ['F6_no_reading_seeker', 'seeker', '2027-03-01', 'before', null],
  ['F6_no_reading_advisor', 'advisor', '2027-03-01', 'before', null],
  ['F6_no_reading_model_fails', 'advisor', '2027-03-01', 'before', { model: true }],
];
for (const [name, tier, date, tab, fail] of CASES) {
  if (fail && mode !== 'dev') continue;
  const P = await session(b, base, { tier, date }); const r = {};
  if (fail) r.patched = await failing(P, fail);
  await P.hash('app-year', 2500);
  if (tab) { r.tab = await P.page.evaluate((w) => { const x = [...document.querySelectorAll('.yr-switch button')].find((e) => new RegExp('year ' + w, 'i').test(e.textContent)); if (!x) return false; x.click(); return true; }, tab); await sleep(1500); }
  Object.assign(r, await P.page.evaluate(() => ({ main: [...document.querySelectorAll('.el-frame main')].map((m) => m.className), unwritten: !!document.querySelector('.yc-unwritten'), being_written: ((document.querySelector('.el-frame') || document.body).innerText.match(/The reading for the [^.]*is being written\./) || [null])[0], text: (document.querySelector('.el-frame main') || document.body).innerText.replace(/\s+/g, ' ').trim().slice(0, 160) })));
  r.page_errors = P.errs.map((e) => e.slice(0, 80)); await P.shot(`${out}/${name}_${suffix}.png`); res[name] = r; console.log(suffix, name, JSON.stringify(r).slice(0, 400));
  await P.ctx.close();
}
fs.writeFileSync(`${out}/f9f6_${suffix}.json`, JSON.stringify(res, null, 1));
await b.close();
