import fs from 'node:fs';
const [a, b] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')).screens);
const w = (S, k) => { const r = S[k]; const f = r.same_as ? S[r.same_as] : r; return f ? f.text + '\u0000' + f.labels : null; };
let same = 0; const diff = [];
for (const k of Object.keys(a)) { if (!(k in b)) { diff.push('only in A: ' + k); continue; } if (w(a, k) === w(b, k)) same++; else { const x = w(a, k), y = w(b, k); let i = 0; while (i < x.length && x[i] === y[i]) i++; diff.push('text: ' + k + '\n     A ' + JSON.stringify(x.slice(Math.max(0, i - 60), i + 60)) + '\n     B ' + JSON.stringify(y.slice(Math.max(0, i - 60), i + 60))); } }
for (const k of Object.keys(b)) if (!(k in a)) diff.push('only in B: ' + k + '  [' + JSON.stringify({ same_as: b[k].same_as, left: b[k].left_route, pages: b[k].pages }) + ']');
console.log(`${Object.keys(a).length} and ${Object.keys(b).length} screens, ${same} the same words, ${diff.length} differences`); for (const d of diff.slice(0, 12)) console.log('  ' + d);
