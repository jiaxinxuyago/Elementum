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
import { twinTargets, twinOf, compareTwin, readBase, baseEntryOf, baseText, BASE_FILE, firstWords, SYNC_CMD, sealView, viewHandEdits, viewEditIn, VIEW_HOLD_HEAD, viewHoldLines, VIEW_WHAT_TO_DO } from './datamap/stationMd.mjs';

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

// ── 1 · axis md twins ──────────────────────────────────────────────
// Every twin is compared with its JSON and the sync base before anything is written (stationMd.mjs, compareTwin).
const RESTORE = process.argv.includes('--restore');
const base = readBase();
const plans = twinTargets().map((x) => {
  const t = JSON.parse(fs.readFileSync(x.json, 'utf8'));
  const tw = twinOf(t, x.axis, x.rel);
  const cur = fs.existsSync(x.md) ? fs.readFileSync(x.md, 'utf8') : null;
  let hold = null;
  // With no base (the first run after B30, or the base lost) a read-only part cannot be judged, and a twin in the old
  // layout has no words table: nothing is held. A words table whose word differs from the JSON is still held.
  if (cur !== null) {
    const c = compareTwin(cur, tw, base ? base.twins[x.rel] : undefined);
    const words = c.rows.filter((r) => r.state === 'md edit' || r.state === 'clash' || r.state === 'no word');
    if (c.readOnly || words.length) hold = { readOnly: c.readOnly, words };
  }
  return { ...x, tw, cur, hold };
});
const held = plans.filter((p) => p.hold);
// a read-only page of by_variable/md changed by hand (its seal no longer holds): never written over
const viewsHeld = fs.existsSync(VAR_MD_DIR) ? fs.readdirSync(VAR_MD_DIR).filter((f) => f.endsWith('.md')).sort().flatMap((f) => {
  const text = fs.readFileSync(path.join(VAR_MD_DIR, f), 'utf8');
  const edits = viewHandEdits(text);
  return edits ? [{ name: f, text, edits, editIn: viewEditIn(text) }] : [];
}) : [];
if (viewsHeld.length) {
  const say = RESTORE ? console.log : console.error;
  say(`${RESTORE ? '!' : '✗'} ${VIEW_HOLD_HEAD(viewsHeld.length)}`);
  for (const v of viewsHeld) for (const l of viewHoldLines(`by_variable/md/${v.name}`, v.edits, v.editIn)) say(l);
  if (!RESTORE) console.error(`  ${VIEW_WHAT_TO_DO}`);
}
if (held.length) {
  const say = RESTORE ? console.log : console.error;
  say(`${RESTORE ? '!' : '✗'} ${held.length} md ${held.length === 1 ? 'twin holds' : 'twins hold'} a change made by hand that is not in the JSON:`);
  for (const p of held) {
    say(`    by_axis/md/${p.rel}`);
    for (const w of p.hold.words.slice(0, 8)) say(`      line ${w.line}, ${w.key}: the md has "${firstWords(w.md)}"${w.json === undefined ? ', and the JSON holds no word there' : `, the JSON has "${firstWords(w.json)}"`}`);
    if (p.hold.words.length > 8) say(`      and ${p.hold.words.length - 8} more words`);
    for (const l of (p.hold.readOnly || []).slice(0, 8)) say(`      line ${l.line}, a read-only part: ${firstWords(l.text, 100)}`);
    if ((p.hold.readOnly || []).length > 8) say(`      and ${p.hold.readOnly.length - 8} more lines`);
  }
  if (!RESTORE) {
    if (!base) console.error(`  The sync base (${path.relative(path.resolve(STATION, '../../..'), BASE_FILE)}) is missing or not readable, so a word that differs from the JSON cannot be told to be an md edit or a JSON edit. Look at each word above: sync it by hand into the JSON, or run this tool with --restore.`);
    console.error(`  Nothing was written. A word typed in a twin goes into the JSON through the sync: run ${SYNC_CMD} (it runs this tool after). A read-only part changed by hand is never written over: put it back as it was, or run this tool with --restore, which keeps a copy of each held twin under Reading/Database/_archive/md_restored/ and then writes it from the JSON.`);
    process.exit(1);
  }
}
if (viewsHeld.length && !RESTORE) { console.error('  Nothing was written.'); process.exit(1); }
if (RESTORE) {
  // every held file is kept whole before it is written again
  const day = new Date().toISOString().slice(0, 10);
  const keep = (relPath, text) => {
    let dst = path.resolve(STATION, '..', '_archive', 'md_restored', day, relPath);
    for (let i = 2; fs.existsSync(dst); i++) dst = path.resolve(STATION, '..', '_archive', 'md_restored', day, relPath.replace(/\.md$/, ` (${i}).md`));
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.writeFileSync(dst, text, 'utf8');
    console.log(`  kept a copy of ${relPath} at ${path.relative(path.resolve(STATION, '../../..'), dst)}`);
  };
  for (const p of held) keep(`by_axis/md/${p.rel}`, p.cur);
  for (const v of viewsHeld) keep(`by_variable/md/${v.name}`, v.text);
}
fs.rmSync(MD_DIR, { recursive: true, force: true });
let n = 0;
const baseTwins = {};
for (const p of plans) {
  fs.mkdirSync(path.dirname(p.md), { recursive: true });
  fs.writeFileSync(p.md, p.tw.text, 'utf8');
  baseTwins[p.rel] = baseEntryOf(p.tw);
  n++;
}
// the card of each folder (README.md) is copied as before; the map's views of step 4 write the rest
for (const axis of fs.readdirSync(JSON_DIR)) {
  const src = path.join(JSON_DIR, axis);
  if (!fs.statSync(src).isDirectory() || !fs.existsSync(path.join(src, 'README.md'))) continue;
  fs.mkdirSync(path.join(MD_DIR, axis), { recursive: true });
  fs.copyFileSync(path.join(src, 'README.md'), path.join(MD_DIR, axis, 'README.md'));
}
fs.writeFileSync(BASE_FILE, baseText(baseTwins), 'utf8');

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

fs.rmSync(VAR_JSON_DIR, { recursive: true, force: true });
fs.rmSync(VAR_MD_DIR, { recursive: true, force: true });
fs.mkdirSync(VAR_JSON_DIR, { recursive: true });
fs.mkdirSync(VAR_MD_DIR, { recursive: true });

const PIVOT_NOTE = 'GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.';
// the link from a pivot row to the twin where its words are edited
const editIn = (axis, id) => `[\`${axis}/${id}.md\`](../../by_axis/md/${encodeURI(`${axis}/${id}.md`)})`;
let m = 0;
for (const [varName, p] of Object.entries(pivot)) {
  fs.writeFileSync(path.join(VAR_JSON_DIR, `${varName}.json`),
    JSON.stringify({ $variable: varName, generated_note: PIVOT_NOTE, axes: p.axes }, null, 2) + '\n', 'utf8');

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
  fs.writeFileSync(path.join(VAR_MD_DIR, `${varName}.md`), sealView(L.join('\n')), 'utf8');
  m++;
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
fs.writeFileSync(path.join(STATION, 'corpus_review.html'), C.join('\n'), 'utf8');

console.log(`✓ ${n} axis twins in ${MD_DIR}`);
console.log(`✓ ${m} variable pivots (json + md) in ${path.join(STATION, 'by_variable')}`);
console.log(`✓ corpus_review.html (${(order.STEM || []).length} stems) in ${STATION}`);

// ── 4 · the data variable map's views ──────────────────────────────
// Steps 1 and 2 delete and rebuild by_axis/md and by_variable, so the map's
// files there (the axis cards, 00_AXES.md, the by-variable records and the map
// block of each pivot) are written by this same run. Source: Reading/Database/datamap.
await (await import('./datamap/stationViews.mjs')).writeStationViews();
