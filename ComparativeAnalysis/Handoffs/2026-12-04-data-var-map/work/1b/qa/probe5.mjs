import fs from 'node:fs'; import { boot, sleep } from './lib.mjs';
const W = await boot({}); await W.seed({ year: 1988, month: 11, day: 3, hour: null, hourUnknown: true, timeUnknown: true }, 'seeker');
await W.go('app-reading', 1600); await W.cap('nh reading tab'); await W.go('app-pillars', 1400); await W.cap('nh pillars'); await W.go('app-profile', 1300); await W.cap('nh profile');
await W.jgo('run'); await W.walk('nh run'); for (const el of ['metal', 'water']) { await W.jgo('sheet', el); await W.cap(`nh sheet ${el}`); }
await W.jgo('domains'); await W.cap('nh domains hub'); await W.jgo('domain', 'Family'); await W.walk('nh domain Family'); await W.jgo('chapters'); await W.walk('nh chapters'); await W.jgo('blueprint'); await W.walk('nh blueprint');
await W.go('app-guidance', 1300); await W.cap('nh guidance'); await W.go('app-today', 1300); await W.cap('nh almanac hub'); await W.go('reveal', 2500); for (let i = 0; i < 12; i++) { await sleep(800); await W.cap(`nh reveal t${i}`); await W.page.mouse.click(195, 500).catch(() => {}); }
const all = W.stops.map((s) => s.t).join('\n'); const hits = new Set(); for (const m of all.replace(/\n/g, ' / ').matchAll(/[^/.]{0,70}\b(hour|Hour|HOUR)\b[^/.]{0,70}/g)) hits.add(m[0].trim());
console.log('hour lines', hits.size); for (const h of [...hits].slice(0, 22)) console.log(' -', h);
console.log('hour chip', /Cast without your hour/.test(all), '| HOUR UNSET', /HOUR UNSET/.test(all), '| unset col', await W.page.evaluate(() => !!document.querySelector('.bz-col.unset')));
fs.writeFileSync('cap-probe5-nohour-seeker-on.json', JSON.stringify({ stops: W.stops, errs: W.errs })); await W.close();
