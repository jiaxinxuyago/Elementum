// Self-test: every original in a run manifest is a candidate (REA_17 §0 rule 5)
// and must pass its own gate. Writes out/<id>.original.json and validates it.
// The rows of retired fields are skipped, as assemble.mjs --run skips them (no card, so no meta of this run).
//   node selftest.mjs runs/<manifest>.json
import fs from 'node:fs';
import { OUT, isRetired } from './lib.mjs';
import { validate } from './validate.mjs';
const man = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); let fails = 0;
const all = man.rows || man; const rows = all.filter((r) => !isRetired(r.field));
if (rows.length < all.length) console.log(`${all.length - rows.length} rows of retired fields skipped (no card since B31 and Q49)`);
for (const r of rows) {
  const meta = JSON.parse(fs.readFileSync(OUT + r.id + '.meta.json', 'utf8')); const { _inherited, ...orig } = meta.original;
  fs.writeFileSync(OUT + r.id + '.original.json', JSON.stringify(orig, null, 1));
  const R = validate(r.id, OUT + r.id + '.original.json', { quiet: true });
  console.log(`${R.pass ? 'PASS' : 'FAIL'}  ${r.id}${R.pass ? '' : '  ← ' + R.blocking.join(' | ')}${R.repInfo.length ? `  [rep inventory ${R.repInfo.length}]` : ''}${R.zone ? `  [zone ${R.zone.outside.length} outside / ${R.zone.total}w]` : ''}`);
  if (!R.pass) fails++;
}
console.log(fails ? `✗ ${fails} original(s) fail their own gate` : '✓ every original passes its own gate');
