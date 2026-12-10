// node sheets.mjs <shots dir> <out dir> : the side-by-side sheets for the owner. Each sheet puts a card of the seven-section page
// (left, as it is today) beside the page of the guided reading where its blocks now stand (right, the dev link).
import fs from 'node:fs';
import path from 'node:path';
import { launch } from './lib.mjs';
const [dir, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const pick = (base) => (fs.existsSync(`${dir}/${base}_whole.png`) ? `${base}_whole.png` : `${base}.png`);
const SHEETS = [
  ['F1_head', 'The head card: the element line, the recognition line, the manifesto and what a Day Master is', 'A_old_p01', 'A_name_p02', 'Page 2 of 9, "Your Day Master". The plate and the taichi mark were not folded.'],
  ['F2_edge', 'How your edge is built', 'A_old_p06', 'A_name_p02', 'Page 2 of 9, under the rule. The edge painting was not folded.'],
  ['F3_sign', 'The sign: what the core element is', 'A_old_p02', 'A_name_p03', 'Page 3 of 9, under the core energy\'s name and share. The overview was already on page 1.'],
  ['F4_nature', 'Your nature: the as line, what you might notice, the contrast', 'A_old_p03', 'A_name_p04', 'Page 4 of 9. The inscription was already on page 1 and the nature on page 3. The nature painting was not folded.'],
  ['F5_type', 'Your type, the step to start with, the circle and its two doors', 'A_old_p07', 'A_name_p09', 'Page 9 of 9, the last page, before the next card.'],
  ['F5b_type_balanced', 'Your type on a Balanced chart: the type line in place of the need, the step and the circle', 'C_old_p07', 'C_name_p09', 'Page 9 of 9 of an invented Balanced chart.'],
  ['N1_five', 'Not folded: Through your five energies', 'A_old_p04', 'A_name_p07', 'Left: the card, top of a long scroll. Right: page 7, whose rows each open the energy\'s own page with the same five lines.'],
  ['N2_run', 'Not folded: How you run', 'A_old_p05', 'A_name_p06', 'Left: the card. Right: page 6, which says what the condition means and what helps in its own words.'],
];
const b = await launch(); const ctx = await b.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 }); const page = await ctx.newPage();
const made = [];
for (const [id, title, left, right, where] of SHEETS) {
  const L = pick(left); const R = `${right}.png`;
  if (!fs.existsSync(`${dir}/${L}`) || !fs.existsSync(`${dir}/${R}`)) { console.log('missing', id, L, R); continue; }
  const u = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
  await page.setContent(`<!doctype html><html><head><style>
    body{margin:0;background:#f4efe4;font-family:Georgia,serif;color:#2b2620}
    .s{padding:22px 26px 28px} h1{font-size:20px;font-weight:600;margin:0 0 4px} p{margin:0 0 14px;font-size:14px;color:#5b5145}
    .row{display:flex;gap:28px;align-items:flex-start} .c{width:390px} .c b{display:block;font-size:13px;margin:0 0 6px;letter-spacing:.4px}
    .c img{width:390px;display:block;border:1px solid #cfc3ad;border-radius:6px}
  </style></head><body><div class="s"><h1>${title}</h1><p>${where}</p><div class="row">
    <div class="c"><b>Before: the seven-section Day Master page (${L.replace('.png', '')})</b><img src="${u(L)}"></div>
    <div class="c"><b>After: the guided reading on the dev link (${R.replace('.png', '')})</b><img src="${u(R)}"></div>
  </div></div></body></html>`);
  await page.waitForTimeout(200);
  const f = `${out}/sheet_${id}.png`; await page.screenshot({ path: f, fullPage: true }); made.push(path.basename(f)); console.log(f);
}
fs.writeFileSync(`${out}/sheets.json`, JSON.stringify(made, null, 1)); await b.close();
