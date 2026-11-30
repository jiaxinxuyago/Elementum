// Checks every TWEAK the auditors filed (LEAD_BRIEF step 5): the quote stands verbatim in the station at that key, and
// the replacement passes the section's own gate (the humanized batch gate: laws, budget, sentence count, shared runs).
//   node <here>/verify-tweaks.mjs   → tweaks-checked.json
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/'; const ROOT = path.resolve(HERE, '../../../..') + '/';
const BATCH = ROOT + 'ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/';
const station = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json', 'utf8')).candidates.units;
const kinds = {}; for (const f of ['base.json', 'merged.json']) for (const u of JSON.parse(fs.readFileSync(BATCH + f, 'utf8')).units || []) kinds[u.key] = u.kind;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lc-tweaks-'));
fs.writeFileSync(tmp + '/base.json', JSON.stringify({ units: Object.entries(station).map(([key, text]) => ({ key, kind: kinds[key], text })) }));
const EL = '(?:Wood|Fire|Earth|Metal|Water)';
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const norm = (s) => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const keyOf = (k) => { const first = norm(k).split(/`|;/)[0].trim(); return /^(ENERGY|TEMPLATED)/.test(first) ? first : (/^tpl_/.test(first) ? 'TEMPLATED ' : 'ENERGY ') + first; };
const quoteOk = (text, quote) => { const filled = new RegExp(esc(text).replace(/\\\{(el|e|g)\\\}/g, EL));
  const parts = (norm(quote).match(/"([^"]+)"/g) || [norm(quote)]).map((x) => x.replace(/^"|"$/g, '')).flatMap((x) => x.split(/\s*(?:…|\.\.\.)\s*/)).filter((x) => x.length > 3);
  return parts.length > 0 && parts.every((p) => new RegExp(esc(p.replace(/[.,]$/, '')).replace(new RegExp(EL, 'g'), `(?:${EL}|\\{(?:el|e|g)\\})`)).test(text) || filled.test(p)); };
const raw = JSON.parse(fs.readFileSync(HERE + 'findings-raw.json', 'utf8')).filter((x) => x.severity === 'TWEAK'); const out = [];
for (const t of raw) {
  const key = keyOf(t.key); const old = station[key]; const fix = norm(t.fix).replace(/^"|"$/g, '').replace(/"\s*$/, '');
  const r = { id: t.id, source: t.source, key, pages: t.pages, criterion: t.criterion, quote: t.quote, problem: t.problem, old, fix, checks: {} };
  r.checks.keyInStation = old != null; r.checks.quoteVerbatim = old != null && quoteOk(old, t.quote);
  r.checks.slotsKept = old != null && ['{el}', '{e}', '{g}'].every((s) => old.includes(s) === fix.includes(s)) && !new RegExp(`\\b${EL}\\b`).test(fix);
  r.checks.changed = old != null && fix !== old;
  if (old != null) { fs.writeFileSync(tmp + '/out.json', JSON.stringify({ units: [{ key, kind: kinds[key], text: fix }] }));
    let log = ''; try { log = execFileSync('node', [BATCH + 'gate.mjs', tmp + '/base.json', tmp + '/out.json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
    const fails = log.split('\n').filter((l) => l.includes(key) || /^budget|^\s*budget/.test(l.trim())).map((l) => l.trim());
    r.checks.gate = /PASS/.test(log) && !fails.length ? 'PASS' : fails.length ? fails : log.trim().split('\n').slice(-3); }
  r.ok = r.checks.keyInStation && r.checks.quoteVerbatim && r.checks.slotsKept && r.checks.changed && r.checks.gate === 'PASS';
  out.push(r);
}
fs.writeFileSync(HERE + 'tweaks-checked.json', JSON.stringify(out, null, 1));
for (const r of out) console.log(r.ok ? 'OK  ' : 'FAIL', r.id.padEnd(7), r.key.replace(/^(ENERGY|TEMPLATED) /, '').padEnd(48), r.ok ? '' : JSON.stringify(r.checks).slice(0, 330));
console.log(out.filter((r) => r.ok).length, 'of', out.length, 'pass');
