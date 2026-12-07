// node fit.mjs <base> <out.json> : every page of the guided reading for a set of invented charts, its height against the screen.
// A page fits when the reader's scroll does not move (the scroll box is no taller than the box).
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2);
const CH = [[1987,3,11,14],[1971,3,11,14],[1972,8,2,6],[1973,3,11,14],[1977,3,11,14],[1972,5,7,21],[1971,8,2,6],[1973,8,2,6],[1974,3,11,14],[1971,5,7,21],[1980,3,11,14],[1996,5,7,21],[1986,11,20,10],[1984,5,7,21],[1976,8,2,6],[1985,8,2,6],[1994,8,2,6],[1983,11,20,10],[1974,11,20,10],[1981,5,7,21]];
const b = await launch(); const res = [];
for (const [y, mo, d, h] of CH) {
  const P = await session(b, base, { tier: 'free', birth: { year: y, month: mo, day: d, hour: h } });
  await P.hash('app-reading', 2200);
  await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click()); await sleep(1000);
  const rows = [];
  for (let i = 0; i < 14; i++) {
    const r = await P.page.evaluate(() => {
      const s = document.querySelector('.jscreen.active'); const sw = s.querySelector('.scrollwrap');
      const pg = [...s.querySelectorAll('.dmr-page')].find((e) => !e.hasAttribute('data-lf-off'));
      const nx = s.querySelector('.lf-next');
      return { cls: (pg?.className || '').replace('paper dmr-page ', ''), h: Math.round(pg?.getBoundingClientRect().height), over: sw.scrollHeight - sw.clientHeight, next: !!nx, meta: s.querySelector('.lf-meta')?.innerText };
    });
    rows.push(r);
    const went = await P.page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
    if (!went) break; await sleep(380);
  }
  const head = await P.page.evaluate(() => document.querySelector('.jscreen.active .bl.el-back')?.innerText);
  res.push({ chart: `${y}-${mo}-${d} ${h}`, head, rows });
  console.log(`${y}-${mo}-${d} ${h} ${head} ` + rows.map((r) => `${r.cls}:${r.h}${r.over > 0 ? '!+' + r.over : ''}`).join(' '));
  await P.ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
