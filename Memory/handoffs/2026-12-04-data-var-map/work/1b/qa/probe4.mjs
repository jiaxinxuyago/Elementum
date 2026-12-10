import fs from 'node:fs'; import { boot, CHARTS, sleep } from './lib.mjs';
const W = await boot({}); await W.seed(CHARTS.ref, 'seeker'); const p = W.page;
await W.go('app-pillars', 1600);
const q = (sel) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length > 0).map((e) => e.innerText.replace(/\n/g, ' ')).slice(0, 8), sel);
console.log('dp2', await W.dp2(), '| pos-gatezh', await q('.pos-gatezh'), '| pos-zh', await q('.pos-zh'), '| pos-term', await q('.pos-term'));
await W.cap('pillars'); const t = await W.text(); console.log('zh condition words on pillars', (t.match(/中和|克泄耗|身强|生助|身弱/g) || []));
fs.writeFileSync('cap-probe4-ref-seeker-on.json', JSON.stringify({ stops: W.stops, errs: W.errs })); await W.close();
