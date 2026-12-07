// ===================================================================
// ELEMENTUM · sync-md-to-station — the owner's md edits into the station JSON
// ===================================================================
// Owner Q37 (7 December 2026), verbatim: "Edit md, sync to JSON (Recommended)".
// The owner edits the words of a station twin (Reading/Database/templates/by_axis/md/
// <FOLDER>/<file>.md, the table "Reading words (editable)"). This tool writes each
// changed word into the station JSON at the key of its row, keeps the old word, and
// brings every view and the content file in step.
//
// For each editable row it compares three words (tools/datamap/stationMd.mjs, compareTwin):
// the md word, the JSON word and the word the twin tool last wrote (its hash in
// by_axis/md/_sync_base.json).
//   md changed, JSON not        the md word is written into the JSON
//   JSON changed, md not        not an md edit: the twin run brings the md up
//   both changed (a clash)      nothing is written for that word: the tool shows both and stops
// A read-only part of a twin changed by hand (the header, the key column, a read-only row,
// Ore, To write, a row added, removed or moved) is refused: nothing of that twin is written,
// and the lines are named.
//
// The old word is kept, by the station's convention for replaced words:
//   candidates.__ore.retired_<date>_md_edit[<key>]   the old word
//   $provenance                                      a row: date, field, ruling, md, older_words_to
//   Reading/Database/datamap/obsolete.json           a retired_ore row for the set of each folder
// A station file is written back in its own layout (indent, final newline), key order kept.
//
// Then: the four map steps when anything was written (map tool, twin tool, map tool,
// map --check), else the twin tool alone, then tools/build-reading-content.mjs.
//
//   node tools/sync-md-to-station.mjs           sync
//   node tools/sync-md-to-station.mjs --dry     say what would be written, write nothing
//   node tools/sync-md-to-station.mjs --check   write nothing. Exit 1 when an md word is not its JSON word,
//                                               a twin is not what the twin tool writes, or the sync base is behind
//   node tools/sync-md-to-station.mjs --keep md|json <twin> <key>
//                                               settle a clash: md writes the md word into the JSON (the JSON word
//                                               to __ore), json puts the JSON word back into the md (the md word is
//                                               printed). <twin> as the clash names it, STEM/jia.md. Repeatable.
// Design: ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/22/DESIGN.md
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { twinTargets, twinOf, compareTwin, readBase, baseEntryOf, baseText, norm, firstWords, repoRel, encodeWord, isEditableWord, viewHandEdits, viewEditIn, viewHoldLines, VIEW_HOLD_HEAD, VIEW_WHAT_TO_DO, BASE_FILE, REPO } from './datamap/stationMd.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OBSOLETE = path.join(REPO, 'Reading/Database/datamap/obsolete.json');
const VARIABLES = path.join(REPO, 'Reading/Database/datamap/variables.json');
const VIEWS = path.join(REPO, 'Reading/Database/templates/by_variable/md');
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const DRY = args.includes('--dry');
const SYNC = 'node tools/sync-md-to-station.mjs';
// --keep md|json <twin> <key>: how the owner settles a clash
const keep = new Map();
for (let i = args.indexOf('--keep'); i >= 0; i = args.indexOf('--keep', i + 1)) {
  const [side, twin, key] = args.slice(i + 1, i + 4);
  if (!['md', 'json'].includes(side) || !twin || !key) { console.log('✗ --keep takes three words: md or json, the twin (STEM/jia.md), the key (inscription).'); process.exit(1); }
  keep.set(`${twin.replace(/^.*by_axis\/md\//, '')}|${key}`, side);
}

// A station file is written back the way it was read: its indent and its final newline. A file the tool could
// not write back byte for byte unchanged is never written (none on 7 December 2026: 259 of 259 are).
function layoutOf(text) {
  const indent = (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1];
  const crlf = text.includes('\r\n');
  const end = /\r?\n$/.test(text) ? '\n' : '';
  const write = (obj) => { const s = JSON.stringify(obj, null, indent) + end; return crlf ? s.replace(/\n/g, '\r\n') : s; };
  return { write, exact: (() => { try { return write(JSON.parse(text)) === text; } catch { return false; } })() };
}
const getAt = (obj, steps) => steps.reduce((o, k) => (o == null ? o : o[k]), obj);
const setAt = (obj, steps, v) => { const last = steps[steps.length - 1]; getAt(obj, steps.slice(0, -1))[last] = v; };
const wordsIn = (s) => String(s).split(/\s+/).filter(Boolean).length;

// ---- read every twin ---------------------------------------------------
const base = readBase();
const items = twinTargets().map((x) => {
  const text = fs.readFileSync(x.json, 'utf8');
  const t = JSON.parse(text);
  const tw = twinOf(t, x.axis, x.rel);
  const cur = fs.existsSync(x.md) ? fs.readFileSync(x.md, 'utf8') : null;
  const cmp = cur === null ? null : compareTwin(cur, tw, base && base.twins[x.rel]);
  return { ...x, text, t, tw, cur, cmp };
});

// ---- --check -------------------------------------------------------------
if (CHECK) {
  const words = [];
  const other = [];
  for (const it of items) {
    if (it.cur === null) { other.push(`by_axis/md/${it.rel}: missing`); continue; }
    if (it.cmp.same) continue;
    const differ = it.cmp.rows.filter((r) => r.state !== 'in step');
    for (const r of differ) words.push(`  by_axis/md/${it.rel} line ${r.line}, ${r.key}: the md has "${firstWords(r.md)}", the JSON has ${r.json === undefined ? 'no word there' : `"${firstWords(r.json)}"`}`);
    if (!differ.length) other.push(`by_axis/md/${it.rel}${it.cmp.readOnly ? `: line ${it.cmp.readOnly[0].line}, "${firstWords(it.cmp.readOnly[0].text)}"` : ''}`);
  }
  const want = baseText(Object.fromEntries(items.map((it) => [it.rel, baseEntryOf(it.tw)])));
  const baseOk = fs.existsSync(BASE_FILE) && norm(fs.readFileSync(BASE_FILE, 'utf8')) === want;
  const views = fs.existsSync(VIEWS) ? fs.readdirSync(VIEWS).filter((f) => f.endsWith('.md')).sort().flatMap((f) => { const text = fs.readFileSync(path.join(VIEWS, f), 'utf8'); const edits = viewHandEdits(text); return edits ? [{ name: f, edits, editIn: viewEditIn(text) }] : []; }) : [];
  if (!words.length && !other.length && baseOk && !views.length) { console.log(`The md twins agree with the station: ${items.length} twins, ${items.reduce((n, it) => n + it.tw.words.size, 0)} editable words, and the sync base is current.`); process.exit(0); }
  if (words.length) {
    console.log(`✗ ${words.length} ${words.length === 1 ? 'word differs' : 'words differ'} between an md twin and its station JSON. Run ${SYNC} in Elementum_App: it writes an md edit into the JSON, brings the md up to a JSON edit, and stops on a word changed on both sides.`);
    for (const l of words.slice(0, 40)) console.log(l);
    if (words.length > 40) console.log(`  and ${words.length - 40} more`);
  }
  if (other.length) {
    console.log(`✗ ${other.length} md ${other.length === 1 ? 'twin is' : 'twins are'} not what the twin tool writes from the JSON (a read-only part, or a twin missing). Run ${SYNC}: it names a read-only part changed by hand, else it writes the twins again.`);
    for (const l of other.slice(0, 20)) console.log(`  ${l}`);
    if (other.length > 20) console.log(`  and ${other.length - 20} more`);
  }
  if (!baseOk) console.log(`✗ ${repoRel(BASE_FILE)} is not the sync base of the station of today. Run ${SYNC} (or node tools/build-template-twins.mjs).`);
  if (views.length) { console.log(`✗ ${VIEW_HOLD_HEAD(views.length)}`); for (const v of views) for (const l of viewHoldLines(`by_variable/md/${v.name}`, v.edits, v.editIn)) console.log(l); console.log(`  ${VIEW_WHAT_TO_DO}`); }
  process.exit(1);
}

// ---- the sync ------------------------------------------------------------
if (!base) {
  console.log(`✗ ${repoRel(BASE_FILE)} is missing or not readable, so an md edit cannot be told from a JSON edit. Nothing was written. Run node tools/build-template-twins.mjs once: it writes the twins and the base from the JSON. If it holds a twin whose word differs from the JSON, put that word into the JSON by hand, or run it with --restore (a copy of each held twin is kept). Then make the edit again.`);
  process.exit(1);
}
const day = process.env.SYNC_DATE || new Date().toISOString().slice(0, 10);
const SET = `retired_${day}_md_edit`;
const applied = [];
const clashes = [];
const refused = [];
const changedFiles = [];
const filled = []; // rows marked to write that the owner wrote
const emptied = []; // rows the sync does not take: an emptied word, a line the table cannot hold
const mdBack = []; // clashes settled for the JSON word: the md row is written back to it
const kept = new Set();
for (const it of items) {
  if (!it.cmp || it.cmp.same) continue;
  if (it.cmp.readOnly) { refused.push({ it, lines: it.cmp.readOnly }); continue; }
  for (const r of it.cmp.rows) {
    if (r.state !== 'clash' && r.state !== 'no word') continue;
    const side = keep.get(`${it.rel}|${r.key}`);
    if (side) kept.add(`${it.rel}|${r.key}`);
    if (side === 'md' && r.state === 'clash') r.state = 'md edit';
    else if (side === 'json' && r.json !== undefined) mdBack.push({ it, r });
    else clashes.push({ it, r });
  }
  const edits = it.cmp.rows.filter((r) => r.state === 'md edit');
  if (!edits.length) continue;
  const lay = layoutOf(it.text);
  if (!lay.exact) { refused.push({ it, lines: [{ line: 0, text: `the station file ${repoRel(it.json)} is not in the layout the tool writes back byte for byte, so it is not written. Make the edit in the JSON by hand.` }] }); continue; }
  const t = it.t;
  const leaf = new Map(it.tw.leaves.map((l) => [l.key, l]));
  for (const r of edits) {
    // a row marked to write (owner Q32): the line goes in at its key, and the row leaves __to_write
    const mark = it.tw.toWrite.get(r.key);
    if (mark) {
      if (!isEditableWord(r.md)) { emptied.push({ it, r, why: 'a line with a space at either end cannot be held by the table' }); continue; }
      setAt(t.candidates, mark.steps, r.md);
      const slots = t.__to_write.slots;
      slots.splice(slots.findIndex((x) => x.slot === mark.slot && x.variable === mark.variable), 1);
      if (!slots.length) delete t.__to_write;
      if (t.$provenance !== undefined && !Array.isArray(t.$provenance)) throw new Error(`${repoRel(it.json)}: $provenance is not a list`);
      (t.$provenance ||= []).push({ date: day, field: `candidates${r.key.startsWith('[') ? '' : '.'}${r.key}`, ruling: 'Owners Q32 and Q37 (7 December 2026): the owner wrote this line in the md twin, in a row marked to write, and tools/sync-md-to-station.mjs wrote it here', written_by: 'the owner, in the md twin', md: repoRel(it.md), to_write: { variable: mark.variable, slot: mark.slot, ...(mark.year_sign ? { year_sign: mark.year_sign } : {}) } });
      filled.push({ it, key: r.key, to: r.md, variable: mark.variable, slot: mark.slot, year_sign: mark.year_sign });
      continue;
    }
    // a word is never removed through the md: an emptied cell is not synced
    if (!r.md.trim()) { emptied.push({ it, r, why: 'a word is never removed through the md' }); continue; }
    const l = leaf.get(r.key);
    const old = getAt(t.candidates, l.steps);
    setAt(t.candidates, l.steps, r.md);
    // the old word, kept under __ore by the station's convention, with a provenance row
    const ore = (t.candidates.__ore ||= {});
    const set = (ore[SET] ||= {});
    let k = r.key;
    for (let i = 2; k in set && set[k] !== old; i++) k = `${r.key} #${i}`;
    set[k] = old;
    if (t.$provenance !== undefined && !Array.isArray(t.$provenance)) throw new Error(`${repoRel(it.json)}: $provenance is not a list`);
    (t.$provenance ||= []).push({ date: day, field: `candidates${r.key.startsWith('[') ? '' : '.'}${r.key}`, ruling: 'Owner Q37 (7 December 2026, "Edit md, sync to JSON"): the owner replaced the word in the md twin, and tools/sync-md-to-station.mjs wrote it here', md: repoRel(it.md), older_words_to: `candidates.__ore.${SET}[${JSON.stringify(k)}]` });
    applied.push({ it, key: r.key, from: old, to: r.md, oreKey: k });
  }
  if (!applied.some((a) => a.it === it) && !filled.some((a) => a.it === it)) continue;
  it.out = lay.write(t);
  changedFiles.push(it);
}

// ---- the map's count of the lines written, for each row marked to write that was filled ----------------
// A variable written again for each year sign counts the lines of the sign due next (per_next_sign_written). Any other
// counts them in written, and a variable keyed by a year also in member_due_next_written (the lines of the member due
// next). The four map steps then bring the templates, the index and the documents in step.
let variablesOut = null;
if (filled.length) {
  const raw = fs.readFileSync(VARIABLES, 'utf8');
  const lay = layoutOf(raw);
  const doc = JSON.parse(raw);
  const by = new Map();
  for (const f of filled) by.set(f.variable, (by.get(f.variable) || 0) + 1);
  for (const [id, n] of by) {
    const i = doc.variables.findIndex((v) => v.id === id);
    if (i < 0) throw new Error(`the map holds no variable ${id}, named by a row marked to write`);
    const v = doc.variables[i];
    if (v.per) {
      if (filled.some((f) => f.variable === id && f.year_sign !== v.per_next_sign)) throw new Error(`${id}: a row marked to write is not of the sign due next, ${v.per_next_sign}`);
      // the new count goes right after per_next_sign, so the record reads in order
      const out = {};
      for (const [k, x] of Object.entries(v)) { if (k === 'per_next_sign_written') continue; out[k] = x; if (k === 'per_next_sign') out.per_next_sign_written = (v.per_next_sign_written || 0) + n; }
      doc.variables[i] = out;
    } else if ('member_due_next' in v) {
      const out = {};
      for (const [k, x] of Object.entries(v)) { if (k === 'member_due_next_written') continue; out[k] = k === 'written' ? x + n : x; if (k === 'member_due_next') out.member_due_next_written = (v.member_due_next_written || 0) + n; }
      doc.variables[i] = out;
    } else v.written += n;
  }
  if (!lay.exact) throw new Error('variables.json is not in the layout the tool writes back byte for byte');
  variablesOut = lay.write(doc);
}

// ---- the obsolete row of each folder's set of retired words ---------------
let obsoleteOut = null;
if (applied.length) {
  const folderOf = (it) => path.posix.dirname(it.rel);
  const folders = [...new Set(applied.map((a) => folderOf(a.it)))].sort();
  const raw = fs.readFileSync(OBSOLETE, 'utf8');
  const lay = layoutOf(raw);
  const doc = JSON.parse(raw);
  const typeOf = await variableTypes(applied);
  for (const folder of folders) {
    // every station file of the folder that holds the set today, after this sync
    const holders = items.filter((it) => folderOf(it) === folder).map((it) => ({ it, ore: ((it.out ? JSON.parse(it.out) : it.t).candidates || {}).__ore })).filter((x) => x.ore && x.ore[SET]);
    const units = holders.reduce((n, x) => n + Object.keys(x.ore[SET]).length, 0);
    const words = holders.reduce((n, x) => n + Object.values(x.ore[SET]).reduce((m, w) => m + wordsIn(w), 0), 0);
    const names = holders.map((x) => path.posix.basename(x.it.rel, '.md'));
    const types = [...new Set(applied.filter((a) => folderOf(a.it) === folder).map((a) => typeOf(a)).filter(Boolean))];
    const id = `ore.${folder}.${SET}.in_candidates`;
    const row = { id, what: 'variable', type: types[0] || 'text.reading', axis: folder.split('/').pop(), count: null, units, words, lives_in: `${folder}/*.json · __ore.${SET}`, file_names: names, status: 'retired_ore', retired: day, why: 'Owner Q37 (7 December 2026): the owner replaced these words in the md twins, and tools/sync-md-to-station.mjs kept the old words here. Each $provenance row of a file names the key.', replaced_by: 'the words now at the same keys of candidates', flags: [], files: names.length };
    const at = doc.obsolete.findIndex((o) => o.id === id);
    if (at >= 0) doc.obsolete[at] = row; else doc.obsolete.push(row);
  }
  obsoleteOut = lay.write(doc);
}
// The map's variable of a word, from the placeholder templates (the pointer of a slot names the station file and key).
async function variableTypes(list) {
  if (!list.length) return () => null;
  try {
    const { loadMap } = await import('./datamap/load.mjs');
    const { buildTemplates } = await import('./datamap/templates.mjs');
    const map = loadMap();
    const { files } = buildTemplates(map, { root: REPO });
    const at = new Map();
    for (const f of files) for (const s of JSON.parse(f.content).slots || []) if (s.at && s.at.kind === 'station' && s.at.file) at.set(`${s.at.file}|${s.at.key}`, { id: f.variable, type: f.type });
    for (const a of list) a.variable = at.get(`${repoRel(a.it.json)}|candidates${a.key.startsWith('[') ? '' : '.'}${a.key}`) || null;
    return (a) => (a.variable ? a.variable.type : null);
  } catch { return () => null; }
}

// ---- say what it found -----------------------------------------------------
for (const a of applied) console.log(`${DRY ? 'would write' : 'wrote'} by_axis/json/${a.it.rel.replace(/\.md$/, '.json')} ${a.key}${a.variable ? ` (${a.variable.id})` : ''}: "${firstWords(a.from)}" -> "${firstWords(a.to)}". The old word is kept at __ore.${SET}${JSON.stringify([a.oreKey])}.`);
for (const f of filled) console.log(`${DRY ? 'would write' : 'wrote'} by_axis/json/${f.it.rel.replace(/\.md$/, '.json')} ${f.key} (${f.variable}, the row marked to write ${f.slot}): "${firstWords(f.to)}". The row leaves __to_write.`);
if (emptied.length) {
  console.log(`✗ ${emptied.length} ${emptied.length === 1 ? 'row was' : 'rows were'} not synced:`);
  for (const { it, r, why } of emptied) console.log(`    by_axis/md/${it.rel} line ${r.line}, ${r.key}: ${why}. The JSON keeps ${r.json ? `"${firstWords(r.json)}"` : 'the row as it was'}. Put the cell back, or write the line you want.`);
}
if (clashes.length) {
  console.log(`✗ ${clashes.length} ${clashes.length === 1 ? 'word was' : 'words were'} changed in the md and in the JSON since the twin was last written. Nothing was written for ${clashes.length === 1 ? 'it' : 'them'}:`);
  for (const { it, r } of clashes) {
    console.log(`    by_axis/md/${it.rel} line ${r.line}, ${r.key}`);
    console.log(`      the md:   "${firstWords(r.md, 200)}"`);
    console.log(`      the JSON: ${r.json === undefined ? '(no word at this key now: the JSON removed it, or it is not a word)' : `"${firstWords(r.json, 200)}"`}`);
  }
  console.log(`  To settle one, choose the word to keep: ${SYNC} --keep md <twin> <key> writes the md word into the JSON (the JSON word goes to __ore). ${SYNC} --keep json <twin> <key> puts the JSON word back into the md. For example: ${SYNC} --keep md ${clashes[0].it.rel} ${/^[\w.[\]]+$/.test(clashes[0].r.key) ? clashes[0].r.key : `'${clashes[0].r.key}'`}`);
}
if (refused.length) {
  console.log(`✗ ${refused.length} md ${refused.length === 1 ? 'twin has' : 'twins have'} a read-only part changed by hand. Only the Words column of "Reading words (editable)" is synced, so nothing of ${refused.length === 1 ? 'this twin was' : 'these twins was'} written:`);
  for (const { it, lines } of refused) {
    console.log(`    by_axis/md/${it.rel}`);
    for (const l of lines.slice(0, 8)) console.log(`      ${l.line ? `line ${l.line}: ` : ''}${firstWords(l.text, 140)}`);
    if (lines.length > 8) console.log(`      and ${lines.length - 8} more lines`);
  }
  console.log('  What to do: put the line back as the twin wrote it. A | inside a word is written \\|, and a line break <br>, so that the row stays one row of two cells. A row is never added or removed through the md. Or, if the typed text is not needed, run node tools/build-template-twins.mjs --restore: it keeps a copy of the twin under Reading/Database/_archive/md_restored/ and writes it again from the JSON.');
}
for (const k of keep.keys()) if (!kept.has(k)) console.log(`! --keep ${keep.get(k)} ${k.replace('|', ' ')}: no clash at this twin and key, nothing done.`);
for (const { it, r } of mdBack) console.log(`${DRY ? 'would put' : 'put'} the JSON word back into by_axis/md/${it.rel} line ${r.line}, ${r.key}. The md word was "${r.md}".`);
if (DRY) { console.log(`--dry: nothing was written (${applied.length} ${applied.length === 1 ? 'word' : 'words'} to replace, ${filled.length} ${filled.length === 1 ? 'row' : 'rows'} marked to write to fill).`); process.exit(clashes.length || refused.length || emptied.length ? 1 : 0); }

// ---- write, then bring every view and the content file in step --------------
const before = new Map();
const put = (file, text) => { if (!before.has(file)) before.set(file, fs.readFileSync(file, 'utf8')); fs.writeFileSync(file, text); };
for (const it of changedFiles) put(it.json, it.out);
if (variablesOut) put(VARIABLES, variablesOut);
// each filled row is checked against the placeholder templates: the line must be read at its key, on the row's slot.
// If one is not, every file this run wrote is put back as it was, and nothing is kept.
if (filled.length) {
  const bad = [];
  try {
    const { loadMap } = await import('./datamap/load.mjs');
    const { buildTemplates } = await import('./datamap/templates.mjs');
    const { files } = buildTemplates(loadMap(), { root: REPO });
    for (const f of filled) {
      const tpl = files.find((x) => x.variable === f.variable);
      const want = `candidates${f.key.startsWith('[') ? '' : '.'}${f.key}`;
      const ok = tpl && (JSON.parse(tpl.content).slots || []).some((x) => x.state === 'pointer' && x.at && x.at.file === repoRel(f.it.json) && x.at.key === want);
      if (!ok) bad.push(f);
    }
  } catch (e) { bad.push({ key: '(the map could not be read)', variable: String(e.message || e).split('\n')[0], it: { rel: '' } }); }
  if (bad.length) {
    for (const [file, text] of before) fs.writeFileSync(file, text);
    console.log(`✗ ${bad.length} ${bad.length === 1 ? 'line' : 'lines'} written in a row marked to write would not be read by the map at ${bad.length === 1 ? 'its' : 'their'} key, so nothing of this run was kept (every file is as it was):`);
    for (const f of bad) console.log(`    by_axis/md/${f.it.rel} ${f.key} (${f.variable})`);
    console.log('  The place of the line needs a ruling. Tell the director which row it was.');
    process.exit(1);
  }
}
for (const { it, r } of mdBack) {
  const lines = fs.readFileSync(it.md, 'utf8').split('\n');
  const at = r.line - 1;
  lines[at] = lines[at].replace(/^(\|\s*`[^`]+`\s*\|).*\|\s*$/, (_, head) => `${head} ${encodeWord(r.json)} |`);
  fs.writeFileSync(it.md, lines.join('\n'));
}
if (obsoleteOut) put(OBSOLETE, obsoleteOut);
const run = (argv) => { const r = spawnSync(process.execPath, argv, { cwd: APP, stdio: 'inherit' }); return r.status === 0; };
const steps = changedFiles.length
  ? [['tools/build-data-var-map.mjs'], ['tools/build-template-twins.mjs'], ['tools/build-data-var-map.mjs'], ['tools/build-data-var-map.mjs', '--check'], ['tools/build-reading-content.mjs']]
  : [['tools/build-template-twins.mjs'], ['tools/build-reading-content.mjs']];
const failed = [];
for (const s of steps) { console.log(`\n> node ${s.join(' ')}`); if (!run(s)) failed.push(s.join(' ')); }
console.log('');
if (filled.length) console.log(`${filled.length} ${filled.length === 1 ? 'row' : 'rows'} marked to write filled, counted in datamap/variables.json.`);
console.log(`${applied.length} ${applied.length === 1 ? 'word' : 'words'} replaced and ${filled.length} ${filled.length === 1 ? 'row' : 'rows'} marked to write filled, in ${changedFiles.length} station ${changedFiles.length === 1 ? 'file' : 'files'}${obsoleteOut ? `, the set __ore.${SET} named in datamap/obsolete.json` : ''}.`);
if (applied.length || filled.length) console.log('The content file holds the new words. Until B26 moves every screen to the content file, some screens read a copy of a word in code: npm run check names each copy that now differs from the station and the tool that writes it. Writing those copies changes the live app, so it waits for the director.');
if (failed.length) console.log(`✗ ${failed.length === 1 ? 'A step' : `${failed.length} steps`} ended with exit 1: ${failed.join(', ')}. See above.`);
process.exit(clashes.length || refused.length || emptied.length || failed.length ? 1 : 0);
