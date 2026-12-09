import fs from 'node:fs'; import path from 'node:path'; import { spawnSync, execSync } from 'node:child_process';
const WT = process.argv[2]; const APP = path.join(WT, 'Elementum_App'); const VARS = path.join(WT, 'Reading/Database/datamap/variables.json'); const PAGES = path.join(WT, 'Reading/Database/datamap/pages.json');
const run = (args) => { const r = spawnSync(process.execPath, args, { cwd: APP, encoding: 'utf8', maxBuffer: 1e8 }); return { ex: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
const reset = () => execSync(`git -C ${WT} checkout -q -- . && git -C ${WT} clean -fdq Reading Elementum_App/src`);
const rec = (id, fn) => { const d = JSON.parse(fs.readFileSync(VARS, 'utf8')); fn(d.variables.find((x) => x.id === id)); fs.writeFileSync(VARS, JSON.stringify(d, null, 2) + '\n'); };
const report = (label) => { const steps = [['map', ['tools/build-data-var-map.mjs']], ['map --check', ['tools/build-data-var-map.mjs', '--check']], ['twins', ['tools/build-template-twins.mjs']], ['content', ['tools/build-reading-content.mjs']], ['content --check', ['tools/build-reading-content.mjs', '--check']], ['lockBase --check', ['tools/datamap/lockBase.mjs', '--check']], ['sync --check', ['tools/sync-md-to-station.mjs', '--check']]];
  console.log(`## ${label}`); const before = fs.readFileSync(path.join(APP, 'src/content/reading-content.json'));
  for (const [n, a] of steps) { const o = run(a); const ls = o.out.split('\n').filter((l) => l.trim()); const trace = ls.filter((l) => /^\s+at /.test(l)).length; console.log(`   ${n}: exit ${o.ex}${trace ? ` (a raw trace of ${trace} lines)` : ''}`); for (const l of ls.filter((l) => !/^\s+at /.test(l)).slice(0, o.ex ? 5 : 0)) console.log(`      | ${l.trim().slice(0, 330)}`); }
  console.log(`   content file ${fs.readFileSync(path.join(APP, 'src/content/reading-content.json')).equals(before) ? 'unchanged' : 'CHANGED'}`); reset(); };
reset();
const tests = {
  clean: () => report('clean head'),
  ek1: () => { rec('code.CompatB1.TIE', (r) => { r.engine_keys = 42; }); report('2a engine_keys set to 42 on a record'); },
  ek2: () => { rec('code.almanac.BOND_KIND', (r) => { r.engine_keys.push('engine/nothing/here.js:99999 NOPE (planted)'); }); report('2b a place in a file that does not exist'); },
  ek3: () => { rec('code.almanac.BOND_KIND', (r) => { r.engine_keys.push(r.source.also[0].split(' ')[0] + ' 六合 (planted: also under source.also)'); }); report('2c a place under both lists'); },
  ek4: () => { rec('code.almanac.BOND_KIND', (r) => { r.engine_keys[0] = r.engine_keys[0].replace(/:(\d+) /, (m, n) => `:${+n + 3} `); }); report('2d a place moved three lines down (the name is not on that line)'); },
  ek5: () => { rec('code.yearReactions.REACTION_ID', (r) => { r.engine_keys = []; }); report('2e an empty list'); },
  nis: () => { const d = JSON.parse(fs.readFileSync(PAGES, 'utf8')); let done = null; for (const p of d.pages) { for (const f of p.fields || []) for (const e of f.vars || []) if (!done && e.var === 'code.MergedViews.pillOf') { e.flags = [...(e.flags || []), 'NOT_IN_STATION']; done = `${p.id} ${f.field || f.id || ''}`; } } fs.writeFileSync(PAGES, JSON.stringify(d, null, 2) + '\n'); report(`4 the flag put back on one binding of a station-sourced variable (${done})`); },
  t8: () => { rec('code.depthResolve.need_label', (r) => { r.members_beside_axis.ghost = 'a word no line uses'; }); report('5a (T8) a beside word that no station line uses'); },
  t9: () => { rec('code.AlmanacViews.energy_row', (r) => { r.units = 9; r.written = 9; }); report('5b (T9) energy_row units raised to 9 (the station holds 5)'); },
  t9b: () => { rec('code.depthResolve.need_label', (r) => { r.units = 14; r.written = 14; }); report('5c need_label units raised by one (13 to 14)'); },
};
for (const t of process.argv.slice(3)) tests[t](); console.log('tree after: ' + execSync(`git -C ${WT} status --short | wc -l`, { encoding: 'utf8' }).trim());
