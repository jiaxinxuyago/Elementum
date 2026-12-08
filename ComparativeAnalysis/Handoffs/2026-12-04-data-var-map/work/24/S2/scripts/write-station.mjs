// B26 S2: write the ten variables' words into tpl_depth.json and tpl_chapters.json (keys beside `units`, so the
// generated modules depth.js and depthChaptersEnergy.js stay as they are), and switch their records in
// variables.json from code to the station. Idempotent: a second run changes nothing.
//   node write-station.mjs <worktree>
import fs from 'node:fs';
import path from 'node:path';
import { patterns } from './s2code.mjs';

const root = path.resolve(process.argv[2] || '.');
const ST = path.join(root, 'Reading/Database/templates/by_axis/json');
const VARS = path.join(root, 'Reading/Database/datamap/variables.json');
const DATE = '2026-12-08';
const P = patterns(root);

// where the app still builds the words (the copy it reads until the resolver batch switches it)
// every code place that still holds the words, as the B25 audit cites it (work/18/audit.json "app"), with the path
// relative to Elementum_App/src as the map writes source paths, and the batch of B26 that switches it
const AUDIT = JSON.parse(fs.readFileSync(path.join(root, 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json'), 'utf8'));
const cited = (id) => { const a = AUDIT.variables.find((x) => x.id === id); if (!a || !a.app || !a.app.length) throw new Error(`the audit cites no code place for ${id}`); return [...a.app, ...(a.also || [])].map((x) => x.replace(/^src\//, '')); };
const BATCH = { 'code.depthResolve.stars_claim': 'R8', 'code.depthResolve.rescue_label': 'R8', 'code.depthResolve.missing_label': 'R8', 'code.depthResolve.shareWords': 'R8', 'code.depthResolve.WHEN': 'R8', 'code.chaptersResolve.claim': 'R9', 'code.chaptersResolve.decade_label': 'R9', 'code.chaptersResolve.brings': 'R9', 'code.ChaptersViews.year_head': 'J2', 'code.ChaptersViews.years_lock': 'J2' };
// places the audit does not cite that hold the same words (found by a search of src in this batch)
const MORE = { 'code.ChaptersViews.years_lock': ['components/journey/ChaptersViews.jsx EnergyChaptersPage lock'] };
const CODE = Object.fromEntries(Object.keys(BATCH).map((id) => [id, [...cited(id), ...(MORE[id] || [])]]));
// what the forms are, for the record's notes
const HOW = {
  'code.depthResolve.stars_claim': 'Four whole sentences: one guest or many, with or without the helper clause. {Count} is the number word.',
  'code.depthResolve.rescue_label': 'Two forms: the label alone, and the words of one decade that brings the protection ({god} is the persona). The code joins the label and each decade with a middle dot.',
  'code.depthResolve.missing_label': 'Seven clauses, joined by the code with a middle dot: no {god} (or the Hour Gate clause with no birth hour), the season clause, and one of four decade clauses.',
  'code.depthResolve.shareWords': 'Four phrases by the share of the one or two leading elements: from 0.72, from 0.6, from 0.5, under 0.5. They fill {share} of the strongest line.',
  'code.depthResolve.WHEN': 'Seven phrases keyed by the decades that bring the protection (now, next, later, as the code keys them, joined by underscores). They fill {when} of the rescue line.',
  'code.chaptersResolve.claim': 'Four whole sentences: with or without the chapter\'s energy ({el}) and the decade you are in ({decade_el}, {an} its article).',
  'code.chaptersResolve.decade_label': 'Two forms: the line ({An} the article with a capital), and the line of the decade you are in, which starts with Now.',
  'code.ChaptersViews.year_head': 'Three forms: the year head, the small line of the year you are in ({fn} the function name, shown alone in other years), and the line on the year a decade turns.',
  'code.ChaptersViews.years_lock': 'One sentence, the lock shown to Free and Seeker in place of the year cards.',
  'code.chaptersResolve.brings': 'Three sentences: the decade you are in brings it, a decade to come brings it from {year}, no decade brings it.',
};

function writeStation(rel, ids) {
  const file = path.join(ST, rel);
  const before = fs.readFileSync(file, 'utf8');
  const doc = JSON.parse(before);
  const c = doc.candidates;
  const add = {};
  for (const id of ids) {
    const { key, forms } = P[id];
    const value = Object.keys(forms).length === 1 && '' in forms ? forms[''] : forms;
    if (key in c && JSON.stringify(c[key]) !== JSON.stringify(value)) throw new Error(`${rel}: candidates.${key} holds other words already. Stopping, nothing written.`);
    if (key === 'units' || key === '__ore') throw new Error(`a key of its own is needed, not ${key}`);
    add[key] = value;
  }
  // candidates: units first, the new keys, then everything else as it was (__ore last)
  const next = {};
  for (const [k, v] of Object.entries(c)) if (k !== '__ore' && !(k in add)) next[k] = v;
  Object.assign(next, add);
  if ('__ore' in c) next.__ore = c.__ore;
  doc.candidates = next;
  const keys = ids.map((id) => `candidates.${P[id].key}`);
  const prov = doc.$provenance || (doc.$provenance = []);
  const row = {
      date: DATE,
      batch: 'B26 S2',
      ruling: 'B26 of the data variable map (owner Q31 and Q33): words the app held only in code take keys of their own in the station, read out of the code by evaluating its own expressions, never retyped. Beside units, so the generated module of units stays as it is. The app reads its code copy until its resolver batch (work/21/PLAN.md R8, R9, J2) switches it to the content file.',
      keys_added: keys,
      words_from: ids.flatMap((id) => CODE[id].map((x) => `Elementum_App/src/${x}`)),
    };
  const at = prov.findIndex((p) => p.batch === 'B26 S2');
  if (at >= 0) prov[at] = row; else prov.push(row);
  const after = JSON.stringify(doc, null, 2) + '\n';
  if (after !== before) fs.writeFileSync(file, after);
  return { rel, changed: after !== before, keys };
}

const ids = Object.keys(P);
const res = [
  writeStation('TEMPLATED/tpl_depth.json', ids.filter((id) => P[id].file === 'TEMPLATED/tpl_depth.json')),
  writeStation('TEMPLATED/tpl_chapters.json', ids.filter((id) => P[id].file === 'TEMPLATED/tpl_chapters.json')),
];

// the map records
const vtext = fs.readFileSync(VARS, 'utf8');
const vdoc = JSON.parse(vtext);
let switched = 0;
for (const v of vdoc.variables) {
  if (!(v.id in P)) continue;
  const { file, key, forms } = P[v.id];
  const n = Object.keys(forms).length;
  const was = v.source;
  v.source = { kind: 'station', path: file, key: `candidates.${key}`, also: CODE[v.id] };
  v.forms = n;
  v.form_axis = n > 1 ? 'PART' : null;
  v.units = n;
  v.written = n;
  v.flags = (v.flags || []).filter((f) => f !== 'NOT_IN_STATION');
  if (v.flag_note) delete v.flag_note.NOT_IN_STATION;
  const note = `Station since ${DATE} (B26 S2): ${file} candidates.${key}. ${HOW[v.id]} The app builds the same words in code (source.also) until batch ${BATCH[v.id]} of B26 reads them from the content file.`;
  const kept = /main run: drawn for every chart/i.test(String(v.notes || '')) ? ' Main run: drawn for every chart.' : '';
  if (was.kind === 'code' || String(v.notes || '').startsWith(`Station since ${DATE}`)) v.notes = note + kept;
  switched++;
}
const vafter = JSON.stringify(vdoc, null, 2) + '\n';
if (vafter !== vtext) fs.writeFileSync(VARS, vafter);
console.log(JSON.stringify({ station: res, records: switched, map_changed: vafter !== vtext }, null, 1));
