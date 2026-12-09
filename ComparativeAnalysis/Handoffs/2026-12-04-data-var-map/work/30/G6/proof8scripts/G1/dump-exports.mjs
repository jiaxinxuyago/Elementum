// dump-exports.mjs <worktree root> <out.json>
// Every export of the modules G1 changes, as JSON, so two worktrees can be compared exactly (PLAN section 5, item 3).
// A function inside a table (RELATIONS[].narrative) is called on fixed arguments and its outputs are kept.
// The exported functions are called over fixed inputs: tgPersona over the ten gods and two strangers, ladderTry over
// every function, role and bridge case.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [WT, OUT] = process.argv.slice(2);
const SRC = path.join(WT, 'Elementum_App/src');
const MODULES = ['content/pairs.js', 'content/metrics.js', 'content/tgNames.js', 'content/tgPatterns.js', 'content/stemVariants.js', 'content/compatContent.js',
  'content/mergedReading.js', 'content/ladder.js', 'content/k2.js', 'content/reading/readingContent.js', 'content/reading/facesContent.js', 'content/dailyGuidance.js',
  'content/archetypeSource.js', 'content/index.js', 'content/reading/index.js'];
const FN_ARGS = [['{dm}', '{today}'], ['Metal', 'Fire'], ['Wood', 'Wood'], [undefined, undefined], [null, 'Water'], ['', ''], [0, 5]];
const ser = (x) => {
  if (typeof x === 'function') return { __fn: FN_ARGS.map((a) => { try { return x(...a); } catch (e) { return { __throws: String(e.message) }; } }) };
  if (Array.isArray(x)) return x.map(ser);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, ser(v)]));
  return x === undefined ? { __undefined: true } : x;
};
const out = {};
for (const m of MODULES) {
  const mod = await import(pathToFileURL(path.join(SRC, m)).href);
  const o = {};
  for (const [name, val] of Object.entries(mod)) {
    if (typeof val !== 'function') { o[name] = ser(val); continue; }
    if (name === 'tgPersona') o[name] = { __calls: ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印', '甲', undefined].map((g) => [g ?? null, val(g)]) };
    else if (name === 'ladderTry') {
      const calls = [];
      const fns = ['Body', 'Mind', 'Expression', 'Action', 'Order', 'body', 'Nope', undefined];
      const roles = ['catalyst', 'friction', 'balanced', 'core', undefined];
      const vols = ['absent', 'thin', 'present', 'abundant', 'dominant', 'low', undefined];
      for (const a of fns) for (const b of roles) for (const c of vols) { let r; try { r = val(a, b, c); } catch (e) { r = { __throws: String(e.message) }; } calls.push([[a ?? null, b ?? null, c ?? null], r === undefined ? null : r]); }
      o[name] = { __calls: calls };
    } else o[name] = { __function: val.length };
  }
  out[m] = o;
}
fs.writeFileSync(OUT, JSON.stringify(out));
const n = Object.values(out).reduce((a, o) => a + Object.keys(o).length, 0);
console.log(`dumped ${n} exports of ${MODULES.length} modules to ${OUT} (${fs.statSync(OUT).size} bytes)`);
