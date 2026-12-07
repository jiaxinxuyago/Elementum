// ===================================================================
// ELEMENTUM · station view generator (axis twins + by_variable pivot)
// ===================================================================
// The axis station's SOURCE OF TRUTH is templates/by_axis/json/<AXIS>/.
// This tool renders every GENERATED view of it:
//   1. templates/by_axis/md/<AXIS>/*.md — review-grade twin per JSON.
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
// Views are GENERATED — never hand-edit; edit the by_axis JSON (or
// request the change) and re-run:
//   node tools/build-template-twins.mjs
// Spec: REA_05 §1–§3.
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATION = path.resolve(__dirname, '../../Reading/Database/templates');
const JSON_DIR = path.join(STATION, 'by_axis', 'json');
const MD_DIR = path.join(STATION, 'by_axis', 'md');
const VAR_JSON_DIR = path.join(STATION, 'by_variable', 'json');
const VAR_MD_DIR = path.join(STATION, 'by_variable', 'md');

const GENERATED_BANNER = '> **GENERATED from the by_axis JSON — do not hand-edit.** Edit the JSON (or request the change), then re-run `node tools/build-template-twins.mjs`.';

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
// The twin of one station JSON file. `axis` is the name of the folder that holds it.
function twinOf(t, axis) {
    const L = [];
    L.push(`# ${t.key || t.$archetype}${t.canonical_name ? ` — ${t.canonical_name}` : ''}  ·  ${axis} archetype`);
    L.push('');
    L.push(GENERATED_BANNER);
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
    if (Object.keys(vars).length) {
      L.push('## Candidate variables');
      L.push('');
      L.push('| Variable | Value |');
      L.push('|---|---|');
      for (const [k, v] of flat(vars)) L.push(`| \`${esc(k)}\` | ${cell(v) ?? esc(JSON.stringify(v))} |`);
      L.push('');
    } else if (!__ore) {
      L.push('*(no candidates — empty placeholder; construct TBD)*');
      L.push('');
    }
    if (__ore) {
      L.push('## Ore (legacy corpus — mining material, fate pending rulings)');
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
      L.push(`## To write (${open} empty marked ${open === 1 ? 'slot' : 'slots'}${toWrite.slots.length > open ? `, ${toWrite.slots.length - open} marked unreachable` : ''}, never shown to a reader)`);
      L.push('');
      if (toWrite.note) { L.push(esc(toWrite.note)); L.push(''); }
      L.push('| Slot | Variable | Member | State | Value | Why |');
      L.push('|---|---|---|---|---|---|');
      for (const x of toWrite.slots) L.push(`| \`${esc(x.slot)}\` | ${esc(x.variable ?? '')} | ${esc([x.year_sign, x.member].filter(Boolean).join(' '))} | ${esc(x.state ?? '')} | ${cell(x.value) ?? esc(JSON.stringify(x.value))} | ${esc(x.why ?? '')} |`);
      L.push('');
    }
    return L.join('\n');
}
fs.rmSync(MD_DIR, { recursive: true, force: true });
let n = 0;
for (const axis of fs.readdirSync(JSON_DIR)) {
  const src = path.join(JSON_DIR, axis);
  if (!fs.statSync(src).isDirectory()) continue;
  const dst = path.join(MD_DIR, axis);
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    if (f === 'README.md') { fs.copyFileSync(path.join(src, f), path.join(dst, f)); continue; }
    // a placeholder template of the data variable map is not a station file: it has no twin (tools/datamap/templates.mjs)
    if (!f.endsWith('.json') || f.endsWith('.template.json')) continue;
    fs.writeFileSync(path.join(dst, f.replace('.json', '.md')), twinOf(JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')), axis), 'utf8');
    n++;
  }
}
// A station file that lives beside its card in a 00_ folder (owner Q34, 7 December 2026: 00_NAMED/<AXIS>/,
// 00_NEW_AXES/<tier>/<AXIS>/) gets its twin at the same place under by_axis/md. The cards (README.md, written by
// the map's views in step 4) and the placeholder templates are left alone.
const walk00 = (rel) => {
  for (const e of fs.readdirSync(path.join(JSON_DIR, rel), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const child = `${rel}/${e.name}`;
    if (e.isDirectory()) { walk00(child); continue; }
    if (rel.split('/').length < 2 || !e.name.endsWith('.json') || e.name.endsWith('.template.json')) continue;
    const dst = path.join(MD_DIR, rel);
    fs.mkdirSync(dst, { recursive: true });
    fs.writeFileSync(path.join(dst, e.name.replace(/\.json$/, '.md')), twinOf(JSON.parse(fs.readFileSync(path.join(JSON_DIR, child), 'utf8')), path.basename(rel)), 'utf8');
    n++;
  }
};
for (const d of fs.readdirSync(JSON_DIR)) if (d.startsWith('00_') && fs.statSync(path.join(JSON_DIR, d)).isDirectory()) walk00(d);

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

const PIVOT_NOTE = 'GENERATED comparative pivot of the by_axis station (registry fields only; __ore and TEMPLATED excluded). Truth = by_axis/json — edit there, then re-run node tools/build-template-twins.mjs.';
let m = 0;
for (const [varName, p] of Object.entries(pivot)) {
  fs.writeFileSync(path.join(VAR_JSON_DIR, `${varName}.json`),
    JSON.stringify({ $variable: varName, generated_note: PIVOT_NOTE, axes: p.axes }, null, 2) + '\n', 'utf8');

  const L = [];
  const axesNames = Object.keys(p.axes);
  L.push(`# \`${varName}\`  ·  by-variable comparison`);
  L.push('');
  L.push(GENERATED_BANNER);
  L.push('>');
  L.push(`> ${PIVOT_NOTE}`);
  L.push('');
  for (const axis of axesNames) {
    const variants = p.axes[axis];
    L.push(`## ${axis} (×${variants.length})`);
    L.push('');
    const simple = variants.every((v) => cell(v.value) !== null);
    if (simple) {
      L.push('| Archetype | Key | Value |');
      L.push('|---|---|---|');
      for (const v of variants) L.push(`| **${esc(v.canonical_name || v.id)}** | ${esc(v.key ?? v.id)} | ${cell(v.value)} |`);
      L.push('');
    } else {
      for (const v of variants) {
        L.push(`### ${esc(v.canonical_name || v.id)} · ${esc(v.key ?? v.id)}`);
        L.push('');
        L.push('| Field | Value |');
        L.push('|---|---|');
        const rows = (v.value && typeof v.value === 'object') ? flat(v.value) : [['value', v.value]];
        for (const [k, val] of rows) L.push(`| \`${esc(k)}\` | ${cell(val) ?? esc(JSON.stringify(val))} |`);
        L.push('');
      }
    }
  }
  fs.writeFileSync(path.join(VAR_MD_DIR, `${varName}.md`), L.join('\n'), 'utf8');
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
