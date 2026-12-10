// B26 S1 round 2: the copy check before and after, on every word of every variable that has a code copy.
// node copies-regress.mjs <worktree> <old codeCopies.mjs>
// For each word: the old and the new judgement of its own word (should hold) and of a changed word (should differ),
// at every copy each version names. Prints the counts and every word whose judgement moved.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WT = path.resolve(process.argv[2]);
const T = (p) => pathToFileURL(path.join(WT, 'Elementum_App/tools', p)).href;
const neu = await import(T('datamap/codeCopies.mjs'));
const old = await import(pathToFileURL(path.resolve(process.argv[3])).href);
const { loadMap } = await import(T('datamap/load.mjs'));
const { readStation, claimsOf, linesOfVariable } = await import(T('datamap/recount.mjs'));
const { stepsOfKey } = await import(T('datamap/stationMd.mjs'));

const map = loadMap({ dir: path.join(WT, 'Reading/Database/datamap') });
const st = readStation(WT);
const claims = claimsOf(map, st);
const srcCache = new Map();
const read = (f) => { if (!srcCache.has(f)) { try { srcCache.set(f, fs.readFileSync(path.join(WT, f), 'utf8')); } catch { srcCache.set(f, null); } } return srcCache.get(f); };
const docCache = new Map();
const doc = (f) => { if (!docCache.has(f)) docCache.set(f, JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/templates/by_axis/json', f), 'utf8'))); return docCache.get(f); };

const tally = { old: {}, new: {} };
const bump = (side, k) => { tally[side][k] = (tally[side][k] || 0) + 1; };
const moved = [];
const perVar = {};
for (const v of map.variables) {
  const co = old.copiesOf(v.id, WT); const cn = neu.copiesOf(v.id, WT);
  if (!co && !cn) continue;
  if ((co && co.cls === 'A' && co.generator) || (cn && cn.cls === 'A' && cn.generator)) continue; // judged by the generator's --check, unchanged
  for (const l of linesOfVariable(v, claims, st)) {
    const t = doc(l.file);
    const key = l.key.replace(/^candidates\.?/, '');
    const steps = stepsOfKey(key);
    const w = steps.reduce((o, k) => (o == null ? o : o[k]), t.candidates);
    if (typeof w !== 'string') continue;
    const unitId = typeof steps[steps.length - 1] === 'string' && steps[0] === 'units' ? steps[steps.length - 1] : null;
    const oIds = [t.key, t.$archetype, unitId].filter((x) => typeof x === 'string' && x);
    const nIds = [...neu.idsOf(t, WT), unitId].filter((x) => typeof x === 'string' && x);
    const rest = neu.restOf(v, steps);
    const judge = (mod, c, ids, word, r) => (c ? c.files.map((f) => { const src = read(f.file); return `${f.file.replace('Elementum_App/src/', '')} ${f.table}: ${src === null ? 'cannot verify' : mod.judgeCopy(src, f.table, ids, word, r).state}`; }) : []);
    const o1 = judge(old, co, oIds, w, undefined); const o2 = judge(old, co, oIds, `${w} (changed)`, undefined);
    const n1 = judge(neu, cn, nIds, w, rest); const n2 = judge(neu, cn, nIds, `${w} (changed)`, rest);
    for (const x of o1) bump('old', `same word: ${x.split(': ').pop()}`); for (const x of o2) bump('old', `changed word: ${x.split(': ').pop()}`);
    for (const x of n1) bump('new', `same word: ${x.split(': ').pop()}`); for (const x of n2) bump('new', `changed word: ${x.split(': ').pop()}`);
    const pv = (perVar[v.id] ||= { words: 0, old: {}, new: {} }); pv.words++;
    for (const x of n2) { const s = x.split(': ').pop(); pv.new[s] = (pv.new[s] || 0) + 1; }
    for (const x of o2) { const s = x.split(': ').pop(); pv.old[s] = (pv.old[s] || 0) + 1; }
    if (JSON.stringify([o1, o2]) !== JSON.stringify([n1, n2])) moved.push({ v: v.id, at: `${l.file} ${key}`, old: { same: o1, changed: o2 }, new: { same: n1, changed: n2 } });
  }
}
console.log('Judgements (one per word and copy):');
console.log('  old:', JSON.stringify(tally.old));
console.log('  new:', JSON.stringify(tally.new));
console.log('By variable, a changed word (what an owner edit would give), old -> new:');
for (const [id, x] of Object.entries(perVar)) console.log(`  ${id} (${x.words} words): ${JSON.stringify(x.old)} -> ${JSON.stringify(x.new)}`);
// a judgement that held before and does not now, or differed before and does not now, is a loss
const lost = moved.filter((m) => m.old.same.some((x, i) => x.endsWith('holds') && m.new.same[i] && !m.new.same[i].endsWith('holds')) || m.old.changed.some((x) => x.endsWith('differs')) && !m.new.changed.some((x) => x.endsWith('differs')));
console.log(`Words whose judgement moved: ${moved.length}. Lost (held or differed before, not now): ${lost.length}`);
for (const m of lost.slice(0, 20)) console.log(JSON.stringify(m));
const wrong = moved.filter((m) => m.new.same.some((x) => x.endsWith('differs')));
console.log(`New judgements that say a copy differs while it holds the station word: ${wrong.length}`);
for (const m of wrong.slice(0, 20)) console.log(JSON.stringify(m));
