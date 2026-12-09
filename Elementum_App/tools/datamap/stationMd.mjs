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
import { shownFromCode } from './load.mjs';
export { shownFromCode };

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

// ---- the rows marked to write (owner Q32), and where a written line goes ----------------------------------
// A row of __to_write is an empty slot of the map. Its line goes into candidates at the key a written line of the same
// kind has, with the sign or the member changed: animal.戊申.clash.year beside animal.丁未.clash.year, world.戊申.asks
// (member 2028) beside world.丙午.asks. Where the station holds no line of that kind, the row has no place yet and stays
// read-only. The sync checks each place against the placeholder templates before it keeps a line.
const SIGN = /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/;
const signOfYear = (y) => '甲乙丙丁戊己庚辛壬癸'[(((y - 4) % 10) + 10) % 10] + '子丑寅卯辰巳午未申酉戌亥'[(((y - 4) % 12) + 12) % 12];
export const NO_PLACE = 'the station holds no line of its kind to take a key from, so where the line goes waits for a ruling';
// B32: a row that names its key (`key`, the address as a pointer of the map spells it: candidates.edge_latent) has its
// place there. The key is in candidates and holds null, the station's word for a value not written: an empty key is a
// place, not content. A key that is gone, or that holds anything else, is no place, and the row says why.
const hasOwn = (o, k) => o != null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
export function keyedPlace(t, x) {
  if (typeof x.key !== 'string' || !/^candidates(?=[.[])/.test(x.key)) return { why: `its key is not an address under candidates: ${JSON.stringify(x.key)}` };
  const steps = stepsOfKey(x.key.slice('candidates'.length).replace(/^\./, ''));
  if (!steps.length || steps[0] === '__ore' || `candidates${steps.map((k) => (typeof k === 'number' ? `[${k}]` : IDENT.test(k) ? `.${k}` : `[${JSON.stringify(k)}]`)).join('')}` !== x.key) return { why: `its key is not an address the tool can read: ${x.key}` };
  let at = t.candidates;
  for (const k of steps) { if (!hasOwn(at, k)) return { why: `its key ${x.key} is not in the station file, so the line has no place: put the key back, holding null` }; at = at[k]; }
  if (isEditableWord(at)) return { why: HAND_WHY(x.key), filled: { steps, key: addressOf(steps), word: at } };
  if (at !== null) return { why: `its key ${x.key} already holds a value, so the row is not to write: take the row away, or the value` };
  return { steps, key: addressOf(steps) };
}
// A row marked to write whose key already holds a line: the line was written in the station JSON by hand, not through
// the md. The row, the map's count and the to-write totals are stale until the sync finishes the act (it takes the row
// off, counts the line and says so in $provenance). npm run check fails until then (the B32 check, should fix 1).
const HAND_WHY = (key) => `its key ${key} already holds a line, written in the station JSON by hand: run ${SYNC_CMD}, which takes this row off, counts the line in the map and records it`;
export const handFilled = (t) => (t && t.__to_write && Array.isArray(t.__to_write.slots) ? t.__to_write.slots : []).map((x) => ({ x, place: toWritePlace(t, x) })).filter((r) => r.place.filled).map((r) => ({ x: r.x, ...r.place.filled }));
export function toWritePlace(t, x) {
  if (!x || x.state !== 'empty') return { why: (x && x.why) || `marked ${x && x.state}` };
  if (x.key !== undefined) return keyedPlace(t, x);
  const units = t.candidates && t.candidates.units;
  const pre = `${t.$archetype} · `;
  if (!units || typeof units !== 'object' || Array.isArray(units) || typeof x.variable !== 'string' || !x.variable.startsWith(pre) || typeof x.slot !== 'string') return { why: NO_PLACE };
  const fam = x.variable.slice(pre.length);
  const keys = Object.keys(units);
  let target = null;
  const st = x.slot.split('.');
  const at = st.findIndex((p) => SIGN.test(p));
  if (x.slot.startsWith(`${fam}.`) && at >= 0) {
    // the slot is named as its line will be keyed: a written line of another sign has the same key
    if (keys.some((k) => { const kt = k.split('.'); return k !== x.slot && kt.length === st.length && kt.every((p, i) => (i === at ? SIGN.test(p) : p === st[i])); })) target = x.slot;
  } else {
    const sign = x.year_sign || (SIGN.test(String(x.member)) ? String(x.member) : /^\d{4}$/.test(String(x.member)) ? signOfYear(Number(x.member)) : null);
    const form = x.slot.includes(' · ') ? x.slot.split(' · ').slice(1).join(' · ') : '';
    for (const k of sign ? keys : []) {
      if (!k.startsWith(`${fam}.`)) continue;
      const rest = k.slice(fam.length + 1).split('.');
      if (rest.filter((p) => SIGN.test(p)).length !== 1 || rest.filter((p) => !SIGN.test(p)).join('.') !== form) continue;
      target = `${fam}.${rest.map((p) => (SIGN.test(p) ? sign : p)).join('.')}`;
      break;
    }
  }
  // the line of the row is in the station already, written by hand in the JSON: the row is stale (see handFilled)
  if (target && target in units && isEditableWord(units[target])) return { why: HAND_WHY(`candidates.${addressOf(['units', target])}`), filled: { steps: ['units', target], key: addressOf(['units', target]), word: units[target] } };
  if (!target || target in units) return { why: NO_PLACE };
  return { steps: ['units', target], key: addressOf(['units', target]) };
}

// A twin's path from the md tree, `STEM/jia.md`, gives the way up to templates/ for its links.
const upTo = (mdRel, n) => '../'.repeat(mdRel.split('/').length - 1 + n);

// The twin of one station JSON file. `axis` names the folder that holds it, `mdRel` its path under by_axis/md.
// Gives { text, words: Map(key -> word) of the editable rows, leaves, skel, keys, rows }.
// `editable`: the keys of this file that the map's text variables point at (editableIndex). Only those words are
// editable. Without it (a caller that has no map) every word is.
// `locked`: Map(key -> the code files the app still shows the word from). Such a word is read-only, with the reason in
// its key cell, until the variable's record lists no code place the app reads (lockedReason).
export function twinOf(t, axis, mdRel, editable, locked = null) {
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
  const toWrite = new Map(); // key -> the row of __to_write a line written there fills
  const marked = t.__to_write && Array.isArray(t.__to_write.slots) ? t.__to_write.slots : [];
  // the rows marked to write that name a key of their own (B32): each is printed where its key sits in the JSON
  const placeOf = new Map(marked.map((x) => [x, toWritePlace(t, x)]));
  const keyed = new Map();
  for (const x of marked) { const p = placeOf.get(x); if (x.key !== undefined && p.key && !keyed.has(p.key)) keyed.set(p.key, x); }
  if (leaves.length || marked.length) {
    L.push(WORDS_HEAD);
    L.push('');
    L.push('| Key | Words |');
    L.push('|---|---|');
    for (const l of leaves) {
      const x = keyed.get(l.key);
      if (x) {
        words.set(l.key, '');
        toWrite.set(l.key, { slot: x.slot, variable: x.variable, year_sign: x.year_sign || null, steps: l.steps });
        L.push(`| \`${l.key.replace(/\|/g, '\\|')}\` · to write |  |`);
        continue;
      }
      const lock = locked && isEditableWord(l.value) ? locked.get(l.key) : null;
      const ed = isEditableWord(l.value) && (!editable || editable.has(l.key)) && !lock;
      if (ed) words.set(l.key, l.value);
      // a setting (a word no text variable of the map reads: a door, a face, a pointer, an engine key) shows as it is, read-only
      // a word the app still shows from code (B26) is read-only too, and says where it is shown from
      L.push(`| ${lock ? `${keyCell(l.key, false)}: ${lockedReason(lock)}` : keyCell(l.key, ed)} | ${ed ? encodeWord(l.value) : isEditableWord(l.value) ? esc(l.value) : readOnlyCell(l.value)} |`);
    }
    // the rows marked to write: empty, at the key the line will have, or read-only with the reason
    for (const x of marked) {
      const place = placeOf.get(x);
      if (keyed.get(place.key) === x) continue; // printed above, at its key
      if (place.key && !words.has(place.key)) {
        words.set(place.key, '');
        toWrite.set(place.key, { slot: x.slot, variable: x.variable, year_sign: x.year_sign || null, steps: place.steps });
        L.push(`| \`${place.key.replace(/\|/g, '\\|')}\` · to write |  |`);
      } else L.push(`| \`${esc(x.slot)}\` · read-only | (to write, ${esc(x.variable ?? '')}: ${esc(place.why || NO_PLACE)}) |`);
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
  if (marked.length) {
    const open = marked.filter((x) => x.state === 'empty').length;
    L.push(`## To write (${open} empty marked ${open === 1 ? 'row' : 'rows'}${marked.length > open ? `, ${marked.length - open} not to write now` : ''}, never shown to a reader)`);
    L.push('');
    L.push(`Read-only list. ${toWrite.size} of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.`);
    L.push('');
    if (t.__to_write.note) { L.push(esc(t.__to_write.note)); L.push(''); }
    L.push('| Slot | Variable | Member | State | Why |');
    L.push('|---|---|---|---|---|');
    for (const x of marked) L.push(`| \`${esc(x.slot)}\` | ${esc(x.variable ?? '')} | ${esc([x.year_sign, x.member].filter(Boolean).join(' '))} | ${esc(x.state ?? '')} | ${esc(x.why ?? '')} |`);
    L.push('');
  }
  const text = L.join('\n');
  const p = parseTwin(text);
  return { text, words, toWrite, leaves, skel: p.skel, keys: p.keys, rows: p.rows };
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
      const m = cells && cells.length === 2 ? /^`([^`]+)`( · to write)?$/.exec(cells[0]) : null;
      if (m) {
        rows.push({ key: m[1].replace(/\\\|/g, '|'), word: decodeWord(cells[1]), line: i + 1, toWrite: Boolean(m[2]) });
        skelLines.push(`| ${cells[0]} | \u0000 |`);
        return;
      }
    }
    // a table line is read by its cells, so an editor that spaces a table or writes | --- | changes nothing
    const cells = line.startsWith('|') ? splitRow(line) : null;
    skelLines.push(cells ? `| ${cells.map((c) => (/^:?-{3,}:?$/.test(c) ? '---' : c)).join(' | ')} |` : line.trimEnd());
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
// The way a skeleton is read (parseTwin). A base of another version, or edited by hand, is read as no base at all:
// a missing record never means safe (the re-check's R2).
export const BASE_VERSION = 2;
export function readBase() {
  if (!fs.existsSync(BASE_FILE)) return null;
  try { const j = JSON.parse(fs.readFileSync(BASE_FILE, 'utf8')); return j && typeof j.twins === 'object' && j.version === BASE_VERSION ? j : null; } catch { return null; }
}
export const baseText = (twins) => JSON.stringify({ note: BASE_NOTE, version: BASE_VERSION, twins: Object.fromEntries(Object.keys(twins).sort().map((k) => [k, twins[k]])) }, null, 1) + '\n';

// ---- one twin on disk against the JSON and the base ---------------------
// cur: the md on disk. tw: twinOf(the JSON of today). entry: the base entry of the md, or undefined.
// Gives { same, readOnly: [lines] | null, rows: [{ key, line, md, json, state }] } where state is
//   'in step' | 'md edit' (apply md to JSON) | 'md behind' (the JSON moved) | 'clash' | 'no word' (the JSON holds no
//   editable word at the key, and the md row is not what was last written there).
// With no base entry (the base missing, of another version, or the row gone) nothing is taken as safe: a skeleton that is
// not the one the JSON gives is a read-only part changed by hand, and a word that is not the JSON word is a clash.
export function compareTwin(cur, tw, entry) {
  if (norm(cur) === tw.text) return { same: true, readOnly: null, rows: [] };
  const p = parseTwin(cur);
  const base = parseBaseEntry(entry);
  let readOnly = null;
  // a read-only part changed by hand: the skeleton is neither the one last written nor the one the JSON gives today
  if (p.skel !== tw.skel && (!base || p.skel !== base.skel)) {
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
    const index = i;
    const json = tw.words.get(r.key);
    const B = aligned ? base.w[i] : undefined;
    let state;
    if (r.word === json) state = 'in step';
    else if (B !== undefined && wordHash(r.word) === B) state = 'md behind';
    else if (json === undefined) state = 'no word';
    else if (B !== undefined && wordHash(json) === B) state = 'md edit';
    else state = 'clash';
    return { key: r.key, line: r.line, md: r.word, json, state, index };
  });
  return { same: false, readOnly, rows, aligned: Boolean(aligned), noBase: !base };
}

// The first words of a text, for a message.
export const firstWords = (s, n = 70) => { const t = String(s ?? '').replace(/\n/g, '⏎'); return t.length > n ? `${t.slice(0, n)}…` : t; };
export { rel as repoRel };

// ---- a word the app still shows from code (B26) --------------------------------------------------------------
// A variable B26 moved from code to the station (its id starts with `code.` or its record names `switched_from_code`,
// its source is the station: shownFromCode in load.mjs) keeps, under
// source.also, the code places the app still reads its words from. Until its screen reads the content file (its R, E or
// J batch takes those places out of source.also), an edit in the md would never reach a reader, so its words are
// read-only in the twin and the sync refuses an edit. The lock comes off by itself when source.also names no code file.
export const lockedReason = (files) => `still shown from ${files.join(', ')}, editable once its screen reads the content file`;
export const LOCKED_ROW = /^\| `((?:[^`\\]|\\.)+)` · read-only: still shown from (.+?), editable once its screen reads the content file \|/;

// ---- which words are reading words: the keys the map's text variables point at ---------------------------
// From the placeholder templates the map gives today (the same pointers the content tool follows), so a door, a face,
// a pointer or an engine key such as trigger_gods is a setting and shows read-only. { ok, why, of(json file) -> Set }
export async function editableIndex(root = REPO) {
  try {
    const { loadMap, TEXT_TYPES } = await import('./load.mjs');
    const { buildTemplates } = await import('./templates.mjs');
    const map = loadMap(root === REPO ? {} : { dir: path.join(root, 'Reading/Database/datamap') });
    const { files } = buildTemplates(map, { root });
    const by = new Map();
    const at = new Map(); // `${station file}|${key}` -> { id, type } of the variable that reads it
    const lock = new Map(); // station file -> Map(key -> the code files the app still shows the word from)
    const record = new Map(map.variables.map((v) => [v.id, v]));
    for (const f of files) {
      const shown = shownFromCode(record.get(f.variable));
      for (const s of JSON.parse(f.content).slots || []) {
        if (s.state !== 'pointer' || !s.at || s.at.kind !== 'station' || !s.at.file || typeof s.at.key !== 'string') continue;
        const key = s.at.key.replace(/^candidates\.?/, '');
        at.set(`${s.at.file}|${key}`, { id: f.variable, type: f.type });
        if (shown.length && TEXT_TYPES.includes(f.type)) { if (!lock.has(s.at.file)) lock.set(s.at.file, new Map()); lock.get(s.at.file).set(key, shown); }
        if (!TEXT_TYPES.includes(f.type)) continue;
        if (!by.has(s.at.file)) by.set(s.at.file, new Set());
        by.get(s.at.file).add(key);
      }
    }
    const relOf = (jsonAbs) => path.relative(root, jsonAbs).split(path.sep).join('/');
    const { lockDrift } = await import('./lockBase.mjs');
    const drift = lockDrift(map, files, root);
    return { ok: true, drift, of: (jsonAbs) => by.get(relOf(jsonAbs)) || new Set(), locked: (jsonAbs) => lock.get(relOf(jsonAbs)) || new Map(), variableAt: (jsonAbs, key) => at.get(`${relOf(jsonAbs)}|${key}`) || null };
  } catch (e) {
    return { ok: false, why: String((e && e.message) || e).split('\n')[0], drift: [], of: () => new Set(), locked: () => new Map(), variableAt: () => null };
  }
}
// The steps of an address: units["a.b"] -> ['units', 'a.b'], gifts[0].phrase -> ['gifts', 0, 'phrase'].
export const stepsOfKey = (key) => [...`.${key}`.replace(/^\.\[/, '[').matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));

// The pivots the twin tool writes under by_variable (one a registry key of a station folder in _ORDER.json, TEMPLATED
// left out), by name: the same list build-template-twins.mjs makes.
export function pivotNames() {
  const order = JSON.parse(fs.readFileSync(path.join(JSON_DIR, '_ORDER.json'), 'utf8'));
  const names = new Set();
  for (const [axis, files] of Object.entries(order)) {
    if (axis === 'TEMPLATED') continue;
    for (const name of files) {
      const fp = path.join(JSON_DIR, axis, `${name}.json`);
      if (!fs.existsSync(fp)) continue;
      for (const k of Object.keys(JSON.parse(fs.readFileSync(fp, 'utf8')).candidates || {})) if (k !== '__ore') names.add(k);
    }
  }
  return [...names];
}
