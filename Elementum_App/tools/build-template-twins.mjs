// ===================================================================
// ELEMENTUM · station view generator (axis twins + by_variable pivot)
// ===================================================================
// The axis station's SOURCE OF TRUTH is templates/by_axis/json/<AXIS>/.
// This tool renders every GENERATED view of it:
//   1. templates/by_axis/md/<AXIS>/*.md — the md twin of each JSON, where the
//      owner reads and edits the words (owner Q37, 7 December 2026: "Edit md,
//      sync to JSON"). Its words are synced into the JSON by
//      tools/sync-md-to-station.mjs. Written by tools/datamap/stationMd.mjs,
//      with the sync base by_axis/md/_sync_base.json.
//   2. templates/by_variable/{json,md}/<variable>.* — the comparative
//      pivot (owner-ruled 2026-08-03): one file per registry variable
//      holding ALL archetype variants in taxonomy order (_ORDER.json),
//      for line-by-line comparison across archetypes. Registry fields
//      only — __ore never pivots. TEMPLATED is excluded: each of its
//      by_axis files already IS a single-variable view.
//   3. templates/corpus_review.html, the reading view of the ten stems.
//   4. The views of the data variable map (Reading/Database/datamap):
//      the axis cards and 00_AXES.md, the by-variable records, the map
//      block of each pivot, and the placeholder templates
//      (<variable>.template.json in the folder of its axis, which step 1
//      skips: a template is not a station file and has no md twin). Written by tools/datamap/stationViews.mjs,
//      called at the end of this file. If the map is not valid, steps
//      1 to 3 are whole, step 4 writes nothing and the exit code is 1.
// Every view but the words of a twin is GENERATED and read-only. The words
// of a twin are edited in the md and synced:
//   node tools/sync-md-to-station.mjs     (runs this tool itself)
// This tool never writes over a word typed in a twin that is not synced yet,
// nor over a read-only part of a twin changed by hand: before it writes
// anything it compares every twin with the JSON and the sync base, and if
// one holds such a change it writes nothing, names each place and ends with
// exit 1. Run the sync first. --restore writes the held twins from the JSON
// after copying each whole to Reading/Database/_archive/md_restored/<date>/.
//   node tools/build-template-twins.mjs [--restore]
// Spec: REA_05 §1–§3.
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { twinTargets, twinOf, compareTwin, readBase, baseEntryOf, baseText, BASE_FILE, firstWords, SYNC_CMD, editableIndex } from './datamap/stationMd.mjs';
import { readWritten, recordWritten, handChange, hashOf, filesUnder, heldLines, keepCopy, diffLines, HELD_HEAD, HELD_WHAT_TO_DO, RECORDS } from './datamap/written.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATION = path.resolve(__dirname, '../../Reading/Database/templates');
const JSON_DIR = path.join(STATION, 'by_axis', 'json');
const MD_DIR = path.join(STATION, 'by_axis', 'md');
const VAR_JSON_DIR = path.join(STATION, 'by_variable', 'json');
const VAR_MD_DIR = path.join(STATION, 'by_variable', 'md');

const VIEW_BANNER = `> **A read-only view.** This page shows one variable across its archetypes. Each word is edited in the md twin of its archetype (the column "Edit in", or the line under each archetype), then synced with \`${SYNC_CMD}\` in \`Elementum_App\`. An edit made on this page is not synced, and the next run writes over it. How to: [templates/README.md](../../README.md).`;

const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const cell = (v) => {
  if (v === null || v === undefined || v === '') return '*(unauthored)*';
  if (Array.isArray(v)) return v.every((x) => typeof x !== 'object') ? esc(v.join(' · ')) : null;
  if (typeof v === 'object') return null;
  return esc(v);
};
// flatten nested objects/arrays into dotted rows
const flat = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) => {
  const key = `${prefix}${k}`;
  if (v && typeof v === 'object' && !Array.isArray(v)) return flat(v, `${key}.`);
  if (Array.isArray(v) && v.some((x) => x && typeof x === 'object')) {
    return v.flatMap((x, i) => (x && typeof x === 'object') ? flat(x, `${key}[${i}].`) : [[`${key}[${i}]`, x]]);
  }
  return [[key, v]];
});

// ── 1 · what this run writes, before anything is written ─────────────
// Every file the run writes is planned first (plan: repo path -> text). Then every twin is compared with its JSON and
// the sync base (stationMd.mjs, compareTwin), and every other file the tools write under templates/ with the hash it
// had when a tool last wrote it (written.mjs). A change by hand anywhere stops the run: nothing is written.
const RESTORE = process.argv.includes('--restore');
const REPO = path.resolve(STATION, '../../..');
const rel = (abs) => path.relative(REPO, abs).split(path.sep).join('/');
const plan = new Map();
const base = readBase();
const editable = await editableIndex();
if (!editable.ok) {
  console.error(`✗ The data variable map could not be read, so the twin tool cannot tell a reading word from a setting, and wrote nothing (${editable.why}). Run node tools/build-data-var-map.mjs --check and mend the map.`);
  process.exit(1);
}
const written = readWritten(REPO);
const plans = twinTargets().map((x) => {
  const t = JSON.parse(fs.readFileSync(x.json, 'utf8'));
  const tw = twinOf(t, x.axis, x.rel, editable.of(x.json), editable.locked(x.json));
  const cur = fs.existsSync(x.md) ? fs.readFileSync(x.md, 'utf8') : null;
  let hold = null;
  // With no base row (the base missing, of another version, or the row gone) a twin that differs from what the JSON
  // gives is held, unless the record of written files shows it is the tool's own text as last written (R2).
  if (cur !== null) {
    const entry = base ? base.twins[x.rel] : undefined;
    const c = compareTwin(cur, tw, entry);
    const words = c.rows.filter((r) => r.state === 'md edit' || r.state === 'clash' || r.state === 'no word');
    const own = !entry && written && written[rel(x.md)] && hashOf(Buffer.from(cur, 'utf8')) === written[rel(x.md)];
    if ((c.readOnly || words.length) && !own) hold = { readOnly: c.readOnly, words, noBase: !entry };
  }
  plan.set(rel(x.md), tw.text);
  return { ...x, tw, cur, hold };
});
// the card of each folder (README.md) is copied into by_axis/md as before
for (const axis of fs.readdirSync(JSON_DIR).sort()) {
  const src = path.join(JSON_DIR, axis);
  if (fs.statSync(src).isDirectory() && fs.existsSync(path.join(src, 'README.md'))) plan.set(rel(path.join(MD_DIR, axis, 'README.md')), fs.readFileSync(path.join(src, 'README.md'), 'utf8'));
}

// ── 2 · by_variable pivot (comparative view) ───────────────────────
// _ORDER.json (written by the seeder) fixes the taxonomy order of the
// archetypes inside every axis; without it we refuse to guess.
const order = JSON.parse(fs.readFileSync(path.join(JSON_DIR, '_ORDER.json'), 'utf8'));
const PIVOT_SKIP = new Set(['TEMPLATED']);

const pivot = {}; // varName -> { axes: { AXIS: [ {id, key, canonical_name, value} ] } }
for (const [axis, names] of Object.entries(order)) {
  if (PIVOT_SKIP.has(axis)) continue;
  for (const name of names) {
    const fp = path.join(JSON_DIR, axis, `${name}.json`);
    if (!fs.existsSync(fp)) continue;
    const t = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const { __ore, ...vars } = t.candidates || {};
    for (const [varName, value] of Object.entries(vars)) {
      const p = (pivot[varName] ||= { axes: {} });
      (p.axes[axis] ||= []).push({ id: name, key: t.key ?? null, canonical_name: t.canonical_name ?? null, value });
    }
  }
}


const PIVOT_NOTE = 'GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.';
// the link from a pivot row to the twin where its words are edited
const editIn = (axis, id) => `[\`${axis}/${id}.md\`](../../by_axis/md/${encodeURI(`${axis}/${id}.md`)})`;
for (const [varName, p] of Object.entries(pivot)) {
  plan.set(rel(path.join(VAR_JSON_DIR, `${varName}.json`)), JSON.stringify({ $variable: varName, generated_note: PIVOT_NOTE, axes: p.axes }, null, 2) + '\n');

  const L = [];
  const axesNames = Object.keys(p.axes);
  L.push(`# \`${varName}\`  ·  by-variable comparison`);
  L.push('');
  L.push(VIEW_BANNER);
  L.push('>');
  L.push(`> ${PIVOT_NOTE}`);
  L.push('');
  for (const axis of axesNames) {
    const variants = p.axes[axis];
    L.push(`## ${axis} (×${variants.length})`);
    L.push('');
    const simple = variants.every((v) => cell(v.value) !== null);
    if (simple) {
      L.push('| Archetype | Key | Value | Edit in |');
      L.push('|---|---|---|---|');
      for (const v of variants) L.push(`| **${esc(v.canonical_name || v.id)}** | ${esc(v.key ?? v.id)} | ${cell(v.value)} | ${editIn(axis, v.id)} |`);
      L.push('');
    } else {
      for (const v of variants) {
        L.push(`### ${esc(v.canonical_name || v.id)} · ${esc(v.key ?? v.id)}`);
        L.push('');
        L.push(`Edit in ${editIn(axis, v.id)}.`);
        L.push('');
        L.push('| Field | Value |');
        L.push('|---|---|');
        const rows = (v.value && typeof v.value === 'object') ? flat(v.value) : [['value', v.value]];
        for (const [k, val] of rows) L.push(`| \`${esc(k)}\` | ${cell(val) ?? esc(JSON.stringify(val))} |`);
        L.push('');
      }
    }
  }
  plan.set(rel(path.join(VAR_MD_DIR, `${varName}.md`)), L.join('\n'));
}

// ── 3 · corpus_review.html (the silk reading view of the LOCKED corpus) ──
// One section per stem in taxonomy order; angle lines parsed live from
// REA_16 §2b (the Angle Map is doc-law — never duplicated here).
const REA16 = path.resolve(__dirname, '../../Reading/Documents/REA_16_The_Voice.md');
const angleOf = {};
try {
  const md16 = fs.readFileSync(REA16, 'utf8');
  for (const mm of md16.matchAll(/^\| ([甲乙丙丁戊己庚辛壬癸]) [^|]+ \| \*\*([^*]+)\*\*([^|]*)\| ([^|]+) \|$/gm)) {
    angleOf[mm[1]] = `${mm[2].trim()} · arena: ${mm[4].trim()}`;
  }
} catch { /* REA_16 unavailable — sections render without angle lines */ }

const escH = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const C = [];
C.push(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Elementum · The Locked Corpus</title><style>
  :root{--paper:#F7F1E3;--ink:#2C2825;--inkSoft:#5C554D;--inkLight:#8a8378;--hair:#CDBE9E;--bronze:#8b7355}
  body{margin:0;background:var(--paper);color:var(--ink);font-family:'EB Garamond',Georgia,serif}
  .wrap{max-width:840px;margin:0 auto;padding:34px 22px 80px}
  h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:30px;margin:0 0 4px}
  .sub{color:var(--inkLight);font-size:13px;letter-spacing:.4px;margin-bottom:26px}
  h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;font-weight:600;border-bottom:1px solid var(--hair);padding-bottom:6px;margin:40px 0 2px}
  .angle{font-size:12px;color:var(--inkLight);margin:4px 0 14px}
  .lab{font-family:Cinzel,Georgia,serif;font-size:10px;letter-spacing:2.2px;text-transform:uppercase;color:var(--bronze);margin:16px 0 4px}
  .mani{font-family:'Cormorant Garamond',Georgia,serif;font-size:18px;color:var(--ink)}
  .mani .l2{display:block;font-size:15px;color:var(--inkSoft)}
  .line{font-size:15.5px;line-height:1.6;color:var(--inkSoft);max-width:64ch}
</style></head><body><div class="wrap">
<h1>The Locked Corpus</h1>
<div class="sub">GENERATED from by_axis/json/STEM — the station is the truth; re-run node tools/build-template-twins.mjs after edits. Voice: REA_16 (locked 2026-08-05).</div>`);
for (const name of (order.STEM || [])) {
  const t = JSON.parse(fs.readFileSync(path.join(JSON_DIR, 'STEM', `${name}.json`), 'utf8'));
  const c = t.candidates || {};
  const [l1 = '', l2 = ''] = (c.manifesto || '').split(' · ');
  C.push(`<h2>${escH(t.key)} ${escH(t.canonical_name)}</h2>`);
  if (angleOf[t.key]) C.push(`<div class="angle">Angle: ${escH(angleOf[t.key])}</div>`);
  C.push(`<div class="lab">Manifesto</div><div class="mani">${escH(l1)}<span class="l2">${escH(l2)}</span></div>`);
  if (c.stem_keywords) C.push(`<div class="lab">Keywords</div><div class="line">${c.stem_keywords.map(escH).join(' · ')}</div>`);
  C.push(`<div class="lab">Inscription (DM claim 1)</div><div class="line">${escH(c.inscription)}</div>`);
  C.push(`<div class="lab">Your Nature</div><div class="line">${escH(c.yourNature_desc)}</div>`);
  if (c.dm_overview) C.push(`<div class="lab">Day Master Overview (P4 pending)</div><div class="line">${escH(c.dm_overview)}</div>`);
}
C.push('</div></body></html>');
plan.set(rel(path.join(STATION, 'corpus_review.html')), C.join('\n'));

// ── the guard ───────────────────────────────────────────────────────
const held = plans.filter((p) => p.hold);
// every other file this run writes, and every file the map's views write next (step 4), against its record
const sv = await import('./datamap/stationViews.mjs');
let svList = null;
try { svList = sv.outputs(await sv.loadTheMap(REPO), { root: REPO }); } catch { svList = null; }
const genHeld = [];
// a page the map's views also write (a pivot with its block) is judged there, against the whole page
const svPaths = new Set((svList || []).map((o) => o.path));
for (const [r, text] of plan) if ((!r.startsWith(rel(MD_DIR) + '/') || r.endsWith('/README.md')) && !svPaths.has(r)) { const h = handChange(r, text, written, REPO); if (h) genHeld.push({ rel: r, h }); }
for (const o of svList || []) {
  if (!o.hold || !o.hold.generated || genHeld.some((g) => g.rel === o.path)) continue;
  // a pivot (md or json): the lines that differ from this tool's part of the page, the map block (or key) left out. A pivot with no row in
  // the record that is this tool's part to the byte is the tool's own (the map's views could not tell, R1).
  if (plan.has(o.path)) {
    const raw = fs.readFileSync(path.join(REPO, o.path), 'utf8');
    let disk = raw.replace(/<!-- GENERATED:datamap:variable START -->[\s\S]*?<!-- GENERATED:datamap:variable END -->\n*/, '');
    if (o.path.endsWith('.json')) { try { const j = JSON.parse(raw); delete j.map; disk = JSON.stringify(j, null, 2) + '\n'; } catch { /* not JSON: judged as it is */ } }
    // the tool's own only when both parts are: this tool's part to the byte, and the map block as the map gives it now
    if (o.hold.change.norecord && disk === plan.get(o.path) && o.content === raw) continue;
    o.hold.change.lines = diffLines(disk, plan.get(o.path));
  }
  genHeld.push({ rel: o.path, h: o.hold.change, views: true });
}
// the files under by_axis/md and by_variable that no tool writes any more: a tool's own file as last written is removed,
// one changed by hand is held, and a file no tool wrote (a draft of the owner's) is left alone and named
const expected = new Set([...plan.keys(), ...(svList || []).map((o) => o.path), ...RECORDS]);
const stale = [];
const foreign = [];
if (svList) {
  for (const r of filesUnder(REPO)) {
    if (expected.has(r)) continue;
    if (written && written[r] && hashOf(fs.readFileSync(path.join(REPO, r))) === written[r]) stale.push(r);
    else if (written && written[r]) genHeld.push({ rel: r, h: { why: 'changed by hand, and no tool writes it any more', lines: [] } });
    else foreign.push(r);
  }
}
if (foreign.length) {
  console.log(`! ${foreign.length} ${foreign.length === 1 ? 'file' : 'files'} under by_axis/md or by_variable ${foreign.length === 1 ? 'was' : 'were'} not written by a tool. Left exactly as ${foreign.length === 1 ? 'it is' : 'they are'}:`);
  for (const r of foreign) console.log(`    ${r.replace('Reading/Database/templates/', '')}`);
}
if (held.length || genHeld.length) {
  const say = RESTORE ? console.log : console.error;
  if (held.length) {
    say(`${RESTORE ? '!' : '✗'} ${held.length} md ${held.length === 1 ? 'twin holds' : 'twins hold'} a change made by hand that is not in the JSON:`);
    for (const p of held) {
      say(`    by_axis/md/${p.rel}${p.hold.noBase ? ' (the sync base has no row for it, so a difference from the JSON may be a person\'s)' : ''}`);
      for (const w of p.hold.words.slice(0, 8)) say(`      line ${w.line}, ${w.key}: the md has "${firstWords(w.md)}"${w.json === undefined ? ', and the JSON holds no word there' : `, the JSON has "${firstWords(w.json)}"`}`);
      if (p.hold.words.length > 8) say(`      and ${p.hold.words.length - 8} more words`);
      for (const l of (p.hold.readOnly || []).slice(0, 8)) say(`      line ${l.line}, a read-only part: ${firstWords(l.text, 100)}`);
      if ((p.hold.readOnly || []).length > 8) say(`      and ${p.hold.readOnly.length - 8} more lines`);
    }
  }
  if (genHeld.length) {
    say(`${RESTORE ? '!' : '✗'} ${HELD_HEAD(genHeld.length)}`);
    for (const g of genHeld) for (const l of heldLines(g.rel, g.h, fs.readFileSync(path.join(REPO, g.rel), 'utf8'))) say(l);
  }
  if (!RESTORE) {
    if (held.some((p) => p.hold.noBase)) console.error(`  The sync base (${rel(BASE_FILE)}) is missing, of another version, or has no row for a twin above, so a word that differs from the JSON cannot be told to be an md edit or a JSON edit. Settle each word with ${SYNC_CMD} --keep md|json <twin> <key>, or run this tool with --restore.`);
    if (held.length) console.error(`  A word typed in a twin goes into the JSON through the sync: run ${SYNC_CMD} (it runs this tool after). A read-only part changed by hand is never written over: put it back as it was, or run this tool with --restore.`);
    if (genHeld.length) console.error(`  ${HELD_WHAT_TO_DO}`);
    console.error('  Nothing was written.');
    process.exit(1);
  }
  // --restore: every held file is kept whole before it is written again (or removed, when no tool writes it any more)
  for (const p of held) console.log(`  kept a copy of by_axis/md/${p.rel} at ${keepCopy(rel(p.md), REPO)}`);
  // a file only the map's views write is kept and written again by step 4 (writeStationViews, restore)
  console.log('  --restore: each held file is kept whole under Reading/Database/_archive/md_restored/, then written again.');
  for (const g of genHeld) { if (g.views && !plan.has(g.rel)) continue; console.log(`  kept a copy of ${g.rel.replace('Reading/Database/templates/', '')} at ${keepCopy(g.rel, REPO)}`); if (!expected.has(g.rel)) stale.push(g.rel); }
}

// ── write ───────────────────────────────────────────────────────────
let changed = 0;
for (const [r, text] of plan) {
  const f = path.join(REPO, r);
  if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === text) continue;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text, 'utf8');
  changed++;
}
for (const r of stale) {
  fs.rmSync(path.join(REPO, r));
  for (let d = path.dirname(path.join(REPO, r)); d !== STATION && fs.existsSync(d) && !fs.readdirSync(d).length; d = path.dirname(d)) fs.rmdirSync(d);
}
recordWritten([...plan], stale, REPO);
fs.writeFileSync(BASE_FILE, baseText(Object.fromEntries(plans.map((p) => [p.rel, baseEntryOf(p.tw)]))), 'utf8');
console.log(`✓ ${plans.length} axis twins in ${MD_DIR}`);
console.log(`✓ ${Object.keys(pivot).length} variable pivots (json + md) in ${path.join(STATION, 'by_variable')}`);
console.log(`✓ corpus_review.html (${(order.STEM || []).length} stems) in ${STATION}`);
console.log(`  ${changed} ${changed === 1 ? 'file' : 'files'} written again${stale.length ? `, ${stale.length} that no tool writes any more removed (${stale.slice(0, 5).map((x) => x.split('/').pop()).join(', ')}${stale.length > 5 ? ' and more' : ''})` : ''}`);

// ── 4 · the data variable map's views ──────────────────────────────
// The map's files under templates/ (the axis cards, 00_AXES.md, the by-variable
// records and the map block of each pivot) are written by this same run, each
// guarded and recorded the same way. Source: Reading/Database/datamap.
await sv.writeStationViews({ restore: RESTORE });
