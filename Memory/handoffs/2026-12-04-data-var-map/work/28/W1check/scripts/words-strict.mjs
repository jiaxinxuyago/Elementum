// words-strict.mjs <tree's Elementum_App> <main's live dist> [--list] : the checker's own, stricter hold of the content
// units against main's live dist. The builder's test strips a text to its letters and looks for that run anywhere in
// the dist, so a short word can sit inside another word, and a fill-in line passes when each typed part is anywhere.
// Here main's live dist is PARSED (acorn): every string and every template is read as the code holds it. A unit is
//   exact      a string of main's live code is the unit, to the character
//   inside     the unit stands inside one longer string of main's live code, on word edges
//   template   (a fill-in line) one template of main's live code holds the unit's typed parts in the unit's order,
//              with a value where the unit has a fill-in
//   parts      (a fill-in line) each typed part stands in some string, but no one template holds them in order
//   absent     none of these
// for the live part and for the dev part, each apart.
import fs from 'node:fs'; import path from 'node:path';
import * as acorn from '/home/user/elementum/Elementum_App/node_modules/acorn/dist/acorn.mjs';
const [TREE, MAIN] = process.argv.slice(2); const LIST = process.argv.includes('--list');
const strings = new Set(); const templates = []; let files = 0;
const walk = (n) => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { for (const x of n) walk(x); return; }
  if (n.type === 'Literal' && typeof n.value === 'string') strings.add(n.value);
  if (n.type === 'TemplateLiteral') { const q = n.quasis.map((x) => x.value.cooked ?? x.value.raw); if (q.length === 1) strings.add(q[0]); else { templates.push(q); for (const s of q) if (s) strings.add(s); } }
  // a + b + c and the children of a JSX call are pieces main's code sets side by side: kept as a row of pieces too
  if (n.type === 'BinaryExpression' && n.operator === '+') { const row = []; const flat = (x) => { if (x.type === 'BinaryExpression' && x.operator === '+') { flat(x.left); flat(x.right); } else row.push(x.type === 'Literal' && typeof x.value === 'string' ? x.value : x.type === 'TemplateLiteral' && x.quasis.length === 1 ? x.quasis[0].value.cooked : null); }; flat(n); if (row.some((x) => x != null) && row.some((x) => x == null)) templates.push(rowToQuasis(row)); }
  if (n.type === 'ArrayExpression' && n.elements.length > 1) { const row = n.elements.map((x) => (x && x.type === 'Literal' && typeof x.value === 'string' ? x.value : x && x.type === 'TemplateLiteral' && x.quasis.length === 1 ? x.quasis[0].value.cooked : null)); if (row.some((x) => x != null) && row.some((x) => x == null)) templates.push(rowToQuasis(row)); }
  for (const k of Object.keys(n)) if (k !== 'type' && k !== 'start' && k !== 'end') walk(n[k]); };
function rowToQuasis(row) { const q = ['']; for (const x of row) { if (x == null) q.push(''); else q[q.length - 1] += x; } return q; }
const A = path.join(MAIN, 'assets');
for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.js'))) { files++; walk(acorn.parse(fs.readFileSync(path.join(A, f), 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' })); }
const all = [...strings]; const big = '\u0000' + all.join('\u0000') + '\u0000';
const isL = (ch) => /[\p{L}\p{N}]/u.test(ch || '');
const inside = (w) => { let i = -1; let loose = false; while ((i = big.indexOf(w, i + 1)) >= 0) { const b = big[i - 1], a = big[i + w.length]; if (!(isL(b) && isL(w[0])) && !(isL(a) && isL(w[w.length - 1]))) return 'edges'; loose = true; } return loose ? 'loose' : null; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tplText = templates.map((q) => q.join('\u0001')); const tplBig = '\u0000' + tplText.join('\u0000') + '\u0000';
const judge = (w) => {
  if (strings.has(w)) return 'exact';
  const hasFill = /\{[^{}]+\}/.test(w);
  if (!hasFill) { const r = inside(w); return r === 'edges' ? 'inside' : r === 'loose' ? 'inside a longer word' : 'absent'; }
  const parts = w.split(/\{[^{}]+\}/);
  // one template of main's holds the parts in order, a value at each fill-in (\u0001), nothing typed between
  const re = new RegExp(parts.map(esc).join('\u0001'), 'u'); if (re.test(tplBig)) return 'template';
  const typed = parts.map((p) => p.trim()).filter((p) => /[\p{L}\p{N}]/u.test(p));
  if (!typed.length) return 'no letters';
  return typed.every((p) => inside(p) === 'edges' || strings.has(p)) ? 'parts' : 'absent';
};
console.log(`main's live dist: ${files} code files parsed, ${strings.size} strings, ${templates.length} templates and rows of pieces`);
for (const f of ['reading-content.json', 'reading-content.dev.json']) {
  const p = path.join(TREE, 'src/content', f); if (!fs.existsSync(p)) continue; const c = JSON.parse(fs.readFileSync(p, 'utf8'));
  const tally = {}; const rows = [];
  for (const [id, signs] of Object.entries(c.variables)) for (const [g, mem] of Object.entries(signs)) for (const [m, forms] of Object.entries(mem)) for (const [fm, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) { const j = judge(w); tally[j] = (tally[j] || 0) + 1; rows.push([j, id, `${g === '-' ? '' : g + ' > '}${m} > ${fm} > ${a}`, w]); }
  console.log(`\n${f}: ${rows.length} units. ${Object.entries(tally).sort((x, y) => y[1] - x[1]).map(([k, n]) => `${k} ${n}`).join(', ')}`);
  const SHOW = process.argv.includes('--weak'); const lettersOf = (w) => w.replace(/\{[^{}]+\}/g, '').replace(/[^\p{L}\p{N}]+/gu, '').length;
  const want = f === 'reading-content.json' ? (j, w) => (SHOW ? (j === 'inside' || j === 'template' || (j === 'exact' && false)) && lettersOf(w) < 14 : j !== 'exact' && j !== 'inside' && j !== 'template') : (j) => j !== 'absent';
  const by = {}; for (const r of rows) if (want(r[0], r[3])) { const k = `${r[0]} | ${r[1]}`; (by[k] ||= []).push(r); }
  for (const [k, l] of Object.entries(by).sort()) { console.log(`  ${String(l.length).padStart(5)}  ${k}`); if (LIST) for (const r of l.slice(0, 400)) console.log(`           ${r[2]}: ${JSON.stringify(r[3]).slice(0, 120)}`); }
}
