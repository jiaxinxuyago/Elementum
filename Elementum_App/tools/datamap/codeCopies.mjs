// ===================================================================
// ELEMENTUM · the copies in code of a reading word (B30, the check's S2)
// ===================================================================
// Until B26 moves every screen to the content file, some words the owner edits in an md twin also live as a copy in
// app code: a module a generator writes from the station (class A of the B25 audit), or a table typed by hand
// (class B). The audit (ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json) names, for each
// variable, its files. A copy is written by the director, since it changes the live app.
//   copiesOf(id)            -> null | { cls, generator, files: [{ file, table }] }
//   missingCopies(items, ix) -> every word the sync wrote from an md twin whose copy in a code file does not hold it yet
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
  const files = v.app.map((x) => { const [file, ...rest] = String(x).split(' '); return { file: `Elementum_App/${file}`, table: rest.join(' ') }; });
  return { cls: v.cls, generator: v.generator || null, files };
}
// Does the text of a code file hold the word, as it is or as a string literal would spell it?
const holds = (text, w) => text.includes(w) || text.includes(JSON.stringify(w).slice(1, -1)) || text.includes(w.replace(/'/g, "\\'")) || text.includes(w.replace(/'/g, '\\u2019'));
// The words written from an md twin (a $provenance row of the sync) that a copy in code does not hold yet.
// items: [{ json, rel, t }] of the station files. ix: editableIndex(). Gives [{ twin, key, variable, word, file, table, generator }].
export function missingCopies(items, ix, root = REPO) {
  const out = [];
  const cache = new Map();
  const read = (f) => { if (!cache.has(f)) { try { cache.set(f, fs.readFileSync(path.join(root, f), 'utf8')); } catch { cache.set(f, null); } } return cache.get(f); };
  for (const it of items) {
    const prov = Array.isArray(it.t.$provenance) ? it.t.$provenance : [];
    const keys = new Set(prov.filter((r) => r && typeof r.ruling === 'string' && r.ruling.includes('tools/sync-md-to-station.mjs') && typeof r.field === 'string' && !r.md_word_to).map((r) => r.field.replace(/^candidates\.?/, '')));
    for (const key of keys) {
      const v = ix.variableAt(it.json, key);
      const c = v && copiesOf(v.id, root);
      if (!c) continue;
      let w = it.t.candidates;
      for (const m of key.matchAll(/\.?([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)) w = w == null ? w : w[m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`))];
      if (typeof w !== 'string') continue;
      for (const f of c.files) { const text = read(f.file); if (text !== null && !holds(text, w)) out.push({ twin: it.rel, key, variable: v.id, word: w, file: f.file, table: f.table, generator: c.generator }); }
    }
  }
  return out;
}
export const copyLine = (m) => `  ${m.file}${m.table ? ` (${m.table})` : ''} does not hold the station word of ${m.variable}, by_axis/md/${m.twin} ${m.key}: "${m.word.length > 70 ? `${m.word.slice(0, 70)}…` : m.word}". ${m.generator ? `Written by node ${m.generator}.` : 'A copy typed by hand.'}`;
