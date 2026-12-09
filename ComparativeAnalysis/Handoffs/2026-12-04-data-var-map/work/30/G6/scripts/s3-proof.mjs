// G6 S3 value proof: the words the code typed (read from the base tree's files) against what the switched code reads.
// usage: node s3-proof.mjs <base worktree> <head worktree>
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [B, H] = process.argv.slice(2).map((p) => path.resolve(p));
const old = (f) => fs.readFileSync(path.join(B, 'Elementum_App/src/components', f), 'utf8');
const arr = (f, name) => [...new RegExp(`const ${name} = \\[([^\\]]+)\\];`).exec(old(f))[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const { unit } = await import(pathToFileURL(path.join(H, 'Elementum_App/src/content/readingContentLoader.js')).href);
let bad = 0; const say = (name, ok, more = '') => { if (!ok) bad++; console.log(`${ok ? 'same' : 'DIFFERS'}  ${name}${more}`); };
const NUMW = Array.from({ length: 11 }, (_, i) => unit('code.DepthViews.NUMW', 'one', String(i)));
say('DepthViews.jsx NUMW, 11 words', JSON.stringify(NUMW) === JSON.stringify(arr('journey/DepthViews.jsx', 'NUMW')), ` ${JSON.stringify(NUMW)}`);
const NUM = Array.from({ length: 8 }, (_, i) => { const w = unit('code.DepthViews.NUMW', 'one', String(i)); return i ? w : w.toLowerCase(); });
say('DomainsViews.jsx NUM, 8 words', JSON.stringify(NUM) === JSON.stringify(arr('journey/DomainsViews.jsx', 'NUM')), ` ${JSON.stringify(NUM)}`);
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) say(`seat head number ${n}`, NUMW[n].toLowerCase() === arr('journey/DepthViews.jsx', 'NUMW')[n].toLowerCase());
const S = (member, form, values) => unit('code.MetricBars.stand_words', member, form, '-', values ? { values } : undefined);
const fallback = /\|\| '([^']+)'\} metrics/.exec(old('journey/MetricBars.jsx'))[1];
let n = 0, m = 0;
for (const fl of ['Body', 'Mind', 'Expression', 'Action', 'Order', '', null, undefined, '{label}', '$&', 0]) for (const fn of ['Body', '', null, undefined]) {
  const mm = { functionLabel: fl, function: fn };
  n++; if (S('frame', 'aria.list', { label: String(mm.functionLabel || mm.function || S('frame', 'aria.list_fallback')) }) !== `${mm.functionLabel || mm.function || fallback} metrics`) m++;
  n++; if (S('frame', 'aria.list', { label: String(mm.functionLabel) }) !== `${mm.functionLabel} metrics`) m++;
}
say(`MetricBars.jsx:16 and :29 list labels, ${n} cases`, m === 0, `, ${m} differ`);
process.exit(bad ? 1 : 0);
