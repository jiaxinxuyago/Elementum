// B32: the 11 planned records name the station key of their variable. Status, counts and everything else stay.
//   node set-records.mjs <repo root>
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || '.');
const file = path.join(root, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(file, 'utf8');
const doc = JSON.parse(text);
const indent = (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1];
const write = (o) => JSON.stringify(o, null, indent) + (/\n$/.test(text) ? '\n' : '');
if (write(doc) !== text) throw new Error('variables.json is not in a layout the script writes back byte for byte');
const T = '00_NEW_AXES/1_TO_WRITE';
const PLACE = {
  'ELEMENT_GOD.edge_latent': ['ELEMENT_GOD/*.json', 'candidates.edge_latent', 'the file of each member holds the key'],
  'MEASURES.function_line': ['FUNCTION_METRICS/*.json', 'candidates.function_line', 'the file of each function holds the key, then the bar, the band and, for a trait, the side'],
  'MEASURES.day_ask': [`${T}/DAY_MEASURE/day_measures.json`, 'candidates.ask', 'one key a measure'],
  'MEASURES.day_line': [`${T}/DAY_MEASURE_BAND/day_measure_bands.json`, 'candidates.line', 'one key a member, then the alternate a or b'],
  'MEASURES.pair_ask': [`${T}/PAIR_MEASURE/pair_measures.json`, 'candidates.ask', 'one key a measure'],
  'MEASURES.pair_line': [`${T}/PAIR_MEASURE_BAND/pair_measure_bands.json`, 'candidates.line', 'one key a member'],
  'MEASURES.domain_ask': [`${T}/DOMAIN_MEASURE/domain_measures.json`, 'candidates.ask', 'one key a measure'],
  'MEASURES.domain_line': [`${T}/DOMAIN_MEASURE_BAND/domain_measure_bands.json`, 'candidates.line', 'one key a member'],
  'tpl_almanac · GOD · month_line': ['TEMPLATED/tpl_almanac.json', 'candidates.month_line', 'beside units, by god, part of life and side'],
  'tpl_almanac · ENERGY · day_portrait': ['TEMPLATED/tpl_almanac.json', 'candidates.day_portrait', 'beside units, by function and state, a list of the two paragraphs'],
  'tpl_almanac · ENERGY · month_portrait': ['TEMPLATED/tpl_almanac.json', 'candidates.month_portrait', 'beside units, by function and state, a list of the two paragraphs'],
};
let n = 0;
for (const v of doc.variables) {
  const p = PLACE[v.id];
  if (!p) continue;
  if (v.status !== 'planned' || v.written !== 0 || v.source.kind !== 'station') throw new Error(`${v.id}: not a planned station record with nothing written`);
  const say = `B32: its place in the station is ${p[1]} (${p[2]}). Every key is there and holds null, an empty place marked to write (owner Q32), and a line is written in the md twin (owner Q37). Nothing is written yet.`;
  v.source = { ...v.source, path: p[0], key: p[1] };
  if (!String(v.notes || '').includes('B32: its place in the station')) v.notes = `${v.notes ? `${v.notes} ` : ''}${say}`;
  n++;
}
if (n !== Object.keys(PLACE).length) throw new Error(`found ${n} of ${Object.keys(PLACE).length} records`);
fs.writeFileSync(file, write(doc));
console.log(`set the station key of ${n} records in variables.json`);
