// node sryr.mjs <base> <out> <suffix> [dev|live]
// The Self-Report flow (every state a reader can reach) and the year page with failures injected (dev server only).
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix, mode = 'dev'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const res = {};
const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' };
const text = (P) => P.page.evaluate(() => (document.querySelector('.el-frame') || document.body).innerText.replace(/\s+/g, ' '));
const mentorWords = (t) => (t.match(/.{0,50}(Mentor|onsultant|AI provider|Anthropic).{0,50}/g) || []);
// Self-Report: free, seeker (no report), advisor owner (report, then form), with a purchase intent stored, and a checkout return
for (const [n, o, extra] of [['owner', { tier: 'advisor', selfReport: SR }],
  ]) {
  const P = await session(b, base, { ...o, date: '2026-12-05' });
  if (extra === 'intent') { await P.page.evaluate(() => sessionStorage.setItem('elementum_purchase_intent_v1', 'selfreport')); }
  if (extra === 'return') { await P.page.goto(base + '?selfreport=ok#/app-today'); await sleep(2500); }
  else await P.hash('app-selfreport', 2500);
  let t = await text(P); const r = { hash: await P.page.evaluate(() => location.hash), head: t.slice(0, 400), mentor: mentorWords(t) };
  await P.shot(`${out}/sr_${n}_${suffix}.png`);
  // walk every button on the screen that is not a tab or back, one level, and read again
  if (n === 'owner') {
    const labels = await P.page.evaluate(() => [...document.querySelectorAll('.el-frame main button')].map((x) => x.textContent.trim()).filter((x) => x && !/back/i.test(x)));
    r.buttons = labels; r.after = {};
    for (const L of labels.slice(0, 6)) {
      await P.hash('app-selfreport', 1800);
      await P.page.evaluate((l) => { const e = [...document.querySelectorAll('.el-frame main button')].find((x) => x.textContent.trim() === l); if (e) e.click(); }, L); await sleep(1400);
      t = await text(P); r.after[L] = { mentor: mentorWords(t), head: t.slice(0, 160) };
    }
  }
  r.errors = P.errs.length; res[`sr_${n}`] = r; console.log(suffix, 'sr', n, r.hash, JSON.stringify(r.mentor).slice(0, 200), '|', r.head.slice(100, 260));
  await P.ctx.close();
}
// The year page. Failures injected by serving the source modules with a throw that a localStorage flag turns on.
const inject = async (P) => {
  await P.ctx.route(/\/src\/components\/dashboard\/almanac\/(AlmanacViews\.jsx|yearResolve\.js)(\?|$)/, async (route) => {
    const r = await route.fetch(); let s = await r.text(); const before = s;
    s = s.replace('export function resolveYear(chart, opts = {}) {', "export function resolveYear(chart, opts = {}) { if (localStorage.getItem('k12.failRead')) throw new Error('k12 read');");
    s = s.replace(/return resolveAlmanac\(chart, \{/, "if (kind === 'year' && localStorage.getItem('k12.failModel')) throw new Error('k12 model');\n\t\t\treturn resolveAlmanac(chart, {");
    return route.fulfill({ response: r, body: s, headers: { ...r.headers(), 'cache-control': 'no-store' } });
  });
};
const CASES = [
  ['written', 'advisor', '2026-12-05', null, []],
  ['written_read_fails', 'advisor', '2026-12-05', null, ['k12.failRead']],
  ['written_model_null', 'advisor', '2026-12-05', null, ['k12.failModel']],
  ['written_both', 'advisor', '2026-12-05', null, ['k12.failRead', 'k12.failModel']],
  ['none_seeker', 'seeker', '2027-03-01', 'before', []],
  ['none_free_2028', 'free', '2028-03-01', null, []],
  ['none_model_null', 'advisor', '2027-03-01', 'before', ['k12.failModel']],
  ['none_read_fails', 'advisor', '2027-03-01', 'before', ['k12.failRead']],
  ['none2028_model_null', 'advisor', '2028-03-01', null, ['k12.failModel']],
  ['none2028_read_fails', 'advisor', '2028-03-01', null, ['k12.failRead']],
];
for (const [n, tier, date, tab, flags] of CASES) {
  if (flags.length && mode !== 'dev') continue;
  const P = await session(b, base, { tier, date }); const r = {};
  if (mode === 'dev') { await inject(P); r.injected = await P.page.evaluate(async () => { const t = await (await fetch('/src/components/dashboard/almanac/AlmanacViews.jsx')).text(); return /k12 model/.test(t); }); }
  await P.page.evaluate((f) => { for (const k of f) localStorage.setItem(k, '1'); }, flags); await P.page.reload({ waitUntil: 'load' }); await sleep(1500);
  await P.hash('app-year', 2500);
  if (tab) { await P.page.evaluate((w) => { const x = [...document.querySelectorAll('.yr-switch button')].find((e) => new RegExp('year ' + w, 'i').test(e.textContent)); if (x) x.click(); }, tab); await sleep(1600); }
  Object.assign(r, await P.page.evaluate(() => ({ main: [...document.querySelectorAll('.el-frame main')].map((m) => m.className).join(','), unwritten: !!document.querySelector('.yc-unwritten'), switch: !!document.querySelector('.yr-switch'), text: (document.querySelector('.el-frame') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 240) })));
  r.errors = P.errs.map((e) => e.slice(0, 80)); await P.shot(`${out}/yr_${n}_${suffix}.png`); res[`yr_${n}`] = r;
  console.log(suffix, 'yr', n, JSON.stringify(r).slice(0, 330)); await P.ctx.close();
}
fs.writeFileSync(`${out}/sryr_${suffix}.json`, JSON.stringify(res, null, 1));
await b.close();
