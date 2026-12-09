// ===================================================================
// ELEMENTUM · qa-reading-content — the reader of the one content file, held to the file (B26 L0 part 6)
// ===================================================================
// The loader (src/content/readingContentCore.js) is what every screen will read its words through. This holds it
// to the files it reads: src/content/reading-content.json, its dev only part reading-content.dev.json (joined, as the
// design pass joins it), and the early slice reading-content.eager.json:
//   1. every unit of the file comes back through unit() at its own address, word for word (every variable, year sign,
//      member, form and alternate), and units() and members() agree with the file
//   2. the units the file marks out of reach still come back by their address, isOutOfReach() tells, and members()
//      leaves out a member no reader reaches unless asked
//   3. a miss (no such variable, member, form, alternate or sign) gives null, never another member's words, and is
//      reported through onMiss unless the caller passed `missing` or { optional: true }
//   4. fill-ins: a value fills its token, a token with no value is kept, or becomes nothing with { missing: 'empty' }
//   5. the early slice: every unit of it equals the whole file's unit at the same address
//   6. the content is frozen: a caller cannot change a word
//   7. the parts: no unit sits in two files, the whole is the two files joined, a reader of reading-content.json alone
//      (the live build) gives no dev only unit, addPart joins the part once, a part that brings a held unit or is not
//      the one the file names is refused whole, and the door readingContentDev.js gives the one reader's unit()
// In npm run check (build-reading-content.mjs --check holds the two files to the station, this holds the reader to
// the files).
//   node tools/qa-reading-content.mjs
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { createReadingContent, fill, joinPart, NONE } from '../src/content/readingContentCore.js';
import { readContentFiles } from './lib/readingContentFiles.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(APP, 'src', 'content', f), 'utf8'));
// the file every build ships, its dev only part, and the whole the two hold (joined: a unit in both files stops here)
const FILES = readContentFiles(APP); const MAIN = FILES.main; const DEV = FILES.parts.dev;
const WHOLE = FILES.whole; const EARLY = read('reading-content.eager.json');
const fails = []; const ok = [];
// keys sorted at every level: a variable kept in two files is read back in the order of the files, not of the keys
const sortedDeep = (o) => (o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sortedDeep(o[k])])) : o);
const check = (name, cond, detail = '') => { if (cond) ok.push(name); else fails.push(`${name}${detail ? `: ${detail}` : ''}`); };
function* unitsOf(variables) { for (const [id, signs] of Object.entries(variables)) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) yield [id, g, m, f, a, w]; }

// 1. every unit, through unit()
const misses = []; const rc = createReadingContent(MAIN, { onMiss: (a) => misses.push(a), parts: Object.values(FILES.parts) });
let n = 0; const wrong = [];
for (const [id, g, m, f, a, w] of unitsOf(WHOLE.variables)) { n++; if (rc.unit(id, m, f, a, { sign: g }) !== w) wrong.push(`${id} > ${g} > ${m} > ${f} > ${a}`); }
check(`1. every unit comes back through unit() at its own address (${n} units)`, !wrong.length && n === WHOLE.counts.units, wrong.length ? `${wrong.length} differ, first ${wrong[0]}` : `${n} units read, the file counts ${WHOLE.counts.units}`);
check('1. no miss was reported while reading the file\'s own units', !misses.length, `${misses.length} reported`);
check(`1. variables() lists the variables of the file and its part (${Object.keys(WHOLE.variables).length})`, JSON.stringify([...rc.variables()].sort()) === JSON.stringify(Object.keys(WHOLE.variables).sort()) && rc.variables().length === WHOLE.counts.variables && WHOLE.counts.variables === MAIN.counts.variables);
const badSigns = Object.entries(WHOLE.variables).filter(([id, signs]) => JSON.stringify(rc.signs(id)) !== JSON.stringify(Object.keys(signs).filter((s) => s !== NONE).sort()));
check('1. signs() gives the year signs of each variable', !badSigns.length, badSigns.map(([id]) => id).slice(0, 3).join(', '));
const badUnits = Object.entries(WHOLE.variables).flatMap(([id, signs]) => Object.keys(signs).filter((g) => rc.units(id, { sign: g }) !== rc.units(id, { sign: g }) || JSON.stringify(sortedDeep(rc.units(id, { sign: g }))) !== JSON.stringify(sortedDeep(signs[g]))).map((g) => `${id} > ${g}`));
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
check('3. with no onMiss a miss still gives null and nothing throws', createReadingContent(MAIN).unit('no such variable', m0) === null);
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

// 7. the parts
{
  const sha = (o) => 'sha256:' + crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
  check('7. the dev only part is named by the file: its name, its mark, and the digest the file holds for it', Boolean(DEV) && DEV.part === 'dev' && DEV.dev_only === true && typeof DEV.mark === 'string' && DEV.mark.length > 40 && MAIN.parts.dev.digest === DEV.digest && MAIN.parts.dev.dev_only === true && sha(DEV.variables) === DEV.digest);
  check('7. the digest of the file is the digest of the whole, and its counts are the whole\'s', sha(WHOLE.variables) === MAIN.digest && MAIN.counts.units === n && MAIN.held.units + DEV.counts.units === n && MAIN.held.out_of_reach + DEV.counts.out_of_reach === off.length, `held ${MAIN.held.units} + dev ${DEV.counts.units}, whole ${n}`);
  const mainN = [...unitsOf(MAIN.variables)].length; const devUnits = [...unitsOf(DEV.variables)];
  check(`7. no unit sits in two files (${mainN} in the file, ${devUnits.length} in the dev only part)`, mainN === MAIN.held.units && devUnits.length === DEV.counts.units && mainN + devUnits.length === n);
  // the live build: a reader of the file alone
  const liveMiss = []; const live = createReadingContent(MAIN, { onMiss: (a) => liveMiss.push(a) });
  const leaked = devUnits.filter(([id, g, m, f, a]) => live.unit(id, m, f, a, { sign: g, optional: true }) !== null);
  check('7. a reader of the file alone (the live build) gives no dev only unit', !leaked.length && live.parts().length === 0, leaked.slice(0, 2).map((x) => x.slice(0, 5).join(' > ')).join(', '));
  const [d0, dg, dm, df, da, dw] = devUnits[0];
  check('7. there a dev only unit is a miss, reported', live.unit(d0, dm, df, da, { sign: dg }) === null && liveMiss.length === 1);
  // joined
  const u = joinPart(live, DEV);
  check('7. joinPart joins the part and gives the reader\'s own unit(), which then gives the unit', u === live.unit && live.unit(d0, dm, df, da, { sign: dg }) === dw && JSON.stringify(live.parts()) === '["dev"]' && live.variables().length === WHOLE.counts.variables);
  check('7. joining the same part again does nothing', joinPart(live, DEV) === live.unit && live.variables().length === WHOLE.counts.variables);
  const bad = (part, why) => { const r = createReadingContent(MAIN); const before = r.variables().length; let threw = null; try { r.addPart(part); } catch (e) { threw = String(e.message); } check(`7. ${why} is refused whole`, Boolean(threw) && r.variables().length === before && r.parts().length === 0, threw || 'it was taken'); };
  const [h0, hg, hm, hf, ha] = unitsOf(MAIN.variables).next().value;
  bad({ ...DEV, variables: { ...DEV.variables, [h0]: { [hg]: { [hm]: { [hf]: { [ha]: 'again' } } } } } }, 'a part that brings a unit the file holds (no unit sits in two parts)');
  bad({ ...DEV, digest: 'sha256:' + '0'.repeat(64) }, 'a part that is not the one the file was built with');
  bad({ ...DEV, part: 'other' }, 'a part the file does not name');
  bad({ variables: DEV.variables }, 'a part with no name');
  // a mixed variable: some units in the file, some in the part, one address space
  const mixed = Object.keys(DEV.variables).filter((id) => id in MAIN.variables);
  check(`7. a variable drawn on both builds keeps its dev only units in the part and the others in the file (${mixed.length}: ${mixed.join(', ')})`, mixed.every((id) => [...unitsOf({ [id]: MAIN.variables[id] })].length + [...unitsOf({ [id]: DEV.variables[id] })].length === [...unitsOf({ [id]: WHOLE.variables[id] })].length));
  // the two web doors, as node loads them
  const door = await import('../src/content/readingContentLoader.js'); const devDoor = await import('../src/content/readingContentDev.js');
  check('7. the door of the dev only part gives the loader\'s own unit(), with the part joined', devDoor.unit === door.unit && door.unit(d0, dm, df, da, { sign: dg }) === dw && door.readingContent.parts().includes('dev'));
}

for (const f of fails) console.log(`✗ ${f}`);
console.log(fails.length ? `✗ qa-reading-content: ${fails.length} of ${ok.length + fails.length} checks failed` : `✓ qa-reading-content: the reader gives the file's own words (${n} units of ${rc.variables().length} variables through unit(), ${off.length} out of reach, ${MAIN.held.units} units in the file and ${DEV.counts.units} in the dev only part, no unit in both, the early slice's ${en} units equal the whole file's, a miss is null and reported). ${ok.length} checks.`);
process.exit(fails.length ? 1 : 0);
