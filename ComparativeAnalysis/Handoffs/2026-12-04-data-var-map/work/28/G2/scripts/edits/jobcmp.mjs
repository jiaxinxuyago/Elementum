// a direct read of two kept job files of qa-words-same (one case and tier): the text and labels of each screen
import fs from 'node:fs';
const [fa, fb] = process.argv.slice(2); const A = JSON.parse(fs.readFileSync(fa, 'utf8')); const B = JSON.parse(fs.readFileSync(fb, 'utf8'));
const RA = A.screens || A, RB = B.screens || B; const w = (R, k) => { let r = R[k]; if (r && r.same_as) r = R[r.same_as]; return r ? r.text + '\u0000' + r.labels : null; };
let same = 0; const diff = [], onlyA = [], onlyB = [];
for (const k of Object.keys(RA)) { if (!(k in RB)) { onlyA.push(k); continue; } if (w(RA, k) === w(RB, k)) same++; else diff.push(k); }
for (const k of Object.keys(RB)) if (!(k in RA)) onlyB.push(k);
console.log(`screens A ${Object.keys(RA).length}, B ${Object.keys(RB).length}: same ${same}, differ ${diff.length}, only in A ${onlyA.length}, only in B ${onlyB.length}`);
for (const k of diff.slice(0, 8)) { const a = w(RA, k), b = w(RB, k); let i = 0; while (i < a.length && a[i] === b[i]) i++; console.log(' DIFF', k.slice(0, 120), '\n    A:', JSON.stringify(a.slice(Math.max(0, i - 50), i + 70)), '\n    B:', JSON.stringify(b.slice(Math.max(0, i - 50), i + 70))); }
for (const k of onlyA.slice(0, 6)) console.log(' only in A', k.slice(0, 160)); for (const k of onlyB.slice(0, 6)) console.log(' only in B', k.slice(0, 160));
