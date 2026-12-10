// G6: two dists compared file by file, with the content hashes in file names put aside. A file whose bytes are the
// same once every hashed asset name is replaced by its stem is "same"; else "differs" (with its sizes). Files are paired
// by stem; a stem two chunks share is paired by equal normalized bytes first.
//   node dist-compare.mjs <dist A> <dist B>
import fs from 'node:fs'; import path from 'node:path';
const [A, B] = process.argv.slice(2).map((p) => path.resolve(p));
const list = (d) => { const out = []; const walk = (x) => { for (const e of fs.readdirSync(x, { withFileTypes: true })) { const p = path.join(x, e.name); if (e.isDirectory()) walk(p); else out.push(path.relative(d, p)); } }; walk(d); return out.sort(); };
const stem = (f) => f.replace(/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/, '$1');
const norm = (d, files) => { const names = files.filter((f) => stem(f) !== f).map((f) => path.basename(f)).sort((x, y) => y.length - x.length); const re = names.length ? new RegExp(names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g') : null;
  return Object.fromEntries(files.map((f) => { let t = fs.readFileSync(path.join(d, f)); if (/\.(js|css|html|json|webmanifest|txt|svg|map)$/.test(f)) { let s = t.toString('latin1'); if (re) s = s.replace(re, (m) => stem(m)); t = Buffer.from(s, 'latin1'); } return [f, t]; })); };
const fa = list(A), fb = list(B); const na = norm(A, fa), nb = norm(B, fb);
const byStem = (files) => { const m = new Map(); for (const f of files) (m.get(stem(f)) || m.set(stem(f), []).get(stem(f))).push(f); return m; };
const sa = byStem(fa), sb = byStem(fb); let same = 0; const differ = [], onlyA = [], onlyB = [];
for (const s of new Set([...sa.keys(), ...sb.keys()])) {
  const xa = [...(sa.get(s) || [])], xb = [...(sb.get(s) || [])];
  for (const f of [...xa]) { const i = xb.findIndex((g) => na[f].equals(nb[g])); if (i >= 0) { same++; xa.splice(xa.indexOf(f), 1); xb.splice(i, 1); } }
  while (xa.length && xb.length) { const f = xa.shift(), g = xb.shift(); differ.push(`${s}: ${f} ${na[f].length} bytes | ${g} ${nb[g].length} bytes`); }
  onlyA.push(...xa); onlyB.push(...xb);
}
console.log(`${A}: ${fa.length} files. ${B}: ${fb.length} files.`);
console.log(`same once hashes are put aside: ${same}. differ: ${differ.length}. only in A: ${onlyA.length}. only in B: ${onlyB.length}.`);
for (const x of differ) console.log('  differs   ' + x); for (const x of onlyA) console.log('  only A    ' + x); for (const x of onlyB) console.log('  only B    ' + x);
