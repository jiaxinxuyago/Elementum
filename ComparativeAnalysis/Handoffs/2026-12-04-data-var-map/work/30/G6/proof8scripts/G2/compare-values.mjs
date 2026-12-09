// B26 G2 proof, item 1: two dumps of dump-values.mjs, compared leaf by leaf (JSON.stringify of each part).
//   node compare-values.mjs <main.json> <batch.json>      exit 1 on any difference
import fs from 'node:fs';
const [A, B] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
let checks = 0; const diffs = [];
const walk = (a, b, where) => {
  if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
    const ka = Object.keys(a); const kb = Object.keys(b);
    if (JSON.stringify(ka) !== JSON.stringify(kb)) { diffs.push(`${where}: keys differ: ${JSON.stringify(ka.filter((k) => !kb.includes(k)))} only in main, ${JSON.stringify(kb.filter((k) => !ka.includes(k)))} only in the batch${ka.length === kb.length && ka.every((k) => kb.includes(k)) ? ' (the order of the keys)' : ''}`); }
    for (const k of ka) if (k in b) walk(a[k], b[k], `${where} > ${k}`);
    return;
  }
  checks++;
  if (JSON.stringify(a) !== JSON.stringify(b)) diffs.push(`${where}: main ${JSON.stringify(a)?.slice(0, 160)} | batch ${JSON.stringify(b)?.slice(0, 160)}`);
};
// keys of each station unit a resolver reached (key or src), to say what the charts cover
const keys = new Set(); const drafts = new Set();
const scan = (o) => { if (!o || typeof o !== 'object') return; if (typeof o.key === 'string' && 'text' in o) { keys.add(o.key); if (o.draft) drafts.add(o.key); } for (const k of ['src', 'howSrc', 'headlineSrc']) if (typeof o[k] === 'string') keys.add(o[k]); for (const v of Object.values(o)) scan(v); };
scan(B.cases);
for (const part of ['exports', 'tables', 'cases']) {
  const ka = Object.keys(A[part]); const kb = Object.keys(B[part]);
  if (JSON.stringify(ka) !== JSON.stringify(kb)) diffs.push(`${part}: the two dumps do not hold the same entries`);
  for (const k of ka) if (k in B[part]) { const before = diffs.length; const c0 = checks; walk(A[part][k], B[part][k], `${part} > ${k}`); if (part !== 'cases') console.log(`${diffs.length === before ? 'same  ' : 'DIFFER'}  ${part} > ${k} (${checks - c0} leaves)`); }
}
console.log(`cases: ${Object.keys(A.cases).length}. Leaves compared: ${checks}. Station keys the charts reached: ${keys.size} (${drafts.size} read a draft line).`);
console.log(`whole dumps byte for byte the same: ${JSON.stringify(A) === JSON.stringify(B)}`);
if (diffs.length) { console.log(`\n${diffs.length} DIFFERENCES`); for (const d of diffs.slice(0, 60)) console.log('  ' + d); process.exit(1); }
console.log('PASS: 0 differences');
