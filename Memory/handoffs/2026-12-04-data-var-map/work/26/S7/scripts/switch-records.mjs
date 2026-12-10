// B26 S7: switch the 10 records of variables.json from code to the station. Only these records change.
// Each code place that still holds the words goes under source.also (file:line, the name on that line where there is
// one, then a note), from the places spec.mjs read the words at. NOT_IN_STATION comes off (one flag rule, round 2).
//   node switch-records.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F } from './spec.mjs';

const root = process.argv[2];
const VARS = path.join(root, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(VARS, 'utf8');
const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back');
const s = spec(root);
const line = (file, n) => fs.readFileSync(path.join(root, 'Elementum_App/src', file), 'utf8').split('\n')[n - 1] || '';
const READS = 'The app reads this code copy until its B26 batch switches the screen.';
// an entry: `<file>:<line> <NAME> (<note>)`. The name is checked on its line. The first entry of a record says who reads it.
const entries = (id) => s.also[id].map(({ place, name, note }, i) => {
  const [file, n] = place.split(':');
  if (!line(file, Number(n)).trim()) throw new Error(`${place} is an empty line`);
  if (name && !new RegExp(`\\b${name}\\b`).test(line(file, Number(n)))) throw new Error(`${place} does not hold ${name}`);
  const words = `${note}${i === 0 ? `. ${READS}` : ''}`;
  return `${place}${name ? ` ${name}` : ''} (${words})`;
});
const SW = {
  'code.chartDepth.STRUCTURE_NAME': { path: F.structure, key: 'candidates.name' },
  'code.positions.GATES': { path: F.gate, key: 'candidates.gate', forms: 10, units: 40, name: 'Words of a gate: its name, the name of its chapter, its part of life and its ages, in every spelling the app prints' },
  'code.MergedViews.pillOf': { path: F.pole, key: 'candidates.pill', forms: 2, units: 6, name: 'Role word of an energy (Grow, Release, Keep), alone and on a button' },
  'code.AlmanacViews.energy_row': { path: F.pole, key: 'candidates.energy_row', units: 5,
    units_reason: '5: one phrase a pole (3), and the two heads of the row, which no pole keys (row.over when the ground matches, row.under for the ground row).',
    beside: { row: 'The two heads of the energy row: the element over a matching ground, and the ground row under it. The same for every pole.' } },
  'code.positions.DOMAIN_TAXONOMY': { path: F.domain, key: 'candidates.name' },
  'code.domainsResolve.OWN': { path: F.domain, key: 'candidates.own' },
  'code.depthResolve.statusLabel': { path: F.status, key: 'candidates.label' },
  'code.depthResolve.need_label': { path: F.shown, key: 'candidates.need_label', forms: 2, units: 13, unreachable: ['need_label.rank.need'],
    name: 'Label of a season need: the state word in the label and under the stem seal, the rank words, the lines of a stem the chart does not hold, and the frame of the label',
    units_reason: '13: two state words a state (word in the label, figure under the stem seal, 6), and the lines no state keys: four rank words a reader can meet, two lines for a stem the chart does not hold, and the frame of the label. One more word is written and out of reach: the rank word need, for a fourth first-rank need, and no cell of the season table (engine/depth/seasonTable.js) asks for more than three.',
    beside: { rank: 'The rank of a need (first need, second need, third need, need, support): the same five words whatever the state.', absent: 'A stem the season asks for that the chart does not hold: no state of SHOWN. The season figure prints one of two lines under its seal.', frame: 'The frame of the label, which the rank word, the stem, the persona and the state word fill.' } },
  'code.depthResolve.bond_label': { path: F.bond, key: 'candidates.label', forms: 3, units: 13,
    units_reason: '13 of 18: a verb and a line for each of the six kinds, and one more line for a punishment of three branches (trio), which joins three or four gates. No other kind has a second line.' },
  'code.BlueprintFigures.TIE_ZH': { path: F.bond, key: 'candidates.sign_zh', units: 6, dropReason: true },
};
let n = 0;
for (const v of doc.variables) {
  const w = SW[v.id];
  if (!w) continue;
  n++;
  const old = v.source; const oldUnits = v.units; const oldForms = v.forms;
  v.source = { kind: 'station', path: w.path, key: w.key, also: entries(v.id) };
  if (w.forms) { v.forms = w.forms; v.form_axis = 'PART'; }
  if (w.units) { v.units = w.units; v.written = w.units; }
  const prod = v.count * v.forms * v.alternates;
  if (w.dropReason || v.units === prod) delete v.units_reason; else v.units_reason = w.units_reason || v.units_reason;
  if (!v.units_reason && v.units !== prod) throw new Error(`${v.id}: units ${v.units} and no reason`);
  if (w.name) v.name = w.name;
  if (w.beside) v.members_beside_axis = w.beside;
  if (w.unreachable) { v.written_unreachable = w.unreachable.length; v.written_unreachable_cells = w.unreachable; }
  v.flags = v.flags.filter((x) => x !== 'NOT_IN_STATION'); if (v.flag_note) delete v.flag_note.NOT_IN_STATION;
  const was = `${old.kind}: ${old.path}, ${old.key}`;
  const counts = v.units !== oldUnits || v.forms !== oldForms ? ` Forms ${v.forms}${v.forms > 1 ? ' (PART)' : ''}, units ${v.units} (the map counted forms ${oldForms}, units ${oldUnits}): each spelling the code types is a unit of its own${v.units_reason ? ', see units_reason' : ''}.` : '';
  const beside = w.beside ? ` Members beside the axis: ${Object.keys(w.beside).join(', ')} (members_beside_axis).` : '';
  v.notes = `${(v.notes || '').trim()}${v.notes ? ' ' : ''}B26 S7 (8 December 2026): the words moved into the station file beside the card of ${v.axis} (owner Q34), read from the code by script, never retyped.${counts}${beside} Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: ${was}.`;
}
if (n !== 10) throw new Error(`switched ${n} records, not 10`);
fs.writeFileSync(VARS, JSON.stringify(doc, null, 2) + '\n');
console.log(`switched ${n} records`);
