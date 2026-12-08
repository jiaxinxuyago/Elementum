// ===================================================================
// ELEMENTUM · build-almanac-content — Your Almanac's units, station first
// ===================================================================
// The pipeline (as the other sections): sealed writers → the gated handoff
// folder → the station → src/content → the export check.
//   node tools/build-almanac-content.mjs --adopt   gate every handoff file
//       (template.json, out-N.json) and adopt the units, with provenance,
//       into the station: Reading/Database/templates/by_axis/json/
//       TEMPLATED/tpl_almanac.json
//   node tools/build-almanac-content.mjs           transcribe the station
//       into src/content/almanac.js and the push worker's copy
//   node tools/build-almanac-content.mjs --check   exit 1 if almanac.js is stale
// The station is the editing surface: later edits go there, then transcribe.
// No mode of this tool loses words (B26 S4, 8 December 2026, as S2 did for the chapters tool). --adopt owns
// candidates.units, the top-level provenance of each unit and candidates.__ore.retired. Every other key of the
// station (the keys beside units, such as condition_head, ahead or lock_whole_year, which hold words the app built in
// code, the top-level __ore and __to_write, $provenance, and the header of a station that exists) is written back as
// it was. A unit the handoff replaces or leaves out goes to candidates.__ore.retired with its provenance and a reason,
// never deleted. If a key it does not own would change, the tool writes nothing, names the keys and stops.
// ===================================================================
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.resolve(APP, '../ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template');
const STATION = path.resolve(APP, '../Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json');
const OUT = path.join(APP, 'src/content/almanac.js');
const sortObj = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));

if (process.argv.includes('--adopt')) {
  const files = fs.readdirSync(DIR).filter((f) => f === 'template.json' || /^out-\d+\.json$/.test(f)).sort();
  const units = {}; const provenance = {};
  for (const f of files) {
    execFileSync(process.execPath, [path.join(DIR, 'gate.mjs'), path.join(DIR, f)], { stdio: 'inherit' });
    for (const u of JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')).units) {
      units[u.key] = u.text;
      provenance[u.key] = f === 'template.json' ? 'golden template, owner K1–K13 A (2026-10-21)' : `sealed writer ${f}, gated${u.edited ? `; edited by the ${u.edited}` : ''}; batch in the approved voice (K1–K13 A)`;
    }
  }
  const prev = fs.existsSync(STATION) ? JSON.parse(fs.readFileSync(STATION, 'utf8')) : null;
  const today = new Date().toISOString().slice(0, 10);
  const rel = path.relative(path.resolve(APP, '..'), DIR);
  const pc = (prev && prev.candidates) || {};
  const pu = pc.units || {}; const pp = (prev && prev.provenance) || {};
  const sorted = sortObj(units);
  // a unit whose words the handoff changes or leaves out: its words and its provenance go to __ore, never deleted
  const left = Object.keys(pu).filter((k) => units[k] !== pu[k]).map((k) => ({ key: k, text: pu[k], ...(pp[k] ? { provenance: pp[k] } : {}), replaced_by: k in units ? `the adopted handoff ${rel}` : '', why: k in units ? 'replaced by the adopted handoff: kept here, never deleted' : 'not in the units the adopted handoff wrote: kept here, never deleted', date: today }));
  // a unit the handoff gives the same words keeps its provenance as it was
  for (const k of Object.keys(provenance)) if (pu[k] === units[k] && pp[k]) provenance[k] = pp[k];
  // a provenance row of no unit stays as it is
  for (const k of Object.keys(pp)) if (!(k in pu) && !(k in provenance)) provenance[k] = pp[k];
  const keys = Object.keys(pc); if (!keys.includes('units')) keys.unshift('units');
  if (left.length && !keys.includes('__ore')) keys.push('__ore');
  const ore = left.length ? { ...(pc.__ore || {}), retired: [...((pc.__ore || {}).retired || []), ...left] } : pc.__ore;
  const candidates = Object.fromEntries(keys.map((k) => [k, k === 'units' ? sorted : k === '__ore' ? ore : pc[k]]));
  const row = { adopted_from: rel, files, count: Object.keys(sorted).length, date: today, gate: `${rel}/gate.mjs PASS`, ...(left.length ? { units_kept_in_ore: left.length } : {}) };
  // a station that exists keeps its own header, as it is (the tool writes a header only for a new file)
  const station = prev ? { ...prev, provenance: sortObj(provenance), candidates, ...(prev.$provenance || left.length ? { $provenance: [...(prev.$provenance || []), row] } : {}) } : {
    $archetype: 'tpl_almanac', axis: 'TEMPLATED', key: 'tpl_almanac', canonical_name: null,
    construct: 'Your Almanac (EVT-1): the Today tab read energy first. Keys: ENERGY <function> · <day|month|year>.<state>[.a|.b] · TEMPLATED tpl_almanac · head.energy|head.land|head.<mark|return|turned|void|star>|ground|land|echo|pillar|mark|favours_land … · GOD <id> · favours.<day|month>.<Domain>.<helping|heavy> · STAR <id> · day · PUSH · <lead>. {el}, {g}, {e} are filled by the engine.',
    candidate_note: 'Station-first since adoption: edit here, then transcribe (node tools/build-almanac-content.mjs).',
    sources: ['ComparativeAnalysis/Handoffs/2026-10-19-event-signature/03_RULINGS.md (rounds 1–4)', 'ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template/ (BRIEF, gate, template, out-1..5)'],
    status_note: 'DEV 2026-10-21 · Your Almanac, dev site only (ALMANAC_LIVE false, owner L1 A)',
    budget: 'per kind: see the handoff folder BRIEF.md',
    provenance: sortObj(provenance),
    candidates,
  };
  // the keys this tool does not own, before and after: any difference stops the write
  if (prev) {
    const changed = [];
    for (const k of new Set([...Object.keys(prev), ...Object.keys(station)])) {
      if (['candidates', 'provenance', '$provenance'].includes(k)) continue;
      if (JSON.stringify(prev[k]) !== JSON.stringify(station[k])) changed.push(k);
    }
    for (const k of new Set([...Object.keys(pc), ...Object.keys(candidates)])) {
      if (k === 'units') continue;
      if (k === '__ore') { for (const o of Object.keys(pc.__ore || {})) if (o !== 'retired' && JSON.stringify(pc.__ore[o]) !== JSON.stringify((candidates.__ore || {})[o])) changed.push(`candidates.__ore.${o}`); continue; }
      if (JSON.stringify(pc[k]) !== JSON.stringify(candidates[k])) changed.push(`candidates.${k}`);
    }
    if (((pc.__ore || {}).retired || []).some((r, i) => JSON.stringify(r) !== JSON.stringify(((candidates.__ore || {}).retired || [])[i]))) changed.push('candidates.__ore.retired (earlier rows)');
    if ((prev.$provenance || []).some((r, i) => JSON.stringify(r) !== JSON.stringify((station.$provenance || [])[i]))) changed.push('$provenance (earlier rows)');
    if (changed.length) { console.log(`✗ build-almanac-content: the write would change keys this tool does not own, so nothing is written: ${changed.join(', ')}`); process.exit(1); }
  }
  fs.writeFileSync(STATION, JSON.stringify(station, null, 2) + '\n');
  if (left.length) console.log(`${left.length} earlier units kept in candidates.__ore.retired`);
  console.log(`adopted ${Object.keys(units).length} units into the station from ${files.join(', ')}`);
  process.exit(0);
}

const { candidates } = JSON.parse(fs.readFileSync(STATION, 'utf8'));
const units = sortObj(candidates.units || {});
const head = fs.readFileSync(OUT, 'utf8').split('export const ALMANAC_UNITS')[0];
const body = `${head}export const ALMANAC_UNITS = {\n${Object.keys(units).map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(units[k])},`).join('\n')}\n};\n`;
if (process.argv.includes('--check')) {
  if (fs.readFileSync(OUT, 'utf8') !== body) { console.log('almanac.js is stale: run node tools/build-almanac-content.mjs'); process.exit(1); }
  console.log(`almanac.js is current (${Object.keys(units).length} units).`); process.exit(0);
}
fs.writeFileSync(OUT, body);
console.log(`transcribed ${Object.keys(units).length} units from the station into src/content/almanac.js`);
execFileSync(process.execPath, [path.join(APP, 'tools/build-push-copy.mjs')], { stdio: 'inherit' });
