// F10 step 7, as written: 29 variables of variables.json, numbers from meta.map_step
import fs from 'node:fs'; import { LIST } from './lib.mjs';
const ROOT = process.argv[2]; if (!ROOT.includes('scratchpad')) throw new Error('scratch only'); const DATE = '2026-12-04';
const f = ROOT + '/Reading/Database/datamap/variables.json'; const raw = fs.readFileSync(f, 'utf8'); const doc = JSON.parse(raw);
if (JSON.stringify(doc, null, 2) + '\n' !== raw) throw new Error('variables.json does not read back unchanged');
let edited = 0, left = 0, hadStation = 0, noNotes = 0, toZero = 0;
for (const [id, step] of Object.entries(LIST.meta.map_step)) {
  const v = doc.variables.find((x) => x.id === id); if (!v) throw new Error('no variable ' + id);
  if (/^leave as it is/.test(step.edit)) { left++; continue; }
  const n = step.retired; if (!(v.written_unreachable >= n)) throw new Error(`${id}: written_unreachable ${v.written_unreachable} < ${n}`);
  v.written_unreachable -= n; if (v.written_unreachable === 0) { delete v.written_unreachable; toZero++; }
  if ('station_units' in v) { v.station_units -= n; hadStation++; }
  const s = `${n} lines retired to __ore on ${DATE} (ruling Q7, backlog F10).`;
  if (typeof v.notes !== 'string' || !v.notes) { noNotes++; v.notes = s; } else v.notes = `${v.notes} ${s}`;
  edited++;
}
fs.writeFileSync(f, JSON.stringify(doc, null, 2) + '\n');
console.log('edited', edited, 'left', left, 'of', Object.keys(LIST.meta.map_step).length, '| with station_units', hadStation, '| notes empty before', noNotes, '| out of reach now 0', toZero);
