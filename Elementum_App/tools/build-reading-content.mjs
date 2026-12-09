// ===================================================================
// ELEMENTUM · build-reading-content — the one content file, built from the station
// ===================================================================
// Owner Q33 (7 December 2026): the station JSON and md files stay the classified
// database where words are written and polished. One content file is built from
// them by this tool, holds only the words the station holds today, and is what
// the web app (and later the iOS and Android apps) reads, through one loader
// (src/content/readingContentLoader.js). Never edit the file by hand: edit the
// station, then run this tool.
//
// What it reads: the data variable map (Reading/Database/datamap) and the station
// (Reading/Database/templates/by_axis/json). For every text variable it builds the
// map's slots from the map and the station of today (tools/datamap/templates.mjs,
// the code that writes the placeholder templates) and follows every slot that
// points at the station. A planned variable is left out whole, whatever the station
// holds for it (B32, the director's ruling of 9 December 2026): the file holds the
// words the app shows, and a planned variable's words stay in the station and its md
// twin until its status in the map becomes live, the act of whoever builds its screen.
// What else it leaves out: __ore, provenance and every field
// around candidates, the marked slots of __to_write, drafts typed in a placeholder
// template, words held only in code, numbers, icons and pictures.
//
// The file: src/content/reading-content.json
//   { about, format, counts, digest, variables: { <id>: { <sign>: { <member>: { <form>: { <alternate>: words } } } } } },
//     out_of_reach: { <id>: [[sign, member, form, alternate], ...] } }
//   out_of_reach: the units whose slot the map marks out of reach (a cell the axis does not list, or a cell the map
//   names under written_unreachable_cells). They stay in the file, as the app ships them today, and are marked here
//   in one place, so a reader of the file tells them from the units a reader reaches.
//   sign: the year sign a line is written for when the variable is written again for each sign (per), else '-'
//   (B29: the sign is a step of its own, never joined into the member). member: the slot's member. form and
//   alternate: the slot's form, split at an alternate of the variable ('-' where none). An item of a list is
//   spelled in the form by its number (1.phrase). The map gives every slot a member and a cell of its own
//   (B29). Should a slot ever lack one, the tool still keeps the unit (member '-', or the slot's name as its
//   form), names it, and ends with exit 1, in --check too, so the address stays clean. Keys sorted at every level. Design: work/19/DESIGN.md, work/20/.
//
// A rebuild never drops a unit the file on disk holds (the B32 check, should fix 2). A unit leaves when its key is
// taken out of the station, when the map's address of its cell changes, or when its variable is set to planned,
// which can be a slip of one word in variables.json. So the run stops, writes nothing, and names each variable and
// how many of its units would go, unless the run names the variable: --drop "<variable id>" (repeatable). A unit
// whose words changed, and a unit added, need no flag: an edit of a station word, or a word replaced through the md
// sync (the old word goes to __ore, which is never in the file), leaves every address where it was.
//
// The early slice (B26 L0): src/content/reading-content.eager.json holds the variables of EAGER (below), in the same
// shape, for the screens that load first and must not wait on the whole file (src/content/readingContentEager.js).
// Written by this tool from the same build, checked by the same --check, which also proves its words equal to the
// whole file's. The size guard: --check warns when the whole file, compact as the app bundles it, passes 1.8 MB
// (work/21/PLAN.md section 4: then split tpl_year into a file of its own).
//
//   node tools/build-reading-content.mjs                        write the file and the early slice
//   node tools/build-reading-content.mjs --check                write nothing, exit 1 and name each unit that drifts
//   node tools/build-reading-content.mjs --drop "<variable id>" write the file, and let the units of that variable
//                                                               that the station no longer gives leave it
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadMap, MapError, TEXT_TYPES } from './datamap/load.mjs';
import { buildTemplates } from './datamap/templates.mjs';
import { lockDrift, driftLine, DRIFT_HEAD } from './datamap/lockBase.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(APP, '..');
export const CONTENT_FILE = 'Elementum_App/src/content/reading-content.json';
const OUT = path.join(ROOT, CONTENT_FILE);
export const EAGER_FILE = 'Elementum_App/src/content/reading-content.eager.json';
const EAGER_OUT = path.join(ROOT, EAGER_FILE);
// the variables the screens that load first read: the ten archetype names (Welcome, UpgradeModal, DayMasterChangeNote), and the
// compatibility result's words (src/content/compatContent.js, which the engine imports and the engine loads with the first screens)
export const EAGER = ['STEM.archetype_name', 'tpl_compat · pairs', 'tpl_compat · teaser'];
const SIZE_GUARD = 1.8e6;
const FORMAT = 'elementum.reading-content/3';
const ABOUT = 'GENERATED by Elementum_App/tools/build-reading-content.mjs from the station (Reading/Database/templates/by_axis/json) through the data variable map. Never edit by hand: edit the station, then run the tool. npm run check fails when this file and the station differ. Read it through src/content/readingContentLoader.js.';
const NONE = '-';
const FORBIDDEN = new Set(['__ore', '__to_write', '$provenance', 'provenance']);

class ContentError extends Error {}

// `candidates.units["ENERGY action · day.even.a"]` or `candidates.gifts[0].phrase` -> the steps
function stepsOf(key) {
  if (!/^candidates(?=$|[.[])/.test(key)) throw new ContentError(`a pointer that does not start at candidates: ${key}`);
  return [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)]
    .map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
}
// every key sorted, at every level
const sorted = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sorted(o[k])])) : o);

export function buildContent({ root = ROOT } = {}) {
  const map = loadMap();
  const { files } = buildTemplates(map, { root });
  const docs = new Map();
  const doc = (file) => {
    if (!docs.has(file)) {
      try { docs.set(file, JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))); } catch (e) { throw new ContentError(`${file} is not a JSON file the tool can read: ${e.message}`); }
    }
    return docs.get(file);
  };
  const variables = {};
  const stats = { units: 0, no_member: [], by_slot_name: [], out_of_reach: 0, planned_left_out: 0 };
  const outOfReach = {};
  const planned = new Set(map.variables.filter((v) => v.status === 'planned').map((v) => v.id));
  for (const f of files) {
    if (!TEXT_TYPES.includes(f.type)) continue;
    // A planned variable stays out of the file whatever the station holds for it (B32, ruled 9 December 2026): the
    // owner writes its lines in the md twin, one at a time, and no screen draws it. Its words come in when its record
    // in variables.json is made live, the act of whoever builds its screen. Partial and dormant variables stay in.
    if (planned.has(f.variable)) { stats.planned_left_out += (JSON.parse(f.content).slots || []).filter((s) => s.state === 'pointer' && s.at && s.at.kind === 'station').length; continue; }
    const t = JSON.parse(f.content);
    const alts = (t.alternates && t.alternates.names) || [];
    const rows = [];
    for (const s of t.slots || []) {
      if (s.state !== 'pointer' || !s.at || s.at.kind !== 'station') continue;
      const steps = stepsOf(s.at.key);
      if (steps.some((x) => FORBIDDEN.has(x))) throw new ContentError(`${f.variable}: the slot "${s.slot}" points into ${s.at.key}, which is not a place of current words`);
      let at = doc(s.at.file).candidates;
      for (const x of steps) at = at == null ? at : at[x];
      if (typeof at !== 'string' || !at.trim()) throw new ContentError(`${f.variable}: the slot "${s.slot}" points at ${s.at.file} ${s.at.key}, which holds no words`);
      let form = s.form ?? NONE;
      let alt = NONE;
      for (const a of alts) {
        if (form === a) { form = NONE; alt = a; } else if (form.endsWith(`.${a}`)) { form = form.slice(0, -a.length - 1); alt = a; }
      }
      if (s.member == null) stats.no_member.push(`${f.variable} > ${s.slot}`);
      rows.push({ slot: s.slot, sign: s.year_sign || NONE, member: s.member ?? NONE, form, alt, words: at, off: Boolean(s.out_of_reach) });
    }
    if (!rows.length) continue;
    const seen = new Map();
    const cellOf = (r) => JSON.stringify([r.sign, r.member, r.form, r.alt]);
    for (const r of rows) seen.set(cellOf(r), (seen.get(cellOf(r)) || 0) + 1);
    const v = (variables[f.variable] = {});
    for (const r of rows) {
      if (seen.get(cellOf(r)) > 1) { r.form = r.slot; stats.by_slot_name.push(`${f.variable} > ${r.slot}`); }
      const cell = (((v[r.sign] ||= {})[r.member] ||= {})[r.form] ||= {});
      if (r.alt in cell) throw new ContentError(`${f.variable}: two slots give ${r.sign} > ${r.member} > ${r.form} > ${r.alt}`);
      cell[r.alt] = r.words;
      stats.units++;
      if (r.off) { (outOfReach[f.variable] ||= []).push([r.sign, r.member, r.form, r.alt]); stats.out_of_reach++; }
    }
  }
  const body = sorted(variables);
  const digest = 'sha256:' + crypto.createHash('sha256').update(JSON.stringify(body)).digest('hex');
  const off = Object.fromEntries(Object.keys(outOfReach).sort().map((id) => [id, outOfReach[id].sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1))]));
  const content = { about: ABOUT, format: FORMAT, counts: { variables: Object.keys(body).length, units: stats.units, out_of_reach: stats.out_of_reach }, digest, variables: body, out_of_reach: off };
  return { content, text: JSON.stringify(content, null, 1) + '\n', stats, drift: lockDrift(map, files, root), planned, known: new Set(map.variables.map((v) => v.id)) };
}

// the early slice: the variables of EAGER, in the shape of the whole file
export function eagerOf(content) {
  const pick = (o) => Object.fromEntries(EAGER.filter((id) => o && id in o).map((id) => [id, o[id]]));
  const variables = pick(content.variables);
  const missing = EAGER.filter((id) => !(id in variables));
  if (missing.length) throw new ContentError(`the early slice names ${missing.join(', ')}, which the content file does not hold`);
  const units = [...unitsOf(variables)].length;
  const off = pick(content.out_of_reach);
  const eager = { about: ABOUT.replace('Read it through src/content/readingContentLoader.js.', `The early slice of ${CONTENT_FILE} (the variables of EAGER in the tool), read through src/content/readingContentEager.js by the screens that load first.`), format: content.format, counts: { variables: Object.keys(variables).length, units, out_of_reach: Object.values(off).reduce((n, l) => n + l.length, 0) }, digest: 'sha256:' + crypto.createHash('sha256').update(JSON.stringify(variables)).digest('hex'), variables, out_of_reach: off };
  return { eager, text: JSON.stringify(eager, null, 1) + '\n' };
}

// every unit of the file as [address, words]
function* unitsOf(variables) {
  for (const [id, signs] of Object.entries(variables || {})) for (const [g, members] of Object.entries(signs || {})) for (const [m, forms] of Object.entries(members || {})) for (const [f, alts] of Object.entries(forms || {})) for (const [a, w] of Object.entries(alts || {})) yield [`${id} > ${g === NONE ? '' : `sign ${g} > `}${m} > ${f} > ${a}`, w];
}
export function driftOf(diskText, want) {
  let disk;
  try { disk = JSON.parse(diskText); } catch { return { broken: true, lines: [] }; }
  const have = new Map(unitsOf(disk.variables));
  const lines = [];
  for (const [k, w] of unitsOf(want.variables)) {
    if (!have.has(k)) lines.push(`  in the station, not in the file: ${k}: ${JSON.stringify(w.slice(0, 60))}`);
    else if (have.get(k) !== w) {
      // the words around the first place they differ
      const old = String(have.get(k)); let i = 0; while (i < old.length && old[i] === w[i]) i++;
      const at = (s) => `${i > 30 ? '…' : ''}${s.slice(Math.max(0, i - 30), i + 30)}`;
      lines.push(`  the file and the station differ: ${k}: the file ${JSON.stringify(at(old))}, the station ${JSON.stringify(at(w))}`);
    }
    have.delete(k);
  }
  for (const [k, w] of have) lines.push(`  in the file, not in the station: ${k}: the file has ${JSON.stringify(String(w).slice(0, 60))}`);
  // the units marked out of reach
  const offOf = (o) => new Set(Object.entries(o || {}).flatMap(([id, l]) => (l || []).map((a) => `${id} > ${a.join(' > ')}`)))
  const was = offOf(disk.out_of_reach); const now = offOf(want.out_of_reach)
  for (const k of now) if (!was.has(k)) lines.push(`  out of reach in the map, not marked in the file: ${k}`)
  for (const k of was) if (!now.has(k)) lines.push(`  marked out of reach in the file, not in the map: ${k}`)
  return { broken: false, lines };
}

// The units the file on disk holds that the build of today does not give: Map(variable id -> [address]).
export function droppedOf(diskVariables, wantVariables) {
  const want = new Set([...unitsOf(wantVariables)].map(([k]) => k));
  const out = new Map();
  for (const [id, signs] of Object.entries(diskVariables || {})) {
    for (const [k] of unitsOf({ [id]: signs })) if (!want.has(k)) (out.get(id) || out.set(id, []).get(id)).push(k);
  }
  return out;
}
const unitCount = (v) => [...unitsOf({ x: v })].length;
// why the units of a variable would go, in words
const dropWhy = (id, built) => (built.planned.has(id) ? 'its status in the map is planned, and a planned variable stays out of the file. If that is a slip, set its status back in Reading/Database/datamap/variables.json'
  : !built.known.has(id) ? 'the map holds no variable of this id any more'
    : 'the station gives no line at these addresses today: a key was taken out or renamed, or the map names the cell another way');

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  let built;
  try { built = buildContent(); } catch (e) {
    if (e instanceof ContentError || e instanceof MapError) { console.log(`✗ build-reading-content: ${e.message}`); process.exit(1); }
    throw e;
  }
  const { content, text, stats, drift } = built;
  // a locked word (B26: the app still shows it from code) that is not as it was moved: the file is not written, so it
  // keeps the words the app shows, and --check fails. Each word is named with its code file.
  if (drift.length) {
    console.log(DRIFT_HEAD(drift.length));
    for (const d of drift) console.log(driftLine(d));
    console.log(`  ${CONTENT_FILE} was not ${process.argv.includes('--check') ? 'checked further' : 'written'}.`);
    process.exit(1);
  }
  let early;
  try { early = eagerOf(content); } catch (e) { console.log(`✗ build-reading-content: ${e.message}`); process.exit(1); }
  const compact = Buffer.byteLength(JSON.stringify(content));
  const say = `${content.counts.units} units of ${content.counts.variables} variables, ${(Buffer.byteLength(text) / 1e6).toFixed(2)} MB, ${(compact / 1e6).toFixed(2)} MB compact; early slice ${early.eager.counts.units} units, ${(Buffer.byteLength(early.text) / 1e3).toFixed(1)} KB${stats.planned_left_out ? `, ${stats.planned_left_out} written ${stats.planned_left_out === 1 ? 'line' : 'lines'} of planned variables left out` : ''}`;
  if (compact > SIZE_GUARD) console.log(`⚠ the content file is ${(compact / 1e6).toFixed(2)} MB compact, past the guard of ${SIZE_GUARD / 1e6} MB: split tpl_year into a file of its own (work/21/PLAN.md section 4)`);
  // a unit the map gives no member, or no cell of its own: the address is no longer clean. The unit is kept in the
  // file, every such unit is named, and the run and --check end with exit 1 (B29: the address stays clean).
  let unclean = 0;
  for (const [what, list] of [['with no member in the map', stats.no_member], ['on a cell another unit shares (addressed by its slot name)', stats.by_slot_name]]) {
    if (!list.length) continue;
    unclean += list.length;
    console.log(`✗ ${list.length} ${list.length === 1 ? 'unit' : 'units'} ${what}. Give the slot a member or a form of its own in the map (tools/datamap/templates.mjs, axes.json aliases):`);
    for (const x of list.slice(0, 40)) console.log(`    ${x}`);
    if (list.length > 40) console.log(`    and ${list.length - 40} more`);
  }
  if (process.argv.includes('--check')) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : null;
    // the early slice: current, and every word of it the whole file's
    const curEarly = fs.existsSync(EAGER_OUT) ? fs.readFileSync(EAGER_OUT, 'utf8') : null;
    let earlyBad = curEarly === early.text ? null : curEarly === null ? `${EAGER_FILE} is missing` : `${EAGER_FILE} is not the slice the station gives today`;
    if (!earlyBad && cur !== null) {
      try { const whole = JSON.parse(cur).variables || {}; const part = JSON.parse(curEarly).variables || {}; for (const id of Object.keys(part)) if (JSON.stringify(part[id]) !== JSON.stringify(whole[id])) earlyBad = `${EAGER_FILE} and ${CONTENT_FILE} differ on ${id}`; } catch { earlyBad = 'a content file is not JSON'; }
    }
    if (earlyBad) { console.log(`✗ ${earlyBad}. Never edit it by hand: run node tools/build-reading-content.mjs`); process.exit(1); }
    if (cur === text) { console.log(`reading-content.json and its early slice are current (${say}).`); process.exit(unclean ? 1 : 0); }
    if (cur === null) { console.log(`✗ ${CONTENT_FILE} is missing: run node tools/build-reading-content.mjs`); process.exit(1); }
    const d = driftOf(cur, content);
    console.log(`✗ ${CONTENT_FILE} is not what the station gives today${d.broken ? ' (the file is not JSON)' : `: ${d.lines.length} ${d.lines.length === 1 ? 'unit drifts' : 'units drift'}`}. Never edit it by hand: run node tools/build-reading-content.mjs`);
    for (const l of d.lines.slice(0, 60)) console.log(l);
    if (d.lines.length > 60) console.log(`  and ${d.lines.length - 60} more`);
    if (!d.broken && !d.lines.length) console.log('  every unit agrees: the header, the order of keys or the layout differs');
    // the units a rebuild would drop: it stops on them unless the run names each variable
    let gone = new Map();
    try { gone = droppedOf(JSON.parse(cur).variables, content.variables); } catch { /* not JSON: said above */ }
    if (gone.size) {
      const n = [...gone.values()].reduce((a, l) => a + l.length, 0);
      console.log(`  ${n} ${n === 1 ? 'unit' : 'units'} of ${gone.size} ${gone.size === 1 ? 'variable' : 'variables'} would leave the file. A rebuild stops on ${n === 1 ? 'it' : 'them'}, and writes nothing, unless the run names each variable with --drop:`);
      for (const [id, l] of gone) console.log(`    ${id}: ${l.length} ${l.length === 1 ? 'unit' : 'units'}. ${dropWhy(id, built)}.`);
    }
    process.exit(1);
  }
  // A rebuild never drops a unit the file on disk holds, unless the run names its variable with --drop.
  const argv = process.argv.slice(2);
  const drop = new Set();
  for (let i = argv.indexOf('--drop'); i >= 0; i = argv.indexOf('--drop', i + 1)) {
    if (!argv[i + 1] || argv[i + 1].startsWith('--')) { console.log('✗ --drop takes the id of a variable, as the content file spells it: --drop "tpl_year · world"'); process.exit(1); }
    drop.add(argv[i + 1]);
  }
  let disk = null;
  if (fs.existsSync(OUT)) { try { disk = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { disk = null; } }
  const gone = disk ? droppedOf(disk.variables, content.variables) : new Map();
  const stopped = [...gone].filter(([id]) => !drop.has(id));
  if (stopped.length) {
    const n = stopped.reduce((a, [, l]) => a + l.length, 0);
    console.log(`✗ build-reading-content: this rebuild would drop ${n} ${n === 1 ? 'unit' : 'units'} of ${stopped.length} ${stopped.length === 1 ? 'variable' : 'variables'} that ${CONTENT_FILE} holds today. Nothing was written.`);
    for (const [id, l] of stopped) {
      const all = unitCount(disk.variables[id]);
      console.log(`  ${id}: ${l.length} of its ${all} ${all === 1 ? 'unit' : 'units'} would go${l.length === all ? ' (the whole variable)' : ''}. Why: ${dropWhy(id, built)}.`);
      for (const k of l.slice(0, 3)) console.log(`      ${k}`);
      if (l.length > 3) console.log(`      and ${l.length - 3} more`);
    }
    console.log(`  A unit leaves the file only when the run names its variable. If ${n === 1 ? 'this unit is' : 'these units are'} meant to go, run: node tools/build-reading-content.mjs ${stopped.map(([id]) => `--drop ${JSON.stringify(id)}`).join(' ')}`);
    process.exit(1);
  }
  for (const id of drop) {
    const l = gone.get(id);
    console.log(l ? `dropped ${l.length} ${l.length === 1 ? 'unit' : 'units'} of ${id}, named with --drop. Why ${l.length === 1 ? 'it' : 'they'} left: ${dropWhy(id, built)}.` : `! --drop ${JSON.stringify(id)}: no unit of this variable leaves the file in this run, nothing dropped.`);
  }
  fs.writeFileSync(OUT, text);
  fs.writeFileSync(EAGER_OUT, early.text);
  console.log(`wrote ${CONTENT_FILE} and ${EAGER_FILE} (${say}; ${stats.no_member.length} units with no member, ${stats.by_slot_name.length} addressed by their slot name)`);
  process.exit(unclean ? 1 : 0);
}
