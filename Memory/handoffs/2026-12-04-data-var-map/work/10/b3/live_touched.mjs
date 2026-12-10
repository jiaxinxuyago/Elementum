// node live_touched.mjs <base> <out dir> <suffix> : the screens batch 3 touches, on a build without dev tools, for a pixel
// compare of two builds. Free, Seeker and Advisor (no Self-Report), 390 x 844 at scale 2, clock 5 December 2026.
// The Self-Report screen twice (top, and its line under "What it tunes"). Writes <tier>_<route>_<suffix>.png and texts.
import fs from 'node:fs';
import { launch, session, sleep } from '../lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const ROUTES = ['app-pillars', 'app-day', 'app-month', 'app-year', 'app-compat', 'app-guidance', 'app-codex', 'app-reading', 'app-selfreport'];
const b = await launch(); const texts = {};
for (const tier of ['free', 'seeker', 'advisor']) {
  const P = await session(b, base, { tier, date: '2026-12-05' });
  for (const r of ROUTES) {
    await P.hash(r, 2000); texts[`${tier}_${r}`] = (await P.text()).replace(/\s+/g, ' ').slice(0, 3000);
    await P.shot(`${out}/${tier}_${r}_${suffix}.png`);
    if (r === 'app-selfreport') {
      await P.page.evaluate(() => { const e = [...document.querySelectorAll('.el-frame div')].find((x) => /^(Feeds directly|Puts your readings)/.test(x.textContent.trim())); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(400);
      await P.shot(`${out}/${tier}_${r}-foot_${suffix}.png`);
    }
  }
  console.log(suffix, tier, ROUTES.length, 'routes, page errors', P.errs.length); await P.ctx.close();
}
fs.writeFileSync(`${out}/texts_${suffix}.json`, JSON.stringify(texts, null, 1));
await b.close();
