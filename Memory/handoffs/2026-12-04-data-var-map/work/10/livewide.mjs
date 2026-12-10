// node livewide.mjs <base> <out dir> <suffix> <routes...> : every route of the app on a build without dev tools,
// as Free and as Advisor (who owns a Self-Report), one screen each, for a pixel compare of two builds.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix, ...routes] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' };
for (const [tier, opts] of [['free', { tier: 'free' }], ['advisor', { tier: 'advisor', selfReport: SR }]]) {
  const P = await session(b, base, opts); const texts = {};
  for (const r of routes) {
    if (['loading', 'reveal', 'welcome'].includes(r)) continue;   // they move on by themselves or play a film: not a still screen
    await P.hash(r, r === 'app-consultant' ? 5500 : 1700);
    texts[r] = (await P.text()).replace(/\s+/g, ' ').slice(0, 4000);
    await P.shot(`${out}/${tier}_${r}_${suffix}.png`);
  }
  fs.writeFileSync(`${out}/${tier}_${suffix}.texts.json`, JSON.stringify(texts, null, 1)); console.log(tier, Object.keys(texts).length, 'routes', 'page errors', P.errs.length);
  await P.ctx.close();
}
await b.close();
