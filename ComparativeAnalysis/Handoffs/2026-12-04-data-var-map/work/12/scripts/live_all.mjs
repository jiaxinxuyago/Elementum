// node live_all.mjs <base> <out dir> <suffix> : every still route of the app (FLOW in App.jsx but welcome, loading and reveal,
// which move on by themselves) on a build, as Free, Seeker (no Self-Report) and Advisor (owns a Self-Report, has not agreed
// to the Mentor's notice, so the Mentor shows it). 390 x 844 at scale 2, clock 5 December 2026 10:00 for every run.
// Writes <tier>_<route>_<suffix>.png, texts_<suffix>.json and notice_<suffix>.json.
import fs from 'node:fs';
import { launch, session } from '../../10/lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const ROUTES = ['step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'app-today', 'app-day', 'app-month', 'app-year',
  'app-guidance', 'app-reading', 'app-daymaster', 'app-pillars', 'app-codex', 'app-draw', 'app-manual', 'app-selfreport', 'app-consultant', 'app-compat',
  'compat-friends', 'app-profile', 'chart-resonance'];
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' };
const texts = {}; const notice = {}; const errs = {};
for (const [tier, opts] of [['free', { tier: 'free' }], ['seeker', { tier: 'seeker' }], ['advisor', { tier: 'advisor', selfReport: SR }]]) {
  const P = await session(b, base, { ...opts, date: '2026-12-05' });
  for (const r of ROUTES) {
    await P.hash(r, r === 'app-consultant' ? 5500 : 1700);
    texts[`${tier}_${r}`] = (await P.text()).replace(/\s+/g, ' ').slice(0, 4000);
    if (r === 'app-consultant') notice[tier] = await P.page.evaluate(() => { const p = [...document.querySelectorAll('.el-frame p')].find((e) => /AI provider/.test(e.textContent)); return p ? p.textContent.replace(/\s+/g, ' ').trim() : null; });
    await P.shot(`${out}/${tier}_${r}_${suffix}.png`);
  }
  errs[tier] = P.errs.slice(0, 5);
  console.log(suffix, tier, ROUTES.length, 'routes, page errors', P.errs.length, P.errs.slice(0, 2).join(' | '));
  await P.ctx.close();
}
fs.writeFileSync(`${out}/texts_${suffix}.json`, JSON.stringify(texts, null, 1));
fs.writeFileSync(`${out}/notice_${suffix}.json`, JSON.stringify({ notice, errs }, null, 1));
await b.close();
