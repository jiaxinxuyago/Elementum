// ===================================================================
// ELEMENTUM · the copies in code of a reading word (B30, the check's S2 and the re-check's R3)
// ===================================================================
// Until B26 moves every screen to the content file, some words the owner edits in an md twin also live as a copy in
// app code: a module a generator writes from the station (class A of the B25 audit), or a table typed by hand
// (class B). The audit (ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json) names, for each
// variable, its files and the table (WELCOME_PLATES, STEM_CARD_DATA[].identity.archetypeName). A copy is written by
// the director, since it changes the live app.
// A copy is judged at its exact place, never by the word anywhere in the file (R3):
//   class A   the generator's own --check, which compares the module with the station word for word
//   class B   the table named by the audit, the entry of the archetype (its key, its pinyin, its id), the field the
//             audit names: the string literal there is compared with the station word. Where the place cannot be
//             found, the copy is "cannot verify", with the file named, and never counted as written.
// Where the copies are named (B26 S1): the record of the variable in the map (Reading/Database/datamap/variables.json),
// for a variable whose source is the station, lists each code copy the app still reads under `source.also`, one
// string a copy: `<path under Elementum_App/src>:<line> <TABLE>[[].<field>...] (a note)`, for example
// `content/k2.js:33 K2_FUNCTIONS[].label (...)`. The audit stays a second source: its class A and B rows add the
// places it names. A place named twice (the same file and table) is judged once, by the fuller name.
// Below the entry and its field, the word's own steps under the variable's key are followed (`day_relation.doThis[1]`
// reads the field doThis, item 2, of the entry), so a word of a list or a nested record is judged at its place too.
// The entry of a member file is found by its key, its file name, its canonical name, and the member of its axis with
// that member's other spellings (axes.json aliases: FAMILY body is also self, own, Body). A table that is a list of
// plain strings (ELEMENTS) has the string itself as the entry.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { stepsOfKey } from './stationMd.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const AUDIT = 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json';
export const VARIABLES = 'Reading/Database/datamap/variables.json';
export const AXES = 'Reading/Database/datamap/axes.json';
const cache = new Map();
const readJson = (root, rel) => {
  const k = path.join(root, rel);
  if (!cache.has(k)) { try { cache.set(k, JSON.parse(fs.readFileSync(k, 'utf8'))); } catch { cache.set(k, null); } }
  return cache.get(k);
};
export function auditOf(root = REPO) {
  const a = readJson(root, AUDIT);
  return a && Array.isArray(a.variables) ? new Map(a.variables.map((v) => [v.id, v])) : null;
}
// the record of a variable in the map, or null
export function recordOf(id, root = REPO) {
  const m = readJson(root, VARIABLES);
  return (m && Array.isArray(m.variables) && m.variables.find((v) => v.id === id)) || null;
}
// one place: { file: 'Elementum_App/src/...', table: 'K2_FUNCTIONS[].label' } from an entry of source.also
function placeOfAlso(x) {
  const m = /^([\w./-]+\.(?:jsx|mjs|js))(?::\d+)?(?:\s+([A-Za-z_$][\w$]*(?:\[\])?(?:\.[A-Za-z_$][\w$]*)*))?/.exec(String(x).trim());
  return m ? { file: `Elementum_App/src/${m[1]}`, table: m[2] || '' } : null;
}
const symOf = (table) => (/^([A-Za-z_$][\w$]*)/.exec(table || '') || [])[1] || '';
export function copiesOf(id, root = REPO) {
  const files = [];
  const add = (p) => {
    const same = files.findIndex((f) => f.file === p.file && (symOf(f.table) === symOf(p.table) || !symOf(p.table) || !symOf(f.table)));
    if (same < 0) files.push(p);
    else if (p.table.length > files[same].table.length && symOf(p.table) === symOf(files[same].table)) files[same] = p; // the fuller name of one place
  };
  const a = auditOf(root);
  const av = a && a.get(id);
  // A planned variable has no copy in code: no screen draws it, and its place in the station is a key no generator
  // copies (B32: the planned families of tpl_almanac sit beside `units`, where the audit of 7 December expected them
  // inside it, in the module build-almanac-content.mjs wrote, a tool deleted on 10 December 2026 (B31)). Only a code place its record names itself counts.
  const planned = (recordOf(id, root) || {}).status === 'planned';
  const fromAudit = !planned && av && ['A', 'B'].includes(av.cls) && Array.isArray(av.app) ? av : null;
  // A class A row names a generated module, written by its generator. B26 G6 (9 December 2026) deleted the seven
  // modules and their generators: the app reads those words from the content file, so a module that is gone is no copy.
  let fromAuditAdded = 0;
  if (fromAudit) for (const x of fromAudit.app) {
    const [file, ...rest] = String(x).split(' '); const p = { file: `Elementum_App/${file.replace(/[:,].*$/, '')}`, table: rest.join(' ').replace(/[,;].*$/, '').trim() };
    if (fromAudit.cls === 'A' && !fs.existsSync(path.join(root, p.file))) continue;
    add(p); fromAuditAdded++;
  }
  const r = recordOf(id, root);
  if (r && r.source && r.source.kind === 'station' && Array.isArray(r.source.also)) for (const x of r.source.also) { const p = placeOfAlso(x); if (p) add(p); }
  if (!files.length) return null;
  const audited = fromAudit && (fromAudit.cls !== 'A' || fromAuditAdded) ? fromAudit : null;
  const generator = audited && audited.generator && fs.existsSync(path.join(root, 'Elementum_App', audited.generator)) ? audited.generator : null;
  return { cls: audited ? audited.cls : 'B', generator, files };
}
// The names a member file goes by: its key, its file name, its canonical name, and the member of its axis it is,
// with that member's other spellings, each also capitalised, in lower case and with _ for a space.
export function idsOf(t, root = REPO) {
  const own = [t.key, t.$archetype, t.canonical_name].filter((x) => typeof x === 'string' && x);
  const norm = (s) => String(s).toLowerCase().replace(/[\s_]+/g, '_');
  const ax = readJson(root, AXES);
  const axis = ax && Array.isArray(ax.axes) ? ax.axes.find((x) => x.id === t.axis) : null;
  const more = [];
  if (axis && Array.isArray(axis.members)) {
    const mine = new Set(own.map(norm));
    for (const m of axis.members.map(String)) {
      const names = [m, ...((axis.aliases || {})[m] || [])];
      if (names.some((n) => mine.has(norm(n)))) more.push(...names);
    }
  }
  const out = [];
  for (const x of [...own, ...more]) for (const y of [x, x.toLowerCase(), x[0].toUpperCase() + x.slice(1), x.replace(/\s+/g, '_')]) if (!out.includes(y)) out.push(y);
  return out;
}

// ---- reading JavaScript text: a string literal, a balanced block -------------
// A string literal at i ('...', "...", or `...` with no ${}): { value, end } or null.
function literalAt(src, i) {
  const q = src[i];
  if (q !== "'" && q !== '"' && q !== '`') return null;
  let out = '';
  for (let j = i + 1; j < src.length; j++) {
    const c = src[j];
    if (c === '\\') {
      const n = src[j + 1];
      const map = { n: '\n', t: '\t', r: '\r', '\\': '\\', "'": "'", '"': '"', '`': '`', 0: '\0' };
      if (n === 'u') { const hex = src.slice(j + 2, j + 6); out += String.fromCharCode(parseInt(hex, 16)); j += 5; continue; }
      if (n in map) { out += map[n]; j++; continue; }
      if (n === '\n') { j++; continue; }
      out += n; j++; continue;
    }
    if (q === '`' && c === '$' && src[j + 1] === '{') return null;
    if (c === q) return { value: out, end: j + 1 };
    if (c === '\n' && q !== '`') return null;
    out += c;
  }
  return null;
}
// The end of a template literal that opens at i, past its ${...} parts (a quote inside it is not a string).
function templateEnd(src, i) {
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === '\\') { j++; continue; }
    if (src[j] === '$' && src[j + 1] === '{') { const e = blockEnd(src, j + 1); if (e < 0) return -1; j = e - 1; continue; }
    if (src[j] === '`') return j + 1;
  }
  return -1;
}
// The end of the balanced block that opens at i ([, { or (), past strings and comments.
function blockEnd(src, i) {
  const open = src[i];
  const close = { '[': ']', '{': '}', '(': ')' }[open];
  if (!close) return -1;
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); if (j < 0) return -1; continue; }
    if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j); if (j < 0) return -1; j++; continue; }
    if (c === "'" || c === '"' || c === '`') { const l = literalAt(src, j); if (!l) { const k = src.indexOf(c, j + 1); if (k < 0) return -1; j = k; continue; } j = l.end - 1; continue; }
    if (c === '[' || c === '{' || c === '(') depth++;
    else if (c === ']' || c === '}' || c === ')') { depth--; if (depth === 0) return c === close ? j + 1 : -1; }
  }
  return -1;
}
// Every string literal of a text, at the top of it (not inside a nested block): [{ value, at, end }]
function literalsOf(src, from, to, top = true) {
  const out = [];
  for (let j = from; j < to; j++) {
    const c = src[j];
    if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); if (j < 0) break; continue; }
    if (c === "'" || c === '"' || c === '`') { const l = literalAt(src, j); if (l) { out.push({ value: l.value, at: j, end: l.end }); j = l.end - 1; } continue; }
    if (top && (c === '[' || c === '{' || c === '(') && j > from) { const e = blockEnd(src, j); if (e < 0) break; j = e - 1; }
  }
  return out;
}
const skipWs = (src, i) => { while (i < src.length && /\s/.test(src[i])) i++; return i; };
// The value that starts at i: a literal, or a block. { kind, at, end, value? }
function valueAt(src, i) {
  i = skipWs(src, i);
  const l = literalAt(src, i);
  if (l) return { kind: 'literal', at: i, end: l.end, value: l.value };
  const e = blockEnd(src, i);
  return e > 0 ? { kind: 'block', at: i, end: e } : null;
}

// The station word at the exact place the audit names. { state: 'holds' | 'differs' | 'cannot verify', found?, why? }
// The parts of a block at its top level, split at its commas: [{ key, at, end }] (key: the name before a colon, or null).
function partsOf(src, block) {
  const out = [];
  let start = block.at + 1;
  const push = (end) => {
    const a = skipWs(src, start);
    if (a >= end) return;
    let key = null; let at = a;
    const l = literalAt(src, a);
    const id = l ? null : /^[A-Za-z_$一-鿿][\w$一-鿿]*/.exec(src.slice(a));
    const after = l ? l.end : id ? a + id[0].length : -1;
    if (after > 0 && src[skipWs(src, after)] === ':') { key = l ? l.value : id[0]; at = skipWs(src, skipWs(src, after) + 1); }
    out.push({ key, at, end });
  };
  for (let j = block.at + 1; j < block.end - 1; j++) {
    const c = src[j];
    if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); if (j < 0) return null; continue; }
    if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j); if (j < 0) return null; j++; continue; }
    if (c === '`' && !literalAt(src, j)) { const e = templateEnd(src, j); if (e < 0) return null; j = e - 1; continue; }
    if (c === "'" || c === '"' || c === '`') { const l = literalAt(src, j); if (l) { j = l.end - 1; continue; } const k = src.indexOf(c, j + 1); if (k < 0) return null; j = k; continue; }
    if (c === '[' || c === '{' || c === '(') { const e = blockEnd(src, j); if (e < 0) return null; j = e - 1; continue; }
    if (c === ',') { push(j); start = j + 1; }
  }
  push(block.end - 1);
  return out;
}
// The value of one part: a literal, a block, or an expression (anything else, such as a function or a template with ${}).
function partValue(src, p) {
  const v = valueAt(src, p.at);
  let end = p.end; while (end > p.at && /\s/.test(src[end - 1])) end--;
  return v && v.end === end ? v : { kind: 'expression', at: p.at, end };
}

// The station word at the exact place the audit or the map names. { state: 'holds' | 'differs' | 'cannot verify', found?, why? }
// rest: the steps of the word under the key of its variable (['doThis', 1]), followed below the entry and its field.
export function judgeCopy(src, table, ids, word, rest = []) {
  const sym = /^([A-Za-z_$][\w$]*)/.exec(table || '');
  if (!sym) return { state: 'cannot verify', why: 'the audit names no table' };
  const field = /\.([A-Za-z_$][\w$]*)$/.exec(table) ? /\.([A-Za-z_$][\w$]*)$/.exec(table)[1] : null;
  const def = new RegExp(`\\b${sym[1]}\\s*=\\s*`).exec(src);
  if (!def) return { state: 'cannot verify', why: `no table ${sym[1]} in the file` };
  const tableAt = skipWs(src, def.index + def[0].length);
  const tableEnd = blockEnd(src, tableAt);
  if (tableEnd < 0) return { state: 'cannot verify', why: `the table ${sym[1]} could not be read` };
  // the entry of the archetype: a literal or a key equal to one of its ids, inside the table
  let entry = null;
  for (let j = tableAt + 1; j < tableEnd && !entry; j++) {
    const c = src[j];
    let id = null; let after = j; let lit = false;
    if (c === '`' && !literalAt(src, j)) { const e = templateEnd(src, j); if (e < 0) break; j = e - 1; continue; }
    if (c === "'" || c === '"' || c === '`') { const l = literalAt(src, j); if (!l) continue; id = l.value; after = l.end; lit = true; } else if (/[A-Za-z_$一-鿿]/.test(c) && !/[\w$一-鿿]/.test(src[j - 1])) { const m = /^[A-Za-z_$一-鿿][\w$一-鿿]*/.exec(src.slice(j)); id = m[0]; after = j + m[0].length; if (src[skipWs(src, after)] !== ':') { j = after - 1; continue; } }
    if (id === null) continue;
    if (!ids.includes(id)) { j = after - 1; continue; }
    const k = skipWs(src, after);
    if (src[k] === ':') { entry = valueAt(src, k + 1); break; }
    // the id is an item of the entry: the innermost block around it
    let open = -1;
    for (let b = j - 1; b > tableAt; b--) { if ('[{'.includes(src[b])) { const e = blockEnd(src, b); if (e > j) { open = b; break; } } }
    if (open > tableAt) entry = { kind: 'block', at: open, end: blockEnd(src, open) };
    // a table that is a list of plain strings: the string is the entry
    else if (lit && src[tableAt] === '[') entry = { kind: 'literal', at: j, end: after, value: id };
    break;
  }
  if (!entry) return { state: 'cannot verify', why: `no entry for ${ids.filter(Boolean).join(' / ')} in ${sym[1]}` };
  let found;
  if (rest.length) {
    // follow the word's own steps below the entry (and its field)
    let node = entry;
    if (field) {
      if (entry.kind !== 'block') return { state: 'cannot verify', why: `the entry has no field ${field}` };
      const f = new RegExp(`\\b${field}\\s*:\\s*`, 'g');
      f.lastIndex = entry.at;
      const m = f.exec(src);
      if (!m || m.index > entry.end) return { state: 'cannot verify', why: `no field ${field} in the entry` };
      node = valueAt(src, m.index + m[0].length) || { kind: 'expression' };
    }
    for (const step of rest) {
      if (node.kind !== 'block') return { state: 'cannot verify', why: `the place of ${rest.join('.')} is not a list or a record in the code` };
      const parts = partsOf(src, node);
      if (!parts) return { state: 'cannot verify', why: 'the entry could not be read' };
      const p = typeof step === 'number' ? (src[node.at] === '[' ? parts[step] : null) : parts.find((x) => x.key === step);
      if (!p) return { state: 'cannot verify', why: `no ${typeof step === 'number' ? `item ${step + 1}` : `field ${step}`} at its place in the entry` };
      node = partValue(src, p);
    }
    if (node.kind !== 'literal') return { state: 'cannot verify', why: `the place of ${rest.join('.')} is not a plain string` };
    found = [node.value];
  } else if (field) {
    if (entry.kind !== 'block') return { state: 'cannot verify', why: `the entry has no field ${field}` };
    const f = new RegExp(`\\b${field}\\s*:\\s*`, 'g');
    f.lastIndex = entry.at;
    const m = f.exec(src);
    if (!m || m.index > entry.end) return { state: 'cannot verify', why: `no field ${field} in the entry` };
    const v = valueAt(src, m.index + m[0].length);
    if (!v || v.kind !== 'literal') return { state: 'cannot verify', why: `the field ${field} is not a plain string` };
    found = [v.value];
  } else if (entry.kind === 'literal') found = [entry.value];
  else found = literalsOf(src, entry.at + 1, entry.end - 1).map((l) => l.value);
  if (!found.length) return { state: 'cannot verify', why: 'the entry holds no plain string' };
  return found.includes(word) ? { state: 'holds' } : { state: 'differs', found: found.length === 1 ? found[0] : null };
}

// The steps of a word below the key of its variable: day_relation.doThis[1] under candidates.day_relation is
// ['doThis', 1]. A unit of a TEMPLATED family, or a key that does not start with the variable's own, has none.
export function restOf(v, steps) {
  const k = v && v.source && typeof v.source.key === 'string' && /^candidates\./.test(v.source.key) ? stepsOfKey(v.source.key.replace(/^candidates\./, '')) : null;
  if (!k || steps[0] === 'units' || k.length > steps.length || k.some((x, i) => x !== steps[i])) return [];
  return steps.slice(k.length);
}

// The words written from an md twin (a $provenance row of the sync), each judged at every copy the audit names.
// items: [{ json, rel, t }]. ix: editableIndex(). Gives [{ twin, key, variable, word, file, table, generator, state, why }]
// with state 'differs' or 'cannot verify' (a copy that holds the word is left out).
export function missingCopies(items, ix, root = REPO) {
  const out = [];
  const cache = new Map();
  const read = (f) => { if (!cache.has(f)) { try { cache.set(f, fs.readFileSync(path.join(root, f), 'utf8')); } catch { cache.set(f, null); } } return cache.get(f); };
  const genOk = new Map();
  const generatorOk = (g) => { if (!genOk.has(g)) genOk.set(g, spawnSync(process.execPath, [g, '--check'], { cwd: path.join(root, 'Elementum_App'), stdio: 'ignore' }).status === 0); return genOk.get(g); };
  for (const it of items) {
    const prov = Array.isArray(it.t.$provenance) ? it.t.$provenance : [];
    const keys = new Set(prov.filter((r) => r && typeof r.ruling === 'string' && r.ruling.includes('tools/sync-md-to-station.mjs') && typeof r.field === 'string' && !r.md_word_to).map((r) => r.field.replace(/^candidates\.?/, '')));
    for (const key of keys) {
      const v = ix.variableAt(it.json, key);
      const c = v && copiesOf(v.id, root);
      if (!c) continue;
      const steps = stepsOfKey(key);
      const w = steps.reduce((o, k) => (o == null ? o : o[k]), it.t.candidates);
      if (typeof w !== 'string') continue;
      const base = { twin: it.rel, key, variable: v.id, word: w, generator: c.generator };
      if (c.cls === 'A' && c.generator) {
        if (!generatorOk(c.generator)) out.push({ ...base, file: c.files.map((f) => f.file).join(', '), table: '', state: 'differs', why: `the module is not what the station gives (node ${c.generator} --check fails)` });
        continue;
      }
      const ids = [...idsOf(it.t, root), typeof steps[steps.length - 1] === 'string' && steps[0] === 'units' ? steps[steps.length - 1] : null].filter((x) => typeof x === 'string' && x);
      const rest = restOf(recordOf(v.id, root) || v, steps);
      for (const f of c.files) {
        const src = read(f.file);
        const j = src === null ? { state: 'cannot verify', why: 'the file could not be read' } : judgeCopy(src, f.table, ids, w, rest);
        if (j.state !== 'holds') out.push({ ...base, file: f.file, table: f.table, state: j.state, why: j.why || (j.found !== null && j.found !== undefined ? `it holds "${j.found.length > 50 ? `${j.found.slice(0, 50)}…` : j.found}"` : '') });
      }
    }
  }
  return out;
}
export const copyLine = (m) => `  ${m.file}${m.table ? ` (${m.table})` : ''}: ${m.state === 'differs' ? 'does not hold' : 'cannot verify'} the station word of ${m.variable}, by_axis/md/${m.twin} ${m.key}: "${m.word.length > 70 ? `${m.word.slice(0, 70)}…` : m.word}"${m.why ? `. ${m.why.charAt(0).toUpperCase()}${m.why.slice(1)}` : ''}. ${m.generator ? `Written by node ${m.generator}.` : 'A copy typed by hand.'}`;
