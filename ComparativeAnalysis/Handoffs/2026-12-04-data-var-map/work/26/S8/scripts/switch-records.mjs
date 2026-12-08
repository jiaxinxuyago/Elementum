// B26 S8: switch the 10 records of variables.json from code to the station. Only these records change.
// Each code place that still holds the words goes under source.also: `<file>:<line> <NAME> (<note>)`. The name is
// checked on its line, and so is each word a place is said to hold. NOT_IN_STATION comes off (one flag rule, round 2).
// A place where a word is only a key of the engine (a table keyed by it, a test on it) and is never printed from there
// is not a copy of the display word (coordinator's ruling of 8 December 2026 on owner Q35). It goes under the record's
// own field `engine_keys`, in the same form, which the lock and the copy check do not read: they read source.also.
//   node switch-records.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
import { spec, F } from './spec.mjs';

const root = process.argv[2];
const VARS = path.join(root, 'Reading/Database/datamap/variables.json');
const text = fs.readFileSync(VARS, 'utf8');
const doc = JSON.parse(text);
if (JSON.stringify(doc, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back');
const s = spec(root); const cr = s.cr;
const placeOf = (id) => s.prov.find((p) => p.variable === id).places;
const line = (file, n) => fs.readFileSync(path.join(root, 'Elementum_App/src', file), 'utf8').split('\n')[n - 1] || '';
const READS = 'The app reads this code copy until its B26 batch switches the screen.';
const KEY = 'A key of the engine, never printed from here. By owner Q35 it stays in code.';
// an entry: `<file>:<line> <NAME> (<note>)`. The name is checked on its line, and each word of `holds` too.
const entry = (place, name, note, holds = []) => {
  const [file, n] = place.split(':');
  const l = line(file, Number(n));
  if (name && !new RegExp(`\\b${name}\\b`).test(l)) throw new Error(`${place} does not hold ${name}`);
  for (const w of holds) if (!l.includes(w)) throw new Error(`${place} does not hold ${w}`);
  return `${place}${name ? ` ${name}` : ''}${note ? ` (${note})` : ''}`;
};
// every line of a file where a string or a key is exactly one of the words, by the syntax tree: { line: [words] }
const exact = (file, words) => {
  const out = {};
  for (const n of cr.find(file, (x) => (x.type === 'Literal' && words.includes(x.value)) || (x.type === 'Property' && !x.computed && x.key.type === 'Identifier' && words.includes(x.key.name)))) {
    const w = n.type === 'Literal' ? n.value : n.key.name;
    (out[cr.line(n)] ||= []).includes(w) || out[cr.line(n)].push(w);
  }
  return out;
};
const P = (id) => placeOf(id);

// ---- the bond names: every place that holds one exactly
const BOND = Object.values(s.extra.bond.names).flat();
const bondAt = (file) => exact(file, BOND);
const bondAlso = []; const bondKeys = [];
{
  const AI = 'engine/almanac/index.js'; const CD = 'engine/depth/chartDepth.js'; const CH = 'components/reading/chaptersResolve.js'; const DR = 'components/reading/depthResolve.js'; const SE = 'engine/depth/season.js';
  const [tbl, own] = P('code.almanac.BOND_KIND');
  const said = new Set();
  const add = (list, file, n, name, note, words) => { said.add(`${file}:${n}`); list.push(entry(`${file}:${n}`, name, note, words)); };
  const ai = bondAt(AI); const cd = bondAt(CD); const ch = bondAt(CH); const dr = bondAt(DR); const se = bondAt(SE);
  // printed: the engine that finds the bonds writes each name as the type of a bond, and the year page prints the type
  Object.entries(cd).forEach(([n, ws], i) => add(bondAlso, CD, Number(n), '', `${ws.join(' and ')}, the type branchBonds gives a bond: the string the year page prints.${i ? '' : ` ${READS}`}`, ws));
  add(bondAlso, AI, Number(own.split(':')[1]), '', `${s.extra.bond.ownType}, the type of the bond the Almanac engine writes for the exact return of a pillar, printed the same way`, ai[own.split(':')[1]]);
  // keys: a table keyed by the names, or a test on the type of a bond
  add(bondKeys, AI, Number(tbl.split(':')[1]), 'BOND_KIND', `a table keyed by the seven names, each with its kind. ${KEY}`, ai[tbl.split(':')[1]]);
  for (const [n, ws] of Object.entries(ai)) if (!said.has(`${AI}:${n}`)) add(bondKeys, AI, Number(n), '', `${ws.join(' and ')} in a test of the type of a bond. ${KEY}`, ws);
  const tableOf = (file, n) => { const m = /const\s+([A-Z_]+)\s*=/.exec(line(file, n)); return m ? m[1] : ''; };
  for (const [file, hits] of [[CH, ch], [DR, dr], [SE, se]]) for (const [n, ws] of Object.entries(hits)) {
    const t = tableOf(file, Number(n));
    add(bondKeys, file, Number(n), t, t ? `a table keyed by the names. ${KEY}` : `${ws.join(', ')} in a test or a bond made by the code. ${KEY}`, ws);
  }
}
// ---- the reaction names: the places in the year engine
const reactAlso = (() => {
  const YR = 'engine/almanac/yearReactions.js';
  const [idAt, tableAt, ...pushes] = P('code.yearReactions.REACTION_ID');
  const names = Object.keys(s.extra.reaction.rid).filter((k) => s.extra.reaction.rid[k] !== k);
  const hits = exact(YR, names);
  const keys = [entry(idAt, 'REACTION_ID', `a table keyed by the thirteen names, each with its id. ${KEY}`, hits[idAt.split(':')[1]])];
  const out = [];
  const tl = Number(tableAt.split(':')[1]);
  const rows = Object.keys(hits).map(Number).filter((n) => n > tl && !pushes.includes(`${YR}:${n}`)).sort((a, b) => a - b);
  out.push(entry(tableAt, 'TABLE', `the name of each row, lines ${rows[0]} to ${rows[rows.length - 1]}: the name the engine gives a reaction, which the year page prints. ${READS}`));
  for (const n of rows) out.push(entry(`${YR}:${n}`, '', `TABLE: ${hits[n].join(', ')}`, hits[n]));
  for (const p of pushes) out.push(entry(p, '', `${hits[p.split(':')[1]].join(', ')}, typed in a push`, hits[p.split(':')[1]]));
  if (Object.keys(hits).length !== 1 + rows.length + pushes.length) throw new Error('a line of yearReactions.js holds a name and is not listed');
  return { also: out, keys };
})();
// ---- the two words of the current, typed again as the labels of a choice: every line that holds one, by the syntax tree
const currentChoices = (() => {
  const words = Object.values(s.files[F.polarity].energy_current);
  const out = [];
  for (const f of ['components/onboarding/OnboardingSteps.jsx', 'components/dashboard/CompatFriendSteps.jsx', 'components/dashboard/CompatFriendB1.jsx']) {
    const hits = cr.find(f, (x) => (x.type === 'Literal' && words.includes(x.value)) || (x.type === 'JSXText' && words.includes(x.value.trim())));
    if (hits.length !== 2) throw new Error(`${f}: ${hits.length} labels of the current, not 2`);
    for (const n of hits) { const w = n.type === 'Literal' ? n.value : n.value.trim(); out.push(entry(`${f}:${cr.line(n)}`, '', `${w}, the same word typed as the label of a choice of the current. A fixed label of its page in the map`, [w])); }
  }
  return out;
})();
const cue = P('code.AlmanacViews.CUE');
const SW = {
  'code.chaptersResolve.LAND_VERB': { path: F.event, key: 'candidates.land_verb',
    also: [entry(P('code.chaptersResolve.LAND_VERB')[0], 'LAND_VERB', `the six verbs with a capital, set before "your {gate name}". ${READS}`), entry(P('code.chaptersResolve.LAND_VERB')[1], 'VERB', 'the same six verbs with a small first letter, set into the landing clause')],
    more: 'The second table holds the word in lower case: a reader of the station takes the word and lowers it.' },
  'code.almanac.BOND_KIND': { path: F.event, key: 'candidates.sign_zh', also: bondAlso, engineKeys: bondKeys,
    more: 'The form of a word is the name the engine gives the bond (b.type), so a page reads the word of its kind and its type. The names stay keys of the engine (owner Q35): each place where a name is only a key, never printed, is under engine_keys, which the lock does not wait on. The same characters in other tables are other words: calculator.js detectPatterns (zh of a pattern of the chart, not printed), BlueprintFigures.jsx TIE_ZH and the bond label of depthResolve.js.' },
  'code.almanac.RARITY': { path: F.lead, key: 'candidates.rarity',
    also: [entry(P('code.almanac.RARITY')[0], 'RARITY', `a phrase for each lead of a day, a month and a year, lines ${Number(P('code.almanac.RARITY')[0].split(':')[1]) + 1} to ${Number(P('code.almanac.RARITY')[0].split(':')[1]) + 3}. ${READS}`), entry(P('code.almanac.RARITY')[1], 'RARITY_EXACT', 'the two phrases of the exact return of a pillar, a month and a year')],
    more: 'Forms: day, month and year (PERIOD). The two phrases of RARITY_EXACT sit under punish as exact.month and exact.year: the exact return of a pillar is led as a punish, and the engine keeps the choice.' },
  'code.CompatB1.TIE': { path: F.pair, key: 'candidates.tie', also: [entry(P('code.CompatB1.TIE')[0], 'TIE', `said and zh of the five relations, lines ${Number(P('code.CompatB1.TIE')[0].split(':')[1]) + 1} to ${Number(P('code.CompatB1.TIE')[0].split(':')[1]) + 5}. ${READS}`)],
    more: 'Forms: said (the sentence) and sign (the sign, zh in the code).' },
  'code.yearSign.YEAR_ANIMAL': { path: F.animal, key: 'candidates.name', also: [entry(P('code.yearSign.YEAR_ANIMAL')[0], 'YEAR_ANIMAL', `the twelve names by the branch of the year. ${READS}`), entry(P('code.yearSign.YEAR_ANIMAL')[1], 'YEAR_ANIMAL', 'a second copy of the twelve names, handed to the year page in its kit')],
    more: 'The member is the animal, and the engine keeps the branch of the year as its key (owner Q35).' },
  'code.AlmanacViews.CUE': { path: F.state, key: 'candidates.cue',
    also: [entry(cue[0], 'CUE', `the four words. ${READS}`), entry(cue[1], 'YEAR_CUE', 'its own copy of the four words, read by a domain page'), ...cue.slice(2).map((p) => entry(p, '', 'the word of quiet, typed for a part that is not lit', [s.files[F.state].cue.quiet]))] },
  'code.yearReactions.REACTION_ID': { path: F.reaction, key: 'candidates.name_zh', also: reactAlso.also, engineKeys: reactAlso.keys,
    more: 'The member is the id of the reaction, and the names stay keys of the engine (owner Q35): REACTION_ID, the table keyed by them, is under engine_keys, which the lock does not wait on. The same characters in content/tgPatterns.js (TG_PATTERN.name_zh) and in the structure rules (chartDepth.js, depthResolve.js BREAKER) are other words.' },
  'code.heluo.GRID': { path: F.hexagram, key: 'candidates.name_zh',
    also: [entry(P('code.heluo.GRID')[0], 'GRID', `the 64 names with their King Wen numbers, lines ${Number(P('code.heluo.GRID')[0].split(':')[1]) + 1} to ${Number(P('code.heluo.GRID')[0].split(':')[1]) + 8}. ${READS}`), entry(P('code.heluo.GRID')[1], 'WORLD', `the name of the world sign of each entered year, ${Object.keys(s.extra.hex.world).length} of the 64`)],
    more: 'The member is the King Wen number, and the engine keeps the grid (owner Q35). Eight of the names are also the names of the eight trigrams (TRI in heluo.js), which are keys of the engine and not these words.' },
  'code.ProfileScreen.energy_current': { path: F.polarity, key: 'candidates.energy_current',
    also: [entry(P('code.ProfileScreen.energy_current')[0], 'energyCurrent', `the two values, chosen by the polarity of the Day Master. ${READS}`, Object.values(s.files[F.polarity].energy_current)), ...currentChoices],
    more: 'The same two words are typed as the labels of the two choices of the current, where a reader or a friend is entered (the onboarding step and the two friend forms). The map counts those as fixed labels of their pages. They are listed under source.also so that the lock holds until those screens read the station too.' },
  'code.ChartResonanceScreen.HOURS': { path: F.branch, key: 'candidates.hour', also: [entry(P('code.ChartResonanceScreen.HOURS')[0], 'HOURS', `br, animal and win of the twelve rows, lines ${Number(P('code.ChartResonanceScreen.HOURS')[0].split(':')[1]) + 1} to ${Number(P('code.ChartResonanceScreen.HOURS')[0].split(':')[1]) + 12}. ${READS}`)],
    more: 'Forms: sign (br in the code), animal and window (win).' },
};
let n = 0;
for (const v of doc.variables) {
  const w = SW[v.id];
  if (!w) continue;
  n++;
  const old = v.source;
  if (old.kind === 'station') throw new Error(`${v.id} is switched already`);
  v.source = { kind: 'station', path: w.path, key: w.key, also: w.also };
  if (w.engineKeys) v.engine_keys = w.engineKeys;
  v.flags = v.flags.filter((x) => x !== 'NOT_IN_STATION'); if (v.flag_note) delete v.flag_note.NOT_IN_STATION;
  const was = `${old.kind}: ${old.path}, ${old.key}`;
  v.notes = `${(v.notes || '').trim()}${v.notes ? ' ' : ''}B26 S8 (8 December 2026): the words moved into the station file beside the card of ${v.axis} (owner Q34), read from the code by script, never retyped.${w.more ? ` ${w.more}` : ''} Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: ${was}.`;
}
if (n !== 10) throw new Error(`switched ${n} records, not 10`);
fs.writeFileSync(VARS, JSON.stringify(doc, null, 2) + '\n');
console.log(`switched ${n} records`);
for (const [id, w] of Object.entries(SW)) console.log(`${id}: ${w.also.length} code places${w.engineKeys ? `, ${w.engineKeys.length} engine keys` : ''}`);
