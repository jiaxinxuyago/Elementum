// ===================================================================
// ELEMENTUM · the record of the files the tools write under Reading/Database/templates
// ===================================================================
// B30 (the check of 7 December 2026, rulings M2 and M3): no tool ever loses a word or a file someone typed. Every file
// the twin tool and the map's station views write under templates/ (the md twins, the cards and indexes, the ore lists,
// the by_variable pages in json and md, corpus_review.html) is recorded here with the hash of the whole file as it was
// last written. Before a tool writes or removes such a file it compares the file on disk with that hash:
//   the same, or what the tool would write now   the tool's own file: written again, or removed when the tool no
//                                                 longer writes it
//   anything else                                  changed by hand: held, never written or removed, named with the
//                                                 lines that differ, and the run ends with exit 1 (--restore of the
//                                                 twin tool keeps a copy in Reading/Database/_archive/md_restored/)
// A file the tools never recorded, where they write nothing (a draft of the owner's), is never touched: it is named as a
// note. The placeholder templates (*.template.json) keep their own seal and are not recorded here, and neither are the
// station JSON files, which no tool of these writes.
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const TEMPLATES = 'Reading/Database/templates';
export const WRITTEN_FILE = `${TEMPLATES}/_written_files.json`;
// the folders whose every file is a tool's own, or a person's: a file here that the tools do not write is a person's
export const OWN_TREES = [`${TEMPLATES}/by_axis/md`, `${TEMPLATES}/by_variable`];
// the tool records inside those folders, written by the tools and not judged as pages
export const RECORDS = new Set([`${TEMPLATES}/by_axis/md/_sync_base.json`]);
const NOTE = 'Written by Elementum_App/tools/build-template-twins.mjs and tools/build-data-var-map.mjs. The hash of each file they wrote under Reading/Database/templates, as last written. A file that no longer gives its hash was changed by hand and is never written over or removed. Never hand-edit.';

export const hashOf = (text) => crypto.createHash('sha256').update(typeof text === 'string' ? Buffer.from(text, 'utf8') : text).digest('hex').slice(0, 16);
// Does a path belong to the record? A file the twin tool or the station views write under templates/, but a placeholder
// template, a station JSON file (under by_axis/json, every .json) and the tool records.
export const isRecorded = (rel) => rel.startsWith(`${TEMPLATES}/`) && !rel.endsWith('.template.json') && !RECORDS.has(rel) && rel !== WRITTEN_FILE && !(rel.startsWith(`${TEMPLATES}/by_axis/json/`) && rel.endsWith('.json'));

export function readWritten(root = REPO) {
  const f = path.join(root, WRITTEN_FILE);
  if (!fs.existsSync(f)) return null;
  try { const j = JSON.parse(fs.readFileSync(f, 'utf8')); return j && typeof j.files === 'object' ? j.files : null; } catch { return null; }
}
export function writeWritten(files, root = REPO) {
  const sorted = Object.fromEntries(Object.keys(files).sort().map((k) => [k, files[k]]));
  fs.writeFileSync(path.join(root, WRITTEN_FILE), JSON.stringify({ note: NOTE, files: sorted }, null, 1) + '\n');
}
// Record what was just written ([rel, text] pairs) and forget what was removed. Read again first, so two tools in one run
// never lose each other's rows.
export function recordWritten(pairs, removed = [], root = REPO) {
  const files = readWritten(root) || {};
  for (const [rel, text] of pairs) if (isRecorded(rel)) files[rel] = hashOf(text);
  for (const rel of removed) delete files[rel];
  writeWritten(files, root);
}

// Is the file on disk a person's change? null when it may be written: missing, what the tool writes now, or as last
// written. A missing record, or a file with no row in it, never means safe (the re-check's R1): such a file may be
// written only when it already is what the tool would write. `want` null: the tool cannot say what it would write
// (a pivot, made from the page on disk), so a file with no row is held. Else { why, lines, norecord }.
export function handChange(rel, want, files, root = REPO) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) return null;
  const disk = fs.readFileSync(file);
  if (want !== undefined && want !== null && Buffer.compare(disk, Buffer.from(want, 'utf8')) === 0) return null;
  const h = files ? files[rel] : undefined;
  if (h && hashOf(disk) === h) return null;
  if (h) return { why: 'changed by hand since a tool wrote it', lines: diffLines(disk.toString('utf8'), want) };
  return { why: files ? 'not in the record of written files, and not what the tool writes: it may be a person\'s' : 'the record of written files is missing, and the file is not what the tool writes: it may be a person\'s', lines: diffLines(disk.toString('utf8'), want), norecord: true };
}
// The lines of the file on disk that the tool's text does not hold, at most six, and the lines missing from it.
export function diffLines(disk, want) {
  if (want === undefined || want === null) return [];
  const have = new Map();
  for (const l of String(want).split('\n')) have.set(l, (have.get(l) || 0) + 1);
  const out = [];
  String(disk).split('\n').forEach((l, i) => {
    if ((have.get(l) || 0) > 0) { have.set(l, have.get(l) - 1); return; }
    if (l.trim() && out.length < 6) out.push({ line: i + 1, text: l });
  });
  return out;
}
// Every file under the folders the tools own: [rel].
export function filesUnder(root = REPO) {
  const out = [];
  const walk = (rel) => {
    const dir = path.join(root, rel);
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const child = `${rel}/${e.name}`;
      if (e.isDirectory()) walk(child); else out.push(child);
    }
  };
  for (const t of OWN_TREES) walk(t);
  return out;
}
// The links of a page to the md twins: where the words it shows are edited.
export const editInOf = (text) => [...new Set([...String(text).matchAll(/\]\((?:\.\.\/)+by_axis\/md\/([^)]+\.md)\)/g)].map((m) => { try { return decodeURI(m[1]); } catch { return m[1]; } }))];
// How a held file is said, the same by every tool.
export const HELD_HEAD = (n) => `${n} ${n === 1 ? 'file where a tool writes is' : 'files where a tool writes are'} not what a tool last wrote: changed by hand, or a person's. ${n === 1 ? 'It is' : 'They are'} left exactly as ${n === 1 ? 'it is' : 'they are'}, and nothing was written over:`;
export function heldLines(rel, h, text) {
  const out = [`    ${rel.replace(`${TEMPLATES}/`, '')} (${h.why})`];
  for (const l of h.lines) out.push(`      line ${l.line}: ${l.text.length > 120 ? `${l.text.slice(0, 120)}…` : l.text}`);
  const edit = text === undefined ? [] : editInOf(text);
  if (edit.length) out.push(`      Its words are edited in ${edit.slice(0, 6).map((x) => `by_axis/md/${x}`).join(', ')}${edit.length > 6 ? ` and ${edit.length - 6} more twins` : ''}.`);
  return out;
}
export const HELD_WHAT_TO_DO = 'A generated file is never synced. Make a change of words in the md twin named under it and run node tools/sync-md-to-station.mjs. Then run node tools/build-template-twins.mjs --restore: it keeps a copy of each held file under Reading/Database/_archive/md_restored/ and writes it again.';
// Keep a whole copy of a held file before --restore writes it again.
export function keepCopy(rel, root = REPO) {
  const day = new Date().toISOString().slice(0, 10);
  const sub = rel.replace(`${TEMPLATES}/`, '');
  let dst = path.join(root, 'Reading/Database/_archive/md_restored', day, sub);
  for (let i = 2; fs.existsSync(dst); i++) dst = path.join(root, 'Reading/Database/_archive/md_restored', day, sub.replace(/(\.\w+)$/, ` (${i})$1`));
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(root, rel), dst);
  return path.relative(root, dst).split(path.sep).join('/');
}
