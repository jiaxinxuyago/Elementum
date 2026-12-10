// compare-exports.mjs <main.json> <batch.json> : every export of every module deep-equal (JSON.stringify, key order included)
import fs from 'node:fs';
const [A, B] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
let exportsN = 0, same = 0, diff = 0; const lines = [];
const first = (a, b, p = '') => {
  if (JSON.stringify(a) === JSON.stringify(b)) return null;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a), kb = Object.keys(b);
    if (JSON.stringify(ka) !== JSON.stringify(kb)) return `${p}: keys differ. main: ${ka.join(',').slice(0, 200)} | batch: ${kb.join(',').slice(0, 200)}`;
    for (const k of ka) { const d = first(a[k], b[k], `${p}.${k}`); if (d) return d; }
  }
  return `${p}: main ${JSON.stringify(a)?.slice(0, 160)} | batch ${JSON.stringify(b)?.slice(0, 160)}`;
};
for (const m of new Set([...Object.keys(A), ...Object.keys(B)])) {
  const a = A[m] || {}, b = B[m] || {};
  for (const name of new Set([...Object.keys(a), ...Object.keys(b)])) {
    exportsN++;
    if (!(name in a)) { diff++; lines.push(`✗ ${m} ${name}: new in the batch`); continue; }
    if (!(name in b)) { diff++; lines.push(`✗ ${m} ${name}: gone from the batch`); continue; }
    const d = first(a[name], b[name], name);
    if (d) { diff++; lines.push(`✗ ${m} ${d}`); } else same++;
  }
}
for (const l of lines) console.log(l);
console.log(`${exportsN} exports of ${Object.keys(A).length} modules: ${same} deep-equal to main, ${diff} differ`);
process.exit(diff ? 1 : 0);
