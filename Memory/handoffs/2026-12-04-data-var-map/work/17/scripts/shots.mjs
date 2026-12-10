// node shots.mjs <base> <out dir> <tag> : on a dev build (DP2 on), for two invented charts (a Yin stem and a Yang stem), pages 1 and 2
// of the guided reading from the seal, and a close crop of each of the three lines: the overview (page 1), the element line and the
// edge line (page 2). With tag "old" it takes the same three lines on the seven-section page, through its dev door. 390 x 844, scale 2.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, tag] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const CHARTS = { yin: [1987, 3, 11, 14], yang: [1996, 5, 7, 21] };
const next = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
const crop = async (P, sel, f) => { const l = P.page.locator(sel).first(); await l.scrollIntoViewIfNeeded(); await sleep(250); const box = await l.boundingBox(); await P.page.screenshot({ path: f, clip: { x: Math.max(0, box.x - 8), y: box.y - 8, width: Math.min(390 - Math.max(0, box.x - 8), box.width + 16), height: box.height + 16 } }); };
const b = await launch(); const index = [];
for (const [k, [y, mo, d, h]] of Object.entries(CHARTS)) {
  const P = await session(b, base, { tier: 'free', birth: { year: y, month: mo, day: d, hour: h } });
  await P.hash('app-reading', 2600);
  if (tag === 'old') {
    await P.page.evaluate(() => window.__journeyGo?.('daymaster'));
    const L = { elline: '.jscreen.active .dmp-head .dmp-elline', overview: '.jscreen.active .dmp-signcard p.dmp-body', edge: '.jscreen.active .dmp-sec.dmp-inked:not(.dmp-signcard) p.dmp-body' };
    for (let i = 0; i < 8; i++) {
      await sleep(900);
      for (const [line, sel] of Object.entries(L)) {
        const on = await P.page.evaluate((s) => { const e = document.querySelector(s); return !!e && !e.closest('[data-lf-off]') && e.getBoundingClientRect().height > 0; }, sel);
        if (on && !fs.existsSync(`${out}/${k}_${line}_old.png`)) { await crop(P, sel, `${out}/${k}_${line}_old.png`); index.push(`${k}_${line}_old.png`); }
      }
      if (!(await next(P))) break;
    }
  } else {
    await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click());
    await sleep(1100); await P.shot(`${out}/${k}_p1_${tag}.png`);
    await crop(P, '.jscreen.active .dmr-p1 > p.paper-p', `${out}/${k}_overview_${tag}.png`);
    await next(P); await sleep(1100); await P.shot(`${out}/${k}_p2_${tag}.png`);
    await crop(P, '.jscreen.active .dmr-pline h2.dmr-elline', `${out}/${k}_elline_${tag}.png`);
    await crop(P, '.jscreen.active .dmr-pline p.dmr-edge', `${out}/${k}_edge_${tag}.png`);
    index.push(...['p1', 'overview', 'p2', 'elline', 'edge'].map((x) => `${k}_${x}_${tag}.png`));
  }
  console.log(tag, k, 'page errors', P.errs.length); await P.ctx.close();
}
console.log(index.join('\n')); await b.close();
