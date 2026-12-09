// B26 G2: the records of variables.json after the switch of the six files (R6 to R9).
// For every record that lists a code place in one of the files this batch switched, the place leaves source.also.
// A record left with no code place loses source.also and lock_base (the lock comes off by itself). A record with code
// places left in other files keeps its lock. The contract's list of the five element names is a list of keys printed
// by no screen: it goes to engine_keys (owner Q35), with no change to the file. Run once: a second run changes nothing.
//   node switch-records.mjs <repo root> [--dry]
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(process.argv[2]); const DRY = process.argv.includes('--dry');
const FILE = path.join(ROOT, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(FILE, 'utf8'); const map = JSON.parse(text);
if (JSON.stringify(map, null, 2) + '\n' !== text) throw new Error('variables.json is not in the shape this script writes back');
// the files switched, as source.also spells them, and what each reads now
const SWITCHED = ['content/positions.js', 'components/reading/positionsResolve.js', 'components/journey/journeyData.js', 'components/reading/depthResolve.js', 'components/reading/chaptersResolve.js', 'components/reading/domainsResolve.js'];
const KEYS_ONLY = 'contract/archetypeSchema.js:52 ELEMENTS';
const SRC = path.join(ROOT, 'Elementum_App/src');
const fileOf = (place) => SWITCHED.find((f) => place.startsWith(f + ':') || place.startsWith(f + ' '));
const short = (f) => f.split('/').pop();
const done = [];
for (const v of map.variables) {
  const also = v.source && Array.isArray(v.source.also) ? v.source.also : null;
  if (!also) continue;
  const gone = also.filter((p) => fileOf(p)); const keys = also.filter((p) => p.startsWith(KEYS_ONLY));
  if (!gone.length && !keys.length) continue;
  const left = also.filter((p) => !fileOf(p) && !p.startsWith(KEYS_ONLY));
  const files = [...new Set(gone.map((p) => short(fileOf(p))))];
  let note = '';
  if (gone.length) note += ` B26 G2 (9 December 2026): ${files.join(', ')} ${files.length > 1 ? 'read' : 'reads'} the content file through the loader, so ${gone.length === 1 ? 'its place has' : `its ${gone.length} places have`} left source.also.`;
  if (keys.length) {
    // the engine_keys line: the file, the line and the name are checked by the map loader on that line
    const line = fs.readFileSync(path.join(SRC, 'contract/archetypeSchema.js'), 'utf8').split('\n')[51];
    if (!/\bELEMENTS\b/.test(line)) throw new Error('contract/archetypeSchema.js:52 does not hold ELEMENTS');
    const entry = `${KEYS_ONLY} (the list of the five names in the contract of the archetype fields. A key of the contract, printed by no screen from here. By owner Q35 it stays in code.)`;
    const withKeys = {};
    for (const [k, val] of Object.entries(v)) { if (k === 'lock_base' && !('engine_keys' in withKeys)) withKeys.engine_keys = [entry]; withKeys[k] = val; }
    if (!('engine_keys' in withKeys)) withKeys.engine_keys = [entry];
    for (const k of Object.keys(v)) delete v[k]; Object.assign(v, withKeys);
    note += ` B26 G2 (9 December 2026): the list in contract/archetypeSchema.js is a list of keys that no screen prints, so its place moved from source.also to engine_keys (owner Q35), and the file is unchanged.`;
  }
  if (left.length) { v.source.also = left; note += ' Code places in other files are left, so the lock stays until their batches switch them.'; }
  else { delete v.source.also; if ('lock_base' in v) { delete v.lock_base; note += ' No code place is left, so the lock is off and the words can be edited in the md twin.'; } else note += ' No code place is left.'; }
  v.notes = (v.notes || '').trimEnd() + note;
  done.push({ id: v.id, gone: gone.length, keys: keys.length, left: left.length, lock: 'lock_base' in v });
}
for (const d of done) console.log(`${d.id}: ${d.gone} place${d.gone === 1 ? '' : 's'} out${d.keys ? ', 1 to engine_keys' : ''}, ${d.left} left, lock ${d.lock ? 'stays' : 'off'}`);
console.log(`${done.length} records, ${done.reduce((n, d) => n + d.gone, 0)} places out, ${done.filter((d) => !d.lock).length} with no lock now`);
if (!DRY && done.length) fs.writeFileSync(FILE, JSON.stringify(map, null, 2) + '\n');
