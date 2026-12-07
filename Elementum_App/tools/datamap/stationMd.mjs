// ===================================================================
// ELEMENTUM · the station md twins: how they are written, read back and kept in step
// ===================================================================
// Owner Q37 (7 December 2026): "Edit md, sync to JSON". The station JSON under
// Reading/Database/templates/by_axis/json stays the machine form. Its md twin under
// by_axis/md (same path, .md) is where the owner reads and edits the words.
//
// What is editable: the Words column of the table "Reading words (editable)", one row a
// word of `candidates` (never `__ore`). The key column is the word's address, in the
// spelling of the content tool and the templates: manifesto, gifts[0].phrase,
// units["ENERGY action · day.even.a"]. A row that is not a word (no words yet, a setting)
// is marked read-only in its key cell. Everything else in a twin is written from the JSON.
//
// A words cell is the word with only what a table needs escaped: \ as \\, | as \|, a line
// break as <br>, a literal <br> as \<br>. decodeWord undoes exactly that.
//
// The sync base, by_axis/md/_sync_base.json, holds for each twin the hash of its read-only
// skeleton (the twin with each words cell blanked), the hash of its key list and the hash of
// each word as the twin tool last wrote it, in row order. The sync and the twin tool read it
// to tell an md edit from a JSON edit, and both from a clash. Written only by the twin tool.
//
// Used by tools/build-template-twins.mjs (writes), tools/sync-md-to-station.mjs (sync, --check).
// Design: ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/22/DESIGN.md
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(__dirname, '../../..');
export const STATION = path.join(REPO, 'Reading/Database/templates');
export const JSON_DIR = path.join(STATION, 'by_axis', 'json');
export const MD_DIR = path.join(STATION, 'by_axis', 'md');
export const BASE_FILE = path.join(MD_DIR, '_sync_base.json');
export const WORDS_HEAD = '## Reading words (editable)';
export const SYNC_CMD = 'node tools/sync-md-to-station.mjs';
const BASE_NOTE = 'Written by Elementum_App/tools/build-template-twins.mjs each time it writes the md twins. For each twin: the hash of its read-only skeleton, the hash of its key list, then the hash of each editable word as last written, in row order. The sync (tools/sync-md-to-station.mjs) reads it to tell an md edit from a JSON edit. Never hand-edit: npm run check compares it with the station.';

const rel = (abs) => path.relative(REPO, abs).split(path.sep).join('/');
const sha = (s, n) => crypto.createHash('sha256').update(s).digest('hex').slice(0, n);
export const wordHash = (w) => sha(String(w), 8);

// ---- the words cell -------------------------------------------------
export const encodeWord = (s) => s.replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/<br>/g, '\\<br>').replace(/\n/g, '<br>');
export function decodeWord(c) {
  let out = '';
  for (let i = 0; i < c.length;) {
    if (c[i] === '\\') {
      if (c[i + 1] === '\\' || c[i + 1] === '|') { out += c[i + 1]; i += 2; continue; }
      if (c.startsWith('<br>', i + 1)) { out += '<br>'; i += 5; continue; }
      out += '\\'; i++; continue;
    }
    if (c.startsWith('<br>', i)) { out += '\n'; i += 4; continue; }
    out += c[i]; i++;
  }
  return out;
}
// A word the table can hold as it is. A word with a space at either end, a tab or a carriage return would not
// survive a table cell, so its row is read-only (none exists on 7 December 2026).
export const isEditableWord = (v) => typeof v === 'string' && v.length > 0 && !/^\s|\s$|[\r\t]/.test(v);

// ---- the address ----------------------------------------------------
const IDENT = /^[A-Za-z_$][\w$]*$/;
const stepText = (k) => (typeof k === 'number' ? `[${k}]` : IDENT.test(k) ? `.${k}` : `[${JSON.stringify(k)}]`);
export const addressOf = (steps) => steps.map(stepText).join('').replace(/^\./, '');
// Every leaf of candidates but __ore, in the order of the JSON: { key, steps, value }. A list of plain words gives
// a leaf an item. An empty list or object gives one leaf, read-only.
export function leavesOf(candidates) {
  const out = [];
  const walk = (v, steps) => {
    if (Array.isArray(v)) { if (!v.length) out.push({ steps, value: v }); v.forEach((x, i) => walk(x, [...steps, i])); return; }
    if (v && typeof v === 'object') {
      const ks = Object.keys(v).filter((k) => !(steps.length === 0 && k === '__ore'));
      if (!ks.length && steps.length) out.push({ steps, value: v });
      for (const k of ks) walk(v[k], [...steps, k]);
      return;
    }
    out.push({ steps, value: v });
  };
  walk(candidates || {}, []);
  for (const l of out) {
    l.key = addressOf(l.steps);
    if (/[`\n\r]/.test(l.key)) throw new Error(`a key of candidates holds a backtick or a line break, which the md table cannot show: ${JSON.stringify(l.key)}`);
  }
  return out;
}

// ---- the twin -------------------------------------------------------
const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const cell = (v) => {
  if (v === null || v === undefined || v === '') return '*(unauthored)*';
  if (Array.isArray(v)) return v.every((x) => typeof x !== 'object') ? esc(v.join(' · ')) : null;
  if (typeof v === 'object') return null;
  return esc(v);
};
const flat = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) => {
  const key = `${prefix}${k}`;
  if (v && typeof v === 'object' && !Array.isArray(v)) return flat(v, `${key}.`);
  if (Array.isArray(v) && v.some((x) => x && typeof x === 'object')) {
    return v.flatMap((x, i) => (x && typeof x === 'object') ? flat(x, `${key}[${i}].`) : [[`${key}[${i}]`, x]]);
  }
  return [[key, v]];
});
const readOnlyCell = (v) => {
  if (v === null || v === undefined) return '(no words yet)';
  if (Array.isArray(v)) return '(an empty list)';
  if (typeof v === 'object') return '(empty)';
  if (typeof v === 'string') return `\`${esc(JSON.stringify(v)).replace(/`/g, "'")}\``;
  return `\`${String(v)}\``;
};
const keyCell = (key, editable) => `\`${key.replace(/\|/g, '\\|')}\`${editable ? '' : ' · read-only'}`;

// A twin's path from the md tree, `STEM/jia.md`, gives the way up to templates/ for its links.
const upTo = (mdRel, n) => '../'.repeat(mdRel.split('/').length - 1 + n);

// The twin of one station JSON file. `axis` names the folder that holds it, `mdRel` its path under by_axis/md.
// Gives { text, words: Map(key -> word) of the editable rows, leaves, skel, keys, rows }.
export function twinOf(t, axis, mdRel) {
  const jsonRel = mdRel.replace(/\.md$/, '.json');
  const L = [];
  L.push(`# ${t.key || t.$archetype}${t.canonical_name ? ` — ${t.canonical_name}` : ''}  ·  ${axis} archetype`);
  L.push('');
  L.push(`> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run \`${SYNC_CMD}\` in \`Elementum_App\`: it writes the word into \`by_axis/json/${jsonRel}\`, keeps the old word under \`__ore\` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](${upTo(mdRel, 2)}README.md).`);
  L.push('>');
  L.push(`> ${esc(t.candidate_note || '')}`);
  L.push('');
  L.push('| | |');
  L.push('|---|---|');
  L.push(`| **axis** | ${esc(t.axis)} |`);
  L.push(`| **key** | ${esc(t.key ?? '')} |`);
  if (t.canonical_name) L.push(`| **canonical name** | ${esc(t.canonical_name)} |`);
  L.push(`| **construct** | ${esc(t.construct)} |`);
  if (t.status_note) L.push(`| **status** | ${esc(t.status_note)} |`);
  if (t.budget) L.push(`| **budget** | ${esc(t.budget)} |`);
  if (t.sources?.length) L.push(`| **sources** | ${esc(t.sources.join(' · '))} |`);
  L.push('');
  const { __ore, ...vars } = t.candidates || {};
  const leaves = leavesOf(t.candidates);
  const words = new Map();
  if (leaves.length) {
    L.push(WORDS_HEAD);
    L.push('');
    L.push('| Key | Words |');
    L.push('|---|---|');
    for (const l of leaves) {
      const ed = isEditableWord(l.value);
      if (ed) words.set(l.key, l.value);
      L.push(`| ${keyCell(l.key, ed)} | ${ed ? encodeWord(l.value) : readOnlyCell(l.value)} |`);
    }
    L.push('');
  } else if (!__ore && !Object.keys(vars).length) {
    L.push('(no words in this file yet)');
    L.push('');
  }
  if (__ore) {
    L.push('## Ore (retired words, read-only)');
    L.push('');
    if (__ore.note) { L.push(`*${esc(__ore.note)}*`); L.push(''); }
    L.push('| Field | Value |');
    L.push('|---|---|');
    const { note, ...oreFields } = __ore;
    for (const [k, v] of flat(oreFields)) L.push(`| \`${esc(k)}\` | ${cell(v) ?? esc(JSON.stringify(v))} |`);
    L.push('');
  }
  // B27 (owner Q32): the empty marked slots, one for each unit the map counts that the station does not hold yet.
  // Outside candidates, so no generator and no content file reads them. Shown here so a writer sees what waits.
  const toWrite = t.__to_write;
  if (toWrite && Array.isArray(toWrite.slots) && toWrite.slots.length) {
    const open = toWrite.slots.filter((x) => x.state === 'empty').length;
    L.push(`## To write (${open} empty marked ${open === 1 ? 'slot' : 'slots'}${toWrite.slots.length > open ? `, ${toWrite.slots.length - open} marked unreachable` : ''}, never shown to a reader, read-only here)`);
    L.push('');
    if (toWrite.note) { L.push(esc(toWrite.note)); L.push(''); }
    L.push('| Slot | Variable | Member | State | Value | Why |');
    L.push('|---|---|---|---|---|---|');
    for (const x of toWrite.slots) L.push(`| \`${esc(x.slot)}\` | ${esc(x.variable ?? '')} | ${esc([x.year_sign, x.member].filter(Boolean).join(' '))} | ${esc(x.state ?? '')} | ${cell(x.value) ?? esc(JSON.stringify(x.value))} | ${esc(x.why ?? '')} |`);
    L.push('');
  }
  const text = L.join('\n');
  const p = parseTwin(text);
  return { text, words, leaves, skel: p.skel, keys: p.keys, rows: p.rows };
}

// ---- reading a twin back --------------------------------------------
export const norm = (s) => String(s).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
// The cells of a table row, split at each pipe that is not escaped. null when the line is not a row.
function splitRow(line) {
  const s = line.trim();
  if (!s.startsWith('|') || !s.endsWith('|') || s.length < 2) return null;
  const cells = [];
  let cur = '';
  for (let i = 1; i < s.length; i++) {
    if (s[i] === '\\' && i + 1 < s.length) { cur += s[i] + s[i + 1]; i++; continue; }
    if (s[i] === '|') { cells.push(cur.trim()); cur = ''; continue; }
    cur += s[i];
  }
  // the last pipe closes the row: anything after it would have been kept in cur (none, as the line ends in |)
  return cur.trim() === '' ? cells : null;
}
// { rows: [{ key, word, line }], skel: hash of the read-only skeleton, keys: hash of the key list, skelLines }
export function parseTwin(text) {
  const lines = norm(text).split('\n');
  const rows = [];
  const skelLines = [];
  let inWords = false;
  lines.forEach((line, i) => {
    if (line.startsWith('## ')) inWords = line.trimEnd() === WORDS_HEAD;
    if (inWords && line.startsWith('|')) {
      const cells = splitRow(line);
      const m = cells && cells.length === 2 ? /^`([^`]+)`$/.exec(cells[0]) : null;
      if (m) {
        rows.push({ key: m[1].replace(/\\\|/g, '|'), word: decodeWord(cells[1]), line: i + 1 });
        skelLines.push(`| ${cells[0]} | \u0000 |`);
        return;
      }
    }
    skelLines.push(line.trimEnd());
  });
  const skelText = skelLines.join('\n').replace(/\n+$/, '');
  return { rows, skel: sha(skelText, 12), keys: sha(rows.map((r) => r.key).join('\n'), 12), skelLines: skelText.split('\n') };
}

// ---- which station files have a twin ---------------------------------
// The same files the twin tool has always mirrored: every *.json of a folder of by_axis/json (not a placeholder
// template), and in a 00_ folder every such file two or more folders down (owner Q34).
export function twinTargets() {
  const out = [];
  const add = (jsonAbs, axis) => out.push({ json: jsonAbs, md: path.join(MD_DIR, path.relative(JSON_DIR, jsonAbs)).replace(/\.json$/, '.md'), rel: path.relative(JSON_DIR, jsonAbs).split(path.sep).join('/').replace(/\.json$/, '.md'), axis });
  const isStation = (f) => f.endsWith('.json') && !f.endsWith('.template.json');
  for (const axis of fs.readdirSync(JSON_DIR).sort()) {
    const src = path.join(JSON_DIR, axis);
    if (!fs.statSync(src).isDirectory()) continue;
    for (const f of fs.readdirSync(src).sort()) if (isStation(f) && fs.statSync(path.join(src, f)).isFile()) add(path.join(src, f), axis);
  }
  const walk00 = (r) => {
    for (const e of fs.readdirSync(path.join(JSON_DIR, r), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const child = `${r}/${e.name}`;
      if (e.isDirectory()) { walk00(child); continue; }
      if (r.split('/').length < 2 || !isStation(e.name)) continue;
      add(path.join(JSON_DIR, child), path.basename(r));
    }
  };
  for (const d of fs.readdirSync(JSON_DIR).sort()) if (d.startsWith('00_') && fs.statSync(path.join(JSON_DIR, d)).isDirectory()) walk00(d);
  return out;
}

// ---- the sync base ----------------------------------------------------
export const baseEntryOf = (tw) => [tw.skel, tw.keys, ...tw.rows.map((r) => wordHash(r.word))].join(' ');
export function parseBaseEntry(s) {
  if (typeof s !== 'string') return null;
  const [skel, keys, ...w] = s.split(' ');
  return { skel, keys, w };
}
export function readBase() {
  if (!fs.existsSync(BASE_FILE)) return null;
  try { const j = JSON.parse(fs.readFileSync(BASE_FILE, 'utf8')); return j && typeof j.twins === 'object' ? j : null; } catch { return null; }
}
export const baseText = (twins) => JSON.stringify({ note: BASE_NOTE, twins: Object.fromEntries(Object.keys(twins).sort().map((k) => [k, twins[k]])) }, null, 1) + '\n';

// ---- one twin on disk against the JSON and the base ---------------------
// cur: the md on disk. tw: twinOf(the JSON of today). entry: the base entry of the md, or undefined.
// Gives { same, readOnly: [lines] | null, rows: [{ key, line, md, json, state }] } where state is
//   'in step' | 'md edit' (apply md to JSON) | 'md behind' (the JSON moved) | 'clash' | 'no word' (the JSON holds no
//   editable word at the key, and the md row is not what was last written there).
export function compareTwin(cur, tw, entry) {
  if (norm(cur) === tw.text) return { same: true, readOnly: null, rows: [] };
  const p = parseTwin(cur);
  const base = parseBaseEntry(entry);
  let readOnly = null;
  // a read-only part changed by hand: the skeleton is neither the one last written nor the one the JSON gives today
  if (base && p.skel !== base.skel && p.skel !== tw.skel) {
    // the lines of the md that the twin of today does not hold (word cells blanked): the place of the hand change,
    // then the lines the twin writes that the md no longer holds (a row removed, or a line typed over)
    const wantLines = parseTwin(tw.text).skelLines;
    const want = new Map();
    for (const l of wantLines) want.set(l, (want.get(l) || 0) + 1);
    readOnly = [];
    p.skelLines.forEach((l, i) => {
      if ((want.get(l) || 0) > 0) { want.set(l, want.get(l) - 1); return; }
      readOnly.push({ line: i + 1, text: l.replace('\u0000', '(a word)') });
    });
    for (const [l, k] of want) if (k > 0 && l.trim()) readOnly.push({ line: 0, text: `missing: ${l.replace('\u0000', '(a word)')}` });
    if (!readOnly.length) readOnly.push({ line: 0, text: '(a generated line was moved)' });
  }
  const aligned = base && p.keys === base.keys;
  const rows = p.rows.map((r, i) => {
    const json = tw.words.get(r.key);
    const B = aligned ? base.w[i] : undefined;
    let state;
    if (r.word === json) state = 'in step';
    else if (B !== undefined && wordHash(r.word) === B) state = 'md behind';
    else if (json === undefined) state = 'no word';
    else if (B !== undefined && wordHash(json) === B) state = 'md edit';
    else state = 'clash';
    return { key: r.key, line: r.line, md: r.word, json, state };
  });
  return { same: false, readOnly, rows, aligned: Boolean(aligned), noBase: !base };
}

// The first words of a text, for a message.
export const firstWords = (s, n = 70) => { const t = String(s ?? '').replace(/\n/g, '⏎'); return t.length > n ? `${t.slice(0, n)}…` : t; };
export { rel as repoRel };
