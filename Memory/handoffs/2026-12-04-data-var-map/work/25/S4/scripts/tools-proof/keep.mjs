// node keep.mjs <before.json> <after.json> <key,key,...>
// The S4 keys (candidates.<key>) byte for byte the same, every other top-level key but the ones a tool owns the same,
// and every string of the before file found somewhere in the after file (no word lost).
import fs from 'node:fs';
const [a, b, keys, owned = ''] = process.argv.slice(2);
const A = JSON.parse(fs.readFileSync(a, 'utf8')); const B = JSON.parse(fs.readFileSync(b, 'utf8'));
const mine = keys.split(',');
const same = mine.filter((k) => JSON.stringify(A.candidates[k]) === JSON.stringify((B.candidates || {})[k]));
const own = owned.split(',').filter(Boolean);
const top = Object.keys(A).filter((k) => k !== 'candidates' && !own.includes(k) && JSON.stringify(A[k]) !== JSON.stringify(B[k]));
const strings = (o, acc = new Set()) => { if (typeof o === 'string') acc.add(o); else if (o && typeof o === 'object') for (const x of Object.values(o)) strings(x, acc); return acc; };
const sa = strings(A); const sb = strings(B);
const lost = [...sa].filter((s) => !sb.has(s));
const orderA = Object.keys(A.candidates).filter((k) => mine.includes(k)); const orderB = Object.keys(B.candidates || {}).filter((k) => mine.includes(k));
console.log(`    S4 keys the same: ${same.length} of ${mine.length}${same.length < mine.length ? ' (CHANGED: ' + mine.filter((k) => !same.includes(k)).join(', ') + ')' : ''} · their order kept: ${JSON.stringify(orderA) === JSON.stringify(orderB)} · other top-level keys changed: ${top.length ? top.join(', ') : 'none'}${own.length ? ` (owned by the tool: ${own.join(', ')})` : ''} · strings of the file before: ${sa.size}, lost: ${lost.length}${lost.length ? ' e.g. ' + JSON.stringify(lost[0]).slice(0, 80) : ''}`);
