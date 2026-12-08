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
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { stepsOfKey } from './stationMd.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const AUDIT = 'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json';
let audit;
export function auditOf(root = REPO) {
  if (audit !== undefined) return audit;
  try { audit = new Map(JSON.parse(fs.readFileSync(path.join(root, AUDIT), 'utf8')).variables.map((v) => [v.id, v])); } catch { audit = null; }
  return audit;
}
export function copiesOf(id, root = REPO) {
  const a = auditOf(root);
  const v = a && a.get(id);
  if (!v || !['A', 'B'].includes(v.cls) || !Array.isArray(v.app) || !v.app.length) return null;
  const files = v.app.map((x) => { const [file, ...rest] = String(x).split(' '); return { file: `Elementum_App/${file.replace(/[:,].*$/, '')}`, table: rest.join(' ').replace(/[,;].*$/, '').trim() }; });
  return { cls: v.cls, generator: v.generator || null, files };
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
export function judgeCopy(src, table, ids, word) {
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
    let id = null; let after = j;
    if (c === "'" || c === '"' || c === '`') { const l = literalAt(src, j); if (!l) continue; id = l.value; after = l.end; } else if (/[A-Za-z_$一-鿿]/.test(c) && !/[\w$一-鿿]/.test(src[j - 1])) { const m = /^[A-Za-z_$一-鿿][\w$一-鿿]*/.exec(src.slice(j)); id = m[0]; after = j + m[0].length; if (src[skipWs(src, after)] !== ':') { j = after - 1; continue; } }
    if (id === null) continue;
    if (!ids.includes(id)) { j = after - 1; continue; }
    const k = skipWs(src, after);
    if (src[k] === ':') { entry = valueAt(src, k + 1); break; }
    // the id is an item of the entry: the innermost block around it
    let open = -1;
    for (let b = j - 1; b > tableAt; b--) { if ('[{'.includes(src[b])) { const e = blockEnd(src, b); if (e > j) { open = b; break; } } }
    if (open > tableAt) entry = { kind: 'block', at: open, end: blockEnd(src, open) };
    break;
  }
  if (!entry) return { state: 'cannot verify', why: `no entry for ${ids.filter(Boolean).join(' / ')} in ${sym[1]}` };
  let found;
  if (field) {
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
        if (!generatorOk(c.generator)) out.push({ ...base, file: c.files.map((f) => f.file).join(', '), table: '', state: 'differs', why: `node ${c.generator} --check fails: the module is not what the station gives` });
        continue;
      }
      const ids = [it.t.key, it.t.$archetype, typeof steps[steps.length - 1] === 'string' && steps[0] === 'units' ? steps[steps.length - 1] : null].filter((x) => typeof x === 'string' && x);
      for (const f of c.files) {
        const src = read(f.file);
        const j = src === null ? { state: 'cannot verify', why: 'the file could not be read' } : judgeCopy(src, f.table, ids, w);
        if (j.state !== 'holds') out.push({ ...base, file: f.file, table: f.table, state: j.state, why: j.why || (j.found !== null && j.found !== undefined ? `it holds "${j.found.length > 50 ? `${j.found.slice(0, 50)}…` : j.found}"` : '') });
      }
    }
  }
  return out;
}
export const copyLine = (m) => `  ${m.file}${m.table ? ` (${m.table})` : ''}: ${m.state === 'differs' ? 'does not hold' : 'cannot verify'} the station word of ${m.variable}, by_axis/md/${m.twin} ${m.key}: "${m.word.length > 70 ? `${m.word.slice(0, 70)}…` : m.word}"${m.why ? `. ${m.why}` : ''}. ${m.generator ? `Written by node ${m.generator}.` : 'A copy typed by hand.'}`;
