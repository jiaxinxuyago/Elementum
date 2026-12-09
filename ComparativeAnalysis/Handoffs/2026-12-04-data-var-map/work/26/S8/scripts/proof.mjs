// B26 S8 proof (PLAN.md section 5, S batches). Run: node proof.mjs <worktree root> [<base ref>] [<main ref>] [--stack]
// --stack: on a stack merged with another batch, the rules that only hold for S8 alone are told and not failed (the
// file holds no new units but S8's, no other record changed, no tool changed). A union check of the merge replaces them.
// 1. Every new unit, read back with unit() from the built content file through the loader, equals the words the app
//    code holds, for every member and form of the 10 variables. The code side is taken by a route of its own, not the
//    one that wrote the station (spec.mjs reads the syntax tree): an exported table is imported, a table that is not
//    exported is evaluated from its exact source text (new Function), and where the engine makes the word the engine
//    is run on invented charts and every word it gives is compared.
// 2. The file holds no other unit of the 10 variables, and every other variable of the base is unchanged.
// 3. Under Elementum_App nothing differs from the base but the content file and the dev map copy.
// 4. The ten records: the station is the source, the flag is off, the lock base holds every unit, every code place
//    of source.also and of engine_keys names a line that holds what it says. A place is under one of the two, never
//    both, and the lock reads source.also only (shownFromCode of the map loader is asked).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = path.resolve(process.argv[2]);
const STACK = process.argv.includes('--stack');
const ARGS = process.argv.slice(2).filter((a) => a !== '--stack');
const BASE = ARGS[1] || '1482a04d';
const MAIN = ARGS[2] || 'origin/main';
const SRC = path.join(root, 'Elementum_App/src');
const require = createRequire('/home/user/elementum/Elementum_App/package.json');
const acorn = require('acorn'); const jsx = require('acorn-jsx'); const Parser = acorn.Parser.extend(jsx());
const out = []; const say = (s) => { out.push(s); console.log(s); };
let bad = 0; const fail = (s) => { bad++; if (bad <= 60) say(`  ✗ ${s}`); };
let alone = 0; const failAlone = (s) => { if (STACK) { alone++; say(`  (stack) ${s}`); } else fail(s); };

const { createReadingContent } = await import(path.join(SRC, 'content/readingContentLoader.js'));
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8'));
const unit = createReadingContent(content).unit;

// ---- the code, by its own source text
const text = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const astOf = new Map();
const ast = (f) => { if (!astOf.has(f)) astOf.set(f, Parser.parse(text(f), { ecmaVersion: 'latest', sourceType: 'module' })); return astOf.get(f); };
function nodes(f) { const list = []; const walk = (n) => { if (!n || typeof n.type !== 'string') return; list.push(n); for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } }; walk(ast(f)); return list; }
// the value of `const NAME = <expr>` in a file, evaluated from its source text, with the names it needs passed in
const constSrc = (f, name) => { const d = nodes(f).find((n) => n.type === 'VariableDeclarator' && n.id.name === name); if (!d) throw new Error(`${f}: no ${name}`); return text(f).slice(d.init.start, d.init.end); };
const constOf = (f, name, scope = {}) => new Function(...Object.keys(scope), `return (${constSrc(f, name)});`)(...Object.values(scope));

const V = { verb: 'code.chaptersResolve.LAND_VERB', bond: 'code.almanac.BOND_KIND', rarity: 'code.almanac.RARITY', tie: 'code.CompatB1.TIE', animal: 'code.yearSign.YEAR_ANIMAL', cue: 'code.AlmanacViews.CUE', react: 'code.yearReactions.REACTION_ID', hex: 'code.heluo.GRID', current: 'code.ProfileScreen.energy_current', hours: 'code.ChartResonanceScreen.HOURS' };
const IDS = Object.values(V);
const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
const members = (id) => axes.find((a) => a.id === id).members.map(String);
const expected = new Map(); // `${id} > ${member} > ${form}` -> words, the units the file must hold
const n = { tables: 0, run: 0 };
const same = (id, m, f, w) => {
  const k = `${id} > ${m} > ${f}`;
  if (expected.has(k) && expected.get(k) !== w) fail(`${k}: the code gives two words, ${JSON.stringify(expected.get(k))} and ${JSON.stringify(w)}`);
  expected.set(k, w); n.tables++;
  if (typeof w !== 'string' || !w) fail(`${k}: the code holds no word`);
  const got = unit(id, m, f); if (got !== w) fail(`${k}: the file has ${JSON.stringify(got)}, the code ${JSON.stringify(w)}`);
};
const isMember = (axis, m, what) => { if (!members(axis).includes(String(m))) fail(`${what}: ${m} is not a member of ${axis}`); };

// ======== 1a. tables
say('1a. Tables: every member and form against the code table (imported, or evaluated from its source text)');
const AI = 'engine/almanac/index.js'; const CH = 'components/reading/chaptersResolve.js'; const AR = 'components/dashboard/almanac/almanacResolve.js';
const almanac = await import(path.join(SRC, AI));
// the verb of a landing
const LAND_VERB = constOf(CH, 'LAND_VERB'); const VERB = constOf(AR, 'VERB');
for (const [k, w] of Object.entries(LAND_VERB)) { isMember('EVENT_KIND', k, 'LAND_VERB'); same(V.verb, k, '-', w); }
let lower = 0;
for (const [k, w] of Object.entries(VERB)) { isMember('EVENT_KIND', k, 'VERB'); lower++; if ((unit(V.verb, k, '-') || '').toLowerCase() !== w) fail(`VERB.${k}: ${w} is not the unit in lower case`); }
// the landing label of Life Chapters and the clause of the Almanac, as the code writes them: the verb sits first in the label
const labelTpl = nodes(CH).filter((x) => x.type === 'TemplateLiteral' && text(CH).slice(x.start, x.end).startsWith('`${LAND_VERB[kind]} your '));
if (labelTpl.length !== 1) fail('the landing label of chaptersResolve.js is not where it was');
// the classical name of a landing
const BOND_KIND = constOf(AI, 'BOND_KIND');
for (const [zh, kind] of Object.entries(BOND_KIND)) { isMember('EVENT_KIND', kind, 'BOND_KIND'); same(V.bond, kind, zh, zh); }
// how often a lead comes round
const RARITY = almanac.RARITY; const RARITY_EXACT = constOf(AI, 'RARITY_EXACT');
for (const [p, row] of Object.entries(RARITY)) { isMember('PERIOD', p, 'RARITY'); for (const [k, w] of Object.entries(row)) { isMember('LEAD_KIND', k, 'RARITY'); if (w) same(V.rarity, k, p, w); else if (unit(V.rarity, k, p) !== null) fail(`RARITY.${p}.${k} is empty and the file holds a word`); } }
// (the exact return is compared by running the engine in 1b: the table gives the two phrases, the engine the kind it leads as)
// the tie between two Day Masters
const TIE = constOf('components/dashboard/tabs/CompatB1.jsx', 'TIE');
for (const [m, t] of Object.entries(TIE)) { isMember('PAIR_RELATION', m, 'TIE'); same(V.tie, m, 'said', t.said); same(V.tie, m, 'sign', t.zh); }
// the animals
const ys = await import(path.join(SRC, 'engine/almanac/yearSign.js'));
const ANIMAL_2 = constOf('components/dashboard/almanac/AlmanacViews.jsx', 'YEAR_ANIMAL');
for (const [b, w] of Object.entries(ys.YEAR_ANIMAL)) { isMember('BRANCH', b, 'YEAR_ANIMAL'); isMember('ANIMAL', w, 'YEAR_ANIMAL'); same(V.animal, w, '-', w); if (ANIMAL_2[b] !== w) fail(`AlmanacViews.jsx YEAR_ANIMAL.${b}`); }
if (Object.keys(ANIMAL_2).length !== 12) fail('AlmanacViews.jsx YEAR_ANIMAL');
// the word of a part of life
const CUE = constOf('components/dashboard/almanac/AlmanacViews.jsx', 'CUE'); const YEAR_CUE = constOf('components/journey/DepthViews.jsx', 'YEAR_CUE');
for (const [m, w] of Object.entries(CUE)) { isMember('DOMAIN_STATE', m, 'CUE'); same(V.cue, m, '-', w); if (YEAR_CUE[m] !== w) fail(`YEAR_CUE.${m}`); }
if (Object.keys(YEAR_CUE).length !== Object.keys(CUE).length) fail('YEAR_CUE');
// the reactions of a year
const yr = await import(path.join(SRC, 'engine/almanac/yearReactions.js'));
for (const [zh, id] of Object.entries(yr.REACTION_ID)) { isMember('YEAR_REACTION', id, 'REACTION_ID'); if (zh !== id) same(V.react, id, '-', zh); else if (unit(V.react, id, '-') !== null) fail(`${id} has no classical name and the file holds a word`); }
const TABLE = constOf('engine/almanac/yearReactions.js', 'TABLE');
for (const row of TABLE) { const id = yr.REACTION_ID[row[2]]; if (!id || unit(V.react, id, '-') !== row[2]) fail(`TABLE ${row[2]}`); }
// the hexagrams
const HL = 'engine/almanac/heluo.js';
const GRID = constOf(HL, 'GRID');
for (const row of Object.values(GRID)) for (const [num, zh] of row) { isMember('HEXAGRAM', num, 'GRID'); same(V.hex, String(num), '-', zh); }
const WORLD = constOf('engine/almanac/yearReactions.js', 'WORLD');
for (const [y, [num, zh]] of Object.entries(WORLD)) if (unit(V.hex, String(num), '-') !== zh) fail(`WORLD ${y}: ${zh}`);
// the energy current: the expression of ProfileScreen.jsx, run for each polarity
const energyCurrent = new Function('chart', `return (${constSrc('components/dashboard/tabs/ProfileScreen.jsx', 'energyCurrent')});`);
for (const m of members('POLARITY')) same(V.current, m, '-', energyCurrent({ dayMaster: { polarity: m } }));
// the twelve hours
const HOURS = constOf('components/dashboard/ChartResonanceScreen.jsx', 'HOURS');
for (const h of HOURS) { isMember('BRANCH', h.br, 'HOURS'); same(V.hours, h.br, 'sign', h.br); same(V.hours, h.br, 'animal', h.animal); same(V.hours, h.br, 'window', h.win); }
say(`  ${n.tables} comparisons with the code tables, ${expected.size} distinct units. The ${lower} lower-case verbs of almanacResolve.js VERB equal the unit in lower case.`);

// ======== 1b. the engine is run on invented charts: every word it gives is the unit at its address
say('1b. The engine run on invented charts: every word it gives equals the unit at its address');
const { calculateBaziChart } = await import(path.join(SRC, 'engine/calculator.js'));
const heluo = await import(path.join(SRC, HL));
// invented births: a fixed pseudo-random spread over 1940 to 2010, and one birth a month through 1964 to 1967 (sixty
// years before the years read, so a year and a month can return a pillar exactly). Never a real person's birth.
let seed = 20261208; const rnd = (k) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % k; };
const births = [];
for (let i = 0; i < 160; i++) births.push({ year: 1940 + rnd(71), month: 1 + rnd(12), day: 1 + rnd(28), hour: rnd(24), gender: i % 2 ? 'female' : 'male' });
for (let y = 1964; y <= 1967; y++) for (let m = 1; m <= 12; m++) births.push({ year: y, month: m, day: 10 + ((y + m) % 15), hour: (m * 2 + 1) % 24, gender: (y + m) % 2 ? 'female' : 'male' });
if (births.some((b) => b.year === 1995 && b.month === 4 && b.day === 29)) throw new Error('a birth the rules name');
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const met = new Set(); const seenWord = { bond: 0, rarity: 0, animal: 0, react: 0, hex: 0 };
const meet = (id, m, f) => met.add(`${id} > ${m} > ${f}`);
const exactType = Object.keys(BOND_KIND); // the bond names the table holds: a type that is none of them is the exact return
let reads = 0; let exactReads = 0; const exactKinds = new Set();
const checkRead = (r) => {
  reads++;
  for (const b of r.bonds) {
    seenWord.bond++; meet(V.bond, b.kind, b.type);
    if (unit(V.bond, b.kind, b.type) !== b.type) fail(`a ${r.kind} gives the landing ${b.kind} ${b.type}, the file ${JSON.stringify(unit(V.bond, b.kind, b.type))}`);
    if (!exactType.includes(b.type)) { exactKinds.add(`${b.kind} ${b.type}`); if (!expected.has(`${V.bond} > ${b.kind} > ${b.type}`)) { expected.set(`${V.bond} > ${b.kind} > ${b.type}`, b.type); } }
  }
  // the phrase the engine gives, against the unit at the address of the lead: the exact return reads exact.<period>
  const isExact = r.lead.type !== undefined && !exactType.includes(r.lead.type);
  const form = isExact && unit(V.rarity, r.lead.kind, `exact.${r.kind}`) !== null ? `exact.${r.kind}` : r.kind;
  const u = unit(V.rarity, r.lead.kind, form);
  if (isExact) exactReads++;
  if ((u ?? '') !== r.rarity) fail(`a ${r.kind} led by ${r.lead.key}${r.lead.type ? ` (${r.lead.type})` : ''} gives "${r.rarity}", the file ${JSON.stringify(u)} at ${r.lead.kind} ${form}`);
  if (r.rarity) { seenWord.rarity++; meet(V.rarity, r.lead.kind, form); if (isExact && !expected.has(`${V.rarity} > ${r.lead.kind} > ${form}`)) expected.set(`${V.rarity} > ${r.lead.kind} > ${form}`, r.rarity); }
  if (isExact && RARITY_EXACT[r.kind] && r.rarity !== RARITY_EXACT[r.kind]) fail(`an exact return of a ${r.kind} gives "${r.rarity}", RARITY_EXACT holds "${RARITY_EXACT[r.kind]}"`);
};
let charts = 0;
for (const b of births) {
  const chart = calculateBaziChart({ ...b, location: 'Beijing' });
  const ctx = almanac.almanacContext(chart, { birthDate: iso(b.year, b.month, b.day) });
  charts++;
  // 120 days with the freshness rule, as the app reads them, every month of 2024 to 2028, every year of 2020 to 2035
  for (const r of almanac.leadsFor(ctx, iso(2026, 1 + (charts % 9), 1), 120)) checkRead(r);
  for (let y = 2024; y <= 2028; y++) for (let m = 1; m <= 12; m++) { const d = iso(y, m, 20); checkRead(almanac.readPeriod(ctx, almanac.periodOf('month', d), { asOf: d })); }
  for (let y = 2020; y <= 2035; y++) {
    const d = iso(y, 7, 1); checkRead(almanac.readPeriod(ctx, almanac.periodOf('year', d), { asOf: d }));
    const s = ys.yearSign(chart, y);
    seenWord.animal++; meet(V.animal, s.animal, '-'); if (unit(V.animal, s.animal, '-') !== s.animal) fail(`the year ${y} gives the animal ${s.animal}`);
    for (const x of s.reactions) {
      const id = x.id.split('.')[0];
      if (x.name === id) { if (unit(V.react, id, '-') !== null) fail(`${id} prints no name`); continue; } // no classical name: the page prints no mark
      seenWord.react++; meet(V.react, id, '-'); if (unit(V.react, id, '-') !== x.name) fail(`the year ${y} gives the reaction ${x.name}, the file ${JSON.stringify(unit(V.react, id, '-'))} at ${id}`);
    }
    for (const h of [s.hexagram, s.world]) if (h) { seenWord.hex++; meet(V.hex, String(h.number), '-'); if (unit(V.hex, String(h.number), '-') !== h.zh) fail(`the year ${y} gives the hexagram ${h.number} ${h.zh}`); }
  }
}
// every six-line figure through the engine's own hexOf
for (let i = 0; i < 64; i++) { const lines = [0, 1, 2, 3, 4, 5].map((k) => (i >> k) & 1); const h = heluo.hexOf(lines); meet(V.hex, String(h.number), '-'); if (unit(V.hex, String(h.number), '-') !== h.zh) fail(`hexOf ${lines.join('')}: ${h.number} ${h.zh}`); }
n.run = seenWord.bond + seenWord.rarity + seenWord.animal + seenWord.react + seenWord.hex + 64;
const metOf = (id) => { const all = [...expected.keys()].filter((k) => k.startsWith(`${id} > `)); return `${all.filter((k) => met.has(k)).length} of ${all.length}`; };
say(`  ${charts} invented charts, ${reads} readings of a day, a month or a year (readPeriod), ${charts * 16} year signs (yearSign), 64 figures (hexOf).`);
say(`  landings: ${seenWord.bond} bonds, each type equal to the unit at its kind and type. Units met: ${metOf(V.bond)}. The exact return is led as: ${[...exactKinds].join(', ') || 'never met'}.`);
say(`  rarity: ${seenWord.rarity} phrases, each equal to the unit at the lead and the period (${exactReads} readings led by an exact return, read at exact.month or exact.year). Units met: ${metOf(V.rarity)}.`);
say(`  animals: ${seenWord.animal} year signs, units met ${metOf(V.animal)}. reactions: ${seenWord.react} names, units met ${metOf(V.react)}. hexagrams: ${seenWord.hex} from year signs and world signs and 64 from hexOf, units met ${metOf(V.hex)}.`);
for (const id of [V.bond, V.animal, V.react, V.hex]) { const all = [...expected.keys()].filter((k) => k.startsWith(`${id} > `)); for (const k of all) if (!met.has(k)) fail(`${k} was never given by the engine`); }
if (exactReads === 0) fail('no reading was led by an exact return');
for (const p of Object.keys(RARITY_EXACT)) if (![...met].some((k) => k.startsWith(`${V.rarity} > `) && k.endsWith(`> exact.${p}`))) fail(`RARITY_EXACT.${p} was never given by the engine`);
const rarityNotMet = [...expected.keys()].filter((k) => k.startsWith(`${V.rarity} > `) && !met.has(k)).map((k) => k.split(' > ').slice(1).join(' '));
say(`  rarity phrases the table holds and no reading of this run gave (${rarityNotMet.length}): ${rarityNotMet.join(', ') || 'none'}. They equal the table (1a).`);

// ======== 2. the file holds these units and no other of the 10, and the base's variables are unchanged
say('2. The content file against the base and main');
let n10 = 0;
for (const id of IDS) for (const [sign, ms] of Object.entries(content.variables[id] || {})) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const [a, w] of Object.entries(alts)) {
  n10++;
  if (sign !== '-' || a !== '-') fail(`${id} ${m} ${f}: sign ${sign}, alternate ${a}`);
  const k = `${id} > ${m} > ${f}`;
  if (!expected.has(k)) fail(`the file holds ${k}, which the code does not give`); else if (expected.get(k) !== w) fail(`${k} differs`);
}
for (const k of expected.keys()) { const [id, m, f] = k.split(' > '); if (unit(id, m, f) === null) fail(`the file lacks ${k}`); }
say(`  ${n10} units of the 10 variables in the file, ${expected.size} the code gives: ${n10 === expected.size ? 'the same set' : 'NOT the same set'}.`);
if (n10 !== expected.size) fail('the set differs');
const perVar = IDS.map((id) => `${id.replace('code.', '')} ${[...expected.keys()].filter((k) => k.startsWith(`${id} > `)).length}`).join(', ');
say(`  by variable: ${perVar}.`);
const show = (ref) => JSON.parse(execFileSync('git', ['-C', root, 'show', `${ref}:Elementum_App/src/content/reading-content.json`], { encoding: 'utf8', maxBuffer: 1 << 27 }));
const base = show(BASE);
const baseIds = Object.keys(base.variables); let changed = 0;
for (const id of baseIds) if (JSON.stringify(base.variables[id]) !== JSON.stringify(content.variables[id])) { changed++; fail(`${id} changed against the base`); }
const added = Object.keys(content.variables).filter((id) => !(id in base.variables));
if (IDS.some((id) => !added.includes(id))) fail('a variable of S8 was in the base already');
if (JSON.stringify(added.sort()) !== JSON.stringify([...IDS].sort())) failAlone(`${added.length - IDS.length} added variables are not of S8: ${added.filter((id) => !IDS.includes(id)).join(', ')}`);
// out of reach: the base's, and the cells of S8's own records the map names (the four rarity phrases no month or year leads with)
const offNow = { ...content.out_of_reach }; const offMine = {};
for (const id of IDS) if (id in offNow) { offMine[id] = offNow[id]; delete offNow[id]; }
if (JSON.stringify(base.out_of_reach) !== JSON.stringify(offNow)) failAlone('out_of_reach of the other variables differs from the base');
if (content.counts.units - base.counts.units !== expected.size) failAlone(`the file grew by ${content.counts.units - base.counts.units} units, not ${expected.size}`);
say(`  base (${BASE}, the round 3 stack): ${base.counts.units} units of ${baseIds.length} variables, ${changed} changed. Now ${content.counts.units} units of ${content.counts.variables} variables: added ${added.length} variables, ${content.counts.units - base.counts.units} units. out_of_reach of the other variables equal: ${JSON.stringify(base.out_of_reach) === JSON.stringify(offNow)}. Of S8: ${Object.entries(offMine).map(([id, l]) => `${id.replace('code.', '')} ${l.map((c) => c.filter((x) => x !== '-').join(' ')).join(', ')}`).join(' | ') || 'none'}.`);
const main = show(MAIN); let mainChanged = 0;
for (const id of Object.keys(main.variables)) if (JSON.stringify(main.variables[id]) !== JSON.stringify(content.variables[id])) { mainChanged++; fail(`${id} changed against main`); }
say(`  main (${MAIN}): ${main.counts.units} units of ${Object.keys(main.variables).length} variables, ${mainChanged} changed.`);

// ======== 3. the app is the base's
const diff = execFileSync('git', ['-C', root, 'diff', '--name-only', BASE, '--', 'Elementum_App'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const dirty = execFileSync('git', ['-C', root, 'status', '--porcelain', '--', 'Elementum_App'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const other = diff.filter((f) => !['Elementum_App/src/content/reading-content.json', 'Elementum_App/src/components/dev/dataVarMap.generated.json'].includes(f));
say(`3. Elementum_App against ${BASE}: ${diff.length} files differ (${diff.join(', ') || 'none'}). Other than the content file and the dev map copy: ${other.length}. Uncommitted under Elementum_App: ${dirty.length}.`);
for (const f of other) failAlone(`${f} differs from the base`);

// ======== 4. the ten records
const vars = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
const baseVars = JSON.parse(execFileSync('git', ['-C', root, 'show', `${BASE}:Reading/Database/datamap/variables.json`], { encoding: 'utf8', maxBuffer: 1 << 27 })).variables;
let places = 0; let keyPlaces = 0; let locked = 0; let otherRecords = 0; let outOfReachSaid = '';
const { shownFromCode } = await import(path.join(root, 'Elementum_App/tools/datamap/load.mjs'));
for (const v of vars) {
  const b = baseVars.find((x) => x.id === v.id);
  if (!IDS.includes(v.id)) { if (JSON.stringify(b) !== JSON.stringify(v)) { otherRecords++; failAlone(`the record of ${v.id} changed`); } continue; }
  if (v.source.kind !== 'station' || !v.source.path.startsWith('00_NAMED/') || !/^candidates\.\w+$/.test(v.source.key)) fail(`${v.id}: source`);
  if (v.flags.includes('NOT_IN_STATION') || (v.flag_note || {}).NOT_IN_STATION) fail(`${v.id}: NOT_IN_STATION`);
  const mine = [...expected.keys()].filter((k) => k.startsWith(`${v.id} > `)).length;
  const off = v.written_unreachable || 0;
  if (v.units + off !== mine || v.written !== v.units) fail(`${v.id}: units ${v.units}, written ${v.written}, out of reach ${off}, the code gives ${mine}`);
  // a word marked out of reach is one the engine never gave in the run of 1b, and the file lists it under out_of_reach
  if (v.id === V.rarity) {
    const marked = (v.written_unreachable_cells || []).map((c) => c.replace(/^rarity\./, '').split('.').join(' ')).sort();
    if (JSON.stringify(marked) !== JSON.stringify([...rarityNotMet].sort())) fail(`rarity: marked out of reach ${marked.join(', ') || 'none'}, never given by the engine ${rarityNotMet.join(', ') || 'none'}`);
    const listed = (content.out_of_reach[v.id] || []).map((c) => `${c[1]} ${c[2]}`).sort();
    if (JSON.stringify(listed) !== JSON.stringify(marked)) fail(`rarity: the content file lists ${listed.join(', ') || 'none'} out of reach`);
    outOfReachSaid = `The ${marked.length} rarity phrases the record marks out of reach (${marked.join(', ')}) are the ${rarityNotMet.length} no reading gave, and the content file lists them under out_of_reach.`;
  } else if (off || (content.out_of_reach[v.id] || []).length) fail(`${v.id}: a word out of reach`);
  if (Object.keys(v.lock_base || {}).length !== mine) fail(`${v.id}: lock base ${Object.keys(v.lock_base || {}).length} of ${mine}`);
  locked += Object.keys(v.lock_base || {}).length;
  for (const k of ['id', 'type', 'axis', 'count', 'forms', 'form_axis', 'alternates', 'status', 'pages', 'cells_with_no_line', 'proof', 'name']) if (JSON.stringify(b[k]) !== JSON.stringify(v[k])) fail(`${v.id}: ${k} changed`);
  // the count of the base is the count of today: the units in reach and the written words out of reach
  if (b.units !== v.units + off || b.written !== v.written + off) fail(`${v.id}: the base counted ${b.units} units, now ${v.units} and ${off} out of reach`);
  if (!off && JSON.stringify(b.units_reason) !== JSON.stringify(v.units_reason)) fail(`${v.id}: units_reason changed`);
  // the lock waits on the files of source.also only: a file named only under engine_keys is not among them
  const lockFiles = shownFromCode(v); const alsoFiles = new Set(v.source.also.map((a) => `Elementum_App/src/${a.split(':')[0]}`));
  if (JSON.stringify([...lockFiles].sort()) !== JSON.stringify([...alsoFiles].sort())) fail(`${v.id}: the lock reads ${lockFiles.join(', ')}, source.also names ${[...alsoFiles].join(', ')}`);
  const at = (a) => a.split(' ')[0];
  for (const k of v.engine_keys || []) if (v.source.also.some((a) => at(a) === at(k))) fail(`${v.id}: ${at(k)} is under source.also and under engine_keys`);
  if ('engine_keys' in b) fail(`${v.id}: the base held engine_keys already`);
  for (const a of [...v.source.also, ...(v.engine_keys || [])]) {
    if (v.source.also.includes(a)) places++; else keyPlaces++;
    const m = /^([\w./-]+\.(?:jsx|js)):(\d+)(?: ([^\s(]\S*))? \((.*)\)$/.exec(a);
    if (!m) { fail(`${v.id}: cannot read ${a}`); continue; }
    const l = text(m[1]).split('\n')[Number(m[2]) - 1] || '';
    if (m[3] && !(/^[A-Za-z_$][\w$]*$/.test(m[3]) ? new RegExp(`\\b${m[3]}\\b`).test(l) : l.includes(m[3]))) fail(`${v.id}: ${m[1]}:${m[2]} does not hold ${m[3]}`);
    if (!v.source.also.includes(a) && !m[3]) fail(`${v.id}: ${m[1]}:${m[2]} under engine_keys has no name`);
    // a place holds at least one word of the variable, in the case the code writes it
    const words = [...expected.entries()].filter(([k]) => k.startsWith(`${v.id} > `)).map(([, w]) => w);
    const block = text(m[1]).split('\n').slice(Number(m[2]) - 1, Number(m[2]) + 12).join('\n');
    if (!words.some((w) => l.includes(w) || l.includes(w.toLowerCase()) || (m[3] && block.includes(w)))) fail(`${v.id}: ${m[1]}:${m[2]} holds none of its words`);
  }
}
say(`4. The ten records: the station is the source, NOT_IN_STATION off, units and written as the code gives, the lock base holds ${locked} words, ${places} code places under source.also and ${keyPlaces} under engine_keys each name a line that holds a word of the variable (and the name given), none under both, and the lock reads the files of source.also only. Every other field the map counts by is unchanged. ${outOfReachSaid} Other records changed: ${otherRecords}.`);

say(bad ? `FAIL: ${bad} problems` : `PASS: ${expected.size} units of 10 variables equal the code (${n.tables} table comparisons, ${n.run} words given by the engine on ${charts} invented charts), the base and main unchanged.${STACK ? ` On a merged stack: ${alone} lines above are another batch's and are for the union check.` : ''}`);
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), process.env.PROOF_OUT || (STACK ? 'proof-stack.out.txt' : 'proof.out.txt')), out.join('\n') + '\n');
process.exit(bad ? 1 : 0);
