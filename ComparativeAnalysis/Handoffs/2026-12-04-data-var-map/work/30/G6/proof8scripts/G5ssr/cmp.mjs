// cmp.mjs <A.jsonl> <B.jsonl>: the renders of two trees, key by key (render.mjs lines: key, sha1 of the markup, sha1 of
// the text without the separators between text nodes, length, threw, sha1 with the separators taken out only inside the
// seat head of the live domain page, [markup]). Counts the same, the same text with the
// text nodes split otherwise, and different; names every key that is not the same.
import fs from 'node:fs';
const read = (p) => new Map(fs.readFileSync(p, 'utf8').trim().split('\n').map((l) => { const r = JSON.parse(l); return [r[0], r]; }));
const [A, B] = process.argv.slice(2).map(read);
let seatOnly = 0, same = 0, split = 0, diff = 0, onlyA = 0, onlyB = 0, threw = 0; const lines = [];
for (const [k, a] of A) {
  const b = B.get(k); if (!b) { onlyA++; lines.push(`  only in A: ${k}`); continue; }
  if (a[4] || b[4]) { threw++; lines.push(`  THREW: ${k}`); }
  if (a[1] === b[1]) { same++; continue; }
  if (a[2] === b[2]) { split++; if (a[5] === b[5]) seatOnly++; else lines.push(`  text nodes split otherwise: ${k}`); continue; }
  diff++; lines.push(`  DIFFERS: ${k}`);
  if (a[6] && b[6]) { let i = 0; while (a[6][i] === b[6][i]) i++; lines.push(`    A: …${a[6].slice(Math.max(0, i - 150), i + 150)}\n    B: …${b[6].slice(Math.max(0, i - 150), i + 150)}`); }
}
for (const k of B.keys()) if (!A.has(k)) { onlyB++; lines.push(`  only in B: ${k}`); }
console.log(lines.slice(0, Number(process.env.SHOW || 60)).join('\n'));
console.log(`renders: ${A.size} and ${B.size}: the same ${same}, the same text with the text nodes split otherwise ${split} (of them ${seatOnly} only inside the seat head of the live domain page, DepthViews.jsx:307), different ${diff}, only in A ${onlyA}, only in B ${onlyB}, threw ${threw}`);
process.exit(diff || onlyA || onlyB || threw ? 1 : 0);
