import fs from 'node:fs'; import { boot, CHARTS, sleep } from './lib.mjs';
for (const [name, tier] of [['ref', 'advisor'], ['bal', 'seeker']]) {
  const W = await boot({}); await W.seed(CHARTS[name], tier);
  await W.go('app-reading', 1600);
  const ok = await W.click('.v5-iddoor', 0, 1400); const scr = await W.page.evaluate(() => document.querySelector('.jscreen.active')?.dataset.screen);
  let n = 0; if (ok) { n = await W.walk(`${name} daymaster screen`); const ex = await W.page.evaluate(() => { const v = [...document.querySelectorAll('.jscreen.active [aria-expanded="false"]')].filter((e) => e.getClientRects().length); v.forEach((e) => e.click()); return v.length; }); await sleep(500); await W.cap(`${name} daymaster screen +expanded(${ex})`); }
  console.log(name, 'door', ok, 'screen', scr, 'pages', n, '|', (W.stops[0]?.t || '').replace(/\n+/g, ' / ').slice(0, 400));
  // the type line doors on the reading tab
  await W.go('app-reading', 1400); const doors = await W.page.evaluate(() => [...document.querySelectorAll('.jscreen.active button, .jscreen.active [role="button"]')].filter((e) => e.getClientRects().length).map((b) => (String(b.className).split(' ').slice(0, 2).join('.') + '|' + (b.getAttribute('aria-label') || b.innerText.slice(0, 28).replace(/\n/g, ' ')))));
  if (name === 'ref') console.log('reading tab doors', doors.length, doors.slice(0, 40));
  fs.writeFileSync(`cap-probe7-${name}-${tier}-on.json`, JSON.stringify({ stops: W.stops, errs: W.errs })); await W.close();
}
