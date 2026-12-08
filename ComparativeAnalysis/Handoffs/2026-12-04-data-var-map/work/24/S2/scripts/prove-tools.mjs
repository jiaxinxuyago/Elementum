// B26 S2 mend: every writing mode of build-chapters-content.mjs (--polish, --fix, --adopt) and build-depth-content.mjs
// (--adopt) keeps the keys of the station it does not own, byte for byte, and keeps every word it replaces or leaves
// out in __ore. Run on scratch copies only (the tools find the station from their own place, so each case gets a
// scratch root with the tool and the station file). Also: main's tool loses the keys (the path the mend closes), and
// a planted break in the keeping code is refused with the keys named and the station untouched.
//   node prove-tools.mjs <worktree> <scratch dir>
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';

const WT = path.resolve(process.argv[2]);
const SCR = path.resolve(process.argv[3]);
const TPL = 'Reading/Database/templates/by_axis/json/TEMPLATED';
const S2 = { tpl_chapters: ['claim', 'decade_label', 'year_head', 'years_lock', 'brings'], tpl_depth: ['stars_claim', 'rescue_label', 'missing_label', 'share', 'when'] };
const lines = []; let fails = 0;
const say = (ok, what) => { lines.push(`${ok ? 'PASS' : 'FAIL'}  ${what}`); if (!ok) fails++; };

function scratch(name, tool, station, toolText) {
  const r = path.join(SCR, name);
  fs.rmSync(r, { recursive: true, force: true });
  fs.mkdirSync(path.join(r, 'Elementum_App/tools'), { recursive: true });
  fs.mkdirSync(path.join(r, 'Elementum_App/src/content'), { recursive: true });
  fs.mkdirSync(path.join(r, TPL), { recursive: true });
  fs.writeFileSync(path.join(r, 'Elementum_App/tools', tool), toolText ?? fs.readFileSync(path.join(WT, 'Elementum_App/tools', tool)));
  fs.copyFileSync(path.join(WT, TPL, `${station}.json`), path.join(r, TPL, `${station}.json`));
  return r;
}
const handoff = (r, files) => { const d = path.join(r, 'handoff'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'gate.mjs'), 'process.exit(0)\n'); for (const [f, v] of Object.entries(files)) fs.writeFileSync(path.join(d, f), JSON.stringify(v, null, 1) + '\n'); return d; };
const run = (r, tool, args) => spawnSync('node', [path.join(r, 'Elementum_App/tools', tool), ...args], { encoding: 'utf8' });
const read = (r, st) => JSON.parse(fs.readFileSync(path.join(r, TPL, `${st}.json`), 'utf8'));
const orig = (st) => JSON.parse(fs.readFileSync(path.join(WT, TPL, `${st}.json`), 'utf8'));
const textOfKey = (doc, k) => JSON.stringify(doc.candidates[k], null, 2);

// the keys it does not own, byte for byte, and the header
function kept(label, st, before, after) {
  for (const k of S2[st]) say(k in after.candidates && textOfKey(after, k) === textOfKey(before, k), `${label}: candidates.${k} byte for byte`);
  const head = Object.keys(before).filter((k) => !['candidates', '$provenance'].includes(k));
  say(head.every((k) => JSON.stringify(before[k]) === JSON.stringify(after[k])) && Object.keys(after).filter((k) => !['candidates', '$provenance'].includes(k)).length === head.length, `${label}: header keys (${head.join(', ')}) as they were`);
  say(Object.entries(before.candidates.__ore || {}).every(([k, v]) => k === 'retired' ? JSON.stringify(v) === JSON.stringify(after.candidates.__ore.retired.slice(0, v.length)) : JSON.stringify(v) === JSON.stringify(after.candidates.__ore[k])), `${label}: every earlier __ore row as it was`);
  say(JSON.stringify(before.$provenance) === JSON.stringify(after.$provenance.slice(0, before.$provenance.length)), `${label}: every earlier $provenance row as it was`);
}
// every word of the station before is still in the file after (in units, in a key it does not own, or in __ore)
function noWordLost(label, before, after) {
  const words = (o, out = new Set()) => { if (typeof o === 'string') out.add(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) words(v, out); return out; };
  const a = words(after.candidates);
  const lost = [...words(before.candidates)].filter((w) => !a.has(w));
  say(!lost.length, `${label}: every word of the station before is in the file after (${lost.length} lost${lost.length ? `: ${lost.slice(0, 3).map((x) => JSON.stringify(x.slice(0, 50))).join(', ')}` : ''})`);
}

// ---- build-chapters-content.mjs
const CH = 'build-chapters-content.mjs';
const ch = orig('tpl_chapters');
const keys = Object.keys(ch.candidates.units);
const unitList = (ks, change = {}) => ks.map((k) => ({ key: k, kind: 'x', text: change[k] ?? ch.candidates.units[k] }));
const k0 = keys[0]; const k1 = keys[1]; const k2 = keys[2]; const kLast = keys[keys.length - 1];

{ // main's tool, for the record: the path the mend closes
  const mainTool = execFileSync('git', ['-C', WT, 'show', 'origin/main:Elementum_App/tools/build-chapters-content.mjs'], { encoding: 'utf8' });
  const r = scratch('ch-main-polish', CH, 'tpl_chapters', mainTool);
  const d = handoff(r, { 'base.json': { units: unitList(keys) }, 'out-A.json': { units: unitList([k0], { [k0]: 'A polished line.' }) } });
  const p = run(r, CH, ['--polish', d]);
  const after = read(r, 'tpl_chapters');
  lines.push(`INFO  main's tool, --polish: exit ${p.status}, keys beside units after: ${Object.keys(after.candidates).filter((k) => !['units', '__ore'].includes(k)).join(', ') || 'none (all five dropped)'}`);
}
{ // --polish: one unit polished, one retired by --retire, one left out of base.json
  const r = scratch('ch-polish', CH, 'tpl_chapters');
  const d = handoff(r, { 'base.json': { units: unitList(keys.filter((k) => k !== kLast)) }, 'out-A.json': { units: unitList([k0], { [k0]: 'A polished line.' }) } });
  const p = run(r, CH, ['--polish', d, '--retire', k1, '--why', 'scratch proof']);
  say(p.status === 0, `chapters --polish exit ${p.status} ${p.stdout.trim().split('\n').pop()}`);
  const after = read(r, 'tpl_chapters');
  kept('chapters --polish', 'tpl_chapters', ch, after);
  noWordLost('chapters --polish', ch, after);
  const ret = after.candidates.__ore.retired.slice(ch.candidates.__ore.retired.length);
  say(ret.some((x) => x.key === kLast) && ret.some((x) => x.key === k1) && ret.some((x) => x.key === k0), `chapters --polish: the polished, the retired and the left-out unit are in __ore.retired (${ret.length} new rows)`);
}
{ // --fix: a fix applied to a handoff, then adopted (the handoff holds all units but two)
  const r = scratch('ch-fix', CH, 'tpl_chapters');
  const d = handoff(r, { 'approved.json': { units: unitList(keys.filter((k) => k !== kLast && k !== k2)) } });
  const fx = path.join(r, 'fixes.json'); fs.writeFileSync(fx, JSON.stringify([{ key: k0, text: 'A fixed line.', id: 'F1' }]));
  const p = run(r, CH, ['--fix', fx, d, '--why', 'scratch proof']);
  say(p.status === 0, `chapters --fix exit ${p.status} ${p.stdout.trim().split('\n').pop()}`);
  const after = read(r, 'tpl_chapters');
  kept('chapters --fix', 'tpl_chapters', ch, after);
  noWordLost('chapters --fix', ch, after);
  say(after.candidates.units[k0] === 'A fixed line.' && !(kLast in after.candidates.units), 'chapters --fix: the fix is in units, the left-out units are not');
}
{ // --adopt
  const r = scratch('ch-adopt', CH, 'tpl_chapters');
  const d = handoff(r, { 'approved.json': { units: unitList(keys.slice(0, 300)) }, 'out-B.json': { units: unitList(keys.slice(300, -3), { [keys[301]]: 'An adopted line.' }) } });
  const p = run(r, CH, ['--adopt', d]);
  say(p.status === 0, `chapters --adopt exit ${p.status} ${p.stdout.trim().split('\n').pop()}`);
  const after = read(r, 'tpl_chapters');
  kept('chapters --adopt', 'tpl_chapters', ch, after);
  noWordLost('chapters --adopt', ch, after);
}
{ // planted break: the keeping code drops claim, the guard refuses and writes nothing
  const t = fs.readFileSync(path.join(WT, 'Elementum_App/tools', CH), 'utf8').replace("k === '__ore' ? ore : pc[k]]))", "k === '__ore' ? ore : k === 'claim' ? undefined : pc[k]]))");
  const r = scratch('ch-break', CH, 'tpl_chapters', t);
  const before = fs.readFileSync(path.join(r, TPL, 'tpl_chapters.json'), 'utf8');
  const d = handoff(r, { 'approved.json': { units: unitList(keys) } });
  const p = run(r, CH, ['--adopt', d]);
  say(p.status === 1 && /candidates\.claim/.test(p.stdout) && fs.readFileSync(path.join(r, TPL, 'tpl_chapters.json'), 'utf8') === before, `chapters planted break: exit ${p.status}, "${p.stdout.trim().split('\n').find((l) => l.startsWith('✗')) || ''}", station untouched`);
}

// ---- build-depth-content.mjs
const DE = 'build-depth-content.mjs';
const de = orig('tpl_depth');
const dk = Object.keys(de.candidates.units);
{
  const r = scratch('de-adopt', DE, 'tpl_depth');
  const d = handoff(r, { 'out-A.json': { units: [{ key: dk[0], text: 'An adopted line that replaces one.' }, { key: 'TEMPLATED tpl_depth · scratch.new', text: 'A new line.' }] } });
  const p = run(r, DE, ['--adopt', d]);
  say(p.status === 0, `depth --adopt exit ${p.status} ${p.stdout.trim().split('\n')[0]}`);
  const after = read(r, 'tpl_depth');
  kept('depth --adopt', 'tpl_depth', de, after);
  noWordLost('depth --adopt', de, after);
  const set = Object.keys(after.candidates.__ore).find((k) => k.endsWith('_adopt'));
  say(set && after.candidates.__ore[set][`units.${dk[0]}`] === de.candidates.units[dk[0]], `depth --adopt: the replaced words are in candidates.__ore.${set}`);
}
{
  const mainTool = execFileSync('git', ['-C', WT, 'show', 'origin/main:Elementum_App/tools/build-depth-content.mjs'], { encoding: 'utf8' });
  const r = scratch('de-main-adopt', DE, 'tpl_depth', mainTool);
  const d = handoff(r, { 'out-A.json': { units: [{ key: dk[0], text: 'An adopted line that replaces one.' }] } });
  run(r, DE, ['--adopt', d]);
  const after = read(r, 'tpl_depth');
  lines.push(`INFO  main's depth tool, --adopt: the five keys beside units ${S2.tpl_depth.every((k) => textOfKey(after, k) === textOfKey(de, k)) ? 'kept' : 'changed'}, the replaced words ${JSON.stringify(after.candidates).includes(JSON.stringify(de.candidates.units[dk[0]])) ? 'kept' : 'lost (no __ore row)'}`);
}
{
  const t = fs.readFileSync(path.join(WT, 'Elementum_App/tools', DE), 'utf8').replace("  const old = JSON.parse(before); const changed = [];", "  delete prev.candidates.when;\n  const old = JSON.parse(before); const changed = [];");
  const r = scratch('de-break', DE, 'tpl_depth', t);
  const before = fs.readFileSync(path.join(r, TPL, 'tpl_depth.json'), 'utf8');
  const d = handoff(r, { 'out-A.json': { units: [{ key: dk[0], text: 'x' }] } });
  const p = run(r, DE, ['--adopt', d]);
  say(p.status === 1 && /candidates\.when/.test(p.stdout) && fs.readFileSync(path.join(r, TPL, 'tpl_depth.json'), 'utf8') === before, `depth planted break: exit ${p.status}, "${p.stdout.trim().split('\n').find((l) => l.startsWith('✗')) || ''}", station untouched`);
}

console.log([`B26 S2 mend: the two generators keep the keys they do not own (scratch copies under ${SCR})`, ...lines, `${fails} failed`].join('\n'));
process.exit(fails ? 1 : 0);
