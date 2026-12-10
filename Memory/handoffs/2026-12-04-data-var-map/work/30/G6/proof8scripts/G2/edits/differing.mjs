// Every screen whose text or labels differ between main's walk (A) and the batch's (B), named, with the place of the
// first difference, and whether the batch's words equal main's second walk (the control) or another walk named.
// Written after the check of L0 (M1): the tool's --control can set a real difference aside, so each is read here by hand.
//   node differing.mjs <A> <B> [name=dir ...]
import fs from 'node:fs';
const [A, B, ...rest] = process.argv.slice(2);
const ld = (d) => { const j = JSON.parse(fs.readFileSync(d + '/screens.json', 'utf8')); return j.screens || j; };
const SA = ld(A), SB = ld(B); const others = rest.map((x) => { const [n, d] = x.split('='); return [n, ld(d)]; });
const w = (S, k) => { let r = S[k]; if (!r) return null; if (r.same_as) r = S[r.same_as]; return r ? `${r.text}\u0000${r.labels}` : null; };
const ka = Object.keys(SA), kb = Object.keys(SB); let same = 0; const diff = [];
for (const k of ka) if (k in SB) { if (w(SA, k) === w(SB, k)) same++; else diff.push(k); }
const onlyA = ka.filter((k) => !(k in SB)), onlyB = kb.filter((k) => !(k in SA));
console.log(`A ${A.split('scratchpad/')[1]} (${ka.length} screens), B ${B.split('scratchpad/')[1]} (${kb.length} screens): ${same} the same text and labels, ${diff.length} differ, ${onlyA.length} only in A, ${onlyB.length} only in B`);
const lineAt = (s, i) => { const a = s.lastIndexOf('\n', i - 1) + 1; let b = s.indexOf('\n', i); if (b < 0) b = s.length; return s.slice(a, b).replace('\u0000', ' [labels] ').slice(0, 110); };
for (const k of diff) {
  const a = w(SA, k), b = w(SB, k); let i = 0; while (i < a.length && a[i] === b[i]) i++;
  console.log(`\n  ${k}`);
  console.log(`      main, the line of the first difference:  ${JSON.stringify(lineAt(a, i))}`);
  console.log(`      batch, the same place:                   ${JSON.stringify(lineAt(b, i))}`);
  for (const [n, S] of others) { const c = w(S, k); console.log(`      ${n}: ${c == null ? 'does not hold this screen' : c === b ? "holds the batch's words exactly" : c === a ? "holds main's words exactly" : `holds a third wording: ${JSON.stringify(lineAt(c, (() => { let j = 0; while (j < c.length && c[j] === a[j]) j++; return j; })()))}`}`); }
}
for (const k of onlyA) console.log(`\n  only in A: ${k}`); for (const k of onlyB) console.log(`\n  only in B: ${k}`);
