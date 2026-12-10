// node marks.mjs <base> <out.json> : for the 20 invented charts of fit.mjs, the text of every page of the guided reading and
// each taichi mark on it: the line it sits in, its side (yin or yang), its size, and the word after it.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2);
const CH = [[1987,3,11,14],[1971,3,11,14],[1972,8,2,6],[1973,3,11,14],[1977,3,11,14],[1972,5,7,21],[1971,8,2,6],[1973,8,2,6],[1974,3,11,14],[1971,5,7,21],[1980,3,11,14],[1996,5,7,21],[1986,11,20,10],[1984,5,7,21],[1976,8,2,6],[1985,8,2,6],[1994,8,2,6],[1983,11,20,10],[1974,11,20,10],[1981,5,7,21]];
const b = await launch(); const res = [];
for (const [y, mo, d, h] of CH) {
  const P = await session(b, base, { tier: 'free', birth: { year: y, month: mo, day: d, hour: h } });
  await P.hash('app-reading', 2200);
  await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click()); await sleep(1000);
  const pages = [];
  for (let i = 0; i < 14; i++) {
    pages.push(await P.page.evaluate(() => {
      const s = document.querySelector('.jscreen.active');
      const pg = [...s.querySelectorAll('.dmr-page')].find((e) => !e.hasAttribute('data-lf-off'));
      const mk = [...pg.querySelectorAll('svg.taichi')].map((e) => { const r = e.getBoundingClientRect(); const line = e.closest('p, h2'); return { line: line?.className, side: e.classList.contains('yin') ? 'yin' : 'yang', w: +r.width.toFixed(2), word: (e.nextSibling?.textContent || '').split(/[ ,]/)[0] }; });
      return { cls: (pg.className || '').replace('paper dmr-page ', ''), text: pg.innerText.replace(/\s+/g, ' ').trim(), marks: mk };
    }));
    const went = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
    if (!went) break; await sleep(380);
  }
  const stem = await P.page.evaluate(() => document.querySelector('.jscreen.active .dmr-han')?.innerText);
  res.push({ chart: `${y}-${mo}-${d} ${h}`, stem, pages });
  console.log(`${y}-${mo}-${d} ${h} ${stem} ` + pages.filter((p) => p.marks.length).map((p) => `${p.cls}: ` + p.marks.map((m) => `${m.side}${m.w}@${m.line.replace('paper-', '')}>${m.word}`).join(' ')).join(' | '));
  await P.ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
