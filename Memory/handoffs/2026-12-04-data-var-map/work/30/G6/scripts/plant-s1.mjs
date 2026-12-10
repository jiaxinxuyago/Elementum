// G6 S1 proof: in a scratch tree, one planted word per family the export check compares (a string leaf of a compared
// key gets " PLANTED" at its end), the export check run, the file put back by git. A family passes when the check
// fails (exit 1) and names the file. usage: node plant-s1.mjs <scratch worktree>   (never the real tree)
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';
const WT = path.resolve(process.argv[2]); if (!/wtPlant/.test(WT)) throw new Error('scratch tree only');
const ST = path.join(WT, 'Reading/Database/templates/by_axis/json');
const TEMPLATED = ['tpl_carry_lead', 'tpl_cast_line', 'tpl_codex_tests', 'tpl_compat', 'tpl_core_energy_line', 'tpl_core_own_element', 'tpl_core_seal_explainer', 'tpl_cycle_line', 'tpl_dx_line', 'tpl_element_verdict', 'tpl_elemental_draw', 'tpl_hour_chip', 'tpl_ladder', 'tpl_now_line', 'tpl_pill_title', 'tpl_relation_row', 'tpl_rx_ribbon', 'tpl_section_teasers', 'tpl_self_report', 'tpl_share_coreline', 'tpl_type', 'tpl_verdict_line'];
const targets = [];
for (const d of ['CONDITION', 'ELEMENT', 'ELEMENT_GOD', 'ELEMENT_PAIR', 'FAMILY', 'FUNCTION_METRICS', 'GOD', 'POSITION', 'STEM', 'STEM_BAND', 'TG_PATTERN']) { const f = fs.readdirSync(path.join(ST, d)).filter((x) => x.endsWith('.json') && !x.endsWith('.template.json')).sort()[0]; targets.push(`${d}/${f}`); }
for (const t of TEMPLATED) targets.push(`TEMPLATED/${t}.json`);
const firstLeaf = (o, at = []) => { if (typeof o === 'string' && /[a-z]{3}/i.test(o)) return at; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { const r = firstLeaf(v, [...at, k]); if (r) return r; } return null; };
const run = () => spawnSync(process.execPath, ['tools/export-reading-templates.mjs', '--check'], { cwd: path.join(WT, 'Elementum_App'), encoding: 'utf8' });
let pass = 0, miss = 0;
for (const rel of targets) {
  const p = path.join(ST, rel); const text = fs.readFileSync(p, 'utf8'); const doc = JSON.parse(text);
  let result = null;
  for (const key of Object.keys(doc.candidates || {}).filter((k) => k !== '__ore')) {
    const at = firstLeaf(doc.candidates[key]); if (!at) continue;
    const d2 = JSON.parse(text); let o = d2.candidates[key]; if (!at.length) d2.candidates[key] += ' PLANTED'; else { for (const k of at.slice(0, -1)) o = o[k]; o[at[at.length - 1]] += ' PLANTED'; }
    fs.writeFileSync(p, JSON.stringify(d2, null, 2) + '\n');
    const r = run(); fs.writeFileSync(p, text);
    const owed = (r.stdout.match(/^OWED .*$/m) || [''])[0];
    if (r.status === 1 && owed.includes(rel)) { result = `FAILS as it must: ${owed.trim()} (planted at candidates.${key}${at.length ? '.' + at.join('.') : ''})`; break; }
  }
  if (result) pass++; else { miss++; result = 'no compared key: the check passed on every planted key (the file is not compared, or it reads the content file only)'; }
  console.log(`${rel}: ${result}`);
}
console.log(`${targets.length} files, ${pass} where a planted word fails the check, ${miss} where none does`);
execFileSync('git', ['-C', WT, 'checkout', '--', 'Reading']);
