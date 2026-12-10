// G3: the J list words back from the content file, and the content file against main's.
//   node jproof.mjs <base worktree> <batch worktree> <the printed list of jwords.mjs>
// 1. each of the 18 words jwords.mjs read from the base code, read back with unit() at its address in the batch.
// 2. every unit of main's content file is in the batch's file with the same words, and the batch adds only the 18.
// 3. workers/push/almanacCopy.js byte for byte main's.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import crypto from 'node:crypto';
const [BASE, NEW, LIST] = process.argv.slice(2).map((p) => path.resolve(p));
const { unit } = await import(pathToFileURL(path.join(NEW, 'Elementum_App/src/content/readingContentLoader.js')).href);
// Since 9 December 2026 the content file is kept in parts: some J words are dev only units, joined by the door of the
// dev only part (a tree before the parts has no such door).
if (fs.existsSync(path.join(NEW, 'Elementum_App/src/content/readingContentDev.js'))) await import(pathToFileURL(path.join(NEW, 'Elementum_App/src/content/readingContentDev.js')).href);
const whole = (root) => { const dir = path.join(root, 'Elementum_App/src/content'); const d = JSON.parse(fs.readFileSync(path.join(dir, 'reading-content.json'), 'utf8')); for (const p of Object.values(d.parts || {})) { const part = JSON.parse(fs.readFileSync(path.join(dir, p.file), 'utf8')); for (const [v, ss] of Object.entries(part.variables)) for (const [s, ms] of Object.entries(ss)) for (const [m, fs_] of Object.entries(ms)) for (const [f, as] of Object.entries(fs_)) for (const [a, w] of Object.entries(as)) ((((d.variables[v] ||= {})[s] ||= {})[m] ||= {})[f] ||= {})[a] = w; for (const [v, l] of Object.entries(part.out_of_reach || {})) (d.out_of_reach[v] ||= []).push(...l); } const sortOff = Object.fromEntries(Object.keys(d.out_of_reach).sort().map((k) => [k, d.out_of_reach[k].sort((x, y) => (JSON.stringify(x) < JSON.stringify(y) ? -1 : 1))])); d.out_of_reach = sortOff; return d; };
const VAR = { 'also_touched': 'code.AlmanacViews.also_touched', 'landing_period': 'code.almanacResolve.who', 'ahead': 'code.almanacResolve.ahead', 'land_head': 'code.AlmanacMonthB1.landHead', 'almanac_note': 'code.AlmanacViews.CODEX_NOTE', 'cue': 'code.AlmanacViews.CUE', 'name': 'code.yearSign.YEAR_ANIMAL' };
let bad = 0, n = 0; const added = new Set();
for (const line of fs.readFileSync(LIST, 'utf8').split('\n')) {
  const m = /^(\S+\.json) · (.+?) = (".*")   \(/.exec(line); if (!m) continue;
  const keys = m[2].startsWith('almanac_note.The Council') ? ['almanac_note', 'The Council'] : m[2].split('.'); const words = JSON.parse(m[3]);
  const templated = m[1].startsWith('TEMPLATED/'); const member = templated ? 'one' : keys[1]; const form = (templated ? keys.slice(1) : keys.slice(2)).join('.') || '-';
  const got = unit(VAR[keys[0]], member, form); n++; added.add(JSON.stringify([VAR[keys[0]], '-', member, form, '-']));
  if (got !== words) { bad++; console.log(`  ✗ ${VAR[keys[0]]} > ${member} > ${form}: ${JSON.stringify(got)} against the code's ${m[3]}`); }
}
console.log(`1. the J list words: ${n} read back with unit(), ${bad} differ from the code's words`);
const leaves = (root) => { const d = whole(root); const out = new Map(); for (const [v, ss] of Object.entries(d.variables)) for (const [s, ms] of Object.entries(ss)) for (const [m, fs_] of Object.entries(ms)) for (const [f, as] of Object.entries(fs_)) for (const [a, w] of Object.entries(as)) out.set(JSON.stringify([v, s, m, f, a]), w); return { out, d }; };
const A = leaves(BASE), B = leaves(NEW); let changed = 0, removed = 0; const extra = [];
for (const [k, w] of A.out) { if (!B.out.has(k)) removed++; else if (B.out.get(k) !== w) changed++; }
for (const k of B.out.keys()) if (!A.out.has(k)) extra.push(k);
const strange = extra.filter((k) => !added.has(k));
console.log(`2. content file: main ${A.out.size} units of ${Object.keys(A.d.variables).length} variables, batch ${B.out.size} of ${Object.keys(B.d.variables).length}. Changed ${changed}, removed ${removed}, added ${extra.length} (not of the J list: ${strange.length}). out_of_reach the same: ${JSON.stringify(A.d.out_of_reach) === JSON.stringify(B.d.out_of_reach)}`);
const sha = (root) => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, 'Elementum_App/workers/push/almanacCopy.js'))).digest('hex');
console.log(`3. workers/push/almanacCopy.js: main ${sha(BASE)}, batch ${sha(NEW)}, the same: ${sha(BASE) === sha(NEW)}`);
const fail = bad || changed || removed || strange.length || n !== 18 || sha(BASE) !== sha(NEW);
console.log(fail ? 'FAIL' : 'PASS'); process.exit(fail ? 1 : 0);
