// units-diff.mjs <base worktree> <stack worktree> : the content file unit by unit. Prints every unit added, removed or changed.
import fs from 'node:fs'; import path from 'node:path';
const flat = (wt) => { const c = JSON.parse(fs.readFileSync(path.join(wt, 'Elementum_App/src/content/reading-content.json'), 'utf8')); const m = new Map();
  for (const [v, signs] of Object.entries(c.variables)) for (const [s, mem] of Object.entries(signs)) for (const [k, forms] of Object.entries(mem)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) m.set([v, s, k, f, a].join(' > '), w);
  return { m, off: JSON.stringify(c.out_of_reach), n: Object.keys(c.variables).length }; };
const A = flat(process.argv[2]); const B = flat(process.argv[3]);
let added = 0, removed = 0, changed = 0;
for (const [k, w] of B.m) { if (!A.m.has(k)) { added++; console.log(`+ ${k}\t${JSON.stringify(w)}`); } else if (A.m.get(k) !== w) { changed++; console.log(`~ ${k}\t${JSON.stringify(A.m.get(k))} -> ${JSON.stringify(w)}`); } }
for (const k of A.m.keys()) if (!B.m.has(k)) { removed++; console.log(`- ${k}`); }
console.log(`base ${A.m.size} units of ${A.n} variables, stack ${B.m.size} of ${B.n}: added ${added}, removed ${removed}, changed ${changed}. out_of_reach the same: ${A.off === B.off}`);
