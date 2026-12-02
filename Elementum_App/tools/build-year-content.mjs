// ===================================================================
// ELEMENTUM · build-year-content — the year reading's units, station first
// ===================================================================
// REA_20 (owner rulings 2026-12-02). Sealed writers → the gated handoff
// folder → the station → src/content/year.js.
//   node tools/build-year-content.mjs --gate <file.json>   check one writer file against the voice law of REA_20 §6
//   node tools/build-year-content.mjs --adopt              gate every batch file and adopt its units into the station
//       (Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json). A unit already in the station with
//       different text moves to __ore first. Nothing is deleted.
//   node tools/build-year-content.mjs                      transcribe the station into src/content/year.js
//   node tools/build-year-content.mjs --check              exit 1 if year.js is stale or a station unit fails the gate
// The station is the editing surface: later edits go there, then transcribe.
// ===================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.resolve(APP, '../ComparativeAnalysis/Handoffs/2026-12-02-year-reading/batch');
const STATION = path.resolve(APP, '../Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json');
const OUT = path.join(APP, 'src/content/year.js');
const sortObj = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));

// ── the gate (REA_20 §6) ────────────────────────────────────────────
const BANNED = ['fate', 'fated', 'destiny', 'destined', 'lucky', 'luck', 'unlucky', 'fortune', 'fortunate', 'verdict', 'journey', 'navigate', 'landscape', 'tapestry', 'unlock', 'resonate', 'resonates', 'vibrant', 'realm', 'profound', 'pivotal', 'crucial', 'universe', 'cosmic', 'manifest', 'vibration', 'zodiac', 'chart', 'element', 'elements', 'bazi', 'stem', 'branch', 'clash', 'delve', 'testament', 'robust', 'seamless', 'foster', 'elevate', 'room', 'rooms'];
const HEDGES = ['may', 'might', 'could', 'perhaps', 'maybe', 'likely', 'probably', 'possibly', 'seems', 'seem'];
const NATURES = ['wood', 'earth', 'metal', 'water'];
const words = (t) => t.replace(/\{[a-z]+\}/g, 'x').split(/\s+/).filter(Boolean);
// [family, min words, max words]
const BUDGET = { title: [1, 7], worldname: [1, 3], hexname: [1, 4], mantra: [3, 12], closing: [4, 14], tease: [15, 60], lunar: [8, 30], feel: [50, 85], makeup: [50, 85], animal: [50, 85], land: [45, 90], star: [35, 90], seasons: [50, 85], react: [45, 95], domain: [40, 90], turn: [20, 60], meet: [40, 95], world: [30, 95], hex: [35, 90], open: [25, 70] };
export function gateUnit(key, text) {
  const out = []; const fam = key.replace(/^lived\./, '').split('.')[0]; const b = BUDGET[fam]; // a "lived." unit is the same family in the past tense
  if (!b) out.push(`unknown family "${fam}"`);
  if (typeof text !== 'string' || !text.trim()) return [...out, 'empty'];
  const n = words(text).length; if (b && (n < b[0] || n > b[1])) out.push(`${n} words, budget ${b[0]} to ${b[1]}`);
  if (/[—–;:()!?*_]/.test(text)) out.push('banned punctuation (dash, semicolon, colon, bracket, ! ? * _)');
  if (/[㐀-鿿]/.test(text)) out.push('Chinese in speech');
  // the year's own name (Wood Snake, Fire Horse) is never a nature word
  const low = ` ${text.replace(/(Fire|Wood|Earth|Metal|Water) (Rat|Ox|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig)/g, 'Year').toLowerCase().replace(/[^a-z{}' ]+/g, ' ')} `;
  if (fam === 'hex') for (const w of ['hexagram', 'trigram', 'yin', 'yang', 'omen', 'misfortune']) if (low.includes(` ${w} `)) out.push(`banned word "${w}"`);
  if (fam === 'hex' && /\b(this|your|the (top|bottom|first|second|third|fourth|fifth|sixth)) line\b/i.test(text)) out.push('describes the figure');
  for (const w of BANNED) if (low.includes(` ${w} `)) out.push(`banned word "${w}"`);
  for (const w of HEDGES) if (low.includes(` ${w} `)) out.push(`hedge "${w}"`);
  if (/\btends? to\b/i.test(text)) out.push('hedge "tends to"');
  if (['react', 'domain', 'land', 'star', 'turn', 'meet'].includes(fam) && low.includes(' fire ')) out.push('nature word "fire" in a unit used every year');
  if (fam !== 'makeup' && fam !== 'world' && fam !== 'hex' && fam !== 'hexname') for (const w of NATURES) if (low.includes(` ${w} `)) out.push(`nature word "${w}" outside a slot`);
  if (/\bnot\b[^.]{0,60}\bbut\b/i.test(text)) out.push('"not X but Y"');
  const slots = text.match(/\{[a-z]+\}/g) || []; const ok = fam === 'makeup' ? ['{dm}', '{top}'] : fam === 'lunar' ? ['{name}', '{start}', '{lny}'] : fam === 'turn' ? [] : [];
  for (const s of slots) if (!ok.includes(s)) out.push(`slot ${s} is not allowed in ${fam}`);
  if (fam === 'feel' && !/(Fire|Wood|Earth|Metal|Water) (Rat|Ox|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig)/.test(text)) out.push('the year is not named');
  if (fam === 'animal' && !/[Tt]he (Rat|Ox|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig)/.test(text)) out.push('the animal is not named');
  return out;
}
function gateSet(units, label) {
  let bad = 0; const first = new Map(); const last = new Map();
  for (const [k, t] of Object.entries(units)) {
    const problems = gateUnit(k, t);
    // teasers and the lunar line are the same formula each year by design
    if (words(String(t)).length > 20 && !/^(lived\.)?(tease|lunar)\./.test(k)) { const s = String(t).split(/(?<=\.)\s+/); for (const [m, x] of [[first, s[0]], [last, s[s.length - 1]]]) { if (m.has(x)) problems.push(`shares a sentence with ${m.get(x)}`); else m.set(x, k); } }
    if (problems.length) { bad++; console.log(`✗ ${k}: ${problems.join(' · ')}`); }
  }
  console.log(`${bad ? '✗' : '✓'} ${label}: ${Object.keys(units).length} units, ${bad} failing`);
  return bad;
}

const arg = process.argv.slice(2);
if (arg[0] === '--gate') { process.exit(gateSet(JSON.parse(fs.readFileSync(arg[1], 'utf8')), path.basename(arg[1])) ? 1 : 0); }

const blank = () => ({
  $archetype: 'tpl_year', axis: 'TEMPLATED', key: 'tpl_year', canonical_name: null,
  construct: 'The year reading (REA_20). Keys: title.<family>[.<pillar or id>] (the subtitle of a paragraph) · mantra|feel|makeup|seasons.<pillar>.<function>.<state or sign> · animal.<pillar>.<kind>.<gate>|none · closing.<pillar>.<sign> · react.<name>.<strong|weak> · domain.… · turn.… · meet.… · world.<pillar>.<part> · hex.<number>[.<line>] · tease.<tier> · lunar. {dm} and {top} (makeup) and {name}, {start}, {lny} (lunar) are filled by the engine.',
  candidate_note: 'Station first: edit here, then transcribe (node tools/build-year-content.mjs). Replaced text goes to __ore.',
  sources: ['Reading/Documents/REA_20_The_Year_Reading.md', 'ComparativeAnalysis/Handoffs/2026-12-02-year-reading/ (the rulings in the owner\'s words, the approved sample, the batch files)'],
  status_note: 'DEV 2026-12-02 · the year reading, dev site only, behind the design pass switch (owner REL1)',
  budget: 'per family: the gate in tools/build-year-content.mjs',
  provenance: {}, candidates: { units: {} }, __ore: {},
});
const readStation = () => (fs.existsSync(STATION) ? JSON.parse(fs.readFileSync(STATION, 'utf8')) : blank());

if (arg[0] === '--adopt') {
  const st = readStation(); const files = fs.readdirSync(DIR).filter((f) => /\.json$/.test(f)).sort(); let bad = 0; let n = 0;
  for (const f of files) {
    const file = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); bad += gateSet(file.units, f);
    for (const [k, t] of Object.entries(file.units)) {
      const old = st.candidates.units[k]; if (old === t) continue;
      if (old != null) { const ore = `replaced_${file.date}_${f.replace(/\.json$/, '')}`; (st.__ore[ore] ||= {})[k] = old; }
      st.candidates.units[k] = t; st.provenance[k] = file.provenance; n++;
    }
  }
  if (bad) { console.log('nothing adopted: fix the failing units first'); process.exit(1); }
  st.provenance = sortObj(st.provenance); st.candidates.units = sortObj(st.candidates.units);
  fs.writeFileSync(STATION, JSON.stringify(st, null, 2) + '\n'); console.log(`adopted ${n} new or changed units into the station from ${files.join(', ')}`); process.exit(0);
}

const units = sortObj(readStation().candidates.units || {});
const body = `// GENERATED by tools/build-year-content.mjs from the station (TEMPLATED/tpl_year.json) — do not edit.\n// The year reading's words (REA_20). Edit the station, then transcribe.\nexport const YEAR_UNITS = {\n${Object.keys(units).map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(units[k])},`).join('\n')}\n};\n`;
if (arg[0] === '--check') {
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== body) { console.log('year.js is stale: run node tools/build-year-content.mjs'); process.exit(1); }
  if (gateSet(units, 'the station')) process.exit(1);
  console.log(`year.js is current (${Object.keys(units).length} units).`); process.exit(0);
}
fs.writeFileSync(OUT, body); console.log(`transcribed ${Object.keys(units).length} units from the station into src/content/year.js`);
