// node keys.mjs <repo root> [--words]: one line a station file of S5 with its sha256, the keys of its candidates
// in order, and with --words every leaf (key path = word), so two runs can be compared.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = process.argv[2]; const words = process.argv.includes('--words');
const leaves = (o, p = '', acc = []) => { if (typeof o === 'string') acc.push(`${p} = ${o}`); else if (o && typeof o === 'object') for (const [k, x] of Object.entries(o)) leaves(x, Array.isArray(o) ? `${p}[${k}]` : p ? `${p}.${k}` : k, acc); return acc; };
for (const f of ['tpl_journey', 'tpl_hour_finder']) {
  const t = fs.readFileSync(path.join(root, `Reading/Database/templates/by_axis/json/TEMPLATED/${f}.json`), 'utf8');
  const d = JSON.parse(t);
  console.log(`${f}.json sha256 ${crypto.createHash('sha256').update(t).digest('hex').slice(0, 16)} keys ${Object.keys(d.candidates).join(',')}`);
  if (words) for (const l of leaves(d.candidates)) console.log(`  ${l}`);
}
