// ===================================================================
// ELEMENTUM · qa-reading-content — the reader of the one content file, held to the file (B26 L0 part 6)
// ===================================================================
// The loader (src/content/readingContentCore.js) is what every screen will read its words through. This holds it
// to the two files it reads, src/content/reading-content.json and its early slice reading-content.eager.json:
//   1. every unit of the file comes back through unit() at its own address, word for word (every variable, year sign,
//      member, form and alternate), and units() and members() agree with the file
//   2. the units the file marks out of reach still come back by their address, isOutOfReach() tells, and members()
//      leaves out a member no reader reaches unless asked
//   3. a miss (no such variable, member, form, alternate or sign) gives null, never another member's words, and is
//      reported through onMiss unless the caller passed `missing` or { optional: true }
//   4. fill-ins: a value fills its token, a token with no value is kept, or becomes nothing with { missing: 'empty' }
//   5. the early slice: every unit of it equals the whole file's unit at the same address
//   6. the content is frozen: a caller cannot change a word
// In npm run check (build-reading-content.mjs --check holds the two files to the station, this holds the reader to
// the files).
//   node tools/qa-reading-content.mjs
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createReadingContent, fill, NONE } from '../src/content/readingContentCore.js';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(APP, 'src', 'content', f), 'utf8'));
const WHOLE = read('reading-content.json'); const EARLY = read('reading-content.eager.json');
const fails = []; const ok = [];
const check = (name, cond, detail = '') => { if (cond) ok.push(name); else fails.push(`${name}${detail ? `: ${detail}` : ''}`); };
function* unitsOf(variables) { for (const [id, signs] of Object.entries(variables)) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) yield [id, g, m, f, a, w]; }

// 1. every unit, through unit()
const misses = []; const rc = createReadingContent(WHOLE, { onMiss: (a) => misses.push(a) });
let n = 0; const wrong = [];
for (const [id, g, m, f, a, w] of unitsOf(WHOLE.variables)) { n++; if (rc.unit(id, m, f, a, { sign: g }) !== w) wrong.push(`${id} > ${g} > ${m} > ${f} > ${a}`); }
check(`1. every unit comes back through unit() at its own address (${n} units)`, !wrong.length && n === WHOLE.counts.units, wrong.length ? `${wrong.length} differ, first ${wrong[0]}` : `${n} units read, the file counts ${WHOLE.counts.units}`);
check('1. no miss was reported while reading the file\'s own units', !misses.length, `${misses.length} reported`);
check(`1. variables() lists the file's variables (${Object.keys(WHOLE.variables).length})`, JSON.stringify(rc.variables()) === JSON.stringify(Object.keys(WHOLE.variables)) && rc.variables().length === WHOLE.counts.variables);
const badSigns = Object.entries(WHOLE.variables).filter(([id, signs]) => JSON.stringify(rc.signs(id)) !== JSON.stringify(Object.keys(signs).filter((s) => s !== NONE).sort()));
check('1. signs() gives the year signs of each variable', !badSigns.length, badSigns.map(([id]) => id).slice(0, 3).join(', '));
const badUnits = Object.entries(WHOLE.variables).flatMap(([id, signs]) => Object.keys(signs).filter((g) => rc.units(id, { sign: g }) !== rc.units(id, { sign: g }) || JSON.stringify(rc.units(id, { sign: g })) !== JSON.stringify(signs[g])).map((g) => `${id} > ${g}`));
check('1. units() gives the members of each sign as the file holds them', !badUnits.length, badUnits.slice(0, 3).join(', '));

// 2. out of reach
const off = Object.entries(WHOLE.out_of_reach || {}).flatMap(([id, l]) => l.map((x) => [id, ...x]));
const offBad = off.filter(([id, g, m, f, a]) => typeof rc.unit(id, m, f, a, { sign: g }) !== 'string' || !rc.isOutOfReach(id, m, f, a, { sign: g }));
check(`2. a unit marked out of reach still comes back by its address, and isOutOfReach() tells (${off.length} units)`, off.length === WHOLE.counts.out_of_reach && !offBad.length, `${offBad.length} wrong, the file counts ${WHOLE.counts.out_of_reach}`);
let reachTold = 0; for (const [id, g, m, f, a] of unitsOf(WHOLE.variables)) if (rc.isOutOfReach(id, m, f, a, { sign: g })) reachTold++;
check('2. isOutOfReach() is true for those units and no other', reachTold === off.length, `${reachTold} told, ${off.length} marked`);
const offKey = new Set(off.map((x) => JSON.stringify(x))); const memBad = [];
for (const [id, signs] of Object.entries(WHOLE.variables)) for (const [g, members] of Object.entries(signs)) {
  const allOut = (m) => Object.entries(members[m]).every(([f, alts]) => Object.keys(alts).every((a) => offKey.has(JSON.stringify([id, g, m, f, a]))));
  const want = Object.keys(members).filter((m) => !allOut(m)).sort();
  if (JSON.stringify(rc.members(id, { sign: g })) !== JSON.stringify(want) || JSON.stringify(rc.members(id, { sign: g, outOfReach: true })) !== JSON.stringify(Object.keys(members).sort())) memBad.push(`${id} > ${g}`);
}
check('2. members() leaves out a member all of whose units are out of reach, and gives every member with { outOfReach: true }', !memBad.length, memBad.slice(0, 3).join(', '));

// 3. a miss
const [id0, g0, m0, f0, a0, w0] = unitsOf(WHOLE.variables).next().value;
const per = Object.keys(WHOLE.variables).find((id) => Object.keys(WHOLE.variables[id]).some((s) => s !== NONE));
const missesAt = [
  ['no such variable', ['no such variable', m0, f0, a0, { sign: g0 }]], ['no such member', [id0, 'no such member', f0, a0, { sign: g0 }]],
  ['no such form', [id0, m0, 'no such form', a0, { sign: g0 }]], ['no such alternate', [id0, m0, f0, 'no such alternate', { sign: g0 }]],
  ['no such sign', [id0, m0, f0, a0, { sign: 'no such sign' }]], ['a key of Object.prototype as a member', [id0, 'constructor', f0, a0, { sign: g0 }]],
  ['a key of Object.prototype as a variable', ['toString', m0, f0, a0, { sign: g0 }]],
  ...(per ? [['a variable written for each year sign, asked with no sign', [per, Object.keys(Object.values(WHOLE.variables[per]).find(Boolean))[0], NONE, NONE, {}]]] : []),
];
for (const [what, args] of missesAt) {
  misses.length = 0; const got = rc.unit(...args);
  check(`3. a miss (${what}) gives null and is reported through onMiss`, got === null && misses.length === 1 && misses[0].variable === args[0] && misses[0].member === args[1], `gave ${JSON.stringify(got)}, ${misses.length} reported`);
}
misses.length = 0; rc.unit('no such variable', m0, f0, a0, { missing: 'empty' }); rc.unit('no such variable', m0, f0, a0, { missing: 'keep' }); rc.unit('no such variable', m0, f0, a0, { optional: true });
check('3. a caller that passed `missing` or { optional: true } gets null and no report', misses.length === 0, `${misses.length} reported`);
check('3. with no onMiss a miss still gives null and nothing throws', createReadingContent(WHOLE).unit('no such variable', m0) === null);
check('3. a hit is never reported', (misses.length = 0, rc.unit(id0, m0, f0, a0, { sign: g0 }) === w0 && misses.length === 0));
let threw = false; try { createReadingContent({}); } catch { threw = true; }
check('3. a file that is no reading-content file is refused', threw);

// 4. fill-ins
check('4. a value fills its token', fill('{el} and {the archetype}', { el: 'Fire', 'the archetype': 'The Oak' }) === 'Fire and The Oak');
check('4. a token with no value is kept as it is', fill('{el} of {g}', { el: 'Fire' }) === 'Fire of {g}');
check('4. a token with no value becomes nothing with { missing: \'empty\' }', fill('{el} of {g}', { el: 'Fire' }, { missing: 'empty' }) === 'Fire of ');
const withToken = [...unitsOf(WHOLE.variables)].find(([, , , , , w]) => /\{[^{}]+\}/.test(w));
if (withToken) {
  const [id, g, m, f, a, w] = withToken; const name = /\{([^{}]+)\}/.exec(w)[1];
  check(`4. unit() fills a unit of the file (${id}, the token {${name}})`, rc.unit(id, m, f, a, { sign: g, values: { [name]: 'X' } }) === fill(w, { [name]: 'X' }) && !rc.unit(id, m, f, a, { sign: g, values: { [name]: 'X' } }).includes(`{${name}}`));
  check('4. unit() with no values gives the line with its tokens', rc.unit(id, m, f, a, { sign: g }) === w);
}

// 5. the early slice against the whole file
const er = createReadingContent(EARLY, { onMiss: (a) => misses.push(a) }); misses.length = 0;
let en = 0; const ewrong = [];
for (const [id, g, m, f, a, w] of unitsOf(EARLY.variables)) { en++; if (er.unit(id, m, f, a, { sign: g }) !== w || rc.unit(id, m, f, a, { sign: g }) !== w) ewrong.push(`${id} > ${g} > ${m} > ${f} > ${a}`); }
check(`5. every unit of the early slice is the whole file's unit at the same address (${en} units of ${Object.keys(EARLY.variables).join(', ')})`, en > 0 && en === EARLY.counts.units && !ewrong.length && !misses.length, ewrong.slice(0, 3).join(', '));
const eWhole = Object.keys(EARLY.variables).filter((id) => JSON.stringify(EARLY.variables[id]) !== JSON.stringify(WHOLE.variables[id]));
check('5. each variable of the early slice is whole: no member of it is missing from the slice', !eWhole.length, eWhole.join(', '));
misses.length = 0; const outside = Object.keys(WHOLE.variables).find((id) => !(id in EARLY.variables));
check('5. a variable that is not in the early slice is a miss there, reported', er.unit(outside, 'x') === null && misses.length === 1);

// 6. frozen
let changed = false; try { rc.units(id0, { sign: g0 })[m0][f0][a0] = 'changed'; } catch { /* strict mode throws: as wanted */ }
changed = rc.unit(id0, m0, f0, a0, { sign: g0 }) !== w0;
check('6. a caller cannot change a word of the content', !changed);

for (const f of fails) console.log(`✗ ${f}`);
console.log(fails.length ? `✗ qa-reading-content: ${fails.length} of ${ok.length + fails.length} checks failed` : `✓ qa-reading-content: the reader gives the file's own words (${n} units of ${rc.variables().length} variables through unit(), ${off.length} out of reach, the early slice's ${en} units equal the whole file's, a miss is null and reported). ${ok.length} checks.`);
process.exit(fails.length ? 1 : 0);
