// ===================================================================
// ELEMENTUM · qa-domains-gate — the Domains + Blueprint rulings gate, in npm run check
// ===================================================================
// Walks the station the way the rulings round's worklist maker did
// (ComparativeAnalysis/Prompts/out/handoff/2026-11-14-domains-rulings/make-worklists.mjs):
// the seat beats, the decade and year lines, the templated domain lines and pattern
// lines, and the Blueprint's structures, missing, seen, season needs, bonds and pairing
// lines (DOM-6: a bond's .lived_past version too; DOM-5: the season_job lines and the two riders; 2026-12-04: the Domains
// notes, domain_note.*, and the Day year-bond lines). It then runs tools/domains-gate/gate.mjs (owner R1–R17, G1, MN all A, 2026-11-14:
// budgets, punctuation and bans, the reader as subject, tense by key, R10–R16) over them.
//   node tools/qa-domains-gate.mjs      exit 1 on any problem
// Added 2026-11-29 (Domains open item 7), so a later edit to Domains content is gated.
// ===================================================================
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
// --au (every re-audit rule) or --au=3,4: the AU rules in domains-gate/gate.mjs, off in npm run check until their content lands
{ const a = process.argv.find((x) => x === '--au' || x.startsWith('--au=')); if (a) process.env.DOMAINS_GATE_AU = a === '--au' ? 'all' : a.slice(5); }
const ST = path.resolve(HERE, '../../Reading/Database/templates/by_axis/json') + '/';
const rd = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const units = [];
const add = (u) => { if (u.text) units.push(u); };
const GODS = ['bijian', 'jiecai', 'shishen', 'shangguan', 'piancai', 'zhengcai', 'qisha', 'zhengguan', 'pianyin', 'zhengyin'];

// 1 · the seat beats: a seat's units in one domain are one page (R10)
// a placeholder template of the data variable map (<variable>.template.json) is not a station file
for (const f of fs.readdirSync(ST + 'POSITION').filter((x) => x.endsWith('.json') && !x.endsWith('.template.json')).sort()) {
  const id = f.replace('.json', ''); const c = rd(ST + 'POSITION/' + f).candidates; if (!c.domain_climb) continue;
  for (const [d, u] of Object.entries(c.domain_climb)) {
    const base = `POSITION ${id} · domain_climb.${d}`; const page = `seat:${id}.${d}`;
    for (const k of ['headline', 'recognition', 'lived', 'ahead', 'lived_past']) {
      add({ key: `${base}.${k}`, kind: k, page, family: k === 'headline' ? 'headline' : k === 'recognition' ? 'recognition' : 'seatbeat', text: u[k] });
    }
  }
}
// 2 · the decade and year lines, by domain
for (const gid of GODS) {
  const c = rd(ST + `GOD/${gid}.json`).candidates;
  for (const [d, poles] of Object.entries(c.decade_lines || {})) for (const [pole, ts] of Object.entries(poles)) for (const [tense, t] of Object.entries(ts)) {
    add({ key: `GOD ${gid} · decade_lines.${d}.${pole}.${tense}`, kind: 'decade', page: `decade:${d}`, family: `decade.${d}`, text: t });
  }
}
const depth = rd(ST + 'TEMPLATED/tpl_depth.json').candidates.units;
for (const [k, t] of Object.entries(depth)) {
  const m = k.match(/^GOD (\w+) · year_domain\.(\w+)$/);
  if (m) add({ key: k, kind: 'year_domain', page: `year:${m[2]}`, family: `year.${m[2]}`, text: t });
}
// 3 · the templated domain lines and the pattern lines
const tpl = rd(ST + 'TEMPLATED/tpl_domains.json').candidates;
for (const [d, gs] of Object.entries(tpl.domain_gaps || {})) for (const [g, t] of Object.entries(gs)) add({ key: `TEMPLATED tpl_domains · domain_gaps.${d}.${g}`, kind: 'gap', page: `gap:${d}`, family: 'gap', text: t });
for (const [d, t] of Object.entries(tpl.domain_unruled || {})) add({ key: `TEMPLATED tpl_domains · domain_unruled.${d}`, kind: 'unruled', page: `tpl:${d}`, family: 'unruled', text: t });
for (const [d, t] of Object.entries(tpl.domain_unruled_headline || {})) add({ key: `TEMPLATED tpl_domains · domain_unruled_headline.${d}`, kind: 'headline', page: `tpl:${d}`, family: 'headline', text: t });
for (const [d, t] of Object.entries(tpl.domain_waiting || {})) add({ key: `TEMPLATED tpl_domains · domain_waiting.${d}`, kind: 'unruled', page: `tpl:${d}`, family: 'waiting', text: t });
for (const [d, t] of Object.entries(tpl.domain_waiting_headline || {})) add({ key: `TEMPLATED tpl_domains · domain_waiting_headline.${d}`, kind: 'headline', page: `tpl:${d}`, family: 'headline', text: t });
// the Domains notes (re-score rule 6, person first, 2026-12-04): domain_note.ahead.<Domain> and domain_note.love.<before35|from35>.
// A domain page prints one note (the Love page one of the two by age), so each is its own page; the nine are one family for R16.
for (const [grp, m] of Object.entries(tpl.domain_note || {})) for (const [k, t] of Object.entries(m)) add({ key: `TEMPLATED tpl_domains · domain_note.${grp}.${k}`, kind: 'note', page: `note:${grp}.${k}`, family: 'note', text: t });
for (const f of fs.readdirSync(ST + 'TG_PATTERN').filter((x) => x.endsWith('.json') && !x.endsWith('.template.json')).sort()) {
  const k = f.replace('.json', ''); const c = rd(ST + 'TG_PATTERN/' + f).candidates;
  for (const [d, t] of Object.entries(c.domain_lines || {})) add({ key: `TG_PATTERN ${k} · domain_lines.${d}`, kind: 'pattern', page: `pattern:${k}`, family: 'pattern', text: t });
  add({ key: `TG_PATTERN ${k} · fused_line`, kind: 'fused', page: `pattern:${k}`, family: 'fused', text: c.fused_line });
}
// 4 · the Blueprint: the structures and their state notes
for (const [k, t] of Object.entries(depth)) {
  const m = k.match(/^STRUCTURE (\w+_ge|self) · (reading|status\.[\w.]+)$/);
  if (m) add({ key: k, kind: m[2] === 'reading' ? 'structure' : 'status', page: `structure:${m[1]}`, family: m[2] === 'reading' ? 'structure' : 'status', text: t });
}
// 5 · the Blueprint: missing (and its no-hour version), seen, the season needs, the close
for (const gid of GODS) {
  add({ key: `GOD ${gid} · missing`, kind: 'missing', page: 'bp-missing', family: 'missing', text: depth[`GOD ${gid} · missing`] });
  for (const k of ['seen.plain', 'seen.inside']) add({ key: `GOD ${gid} · ${k}`, kind: 'seen', page: `bp-${k}`, family: k.replace('.', '-'), text: depth[`GOD ${gid} · ${k}`] });
  for (const s of ['shown', 'rooted', 'hidden']) add({ key: `GOD ${gid} · season_need.${s}`, kind: 'season_need', page: 'bp-need', family: `need.${s}`, text: depth[`GOD ${gid} · season_need.${s}`] });
}
// DOM-5 (owner AD-ALL A, 2026-12-01): the need lines keyed by what the asked stem does in the season, six jobs by three
// states. They are one family read across the three states (need.job, 18 lines), so the R16 close cap is counted over
// all 18 and allows two: the owner's sample season_job.loosens.hidden keeps its ", and you" close (coordinator,
// 2026-12-03). Counted state by state, a family of six would allow none. The character-keyed lines above keep their
// own families and caps. The two riders (B-024, B-021) are single lines.
const newKey = (k, t) => (/^TEMPLATED tpl_depth · season_job\.\w+\.(shown|rooted|hidden)$/.test(k) ? { key: k, kind: 'season_need', page: 'bp-need-job', family: 'need.job', text: t }
  : k === 'TEMPLATED tpl_depth · season_need.none' ? { key: k, kind: 'season_need', page: 'bp-need-none', family: 'need.none', text: t }
    : k === 'TEMPLATED tpl_depth · bridge.season_breaker' ? { key: k, kind: 'status', page: 'bp-bridge', family: 'bridge', text: t } : null);
for (const [k, t] of Object.entries(depth)) { const u = newKey(k, t); if (u) add(u); }
add({ key: 'TEMPLATED tpl_depth · seen.close', kind: 'seen_close', page: 'bp-seen.inside', family: 'close', text: depth['TEMPLATED tpl_depth · seen.close'] });
// 6 · the Blueprint: the bonds and the pairing lines
for (const [k, t] of Object.entries(depth)) {
  if (/^TEMPLATED tpl_depth · bond\.none_hard$/.test(k)) add({ key: k, kind: 'bond_none', page: 'bp-bonds', family: 'bond', text: t });
  else if (/^TEMPLATED tpl_depth · bond\.\w+\.\w+(\.(lived|coming|lived_past))?$/.test(k)) add({ key: k, kind: 'bond', page: 'bp-bonds', family: 'bond', text: t });
  // P-1 (re-score rule 1, 2026-12-04): the year-bond lines at the Day Gate are present lines read on the reader's own life. Walked
  // for P-1 and their own unit checks; each is its own page (they were never gated for shared runs, and this batch adds no such rule)
  else if (/^TEMPLATED tpl_depth · year_bond\.\w+\.day$/.test(k)) add({ key: k, kind: 'year_bond', page: `year_bond:${k}`, family: 'year_bond', text: t });
  else if (/^TG_PATTERN \w+ · blueprint_line$/.test(k)) add({ key: k, kind: 'pattern_bp', page: 'bp-pairs', family: 'pattern_bp', text: t });
}

// --with out.json[,more.json]: a writer's units laid over the station (new keys take the kind of their family)
const wi = process.argv.indexOf('--with');
if (wi > 0) for (const f of process.argv[wi + 1].split(',')) for (const o of JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).units) {
  const u = units.find((x) => x.key === o.key); if (u) { u.text = o.text; continue; }
  const st = o.key.match(/^STRUCTURE (\w+_ge|self) · (status\.[\w.]+)$/); const bd = /^TEMPLATED tpl_depth · bond\./.test(o.key);
  if (st) units.push({ key: o.key, kind: 'status', page: `structure:${st[1]}`, family: 'status', text: o.text });
  else if (bd) units.push({ key: o.key, kind: 'bond', page: 'bp-bonds', family: 'bond', text: o.text });
  else if (newKey(o.key, o.text)) units.push(newKey(o.key, o.text));
  else if (/^POSITION \w+ · (teaser|reading|relations|turn_catalyst|turn_friction|shadow_line|health_line|domain_readings\.\w+)$/.test(o.key)) continue; // a seat card field: qa-seat-gate.mjs
  else console.log(`${o.key}: not a Domains or Blueprint unit this gate knows`);
}
const tmp = path.join(os.tmpdir(), `qa-domains-gate-${process.pid}.json`);
fs.writeFileSync(tmp, JSON.stringify({ units }));
// --only: report just the problems that name a key from the --with files
const mine = new Set(); if (wi > 0) for (const f of process.argv[wi + 1].split(',')) for (const o of JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).units) mine.add(o.key);
try {
  if (process.argv.includes('--only')) {
    let out = ''; try { out = execFileSync('node', [HERE + 'domains-gate/gate.mjs', tmp], { encoding: 'utf8' }); } catch (e) { out = e.stdout || ''; }
    const lines = out.split('\n').filter((l) => [...mine].some((k) => l.includes(k)));
    console.log(lines.length ? lines.join('\n') + `\n\n${lines.length} problem(s) on your ${mine.size} units.` : `PASS: your ${mine.size} units clean.`);
    if (lines.length) process.exitCode = 1;
  } else execFileSync('node', [HERE + 'domains-gate/gate.mjs', tmp], { stdio: 'inherit' });
} catch {
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { force: true });
}
