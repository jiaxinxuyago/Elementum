// plant a wrong member (or a wrong record field) on the scratch tree, run the tools, report, put back
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync, execSync } from 'node:child_process';
const WT = process.argv[2]; const APP = path.join(WT, 'Elementum_App'); const ROOT = path.join(WT, 'Reading/Database/templates/by_axis/json'); const VARS = path.join(WT, 'Reading/Database/datamap/variables.json');
const run = (args) => { const r = spawnSync(process.execPath, args, { cwd: APP, encoding: 'utf8', maxBuffer: 1e8 }); return { ex: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
const reset = () => execSync(`git -C ${WT} checkout -q -- . && git -C ${WT} clean -fdq Reading Elementum_App/src`);
const edit = (f, fn) => { const p = path.join(ROOT, f); const d = JSON.parse(fs.readFileSync(p, 'utf8')); fn(d.candidates); fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n'); };
const rec = (id, fn) => { const d = JSON.parse(fs.readFileSync(VARS, 'utf8')); fn(d.variables.find((x) => x.id === id)); fs.writeFileSync(VARS, JSON.stringify(d, null, 2) + '\n'); };
const renameKey = (o, a, b) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k === a ? b : k, v]));
const relock = (id, a, b) => rec(id, (r) => { r.lock_base = Object.fromEntries(Object.entries(r.lock_base).map(([k, v]) => [k.split(a).join(b), v])); });
const lines = (o, re) => o.out.split('\n').filter((l) => re.test(l)).slice(0, 3).map((l) => l.trim().slice(0, 230)).join(' / ');
const report = (label) => { const steps = [['map', ['tools/build-data-var-map.mjs']], ['twins', ['tools/build-template-twins.mjs']], ['map --check', ['tools/build-data-var-map.mjs', '--check']], ['content', ['tools/build-reading-content.mjs']], ['lockBase --check', ['tools/datamap/lockBase.mjs', '--check']]];
  const outs = steps.map(([n, a]) => [n, run(a)]); console.log(`## ${label}`); console.log('   ' + outs.map(([n, o]) => `${n} ${o.ex}`).join(' | '));
  const said = outs.map(([n, o]) => lines(o, /✗|member|beside|out of reach|unreach|no member|slot name|warning|Warning|not a member|recount|holds/i)).filter(Boolean); console.log('   ' + [...new Set(said)].slice(0, 4).join('\n   '));
  const u = spawnSync('node', ['-e', `const c=require(${JSON.stringify(path.join(APP, 'src/content/reading-content.json'))});console.log(JSON.stringify(c.counts))`], { encoding: 'utf8' }).stdout.trim(); console.log('   content file counts now: ' + u); reset(); };
const T = process.argv.slice(3);
const tests = {
  clean: () => { report('clean head, nothing planted'); },
  t1: () => { edit('00_NAMED/STRUCTURE_STATUS/structure_status.json', (c) => { c.label = renameKey(c.label, 'formed', 'formd'); }); relock('code.depthResolve.statusLabel', 'label.formed', 'label.formd'); report('T1 a wrong member on another record: statusLabel formed spelled formd (lock base renamed with it)'); },
  t2: () => { edit('00_NAMED/SHOWN/shown.json', (c) => { c.need_label = renameKey(c.need_label, 'shown', 'shwn'); }); relock('code.depthResolve.need_label', 'need_label.shown.', 'need_label.shwn.'); report('T2 a wrong axis member on need_label: shown spelled shwn'); },
  t3: () => { edit('00_NAMED/SHOWN/shown.json', (c) => { c.need_label = renameKey(c.need_label, 'rank', 'rnk'); }); relock('code.depthResolve.need_label', 'need_label.rank.', 'need_label.rnk.'); report('T3 a wrong beside member on need_label: rank spelled rnk'); },
  t4: () => { edit('00_NAMED/POLE/poles.json', (c) => { c.energy_row = renameKey(c.energy_row, 'grow', 'grw'); }); relock('code.AlmanacViews.energy_row', 'energy_row.grow', 'energy_row.grw'); report('T4 a wrong axis member on energy_row: grow spelled grw'); },
  t5: () => { edit('00_NAMED/STRUCTURE_STATUS/structure_status.json', (c) => { c.label = renameKey(c.label, 'formed', 'formd'); }); relock('code.depthResolve.statusLabel', 'label.formed', 'label.formd'); rec('code.depthResolve.statusLabel', (r) => { r.members_beside_axis = { formd: 'planted by the checker' }; }); report('T5 the same wrong member as T1, and the record made to name it beside the axis'); },
  t6: () => { rec('code.depthResolve.need_label', (r) => { r.members_beside_axis.shown = 'planted'; }); report('T6 a beside word that is a member of the axis (shown)'); },
  t7: () => { rec('code.depthResolve.need_label', (r) => { r.members_beside_axis = {}; }); report('T7a members_beside_axis empty'); rec('code.depthResolve.need_label', (r) => { r.members_beside_axis.Rank = 'x'; }); report('T7b a beside word with a capital'); rec('code.CompatB1.TIE', (r) => { r.members_beside_axis = { extra: 'x' }; r.source = { kind: 'code', path: 'x.js', key: 'X' }; delete r.lock_base; }); report('T7c members_beside_axis on a record whose source is code'); rec('code.depthResolve.need_label', (r) => { r.members_beside_axis.rank = ''; }); report('T7d a beside word with no why'); },
  t8: () => { rec('code.depthResolve.need_label', (r) => { r.members_beside_axis.ghost = 'a word no line uses'; }); report('T8 a beside word that no station line uses'); },
  t9: () => { rec('code.AlmanacViews.energy_row', (r) => { r.units = 9; r.written = 9; }); report('T9 energy_row units raised to 9 (the station holds 5)'); },
  t10: () => { rec('code.depthResolve.need_label', (r) => { delete r.members_beside_axis; }); report('T10 members_beside_axis taken off need_label'); },
  t11: () => { rec('code.depthResolve.need_label', (r) => { delete r.written_unreachable; delete r.written_unreachable_cells; }); report('T11 the out of reach mark taken off rank.need'); },
};
reset(); for (const t of T) tests[t](); console.log('tree after: ' + execSync(`git -C ${WT} status --short | wc -l`, { encoding: 'utf8' }).trim());
