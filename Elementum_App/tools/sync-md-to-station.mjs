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
//                                               to __ore, or the key put back when the JSON removed it), json keeps
//                                               the JSON (the md word goes to __ore, with a $provenance row).
//                                               <twin> as the clash names it, STEM/jia.md. Repeatable.
//   --check --no-code                           the check without the copies in code
// The sync owns its base: each word it writes (or settles) has its hash put into by_axis/md/_sync_base.json at once,
// whatever the twin tool then does or holds (the check's ruling M1).
// Design: ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/22/DESIGN.md
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { handFilled, twinTargets, twinOf, compareTwin, pivotNames, readBase, baseEntryOf, baseText, parseBaseEntry, wordHash, norm, firstWords, repoRel, encodeWord, isEditableWord, editableIndex, stepsOfKey, BASE_FILE, REPO, LOCKED_ROW } from './datamap/stationMd.mjs';
import { driftLine, DRIFT_HEAD } from './datamap/lockBase.mjs';
import { readWritten, filesUnder, hashOf, heldLines, RECORDS, HELD_WHAT_TO_DO, TEMPLATES, WRITTEN_FILE } from './datamap/written.mjs';
import { copiesOf, missingCopies, copyLine } from './datamap/codeCopies.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OBSOLETE = path.join(REPO, 'Reading/Database/datamap/obsolete.json');
const VARIABLES = path.join(REPO, 'Reading/Database/datamap/variables.json');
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
const ix = await editableIndex();
if (!ix.ok) { console.log(`✗ The data variable map could not be read, so a reading word cannot be told from a setting. Nothing was ${CHECK ? 'checked' : 'written'} (${ix.why}). Run node tools/build-data-var-map.mjs --check and mend the map.`); process.exit(1); }
// a locked word changed in the JSON (B26 lock): named first. The content step of this run then refuses to build.
if (!CHECK && ix.drift.length) { console.log(DRIFT_HEAD(ix.drift.length)); for (const d of ix.drift) console.log(driftLine(d)); console.log('  The md edits below are synced as usual. The content file is not built again until the locked words are put back.'); }
const items = twinTargets().map((x) => {
  const text = fs.readFileSync(x.json, 'utf8');
  const t = JSON.parse(text);
  const tw = twinOf(t, x.axis, x.rel, ix.of(x.json), ix.locked(x.json));
  const cur = fs.existsSync(x.md) ? fs.readFileSync(x.md, 'utf8') : null;
  const cmp = cur === null ? null : compareTwin(cur, tw, base && base.twins[x.rel]);
  return { ...x, text, t, tw, cur, cmp };
});

// The rows marked to write whose key already holds a line, written in the station JSON by hand (the B32 check, should
// fix 1). The row, the count of the map and the to-write totals are stale. --check fails and names each. The sync
// finishes the act: the row leaves __to_write, the line is counted, and $provenance says it was written by hand.
const byHand = items.flatMap((it) => handFilled(it.t).map((h) => ({ it, ...h })));
const handLine = (h) => `by_axis/json/${h.it.rel.replace(/\.md$/, '.json')} ${h.key} (${h.x.variable}, the row marked to write ${h.x.slot}): "${firstWords(h.word)}"`;

// The rows of a twin edited while the app still shows their words from code (B26): each named with its code files.
const lockedEdits = (it) => (it.cmp && it.cmp.readOnly ? it.cmp.readOnly : []).map((l) => [l, LOCKED_ROW.exec(l.text)]).filter(([, m]) => m)
  .map(([l, m]) => `      ${l.line ? `line ${l.line}, ` : ''}${m[1]}: the app still shows this word from ${m[2]}, so an edit here would never reach a reader. It is not synced. The word becomes editable once its screen reads the content file (its B26 batch takes the code place out of the record's source.also).`);

// ---- --check -------------------------------------------------------------
// Lists every difference, never only the first: every md word that is not its JSON word, every twin that is not what
// the twin tool writes, every generated file changed by hand, and every copy in code of a word written from an md twin
// that does not hold it yet. A file the tools never wrote is named as a note.
if (CHECK) {
  const words = [];
  const other = [];
  for (const it of items) {
    if (it.cur === null) { other.push(`by_axis/md/${it.rel}: missing`); continue; }
    if (it.cmp.same) continue;
    const differ = it.cmp.rows.filter((r) => r.state !== 'in step');
    for (const r of differ) words.push(`  by_axis/md/${it.rel} line ${r.line}, ${r.key}: the md has "${firstWords(r.md)}", the JSON has ${r.json === undefined ? 'no word there' : `"${firstWords(r.json)}"`}`);
    if (!differ.length) other.push(`by_axis/md/${it.rel}${it.cmp.readOnly ? `: line ${it.cmp.readOnly[0].line}, "${firstWords(it.cmp.readOnly[0].text)}"` : ''}`, ...lockedEdits(it).map((x) => x.trim()));
  }
  const want = baseText(Object.fromEntries(items.map((it) => [it.rel, baseEntryOf(it.tw)])));
  const baseOk = fs.existsSync(BASE_FILE) && norm(fs.readFileSync(BASE_FILE, 'utf8')) === want;
  // the generated files under templates/ against the hash they had when a tool last wrote them
  const written = readWritten(REPO);
  const changed = [];
  const missing = [];
  const foreign = [];
  const unrecorded = []; // a file at a place a tool writes, with no row in the record, that is not what the tool writes
  if (written) {
    for (const [r, h] of Object.entries(written)) {
      const f = path.join(REPO, r);
      if (!fs.existsSync(f)) missing.push(r);
      else if (hashOf(fs.readFileSync(f)) !== h && !items.some((it) => repoRel(it.md) === r && it.cmp && it.cmp.same)) changed.push(r);
    }
    // what the tools write: the twins, the copied cards, the pivots and every file of the map's views (with its text
    // where the tool can say it). A file there with no row is a person's unless it already is the tool's text (R1).
    const want = new Map(items.map((it) => [repoRel(it.md), it.tw.text]));
    for (const d of fs.readdirSync(path.join(REPO, TEMPLATES, 'by_axis/json'))) { const f = path.join(REPO, TEMPLATES, 'by_axis/json', d, 'README.md'); if (fs.existsSync(f)) want.set(`${TEMPLATES}/by_axis/md/${d}/README.md`, fs.readFileSync(f, 'utf8')); }
    for (const n of pivotNames()) { want.set(`${TEMPLATES}/by_variable/json/${n}.json`, null); want.set(`${TEMPLATES}/by_variable/md/${n}.md`, null); }
    try { const sv = await import('./datamap/stationViews.mjs'); for (const o of sv.outputs(await sv.loadTheMap(REPO), { root: REPO })) if (!want.has(o.path)) want.set(o.path, o.kind === 'pivot' ? null : o.content); } catch { /* the map is judged by its own check */ }
    for (const r of filesUnder(REPO)) {
      if (written[r] || RECORDS.has(r)) continue;
      if (!want.has(r)) { foreign.push(r); continue; }
      const text = want.get(r);
      if (text === null || fs.readFileSync(path.join(REPO, r), 'utf8') !== text) unrecorded.push(r);
    }
  }
  // a twin is judged above, word by word: its hash is only for the twin tool
  const twinRel = new Set(items.map((it) => repoRel(it.md)));
  const changedPages = changed.filter((r) => !twinRel.has(r));
  const judged = args.includes('--no-code') ? [] : missingCopies(items, ix);
  const copies = judged.filter((m) => m.state === 'differs');
  const unverified = judged.filter((m) => m.state === 'cannot verify');
  // a copy whose exact place the tool cannot find is never counted as written: it is named, for the director to read by hand
  if (unverified.length) { console.log(`! ${unverified.length} ${unverified.length === 1 ? 'copy' : 'copies'} in code of a word written from an md twin cannot be verified: the place the audit or the map (source.also) names was not found. Not counted as written. The director reads ${unverified.length === 1 ? 'it' : 'each'} by hand:`); for (const m of unverified) console.log(copyLine(m)); }
  if (foreign.length) { console.log(`! ${foreign.length} ${foreign.length === 1 ? 'file' : 'files'} under by_axis/md or by_variable ${foreign.length === 1 ? 'was' : 'were'} not written by a tool (a note: no tool writes or removes ${foreign.length === 1 ? 'it' : 'them'}):`); for (const r of foreign) console.log(`    ${r.replace(`${TEMPLATES}/`, '')}`); }
  const drift = ix.drift || [];
  if (byHand.length) {
    console.log(`✗ ${byHand.length} ${byHand.length === 1 ? 'row marked to write names a key that' : 'rows marked to write name keys that'} already ${byHand.length === 1 ? 'holds' : 'hold'} a line, written in the station JSON by hand. The row, the count of the map and the to-write totals are stale. Run ${SYNC} in Elementum_App: it takes ${byHand.length === 1 ? 'the row' : 'each row'} off __to_write, counts the line in datamap/variables.json and records in $provenance that it was written in the JSON by hand:`);
    for (const h of byHand) console.log(`  ${handLine(h)}`);
  }
  if (written && !words.length && !other.length && baseOk && !changedPages.length && !missing.length && !unrecorded.length && !copies.length && !drift.length && !byHand.length) { console.log(`The md twins agree with the station: ${items.length} twins, ${items.reduce((n, it) => n + it.tw.words.size, 0)} editable words, the sync base is current, every generated file is as a tool wrote it${args.includes('--no-code') ? '' : ', and every copy in code of a word written from an md twin that can be read at its place holds it'}.`); process.exit(0); }
  if (words.length) {
    console.log(`✗ ${words.length} ${words.length === 1 ? 'word differs' : 'words differ'} between an md twin and its station JSON. Run ${SYNC} in Elementum_App: it writes an md edit into the JSON, brings the md up to a JSON edit, and stops on a word changed on both sides.`);
    for (const l of words) console.log(l);
  }
  if (other.length) {
    console.log(`✗ ${other.length} md ${other.length === 1 ? 'twin is' : 'twins are'} not what the twin tool writes from the JSON (a read-only part, or a twin missing). Run ${SYNC}: it names a read-only part that differs (changed by hand, or by the JSON when the sync base has no row for the twin), else it writes the twins again.`);
    for (const l of other) console.log(`  ${l}`);
  }
  if (!baseOk) console.log(`✗ ${repoRel(BASE_FILE)} is not the sync base of the station of today. Run ${SYNC} (or node tools/build-template-twins.mjs).`);
  if (changedPages.length) {
    console.log(`✗ ${changedPages.length} generated ${changedPages.length === 1 ? 'file was' : 'files were'} changed by hand since a tool wrote ${changedPages.length === 1 ? 'it' : 'them'}:`);
    for (const r of changedPages) for (const l of heldLines(r, { why: 'changed by hand', lines: [] }, fs.readFileSync(path.join(REPO, r), 'utf8'))) console.log(l);
    console.log(`  ${HELD_WHAT_TO_DO}`);
  }
  if (!written) console.log(`✗ ${WRITTEN_FILE} is missing or not readable, so no generated file under templates/ can be told from a file changed by hand. Run node tools/build-template-twins.mjs: it compares each file with what it writes, stops on any difference and names it, and writes the record again.`);
  if (unrecorded.length) {
    console.log(`✗ ${unrecorded.length} ${unrecorded.length === 1 ? 'file sits' : 'files sit'} where a tool writes, with no row in the record of written files, and ${unrecorded.length === 1 ? 'is' : 'are'} not what the tool writes (or the tool cannot say). ${unrecorded.length === 1 ? 'It' : 'Each'} may be a person's: the tools will not write over ${unrecorded.length === 1 ? 'it' : 'them'}. Move what you need, then run node tools/build-template-twins.mjs --restore (it keeps a copy):`);
    for (const r of unrecorded) console.log(`    ${r.replace(`${TEMPLATES}/`, '')}`);
  }
  if (missing.length) { console.log(`✗ ${missing.length} generated ${missing.length === 1 ? 'file is' : 'files are'} missing. Run node tools/build-template-twins.mjs:`); for (const r of missing) console.log(`    ${r.replace(`${TEMPLATES}/`, '')}`); }
  if (drift.length) { console.log(DRIFT_HEAD(drift.length)); for (const d of drift) console.log(driftLine(d)); }
  if (copies.length) {
    console.log(`✗ ${copies.length} ${copies.length === 1 ? 'copy' : 'copies'} in code of a word written from an md twin ${copies.length === 1 ? 'does' : 'do'} not hold it yet. The app shows the copy, so the word reaches a reader only when the director writes ${copies.length === 1 ? 'it' : 'them'} (it changes the live app). npm run check stays red until then:`);
    for (const m of copies) console.log(copyLine(m));
  }
  process.exit(1);
}

// ---- the sync ------------------------------------------------------------
// With no base (missing, of another version) nothing is taken as safe: every word that differs from its JSON word is
// a clash to settle with --keep, and a read-only part that differs from what the JSON gives is refused (R2).
if (!base) console.log(`! ${repoRel(BASE_FILE)} is missing or of another version, so an md edit cannot be told from a JSON edit: every word that differs from the JSON is shown as a clash, to settle with --keep md or --keep json.`);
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
// a line written by hand at the key of a row marked to write: the row leaves, the line is counted (see byHand above)
for (const h of byHand) {
  const { it } = h;
  if (it.handLay === undefined) it.handLay = layoutOf(it.text);
  if (!it.handLay.exact) { if (!refused.some((x) => x.it === it)) refused.push({ it, lines: [{ line: 0, text: `the station file ${repoRel(it.json)} is not in the layout the tool writes back byte for byte, so the row marked to write ${h.x.slot} is not taken off. Take it off by hand.` }] }); continue; }
  const t = it.t;
  if (t.$provenance !== undefined && !Array.isArray(t.$provenance)) throw new Error(`${repoRel(it.json)}: $provenance is not a list`);
  const slots = t.__to_write.slots;
  slots.splice(slots.indexOf(h.x), 1);
  if (!slots.length) delete t.__to_write;
  (t.$provenance ||= []).push({ date: day, field: `candidates${h.key.startsWith('[') ? '' : '.'}${h.key}`, ruling: 'Owners Q32 and Q37 (7 December 2026): this line was written in the station JSON by hand, at the key of a row marked to write, and tools/sync-md-to-station.mjs took the row off __to_write and counted the line', written_by: 'by hand, in the station JSON', to_write: { variable: h.x.variable, slot: h.x.slot, ...(h.x.year_sign ? { year_sign: h.x.year_sign } : {}) } });
  filled.push({ it, key: h.key, to: h.word, variable: h.x.variable, slot: h.x.slot, year_sign: h.x.year_sign || null, byHand: true });
  it.handTouched = true;
}
for (const it of items) {
  if (!it.cmp || it.cmp.same) continue;
  if (it.cmp.readOnly) { refused.push({ it, lines: it.cmp.readOnly }); continue; }
  for (const r of it.cmp.rows) {
    if (r.state !== 'clash' && r.state !== 'no word') continue;
    const side = keep.get(`${it.rel}|${r.key}`);
    if (side) kept.add(`${it.rel}|${r.key}`);
    if (side === 'md' && r.state === 'clash') r.state = 'md edit';
    else if (side === 'md') r.state = 'key back'; // the JSON removed the key: it comes back with the md word
    else if (side === 'json') { r.state = 'md to ore'; if (r.json !== undefined) mdBack.push({ it, r }); } // the md word kept in __ore
    else clashes.push({ it, r });
  }
  const edits = it.cmp.rows.filter((r) => r.state === 'md edit' || r.state === 'key back' || r.state === 'md to ore');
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
      filled.push({ it, key: r.key, to: r.md, variable: mark.variable, slot: mark.slot, year_sign: mark.year_sign, row: r });
      continue;
    }
    if (t.$provenance !== undefined && !Array.isArray(t.$provenance)) throw new Error(`${repoRel(it.json)}: $provenance is not a list`);
    // --keep json: the md word is not lost. It goes to __ore with a provenance row, and the JSON stays as it is.
    if (r.state === 'md to ore') {
      const set = ((t.candidates.__ore ||= {})[SET] ||= {});
      let k = `md: ${r.key}`;
      for (let i = 2; k in set && set[k] !== r.md; i++) k = `md: ${r.key} #${i}`;
      set[k] = r.md;
      t.$provenance.push({ date: day, field: `candidates${r.key.startsWith('[') ? '' : '.'}${r.key}`, ruling: 'Owner Q37: the owner kept the JSON word with --keep json, and tools/sync-md-to-station.mjs kept the md word here', md: repoRel(it.md), md_word_to: `candidates.__ore.${SET}[${JSON.stringify(k)}]` });
      applied.push({ it, key: r.key, from: r.md, to: r.json, oreKey: k, kind: 'md to ore', row: r });
      continue;
    }
    // a word is never removed through the md: an emptied cell is not synced
    if (!r.md.trim()) { emptied.push({ it, r, why: 'a word is never removed through the md' }); continue; }
    // --keep md where the JSON removed the key: the key comes back, with the md word, where its parent still is
    if (r.state === 'key back') {
      const steps = stepsOfKey(r.key);
      const parent = getAt(t.candidates, steps.slice(0, -1));
      if (!steps.length || !parent || typeof parent !== 'object' || (Array.isArray(parent) && typeof steps[steps.length - 1] !== 'number')) { emptied.push({ it, r, why: 'the JSON no longer holds the place of this key, so it cannot come back: ask the director' }); continue; }
      // a key of candidates itself comes back before __ore, where the words are
      if (steps.length === 1 && '__ore' in t.candidates) { const { __ore, ...rest } = t.candidates; t.candidates = { ...rest, [steps[0]]: r.md, __ore }; } else setAt(t.candidates, steps, r.md);
      (t.$provenance ||= []).push({ date: day, field: `candidates${r.key.startsWith('[') ? '' : '.'}${r.key}`, ruling: 'Owner Q37: the JSON had removed this key, the owner kept the md word with --keep md, and tools/sync-md-to-station.mjs put it back here', md: repoRel(it.md) });
      applied.push({ it, key: r.key, from: '(no word: the JSON had removed the key)', to: r.md, oreKey: null, kind: 'key back', row: r });
      continue;
    }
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
    applied.push({ it, key: r.key, from: old, to: r.md, oreKey: k, kind: 'replace', row: r });
  }
  if (!applied.some((a) => a.it === it) && !filled.some((a) => a.it === it)) continue;
  it.out = lay.write(t);
  changedFiles.push(it);
}
// a file whose only change is a row taken off for a line written by hand
for (const it of items) if (it.handTouched && !changedFiles.includes(it)) { it.out = it.handLay.write(it.t); changedFiles.push(it); }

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
if (applied.some((a) => a.oreKey)) {
  const folderOf = (it) => path.posix.dirname(it.rel);
  const folders = [...new Set(applied.filter((a) => a.oreKey).map((a) => folderOf(a.it)))].sort();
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
    for (const a of list) a.variable = at.get(`${repoRel(a.it.json)}|candidates${a.key.startsWith('[') ? '' : '.'}${a.key}`) || ix.variableAt(a.it.json, a.key);
    return (a) => (a.variable ? a.variable.type : null);
  } catch { return () => null; }
}

// ---- say what it found -----------------------------------------------------
for (const a of applied) {
  const where = `by_axis/json/${a.it.rel.replace(/\.md$/, '.json')} ${a.key}${a.variable ? ` (${a.variable.id})` : ''}`;
  if (a.kind === 'md to ore') console.log(`${DRY ? 'would keep' : 'kept'} the JSON word at ${where}. The md word "${firstWords(a.from)}" is kept at __ore.${SET}${JSON.stringify([a.oreKey])}.`);
  else if (a.kind === 'key back') console.log(`${DRY ? 'would put back' : 'put back'} ${where}, which the JSON had removed: "${firstWords(a.to)}".`);
  else console.log(`${DRY ? 'would write' : 'wrote'} ${where}: "${firstWords(a.from)}" -> "${firstWords(a.to)}". The old word is kept at __ore.${SET}${JSON.stringify([a.oreKey])}.`);
}
for (const f of filled.filter((x) => !x.byHand)) console.log(`${DRY ? 'would write' : 'wrote'} by_axis/json/${f.it.rel.replace(/\.md$/, '.json')} ${f.key} (${f.variable}, the row marked to write ${f.slot}): "${firstWords(f.to)}". The row leaves __to_write.`);
for (const f of filled.filter((x) => x.byHand)) console.log(`${DRY ? 'would take' : 'took'} the row marked to write ${f.slot} (${f.variable}) off by_axis/json/${f.it.rel.replace(/\.md$/, '.json')}: its key ${f.key} already holds a line, written in the station JSON by hand: "${firstWords(f.to)}". The line ${DRY ? 'would be' : 'is'} counted in datamap/variables.json, and $provenance says it was written by hand.`);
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
  console.log(`  To settle one, choose the word to keep: ${SYNC} --keep md <twin> <key> writes the md word into the JSON (the JSON word goes to __ore, or the key comes back if the JSON removed it). ${SYNC} --keep json <twin> <key> keeps the JSON as it is (the md word goes to __ore, with a provenance row, and the md shows the JSON). For example: ${SYNC} --keep md ${clashes[0].it.rel} ${/^[\w.[\]]+$/.test(clashes[0].r.key) ? clashes[0].r.key : `'${clashes[0].r.key}'`}`);
}
if (refused.length) {
  // With no row of the sync base for a twin, a read-only part that differs may be the JSON's change (a row --keep md added
  // to __ore, a key added), not a person's: said so, never blamed on the owner (the B30 check, CLEANUP).
  const unsure = refused.filter(({ it }) => it.cmp && it.cmp.noBase);
  console.log(`✗ ${refused.length} md ${refused.length === 1 ? 'twin has' : 'twins have'} a read-only part ${unsure.length === refused.length ? 'that is not what the twin tool writes from the JSON' : 'changed by hand'}. Only the Words column of "Reading words (editable)" is synced, so nothing of ${refused.length === 1 ? 'this twin was' : 'these twins was'} written:`);
  for (const { it, lines } of refused) {
    console.log(`    by_axis/md/${it.rel}${it.cmp && it.cmp.noBase ? ' (the sync base has no row for it, so the difference may come from the JSON, not from a person)' : ''}`);
    for (const l of lines.slice(0, 8)) console.log(`      ${l.line ? `line ${l.line}: ` : ''}${firstWords(l.text, 140)}`);
    if (lines.length > 8) console.log(`      and ${lines.length - 8} more lines`);
    for (const x of lockedEdits(it)) console.log(x);
  }
  console.log('  What to do: put the line back as the twin wrote it. A | inside a word is written \\|, and a line break <br>, so that the row stays one row of two cells. A row is never added or removed through the md. Or, if the typed text is not needed, run node tools/build-template-twins.mjs --restore: it keeps a copy of the twin under Reading/Database/_archive/md_restored/ and writes it again from the JSON.');
  if (unsure.length) console.log(`  With no row of the sync base (${repoRel(BASE_FILE)}), the tool cannot tell a hand change from a change of the JSON (an __ore row written by --keep md, a key added). If nothing was typed in ${unsure.length === 1 ? 'that twin' : 'those twins'}, node tools/build-template-twins.mjs --restore writes ${unsure.length === 1 ? 'it' : 'them'} again from the JSON and keeps a copy.`);
}
// a word of a planned variable (B32): said plainly, each time one is written. It is kept in the station and left out of
// the content file (tools/build-reading-content.mjs) until the variable's status in the map is live.
{
  let planned = new Set();
  try { planned = new Set(JSON.parse(fs.readFileSync(VARIABLES, 'utf8')).variables.filter((v) => v.status === 'planned').map((v) => v.id)); } catch { /* the map is judged by its own check */ }
  const idOf = (a) => (a.variable && a.variable.id) || (ix.variableAt(a.it.json, a.key) || {}).id;
  const ofPlanned = [...filled.map((f) => ({ it: f.it, key: f.key, id: f.variable })), ...applied.filter((a) => a.kind !== 'md to ore').map((a) => ({ it: a.it, key: a.key, id: idOf(a) }))].filter((x) => planned.has(x.id));
  if (ofPlanned.length) {
    console.log(`! ${ofPlanned.length} ${ofPlanned.length === 1 ? 'word belongs' : 'words belong'} to a planned variable. ${ofPlanned.length === 1 ? 'It is' : 'They are'} ${DRY ? 'to be ' : ''}kept in the station and ${ofPlanned.length === 1 ? 'its' : 'their'} md twin, and left out of the content file: no screen draws a planned variable, so the app does not show ${ofPlanned.length === 1 ? 'it' : 'them'} yet. ${ofPlanned.length === 1 ? 'It reaches' : 'They reach'} the app when the status of the variable in the map (Reading/Database/datamap/variables.json) becomes live, which whoever builds its screen does:`);
    for (const x of ofPlanned.slice(0, 40)) console.log(`    ${x.it.rel} ${x.key} (${x.id})`);
    if (ofPlanned.length > 40) console.log(`    and ${ofPlanned.length - 40} more`);
  }
}
for (const k of keep.keys()) if (!kept.has(k)) console.log(`! --keep ${keep.get(k)} ${k.replace('|', ' ')}: no clash at this twin and key, nothing done.`);
for (const { it, r } of mdBack) console.log(`${DRY ? 'would put' : 'put'} the JSON word back into by_axis/md/${it.rel} line ${r.line}, ${r.key}.`);
// the words with a copy in code: named, with each file (until B26 the app reads the copy)
const withCopies = [...applied.filter((a) => a.kind !== 'md to ore').map((a) => ({ a, id: a.variable && a.variable.id })), ...filled.map((f) => ({ a: f, id: f.variable }))].map((x) => ({ ...x, c: x.id && copiesOf(x.id) })).filter((x) => x.c);
if (withCopies.length) {
  console.log(`! ${withCopies.length} ${withCopies.length === 1 ? 'word has' : 'words have'} a copy in app code, and the app shows the copy until B26:`);
  for (const { a, id, c } of withCopies) console.log(`    ${a.it.rel} ${a.key} (${id}): ${c.files.map((f) => f.file.replace('Elementum_App/', '')).join(', ')}${c.generator ? `, written by node ${c.generator}` : ', typed by hand'}`);
  console.log('  The director writes the copies (they change the live app). npm run check stays red until then, and lists each one.');
}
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
// The sync owns its base (the check's ruling M1): the word of each row it settled is now the word last written, so a
// later revert typed by the owner is an edit, whatever the twin tool does next.
{
  const b = readBase();
  const done = [...applied.map((a) => ({ it: a.it, r: a.row, word: a.kind === 'md to ore' ? (a.to === undefined ? a.from : a.to) : a.to })), ...filled.filter((f) => f.row).map((f) => ({ it: f.it, r: f.row, word: f.to }))];
  let n = 0;
  for (const { it, r, word } of done) {
    const e = parseBaseEntry(b && b.twins[it.rel]);
    if (!e || !it.cmp.aligned || r.index === undefined || r.index >= e.w.length) continue;
    e.w[r.index] = wordHash(word);
    b.twins[it.rel] = [e.skel, e.keys, ...e.w].join(' ');
    n++;
  }
  if (n) fs.writeFileSync(BASE_FILE, baseText(b.twins));
}
const run = (argv) => { const r = spawnSync(process.execPath, argv, { cwd: APP, stdio: 'inherit' }); return r.status === 0; };
const steps = changedFiles.length
  ? [['tools/build-data-var-map.mjs'], ['tools/build-template-twins.mjs'], ['tools/build-data-var-map.mjs'], ['tools/build-data-var-map.mjs', '--check'], ['tools/build-reading-content.mjs']]
  : [['tools/build-template-twins.mjs'], ['tools/build-reading-content.mjs']];
const failed = [];
for (const s of steps) { console.log(`\n> node ${s.join(' ')}`); if (!run(s)) failed.push(s.join(' ')); }
console.log('');
if (filled.length) console.log(`${filled.length} ${filled.length === 1 ? 'row' : 'rows'} marked to write filled, counted in datamap/variables.json.`);
console.log(`${applied.filter((a) => a.kind !== 'md to ore').length} ${applied.length === 1 ? 'word' : 'words'} written and ${filled.length} ${filled.length === 1 ? 'row' : 'rows'} marked to write filled, in ${changedFiles.length} station ${changedFiles.length === 1 ? 'file' : 'files'}${obsoleteOut ? `, the set __ore.${SET} named in datamap/obsolete.json` : ''}.`);
if (failed.length) console.log(`✗ ${failed.length === 1 ? 'A step' : `${failed.length} steps`} ended with exit 1: ${failed.join(', ')}. See above.`);
process.exit(clashes.length || refused.length || emptied.length || failed.length ? 1 : 0);
