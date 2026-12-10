// B26 S1 proof (PLAN.md section 5, item 3 for an S batch).
// node proof-s1.mjs <worktree> <main reading-content.json>
//  1. every unit of the twelve S1 variables, read back with unit() from the content file, equals the code words
//     for every member and form (code read by codeWords.mjs from the app code, never retyped), and the file holds
//     no other unit of them.
//  2. the units that were in the file on main are unchanged: every variable of main's file deep-equal, and the
//     out_of_reach list equal.
//  3. the fill-ins of the template words resolve as the code fills them (a sample per template variable).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { codeWords } from './codeWords.mjs';

const WT = path.resolve(process.argv[2]);
const MAIN = process.argv[3];
const app = path.join(WT, 'Elementum_App');
const file = JSON.parse(fs.readFileSync(path.join(app, 'src/content/reading-content.json'), 'utf8'));
const { createReadingContent } = await import(pathToFileURL(path.join(app, 'src/content/readingContentLoader.js')).href);
const rc = createReadingContent(file);
const want = await codeWords(app);

let units = 0; let same = 0; const diffs = [];
for (const [v, members] of Object.entries(want)) {
  if (!rc.has(v)) { diffs.push(`${v}: not in the file`); continue; }
  let n = 0;
  for (const [m, forms] of Object.entries(members)) for (const [f, w] of Object.entries(forms)) {
    units++; n++;
    const got = rc.unit(v, m, f, '-');
    if (got === w) same++; else diffs.push(`${v} > ${m} > ${f}: file ${JSON.stringify(got)} code ${JSON.stringify(w)}`);
  }
  // no unit of the variable beyond the code's
  const all = rc.units(v);
  let held = 0;
  for (const m of Object.values(all)) for (const f of Object.values(m)) held += Object.keys(f).length;
  if (held !== n) diffs.push(`${v}: the file holds ${held} units, the code ${n}`);
  if (rc.members(v).length !== Object.keys(members).length) diffs.push(`${v}: members() gives ${rc.members(v).length}`);
}
console.log(`1. S1 units read back with unit(): ${same} of ${units} equal the code words, ${diffs.length} differences, 12 variables: ${Object.keys(want).length}`);

const main = JSON.parse(fs.readFileSync(MAIN, 'utf8'));
let kept = 0; let changed = 0; let oldUnits = 0;
const count = (o) => (typeof o === 'string' ? 1 : Object.values(o).reduce((n, x) => n + count(x), 0));
for (const [v, x] of Object.entries(main.variables)) {
  oldUnits += count(x);
  if (JSON.stringify(file.variables[v]) === JSON.stringify(x)) kept++; else { changed++; diffs.push(`main variable ${v} changed`); }
}
const newOnly = Object.keys(file.variables).filter((v) => !(v in main.variables));
const oor = JSON.stringify(file.out_of_reach) === JSON.stringify(main.out_of_reach);
console.log(`2. main's variables unchanged: ${kept} of ${Object.keys(main.variables).length} (${oldUnits} units), changed ${changed}. New variables: ${newOnly.length} (${newOnly.filter((v) => v in want).length} of them S1). out_of_reach equal: ${oor}. Counts: main ${JSON.stringify(main.counts)}, now ${JSON.stringify(file.counts)}`);
if (!oor) diffs.push('out_of_reach changed');
for (const v of newOnly) if (!(v in want)) diffs.push(`new variable ${v} is not an S1 variable`);

// 3. fill-ins resolve as the code fills them
const fills = [
  ['code.journeyData.REL_HEAD_FALLBACK', 'body', { El: 'Fire', 'the archetype': 'the Oak' }, 'Fire strengthens the Oak'],
  ['code.EnergyJourney.RelationMark', 'mind', { El: 'Water' }, 'Water feeds you'],
  ['code.EnergyJourney.RelationMark', 'expression', { El: 'Fire' }, 'You feed Fire'],
];
const { RELATIONS } = await import(pathToFileURL(path.join(app, 'src/content/dailyGuidance.js')).href);
for (const [k, m] of [['self', 'body'], ['resource', 'mind'], ['output', 'expression'], ['wealth', 'action'], ['officer', 'order']]) fills.push(['code.dailyGuidance.RELATIONS', m, { dm: 'Wood', today: 'Metal' }, RELATIONS[k].narrative('Wood', 'Metal'), 'narrative']);
let fok = 0;
for (const [v, m, values, expect, form = '-'] of fills) { const got = rc.unit(v, m, form, '-', { values }); if (got === expect) fok++; else diffs.push(`fill ${v} ${m}: ${JSON.stringify(got)} against ${JSON.stringify(expect)}`); }
console.log(`3. fill-ins: ${fok} of ${fills.length} resolve to the words the code builds`);
if (diffs.length) { console.log('DIFFERENCES:'); for (const d of diffs) console.log(`  ${d}`); process.exit(1); }
console.log('PASS');
