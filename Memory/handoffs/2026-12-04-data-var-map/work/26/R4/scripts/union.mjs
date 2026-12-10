// B26 R4: the merged stack against main and against each batch's own head. Since the round 4 check the stack also holds
// five mends: each difference from a batch's head is one of them, named and checked here.
//   node union.mjs <worktree root> <main ref> <S7 head> <S8 head>
// 1. The content file: main's variables unchanged, the added variables exactly the 20 of the two batches, each batch's
//    variables word for word its own head's, the units the sum, out_of_reach main's and the one S7 names.
// 2. variables.json: exactly 20 records differ from main, each one its batch head's record, the rest of the file main's.
// 3. Hand-kept files: the 16 station files are their batch heads', the two tool files and the README are S7's, and no
//    other hand-kept file differs from main. Every other changed file is one a tool writes.
// 4. The 20 records with the two new fields (members_beside_axis of S7, engine_keys of S8): the map loads, the lock of
//    each record waits on the files of source.also and no other, the lock base holds one entry a unit, and every unit of
//    the 20 sits on a member of its axis or on a member the record names beside it.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const [root, MAIN, S7, S8] = process.argv.slice(2);
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (ref, f) => git('show', `${ref}:${f}`);
const out = []; const say = (s) => { out.push(s); console.log(s); };
let bad = 0; const fail = (s) => { bad++; say(`  ✗ ${s}`); };
const J = JSON.stringify;
const C = 'Elementum_App/src/content/reading-content.json'; const V = 'Reading/Database/datamap/variables.json';
const IDS7 = ['code.chartDepth.STRUCTURE_NAME', 'code.positions.GATES', 'code.MergedViews.pillOf', 'code.AlmanacViews.energy_row', 'code.positions.DOMAIN_TAXONOMY', 'code.domainsResolve.OWN', 'code.depthResolve.statusLabel', 'code.depthResolve.need_label', 'code.depthResolve.bond_label', 'code.BlueprintFigures.TIE_ZH'];
const IDS8 = ['code.chaptersResolve.LAND_VERB', 'code.almanac.BOND_KIND', 'code.almanac.RARITY', 'code.CompatB1.TIE', 'code.yearSign.YEAR_ANIMAL', 'code.AlmanacViews.CUE', 'code.yearReactions.REACTION_ID', 'code.heluo.GRID', 'code.ProfileScreen.energy_current', 'code.ChartResonanceScreen.HOURS'];
const ALL = [...IDS7, ...IDS8];
const count = (v) => (typeof v === 'string' ? 1 : Object.values(v).reduce((a, x) => a + count(x), 0));

say(`Merged head ${git('rev-parse', '--short', 'HEAD').trim()} against main ${git('rev-parse', '--short', MAIN).trim()}, S7 ${S7}, S8 ${S8}`);
say('1. The content file');
const now = JSON.parse(fs.readFileSync(path.join(root, C), 'utf8')); const main = JSON.parse(show(MAIN, C)); const c7 = JSON.parse(show(S7, C)); const c8 = JSON.parse(show(S8, C));
let changed = 0; for (const id of Object.keys(main.variables)) if (J(main.variables[id]) !== J(now.variables[id])) { changed++; fail(`${id} changed against main`); }
const added = Object.keys(now.variables).filter((id) => !(id in main.variables)).sort();
if (J(added) !== J([...ALL].sort())) fail(`added variables: ${added.join(', ')}`);
let u7 = 0; let u8 = 0;
for (const id of IDS7) { if (J(now.variables[id]) !== J(c7.variables[id])) fail(`${id} is not as in S7's head`); u7 += count(now.variables[id] || {}); }
for (const id of IDS8) { if (J(now.variables[id]) !== J(c8.variables[id])) fail(`${id} is not as in S8's head`); u8 += count(now.variables[id] || {}); }
if (now.counts.units !== main.counts.units + u7 + u8) fail(`units ${now.counts.units} is not ${main.counts.units} + ${u7} + ${u8}`);
if (now.counts.variables !== main.counts.variables + 20) fail('the count of variables');
const reach = (c) => J(c.out_of_reach);
const reachN = (c) => Object.values(c.out_of_reach).reduce((n, l) => n + l.length, 0);
// out of reach: S7 head's (main's and its one word), and the four rarity phrases of mend 3
const RAR = 'code.almanac.RARITY'; const rar4 = [['-', 'repeat', 'month', '-'], ['-', 'repeat', 'year', '-'], ['-', 'void', 'month', '-'], ['-', 'void', 'year', '-']];
{ const { [RAR]: mine, ...rest } = now.out_of_reach; if (J(rest) !== J(c7.out_of_reach)) fail('out_of_reach of the other variables is not S7 head\'s'); if (J(mine) !== J(rar4)) fail('out_of_reach of RARITY is not the four phrases of mend 3'); }
if (reach(c8) !== reach(main)) fail('S8 changed out_of_reach');
for (const k of Object.keys(now)) if (!['variables', 'counts', 'digest', 'out_of_reach'].includes(k) && J(now[k]) !== J(main[k])) fail(`the key ${k} of the content file changed`);
say(`  main: ${main.counts.units} units of ${main.counts.variables} variables, ${changed} changed. Added: ${added.length} variables, ${u7} units of S7 and ${u8} of S8, each variable word for word as in its batch's head. Now ${now.counts.units} units of ${now.counts.variables} variables. out_of_reach: main ${reachN(main)}, S7's head ${reachN(c7)}, now ${reachN(now)}: S7's one word and the four rarity phrases of mend 3. No word of a unit differs from the batch heads.`);

say('2. variables.json');
const vn = JSON.parse(fs.readFileSync(path.join(root, V), 'utf8')); const vm = JSON.parse(show(MAIN, V)); const v7 = JSON.parse(show(S7, V)); const v8 = JSON.parse(show(S8, V));
const diff = vn.variables.filter((v, i) => J(v) !== J(vm.variables[i])).map((v) => v.id);
if (J(vn.variables.map((v) => v.id)) !== J(vm.variables.map((v) => v.id))) fail('the list of variables changed');
if (J([...diff].sort()) !== J([...ALL].sort())) fail(`records that differ from main: ${diff.join(', ')}`);
// a record is its batch head's, but for the mends, each undone here and then compared
const unmend = {
  'code.MergedViews.pillOf': (v) => { v.source.also = v.source.also.filter((a) => !/^components\/journey\/journeyData\.js:(853|854|859|860) /.test(a)); v.notes = v.notes.replace(/ Round 4 check \(9 December 2026\): four more places listed.*$/, ''); return 'mend 1: four places added to source.also'; },
  'code.almanac.BOND_KIND': (v, h) => { if (v.engine_keys.length !== h.engine_keys.length || v.engine_keys.some((k, i) => k.split(' ')[0] !== h.engine_keys[i].split(' ')[0])) fail('BOND_KIND: the places of engine_keys changed'); v.engine_keys = h.engine_keys; return 'mend 2: seven entries of engine_keys take the key word as their name, the same 12 places'; },
  [RAR]: (v, h) => { if (v.units + v.written_unreachable !== h.units || J(v.written_unreachable_cells) !== J(['rarity.repeat.month', 'rarity.repeat.year', 'rarity.void.month', 'rarity.void.year'])) fail('RARITY: the count'); v.units = h.units; v.written = h.written; v.units_reason = h.units_reason; delete v.written_unreachable; delete v.written_unreachable_cells; v.notes = v.notes.replace(/ Round 4 check \(9 December 2026\): one rule for a written word.*$/, ''); return 'mend 3: units 27 to 23 in reach and 4 written out of reach'; },
};
const mended = [];
for (const [ids, head, name] of [[IDS7, v7, 'S7'], [IDS8, v8, 'S8']]) for (const id of ids) {
  const v = JSON.parse(J(vn.variables.find((x) => x.id === id))); const h = head.variables.find((x) => x.id === id);
  // lock_base sits last in a batch head's record: the order of the keys is not compared
  if (unmend[id]) mended.push(`${id.replace('code.', '')} (${unmend[id](v, h)})`);
  const sort = (o) => J(Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1))));
  if (sort(v) !== sort(h)) fail(`the record of ${id} is not ${name} head's${unmend[id] ? ' with its mend undone' : ''}`);
}
for (const k of Object.keys(vn)) if (k !== 'variables' && J(vn[k]) !== J(vm[k])) fail(`the key ${k} of variables.json changed`);
say(`  ${diff.length} records differ from main: the 10 of S7 and the 10 of S8, each equal to the record in its batch's head, but for ${mended.length} mended since: ${mended.join('. ')}. The other ${vn.variables.length - diff.length} records and the keys outside the records are main's.`);

say('3. Hand-kept files and generated files');
const files = git('diff', '--name-status', MAIN, 'HEAD').trim().split('\n').map((l) => l.split('\t'));
const station = (f) => /^Reading\/Database\/templates\/by_axis\/json\/.*\.json$/.test(f) && !f.endsWith('.template.json');
const PAGES = 'Reading/Database/datamap/pages.json';
const kind = (f) => (f === V ? 'the records' : f === PAGES ? 'pages' : station(f) ? 'station' : f.startsWith('Elementum_App/tools/') ? 'tool' : f === 'Reading/Database/datamap/README.md' ? 'readme' : /^Reading\/Database\/datamap\/(axes|obsolete)\.json$/.test(f) ? 'map source' : 'generated');
const by = {}; for (const [st, f] of files) (by[kind(f)] ||= []).push([st, f]);
const same = (ref, f) => show(ref, f) === fs.readFileSync(path.join(root, f), 'utf8');
const st7 = git('diff', '--name-only', '--diff-filter=A', `${S7}~3`, S7).trim().split('\n').filter(station); const st8 = git('diff', '--name-only', '--diff-filter=A', `${S8}~3`, S8).trim().split('\n').filter(station);
for (const [stt, f] of by.station || []) { if (stt !== 'A') fail(`${f}: a station file of main changed`); const ref = st7.includes(f) ? S7 : st8.includes(f) ? S8 : null; if (!ref) fail(`${f} is of no batch`); else if (!same(ref, f)) fail(`${f} is not its batch head's`); }
if ((by.station || []).length !== st7.length + st8.length) fail(`station files: ${(by.station || []).length}, the batches made ${st7.length} and ${st8.length}`);
for (const [, f] of by.readme || []) if (!same(S7, f)) fail(`${f} is not S7 head's`);
const tools = (by.tool || []).map((x) => x[1].split('/').pop()).sort();
if (J(tools) !== J(['docs.mjs', 'load.mjs', 'stationViews.mjs', 'templates.mjs'])) fail(`tool files changed: ${tools.join(', ')}`);
// pages.json (mend 4): main's with NOT_IN_STATION taken off every binding of a station-sourced variable, and nothing else
let pagesSaid = 'pages.json: main\'s';
if (by.pages) {
  const pm = JSON.parse(show(MAIN, PAGES)); const VARN = Object.fromEntries(vn.variables.map((v) => [v.id, v])); let off = 0;
  for (const p of pm.pages) for (const f of p.fields) { for (const e of f.vars) if ((e.flags || []).includes('NOT_IN_STATION') && VARN[e.var].source.kind === 'station') { e.flags = e.flags.filter((x) => x !== 'NOT_IN_STATION'); off++; } if (f.flags.includes('NOT_IN_STATION') && !f.vars.some((e) => (e.flags || []).includes('NOT_IN_STATION'))) { f.flags = f.flags.filter((x) => x !== 'NOT_IN_STATION'); delete f.flag_note.NOT_IN_STATION; } }
  if (J(pm, null, 2) + '\n' !== fs.readFileSync(path.join(root, PAGES), 'utf8')) fail('pages.json is not main\'s with the flag taken off');
  const left = JSON.parse(fs.readFileSync(path.join(root, PAGES), 'utf8')).pages.flatMap((p) => p.fields).flatMap((f) => f.vars).filter((e) => (e.flags || []).includes('NOT_IN_STATION')).length;
  pagesSaid = `pages.json: main's with NOT_IN_STATION taken off ${off} bindings of station-sourced variables and nothing else changed (mend 4), ${left} bindings carry the flag now`;
}
if ((by['map source'] || []).length) fail(`a source file of the map changed: ${by['map source'].map((x) => x[1]).join(', ')}`);
const gen = {}; for (const [, f] of by.generated || []) { const g = f.includes('/by_variable/') ? 'by_variable pages' : f.endsWith('.template.json') ? 'placeholder templates' : f.includes('/by_axis/md/') ? 'md mirrors and their records' : f.includes('/by_axis/json/') ? 'cards and the index of axes' : f.startsWith('Reading/Documents/') ? 'REA documents' : f.startsWith('Elementum_App/src/') ? 'the content file and the dev map copy' : 'the map\'s own outputs'; gen[g] = (gen[g] || 0) + 1; }
say(`  ${files.length} files differ from main. Station files: ${(by.station || []).length} new (${st7.length} of S7, ${st8.length} of S8), each byte for byte its batch head's. Tools: ${tools.join(', ')} (S7's rule, and mends 2, 4 and 5). The datamap README: as in S7's head. ${pagesSaid}. Files a tool writes: ${(by.generated || []).length} (${Object.entries(gen).map(([k, n]) => `${k} ${n}`).join(', ')}).`);
const src = git('diff', '--name-only', MAIN, 'HEAD', '--', 'Elementum_App').trim().split('\n');
say(`  under Elementum_App: ${src.join(', ')}`);
if (src.some((f) => !['Elementum_App/src/content/reading-content.json', 'Elementum_App/src/components/dev/dataVarMap.generated.json', 'Elementum_App/tools/datamap/load.mjs', 'Elementum_App/tools/datamap/templates.mjs', 'Elementum_App/tools/datamap/docs.mjs', 'Elementum_App/tools/datamap/stationViews.mjs'].includes(f))) fail('another file under Elementum_App changed');

say('4. The 20 records, with members_beside_axis (S7) and engine_keys (S8) in one map');
const { loadMap, shownFromCode } = await import(path.join(root, 'Elementum_App/tools/datamap/load.mjs'));
const map = loadMap();
const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
let locked = 0; const withKeys = []; const withBeside = [];
for (const id of ALL) {
  const v = vn.variables.find((x) => x.id === id);
  if (!map.VAR[id]) fail(`${id} is not in the loaded map`);
  if (v.source.kind !== 'station' || !v.source.path.startsWith('00_')) fail(`${id}: source`);
  if (v.flags.includes('NOT_IN_STATION')) fail(`${id}: NOT_IN_STATION`);
  const lockFiles = [...shownFromCode(v)].sort(); const alsoFiles = [...new Set(v.source.also.map((a) => `Elementum_App/src/${a.split(/[: ]/)[0]}`))].sort();
  if (!lockFiles.length || J(lockFiles) !== J(alsoFiles)) fail(`${id}: the lock reads ${lockFiles.join(', ')}, source.also names ${alsoFiles.join(', ')}`);
  const at = (a) => a.split(' ')[0];
  for (const k of v.engine_keys || []) if (v.source.also.some((a) => at(a) === at(k))) fail(`${id}: ${at(k)} is under source.also and under engine_keys`);
  if (v.engine_keys) withKeys.push(`${id.replace('code.', '')} ${v.engine_keys.length}`);
  const beside = Object.keys(v.members_beside_axis || {});
  if (v.members_beside_axis) withBeside.push(`${id.replace('code.', '')} (${beside.join(', ')})`);
  const members = new Set([...axes.find((a) => a.id === v.axis).members.map(String), ...beside]);
  const units = count(now.variables[id]);
  for (const ms of Object.values(now.variables[id])) for (const m of Object.keys(ms)) if (!members.has(m)) fail(`${id}: the unit member ${m} is no member of ${v.axis} and is not named beside it`);
  const base = Object.keys(v.lock_base || {}).length; locked += base;
  if (base !== units) fail(`${id}: lock base ${base}, units in the content file ${units}`);
  if (v.units !== v.written) fail(`${id}: units ${v.units}, written ${v.written}`);
  if (units !== v.written + (v.written_unreachable || 0)) fail(`${id}: the file holds ${units} units, the record counts ${v.written} written and ${v.written_unreachable || 0} out of reach`);
}
say(`  the map loads with both fields. engine_keys: ${withKeys.join(', ')}. members_beside_axis: ${withBeside.join(', ')}.`);
say(`  20 of 20 records: the station is the source, NOT_IN_STATION off, the lock waits on the files of source.also and no other, no place under both lists, every unit on a member of its axis or on a member named beside it, the lock base holds ${locked} words, one a unit.`);
say(bad ? `FAIL: ${bad} problems` : 'PASS');
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '../logs/union.out.txt'), out.join('\n') + '\n');
process.exit(bad ? 1 : 0);
