// B26 G2 proof: two outputs of dump-hash.mjs compared part by part.   node compare-hash.mjs <main.json> <batch.json>
import fs from 'node:fs';
const [A, B] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
let n = 0; const bad = [];
if (A.mode !== B.mode) bad.push(`modes differ: ${A.mode} and ${B.mode}`);
for (const [id, parts] of Object.entries(A.cases)) for (const [p, h] of Object.entries(parts)) { n++; if (!B.cases[id] || B.cases[id][p] !== h) bad.push(`${id} > ${p}`); }
for (const id of Object.keys(B.cases)) if (!A.cases[id]) bad.push(`${id} only in the batch`);
console.log(`mode ${A.mode}: ${Object.keys(A.cases).length} cases, ${n} parts compared, ${bad.length} differ`);
if (bad.length) { for (const b of bad.slice(0, 40)) console.log('  ' + b); process.exit(1); }
console.log('PASS');
