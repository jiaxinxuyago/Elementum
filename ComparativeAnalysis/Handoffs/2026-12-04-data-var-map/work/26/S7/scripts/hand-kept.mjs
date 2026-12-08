// B26 S7: what the batch changed by hand against its base. node hand-kept.mjs <worktree root> <base ref>
// 1. variables.json: exactly the 10 records of the batch differ, every other record and every other key of the file is the base's.
// 2. Every other file the batch changed is one of: its 7 station files, the tool files of the rule, the datamap README, or a
//    file a tool writes (the md twins, the templates, the cards, the map's documents, the content file, the dev map copy).
import { execFileSync } from 'node:child_process';
const [root, base] = process.argv.slice(2);
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const IDS = ['code.chartDepth.STRUCTURE_NAME', 'code.positions.GATES', 'code.MergedViews.pillOf', 'code.AlmanacViews.energy_row', 'code.positions.DOMAIN_TAXONOMY', 'code.domainsResolve.OWN', 'code.depthResolve.statusLabel', 'code.depthResolve.need_label', 'code.depthResolve.bond_label', 'code.BlueprintFigures.TIE_ZH'];
const V = 'Reading/Database/datamap/variables.json';
const a = JSON.parse(git('show', `${base}:${V}`)); const b = JSON.parse(git('show', `HEAD:${V}`));
let bad = 0; const say = (s) => console.log(s);
const changed = b.variables.filter((v, i) => JSON.stringify(v) !== JSON.stringify(a.variables[i])).map((v) => v.id);
if (a.variables.length !== b.variables.length || a.variables.some((v, i) => v.id !== b.variables[i].id)) { bad++; say('✗ the list of variables changed'); }
const { variables: _1, ...restA } = a; const { variables: _2, ...restB } = b;
if (JSON.stringify(restA) !== JSON.stringify(restB)) { bad++; say('✗ a key of variables.json outside the records changed'); }
say(`variables.json: ${changed.length} records differ from ${base} (${JSON.stringify([...changed].sort()) === JSON.stringify([...IDS].sort()) ? 'exactly the 10 of S7' : 'NOT the 10 of S7: ' + changed.join(', ')}), ${b.variables.length - changed.length} are the base's.`);
if (JSON.stringify([...changed].sort()) !== JSON.stringify([...IDS].sort())) bad++;
for (const id of IDS) {
  const o = a.variables.find((v) => v.id === id); const n = b.variables.find((v) => v.id === id);
  const keys = [...new Set([...Object.keys(o), ...Object.keys(n)])].filter((k) => JSON.stringify(o[k]) !== JSON.stringify(n[k]));
  const fixed = ['id', 'type', 'axis', 'count', 'alternates', 'status', 'pages', 'proof', 'proposed_by', 'aliases'].filter((k) => keys.includes(k));
  if (fixed.length) { bad++; say(`✗ ${id}: ${fixed.join(', ')} changed`); }
  say(`  ${id}: ${keys.join(', ')}`);
}
const files = git('diff', '--name-status', base, 'HEAD').trim().split('\n').map((l) => l.split('\t'));
const kind = (f) => (/^Reading\/Database\/templates\/by_axis\/json\/00_NAMED\/(STRUCTURE\/structures|GATE\/gates|POLE\/poles|DOMAIN\/domains|STRUCTURE_STATUS\/structure_status|SHOWN\/shown|BOND\/bonds)\.json$/.test(f) ? 'station file of S7'
  : f === V ? 'variables.json'
  : /^Elementum_App\/tools\/datamap\/(load|templates)\.mjs$/.test(f) ? 'tool rule'
  : f === 'Reading/Database/datamap/README.md' ? 'datamap README'
  : /^Reading\/Database\/templates\/by_axis\/md\/00_NAMED\/(STRUCTURE\/structures|GATE\/gates|POLE\/poles|DOMAIN\/domains|STRUCTURE_STATUS\/structure_status|SHOWN\/shown|BOND\/bonds)\.md$/.test(f) ? 'md twin of S7 (twin tool)'
  : /\.template\.json$/.test(f) ? 'placeholder template (map tool)'
  : /^Reading\/Database\/templates\/by_axis\/(json|md)\/.*README\.md$/.test(f) ? 'axis card (map tool)'
  : /^Reading\/Database\/templates\/by_variable\//.test(f) ? 'by_variable page (twin tool)'
  : /^Reading\/Database\/templates\/(_written_files\.json|by_axis\/(json|md)\/00_AXES\.md|by_axis\/md\/_sync_base\.json)$/.test(f) ? 'record or index of the tools'
  : /^Reading\/Database\/datamap\/_(generated|recount)\.json$/.test(f) || /^Reading\/Database\/REA_03_generation_schema\.xlsx$/.test(f) || /^Reading\/Documents\/REA_0(1|3|3A)_/.test(f) ? 'document of the map (map tool)'
  : f === 'Elementum_App/src/content/reading-content.json' ? 'content file (content tool)'
  : f === 'Elementum_App/src/components/dev/dataVarMap.generated.json' ? 'dev map copy (map tool)' : null);
const by = {};
for (const [st, f] of files) { const k = kind(f); if (!k) { bad++; say(`✗ ${st} ${f}: not a file of this batch`); continue; } (by[`${k}${st === 'A' ? ', new' : ''}`] ||= []).push(f); }
say(`files changed against ${base}: ${files.length}`);
for (const [k, l] of Object.entries(by).sort()) say(`  ${l.length} ${k}`);
say(bad ? `FAIL: ${bad}` : 'PASS');
process.exit(bad ? 1 : 0);
