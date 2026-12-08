// B26 S8: every place in the app source that holds one of the moved words exactly: a string, a template with no
// fill-in, a JSX text, or the key of a table. Read by the syntax tree. The builder reads the list and sorts each
// place: a copy of the variable (source.also), a word of another variable, or a key of the engine.
//   node scan-copies.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec } from './spec.mjs';
import { codeRead } from './codeRead.mjs';
const root = process.argv[2];
const s = spec(root); const cr = codeRead(root);
const words = new Map(); // word -> [variable]
const leaves = (v, f) => (typeof v === 'string' ? f(v) : Object.values(v).forEach((x) => leaves(x, f)));
for (const p of s.prov) leaves(s.files[p.file][p.field], (w) => { for (const x of new Set([w, w.toLowerCase()])) words.set(x, [...new Set([...(words.get(x) || []), p.variable])]); });
const SRC = path.join(root, 'Elementum_App/src');
const list = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|jsx)$/.test(e.name)) list.push(path.relative(SRC, p)); } };
walk(SRC);
const out = {};
for (const f of list.sort()) {
  let nodes;
  try { nodes = cr.find(f, () => true); } catch (e) { console.log(`cannot parse ${f}: ${e.message}`); continue; }
  for (const n of nodes) {
    let w = null; let kind = '';
    if (n.type === 'Literal' && typeof n.value === 'string') { w = n.value; kind = 'string'; }
    else if (n.type === 'TemplateElement') { w = n.value.cooked.trim(); kind = 'template text'; }
    else if (n.type === 'JSXText') { w = n.value.trim(); kind = 'JSX text'; }
    else if (n.type === 'Property' && n.key.type === 'Identifier' && !n.computed) { w = n.key.name; kind = 'key'; }
    if (w && words.has(w)) (out[w] ||= []).push(`${f}:${cr.line(n)} (${kind})`);
  }
}
for (const [w, vars] of words) {
  const hits = [...new Set(out[w] || [])];
  console.log(`\n"${w}" [${vars.map((v) => v.replace('code.', '')).join(', ')}] ${hits.length} places`);
  const byFile = {};
  for (const h of hits) { const m = /^(.*?):(\d+) \((.*)\)$/.exec(h); (byFile[m[1]] ||= []).push(`${m[2]}${m[3] === 'string' ? '' : ` ${m[3]}`}`); }
  for (const [f, ls] of Object.entries(byFile)) console.log(`  ${f}: ${ls.length > 14 ? `${ls.slice(0, 14).join(', ')} … (${ls.length})` : ls.join(', ')}`);
}
