// whole-and-parts.mjs <the stack before (8cb8ac27)> <the mend> : the two files of the mend, joined, against the one
// file of the stack before. Then the reader's refusals, each tried.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const [OLD, NEW] = process.argv.slice(2).map((p) => path.resolve(p)); const rd = (r, f) => JSON.parse(fs.readFileSync(path.join(r, 'Elementum_App/src/content', f), 'utf8'));
const old = rd(OLD, 'reading-content.json'); const main = rd(NEW, 'reading-content.json'); const dev = rd(NEW, 'reading-content.dev.json');
const flat = (v) => { const m = new Map(); for (const [id, s] of Object.entries(v)) for (const [g, mem] of Object.entries(s)) for (const [k, fs_] of Object.entries(mem)) for (const [f, as] of Object.entries(fs_)) for (const [a, w] of Object.entries(as)) m.set([id, g, k, f, a].join(' > '), w); return m; };
const A = flat(old.variables), M = flat(main.variables), D = flat(dev.variables);
let both = 0, changed = 0, lost = 0, extra = 0; for (const k of M.keys()) if (D.has(k)) both++;
for (const [k, w] of A) { const now = M.has(k) ? M.get(k) : D.get(k); if (now === undefined) lost++; else if (now !== w) changed++; } for (const k of [...M.keys(), ...D.keys()]) if (!A.has(k)) extra++;
console.log(`the stack before: ${A.size} units. The mend: ${M.size} in reading-content.json and ${D.size} in reading-content.dev.json, ${M.size + D.size} together. In both files: ${both}. Lost: ${lost}. Changed: ${changed}. New: ${extra}`);
const off = (o) => JSON.stringify(Object.entries(o || {}).flatMap(([id, l]) => l.map((c) => id + JSON.stringify(c))).sort());
const offNew = JSON.stringify([...JSON.parse(off(main.out_of_reach)), ...JSON.parse(off(dev.out_of_reach))].sort());
console.log(`out of reach marks: ${JSON.parse(off(old.out_of_reach)).length} before, ${JSON.parse(offNew).length} in the two files, the same set: ${off(old.out_of_reach) === offNew}`);
console.log(`the digest the file names: before ${old.digest.slice(7, 19)}, now ${main.digest.slice(7, 19)}, the same: ${old.digest === main.digest}`);
const sorted = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sorted(o[k])])) : o);
const joined = {}; for (const [src] of [[main.variables], [dev.variables]]) for (const [id, s] of Object.entries(src)) for (const [g, mem] of Object.entries(s)) for (const [k, f_] of Object.entries(mem)) for (const [f, as] of Object.entries(f_)) for (const [a, w] of Object.entries(as)) ((((joined[id] ||= {})[g] ||= {})[k] ||= {})[f] ||= {})[a] = w;
const sha = (x) => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
console.log(`sha256 of the variables: the old file as it stands ${sha(old.variables).slice(0, 12)}, the two files joined and sorted ${sha(sorted(joined)).slice(0, 12)}, the old file sorted ${sha(sorted(old.variables)).slice(0, 12)}`);
console.log(`the main file names its part: ${JSON.stringify(main.parts)}. The part's own digest: ${dev.digest.slice(7, 19)}`);
// the refusals
const core = await import(pathToFileURL(path.join(NEW, 'Elementum_App/src/content/readingContentCore.js')).href);
const tryIt = (what, f) => { try { f(); console.log(`  NOT REFUSED: ${what}`); } catch (e) { console.log(`  refused: ${what} (${String(e.message).slice(0, 110)})`); } };
const copy = (x) => JSON.parse(JSON.stringify(x));
const r = core.createReadingContent(copy(main)); console.log(`a reader of the main file alone: a dev only unit reads ${JSON.stringify(r.unit('code.AlmanacDayB1.condition_head', 'one', 'even'))}, a live unit ${JSON.stringify(r.unit('STEM.archetype_name', '丁'))}`);
r.addPart(copy(dev)); console.log(`after addPart: the dev only unit reads ${JSON.stringify(r.unit('code.AlmanacDayB1.condition_head', 'one', 'even'))}. Parts: ${r.parts()}`);
tryIt('the same part a second time with another digest', () => { const d2 = copy(dev); d2.digest = 'sha256:' + '0'.repeat(64); r.addPart(d2); });
tryIt('a part whose digest is not the one the file names', () => { const d2 = copy(dev); d2.digest = 'sha256:' + '0'.repeat(64); core.createReadingContent(copy(main), { parts: [d2] }); });
tryIt('a part that brings a unit the file holds', () => { const d2 = copy(dev); d2.variables['STEM.archetype_name'] = { '-': { 丁: { '-': { '-': 'The Taper' } } } }; core.createReadingContent(copy(main), { parts: [d2] }); });
tryIt('a part the file does not name', () => { const d2 = copy(dev); d2.part = 'other'; core.createReadingContent(copy(main), { parts: [d2] }); });
tryIt('a part with a changed word and the same digest (the digest is not worked out again by the reader)', () => { const d2 = copy(dev); d2.variables['code.AlmanacDayB1.condition_head']['-'].one.even['-'] = 'Planted'; const x = core.createReadingContent(copy(main), { parts: [d2] }); if (x.unit('code.AlmanacDayB1.condition_head', 'one', 'even') === 'Planted') return; throw new Error('the word was not taken'); });
const lib = await import(pathToFileURL(path.join(NEW, 'Elementum_App/tools/lib/readingContentFiles.mjs')).href);
tryIt('joinVariables of the node tools with one unit in two trees', () => lib.joinVariables([['a', { v: { '-': { m: { '-': { '-': 'x' } } } } }], ['b', { v: { '-': { m: { '-': { '-': 'y' } } } } }]]));
