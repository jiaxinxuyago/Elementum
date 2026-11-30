// Checks every proposed replacement in findings.json (TWEAK rows carry `fix_text`; a MINOR row carries `rewrite` where the auditor gave one whole-unit text): the quote exists
// verbatim in the station at that key, and the replacement obeys the Stars gate (budgets, sentence counts, the laws,
// no shared five-word run with the guest's other units) when it stands in the corpus in place of the live text.
//   node check_fixes.mjs            → fix-check.json, and a line per row
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/'; const ROOT = path.resolve(HERE, '../../../..') + '/';
const H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/';
const station = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json', 'utf8')).candidates.units;
const meta = {}; for (const u of JSON.parse(fs.readFileSync(H + 'current.json', 'utf8')).units) meta[u.key] = { kind: u.kind, page: u.page };
const approved = JSON.parse(fs.readFileSync(H + 'approved.json', 'utf8')).units.map((u) => u.key);
const rows = JSON.parse(fs.readFileSync(HERE + 'findings.json', 'utf8')).filter((f) => f.fix_text || f.rewrite);
const out = [];
for (const f of rows) {
  const r = { id: f.id, severity: f.severity, key: f.key, quote_ok: false, gate: [] };
  const live = station[f.key];
  if (!live) { r.gate.push('key not in the station'); out.push(r); continue; }
  r.quote_ok = live.includes(f.quote); r.changed = (f.fix_text || f.rewrite) !== live;
  const units = Object.entries(station).map(([key, text]) => ({ key, ...meta[key], text: key === f.key ? (f.fix_text || f.rewrite) : text }));
  const tmp = HERE + '.fixcheck.json'; fs.writeFileSync(tmp, JSON.stringify({ units, _approved: approved }));
  try { execFileSync('node', [H + 'gate.mjs', tmp, '--all'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { r.gate = String(e.stdout || '').split('\n').filter((l) => l.includes(' [') || l.startsWith('R16')); }
  fs.unlinkSync(tmp); out.push(r);
  console.log(`${r.quote_ok && !r.gate.length && r.changed ? 'ok  ' : 'FAIL'} ${f.id} ${f.severity} ${f.key}${r.quote_ok ? '' : ' · quote not verbatim'}${r.changed ? '' : ' · no change'}${r.gate.length ? ' · ' + r.gate.join(' | ') : ''}`);
}
fs.writeFileSync(HERE + 'fix-check.json', JSON.stringify(out, null, 1));
