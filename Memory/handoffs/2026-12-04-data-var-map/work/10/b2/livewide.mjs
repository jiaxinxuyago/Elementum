// node livewide.mjs <base> <out dir> <suffix> : every route of FLOW (App.jsx) on a build, as Free and as Advisor (who owns a
// Self-Report and has not agreed to the Mentor's notice yet, so the Mentor shows its privacy notice), one screen each,
// 390 x 844 at scale 2. The clock is set to 5 December 2026, 10:00, for both builds, so two runs see the same day.
// Writes <tier>_<route>_<suffix>.png, <tier>_<suffix>.texts.json and notice_<suffix>.json (the notice's words).
import fs from 'node:fs';
import { launch, session } from '../lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const ROUTES = ['step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'app-today', 'app-day', 'app-month', 'app-year',
  'app-guidance', 'app-reading', 'app-daymaster', 'app-pillars', 'app-codex', 'app-draw', 'app-manual', 'app-selfreport', 'app-consultant', 'app-compat',
  'compat-friends', 'app-profile', 'chart-resonance'];
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' };
const notice = {};
for (const [tier, opts] of [['free', { tier: 'free' }], ['advisor', { tier: 'advisor', selfReport: SR }]]) {
  const P = await session(b, base, { ...opts, date: '2026-12-05' }); const texts = {};
  for (const r of ROUTES) {
    await P.hash(r, r === 'app-consultant' ? 5500 : 1700);
    texts[r] = (await P.text()).replace(/\s+/g, ' ').slice(0, 4000);
    if (r === 'app-consultant') notice[tier] = await P.page.evaluate(() => { const p = [...document.querySelectorAll('.el-frame p')].find((e) => /AI provider/.test(e.textContent)); return p ? p.textContent.replace(/\s+/g, ' ').trim() : null; });
    await P.shot(`${out}/${tier}_${r}_${suffix}.png`);
  }
  fs.writeFileSync(`${out}/${tier}_${suffix}.texts.json`, JSON.stringify(texts, null, 1));
  console.log(suffix, tier, Object.keys(texts).length, 'routes, page errors', P.errs.length, P.errs.slice(0, 2).join(' | '));
  await P.ctx.close();
}
fs.writeFileSync(`${out}/notice_${suffix}.json`, JSON.stringify(notice, null, 1)); console.log(suffix, 'notice', JSON.stringify(notice));
await b.close();
