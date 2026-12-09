// ===================================================================
// The reading words a live build ships, held against main's live build (the director, 9 December 2026)
// ===================================================================
// The owner's rule: elementum.life stays the older version for everything. A wave that moves words into the content
// file must not make a word fetchable from the live site that main's live site does not hold (wave 1 shipped the
// year reading's 1,225 units that way: work/28/W1check/CHECK.md S2).
//
// STRICT since the second check of the mend (work/28/W1check/CHECK2.md T2). The first version held a unit by its run
// of letters anywhere in main's dist, and passed ". Read it" inside "Read its nature". Now main's live dist is PARSED
// (acorn, as the checker's words-strict.mjs does): every string, every template and every row of pieces main's code
// sets side by side (a + b + c, the children of a JSX call) is read as the code holds it.
//
// A unit SHIPS in the tree's live dist when the dist holds the unit's file (known by the file's mark, or its digest
// where it has no mark) or the unit's own words (a unit of 40 letters or more, by its letters). Each unit that ships
// must then be one of:
//   whole      a string of main's live code is the unit, to the character (a typed part of a template counts: it is
//              what main typed between two values)
//   template   (a line with fill-ins) one template or row of main's live code has the unit's typed parts as its
//              typed parts, all of them and in order, with a value where the unit has a fill-in
//   the list   live-words-explained.json names the unit (its variable and `member > form`) with main's file and line.
//              Every piece the entry names must be a string of main's live code or stand inside one on word edges,
//              and the unit's typed text must be written by those pieces alone, end to end, with a value at each
//              fill-in. Where the entry has a `shape`, each group of it is a value: it must be a string of main's
//              live code to the character, or a number.
// A unit that is none of these fails: exit 1. A unit inside a longer word, or found only by its letters, is not held.
// An entry of the list that explains no unit is named (the list stays small).
//
//   node live-words-in-main.mjs --tree <the tree's Elementum_App> --dist <its live dist> --main <main's live dist> [--list <n>|all] [--explained <json>]
// Run it again after every wave, on the stack's live dist against main's (scratchpad/L0b/dist_m2_live today).
// It is not a gate of the build: it needs main's live dist. The postbuild gate (qa-words-same.mjs sizes) keeps the
// units MARKED dev only out of a live dist. This test is what finds a unit that should be marked and is not.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const arg = (k, d = null) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const TREE = arg('tree'); const DIST = arg('dist'); const MAIN = arg('main'); const LIST = arg('list', '40');
if (!TREE || !DIST || !MAIN) { console.log('usage: node live-words-in-main.mjs --tree <Elementum_App> --dist <live dist> --main <main\'s live dist> [--list <n>|all] [--explained <json>]'); process.exit(2); }
const acorn = await import(pathToFileURL(createRequire(path.join(path.resolve(TREE), 'package.json')).resolve('acorn')).href);

// ---- the tree's live dist: which units ship (by the file's mark or digest, or by the letters of a long unit) -------
const unescape = (s) => s.replace(/\\u\{([0-9a-fA-F]+)\}/g, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\x([0-9a-fA-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\[ntr]/g, ' ');
const letters = (s) => s.normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '');
const filesOf = (dir, re) => { const out = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (re.test(e.name)) out.push(f); } }; walk(dir); return out.sort(); };
const distFiles = filesOf(DIST, /\.(js|mjs|html|json|webmanifest)$/); const distRaw = distFiles.map((f) => fs.readFileSync(f, 'utf8'));
const dist = { files: distFiles.length, raw: distRaw.join('\n'), letters: distRaw.map((t) => letters(unescape(t))).join('|') };

// ---- main's live dist, parsed ------------------------------------------------------------------------------------
const strings = new Set(); const templates = new Set(); let parsed = 0;
const lit = (x) => (x && x.type === 'Literal' && typeof x.value === 'string' ? x.value : x && x.type === 'TemplateLiteral' && x.quasis.length === 1 ? (x.quasis[0].value.cooked ?? x.quasis[0].value.raw) : null);
const rowToQuasis = (row) => { const q = ['']; for (const x of row) { if (x == null) q.push(''); else q[q.length - 1] += x; } return q; };
const V = '\u0001';   // a value between two typed parts
const walk = (n) => {
  if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { for (const x of n) walk(x); return; }
  if (n.type === 'Literal' && typeof n.value === 'string') strings.add(n.value);
  if (n.type === 'TemplateLiteral') { const q = n.quasis.map((x) => x.value.cooked ?? x.value.raw); if (q.length === 1) strings.add(q[0]); else { templates.add(q.join(V)); for (const s of q) if (s) strings.add(s); } }
  if (n.type === 'BinaryExpression' && n.operator === '+') { const row = []; const flat = (x) => { if (x.type === 'BinaryExpression' && x.operator === '+') { flat(x.left); flat(x.right); } else row.push(lit(x)); }; flat(n); if (row.some((x) => x != null) && row.some((x) => x == null)) templates.add(rowToQuasis(row).join(V)); }
  if (n.type === 'ArrayExpression' && n.elements.length > 1) { const row = n.elements.map(lit); if (row.some((x) => x != null) && row.some((x) => x == null)) templates.add(rowToQuasis(row).join(V)); }
  for (const k of Object.keys(n)) if (k !== 'type' && k !== 'start' && k !== 'end') walk(n[k]);
};
for (const f of filesOf(MAIN, /\.(js|mjs)$/)) { let ast = null; const src = fs.readFileSync(f, 'utf8'); try { ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' }); } catch { try { ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' }); } catch (e) { console.log(`✗ main's ${path.relative(MAIN, f)} cannot be parsed: ${e.message}`); process.exit(2); } } parsed++; walk(ast); }
const big = '\u0000' + [...strings].join('\u0000') + '\u0000';
const isL = (ch) => /[\p{L}\p{N}]/u.test(ch || '');
// a piece stands inside one string of main's code on word edges (never inside a longer word)
const onEdges = (w) => { let i = -1; while ((i = big.indexOf(w, i + 1)) >= 0) { const b = big[i - 1]; const a = big[i + w.length]; if (!(isL(b) && isL(w[0])) && !(isL(a) && isL(w[w.length - 1]))) return true; } return false; };
const FILL = /\{[^{}]+\}/;
const judge = (w) => {
  if (strings.has(w)) return 'whole';
  if (FILL.test(w) && templates.has(w.split(/\{[^{}]+\}/).join(V))) return 'template';
  return null;
};

// ---- the list ----------------------------------------------------------------------------------------------------
const EXPLAINED = (() => { const p = arg('explained', path.join(path.dirname(new URL(import.meta.url).pathname), 'live-words-explained.json')); try { return { file: p, entries: JSON.parse(fs.readFileSync(p, 'utf8')).entries || [] }; } catch { return { file: p, entries: [] }; } })();
// can the text be written by the pieces alone, end to end (word break)
const written = (text, pieces) => { const ok = Array(text.length + 1).fill(false); ok[0] = true; for (let i = 0; i < text.length; i++) if (ok[i]) for (const p of pieces) if (p && text.startsWith(p, i)) ok[i + p.length] = true; return ok[text.length]; };
const used = new Set();
const explainedBy = (u) => {
  for (const e of EXPLAINED.entries) {
    if (e.variable !== u.id) continue;
    const named = e.every_member ? (e.forms || []).includes(u.form) : (e.forms || []).includes(`${u.member} > ${u.form}`);
    if (!named) continue;
    const pieces = e.pieces || [];
    const lacks = pieces.filter((x) => !strings.has(x) && !onEdges(x));
    if (lacks.length) return { entry: e, why: `main's live code does not hold the piece ${lacks.map((x) => JSON.stringify(x)).join(', ')}` };
    let text = u.words;
    if (e.shape) {
      const m = new RegExp(e.shape, 'du').exec(text); if (!m) return { entry: e, why: `the unit is not of the shape ${e.shape}` };
      const gone = m.slice(1).filter((x) => x !== undefined && !strings.has(x) && !/^\d+$/.test(x)); if (gone.length) return { entry: e, why: `main's live code does not hold the value ${gone.map((x) => JSON.stringify(x)).join(', ')} as a string` };
      let out = ''; let at = 0; for (const [a, b] of m.indices.slice(1)) { if (a === undefined) continue; out += text.slice(at, a) + '{value}'; at = b; } text = out + text.slice(at);
    }
    const typed = text.split(/\{[^{}]+\}/); const bad = typed.filter((t) => !written(t, pieces));
    if (bad.length) return { entry: e, why: `its pieces do not write ${bad.map((x) => JSON.stringify(x)).join(', ')}` };
    used.add(e); return { entry: e };
  }
  return null;
};

// ---- the content files of the tree -----------------------------------------------------------------------------
const dir = path.join(TREE, 'src', 'content');
const files = fs.readdirSync(dir).filter((f) => /^reading-content(\.[\w-]+)?\.json$/.test(f)).sort();
function* unitsOf(variables) { for (const [id, signs] of Object.entries(variables || {})) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) yield { addr: `${id} > ${g === '-' ? '' : `sign ${g} > `}${m} > ${f} > ${a}`, words: w, id, member: m, form: f }; }
const seen = new Map(); const perFile = []; let devShips = 0;
for (const f of files) {
  const c = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); if (!c || !c.variables) continue;
  // a part carries a mark only it holds (the main file names each part's digest, so a part's digest is in every dist)
  const digest = String(c.digest || '').replace(/^sha256:/, ''); const token = c.mark || digest; const inDist = Boolean(token) && dist.raw.includes(token);
  let n = 0; let ships = 0;
  for (const u of unitsOf(c.variables)) {
    n++;
    const L = letters(u.words); const own = L.length >= 40 && dist.letters.includes(L);
    if (inDist || own) { ships++; if (c.dev_only) devShips++; if (!seen.has(u.addr)) seen.set(u.addr, { ...u, file: f, by: inDist ? 'its file is in the dist' : 'its own words are in the dist' }); }
  }
  perFile.push(`  ${f}: ${n} units${c.part ? `, part "${c.part}"${c.dev_only ? ' (dev only)' : ''}` : ''}, ${c.mark ? 'mark' : `digest ${digest.slice(0, 12) || 'none'}`} ${inDist ? 'IN the live dist' : 'not in the live dist'}, ${ships} of its units ship`);
}
console.log(`tree ${TREE}\nlive dist ${DIST} (${dist.files} files read)\nmain's live dist ${MAIN}: ${parsed} code files parsed, ${strings.size} strings, ${templates.size} templates and rows of pieces`);
for (const l of perFile) console.log(l);

const res = { whole: 0, template: 0, explained: new Map(), absent: [] };
for (const [addr, u] of seen) {
  const j = judge(u.words);
  if (j) { res[j]++; continue; }
  const ex = explainedBy(u);
  if (ex && !ex.why) { const k = `${ex.entry.variable} (${ex.entry.main})`; res.explained.set(k, (res.explained.get(k) || 0) + 1); continue; }
  res.absent.push([addr, u, ex ? `named in the list, but ${ex.why}` : null]);
}
const nEx = [...res.explained.values()].reduce((a, n) => a + n, 0);
console.log(`units that ship in the live dist: ${seen.size}`);
console.log(`  units of a dev only part among them: ${devShips}`);
console.log(`  a string of main's live code, to the character: ${res.whole}`);
console.log(`  a line with fill-ins, one template of main's live code with the same typed parts: ${res.template}`);
console.log(`  built from pieces by main's code, each named in ${path.basename(EXPLAINED.file)} with main's file and line, its pieces in main's live code and writing the unit end to end: ${nEx}`);
for (const [k, n] of res.explained) console.log(`      ${n}  ${k}`);
const idle = EXPLAINED.entries.filter((e) => !used.has(e));
if (idle.length) { console.log(`  entries of the list that explain no unit (take them out): ${idle.length}`); for (const e of idle) console.log(`      ${e.variable}: ${(e.forms || []).join(', ')}`); }
console.log(`  NOT held by main's live code and not explained: ${res.absent.length}`);
if (res.absent.length) {
  const by = {}; for (const [, u] of res.absent) by[u.id] = (by[u.id] || 0) + 1;
  console.log(`  by variable (${Object.keys(by).length}): ${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' | ')}`);
  const max = LIST === 'all' ? Infinity : Number(LIST) || 40;
  for (const [addr, u, why] of res.absent.slice(0, max)) console.log(`    ${addr} (${u.file}, ${u.by}${why ? `. ${why}` : ''}): ${JSON.stringify(u.words.slice(0, 110))}`);
  if (res.absent.length > max) console.log(`    and ${res.absent.length - max} more (--list all)`);
}
const bad = res.absent.length + devShips;
console.log(bad ? `✗ ${res.absent.length} units ship in the live dist that main's live code does not hold${devShips ? `, and ${devShips} units of a dev only part ship` : ''}` : `✓ every reading word the live dist ships is held by main's live code: ${res.whole} as a string, ${res.template} as a template, ${nEx} as pieces main's code puts together (the list). No unit of a dev only part ships`);
process.exit(bad ? 1 : 0);
