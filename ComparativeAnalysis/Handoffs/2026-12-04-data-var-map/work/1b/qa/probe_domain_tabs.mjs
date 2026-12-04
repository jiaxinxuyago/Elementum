import fs from 'node:fs'; import { boot, CHARTS, sleep } from './lib.mjs';
const [chart = 'ref', tier = 'advisor', design = 'on'] = process.argv.slice(2);
const W = await boot({ design }); await W.seed(CHARTS[chart], tier); console.log('dp2', await W.dp2());
for (const d of ['Career', 'Wealth', 'Love', 'Family', 'Social', 'Health', 'Mind', 'Growth']) {
  await W.jgo('domain', d); const n0 = await W.walk(`domain ${d} tab0`);
  await W.rewind(); const tabs = await W.has('.dpp-tab'); let r = [n0];
  for (const i of [1, 2]) { await W.rewind(); await sleep(300); const ok = await W.click('.dpp-tab', i); r.push(ok ? await W.walk(`domain ${d} tab${i}`) : 'noclick'); if (d === 'Career' && i === 1) await W.shot(`shot-domain-career-bydecade-${chart}-${tier}-${design}.png`); }
  console.log(d, 'tabs', tabs, 'pages', r.join(' '));
}
fs.writeFileSync(`cap-domaintabs-${chart}-${tier}-${design}.json`, JSON.stringify({ stops: W.stops, errs: W.errs }));
console.log('stops', W.stops.length, 'errs', W.errs.length, W.errs.slice(0, 2)); await W.close();
