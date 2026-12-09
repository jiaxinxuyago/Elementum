// G6: what differs inside two builds of one chunk, the minifier's short names put aside. Each name of one to three
// letters becomes "_", the hashes of chunk names are cut, and the pieces that still differ are printed (a word diff).
// usage: node chunk-diff.mjs <file A> <file B>
import fs from 'node:fs';
const norm = (f) => fs.readFileSync(f, 'utf8').replace(/-[A-Za-z0-9_-]{8}\.js/g, '.js').replace(/(?<![\w$.'"`])[A-Za-z_$][\w$]{0,2}(?![\w$'"`])/g, '_');
const tok = (s) => s.match(/`[^`]*`|'[^']*'|"[^"]*"|[\w$]+|[^\s\w$]/g) || [];
const a = tok(norm(process.argv[2])), b = tok(norm(process.argv[3]));
let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
// the middle, then a greedy walk for each differing run
const A = a.slice(i, a.length - j), B = b.slice(i, b.length - j); const out = []; let x = 0, y = 0;
while (x < A.length || y < B.length) {
  if (A[x] === B[y]) { x++; y++; continue; }
  let found = null; for (let d = 1; d < 400 && !found; d++) for (let k = 0; k <= d; k++) { const p = x + k, q = y + d - k; if (A[p] !== undefined && A[p] === B[q] && A.slice(p, p + 8).join('') === B.slice(q, q + 8).join('')) { found = [p, q]; break; } }
  if (!found) { out.push(['A: ' + A.slice(x, x + 40).join(''), 'B: ' + B.slice(y, y + 40).join('')]); break; }
  out.push(['A: ' + A.slice(x, found[0]).join(''), 'B: ' + B.slice(y, found[1]).join('')]); [x, y] = found;
}
console.log(`${process.argv[2]} | ${process.argv[3]}: ${out.length} differing runs once short names are put aside`);
for (const [p, q] of out) console.log(`  ${p.slice(0, 300)}\n  ${q.slice(0, 300)}`);
