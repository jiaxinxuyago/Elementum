// node sheets.mjs <shots dir> <out dir> : one sheet for each of the three lines. A row for a Yin chart and a row for a Yang chart:
// the page before (main's dev build), the page after (F18's dev build), and close crops of the line on the seven-section page,
// before and after.
import fs from 'node:fs';
import path from 'node:path';
import { launch } from './lib.mjs';
const [dir, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const SHEETS = [
  ['1_overview', 'The overview, page 1 of 9', 'p1', 'overview', 'A mark before the word Yin or Yang, as the seven-section page draws it on its card The sign. Size 14.'],
  ['2_element_line', 'The element line, page 2 of 9', 'p2', 'elline', 'One mark before the whole line, centred beside it, as the seven-section page draws it on its head card. Size 18.'],
  ['3_edge_line', 'How your edge is built, page 2 of 9', 'p2', 'edge', 'A mark before the word Yin or Yang, as the seven-section page draws it on its card How your edge is built. Size 14.'],
];
const ROWS = { yin: 'An invented Yin chart (11 March 1987, The Field): the dark half marked', yang: 'An invented Yang chart (7 May 1996, The Oak): the light half marked' };
const u = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
const b = await launch(); const ctx = await b.newContext({ viewport: { width: 1420, height: 900 }, deviceScaleFactor: 2 }); const page = await ctx.newPage();
for (const [id, title, pg, line, how] of SHEETS) {
  const rows = Object.entries(ROWS).map(([k, label]) => `<h2>${label}</h2><div class="row">
    <div class="c"><b>Before (dev link today)</b><img src="${u(`${k}_${pg}_before.png`)}"></div>
    <div class="c"><b>After (F18)</b><img src="${u(`${k}_${pg}_after.png`)}"></div>
    <div class="z"><b>The seven-section page</b><img src="${u(`${k}_${line}_old.png`)}"><b>Before</b><img src="${u(`${k}_${line}_before.png`)}"><b>After</b><img src="${u(`${k}_${line}_after.png`)}"></div>
  </div>`).join('');
  await page.setContent(`<!doctype html><html><head><style>
    body{margin:0;background:#f4efe4;font-family:Georgia,serif;color:#2b2620}
    .s{padding:22px 26px 28px} h1{font-size:21px;font-weight:600;margin:0 0 4px} p{margin:0 0 12px;font-size:14px;color:#5b5145}
    h2{font-size:15px;font-weight:600;margin:18px 0 8px}
    .row{display:flex;gap:24px;align-items:flex-start} .c{width:390px} .z{width:520px} b{display:block;font-size:13px;margin:0 0 6px;letter-spacing:.4px}
    .c img{width:390px;display:block;border:1px solid #cfc3ad;border-radius:6px} .z img{width:520px;display:block;border:1px solid #cfc3ad;border-radius:6px;margin:0 0 16px}
  </style></head><body><div class="s"><h1>${title}</h1><p>${how} Phone width 390 x 844, scale 2, the dev build.</p>${rows}</div></body></html>`);
  await page.waitForTimeout(300);
  const f = `${out}/sheet_${id}.png`; await page.screenshot({ path: f, fullPage: true }); console.log(f);
}
await b.close();
