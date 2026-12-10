// B26 S8: the words of the 10 variables, read from the app code (codeRead.mjs), never typed.
// spec(root) -> { files: { <station file under by_axis/json>: { key: value } }, prov: [{ file, field, variable, places, fills, note }], members, cr, extra }
// A member is spelled as axes.json spells it. Where the word is also a key of the engine (a bond name, a reaction
// name, a hexagram name: owner Q35), the station holds the printed word and the engine keeps the key.
import fs from 'node:fs';
import path from 'node:path';
import { codeRead } from './codeRead.mjs';

export const AXIS_JSON = 'Reading/Database/templates/by_axis/json';
export const F = {
  event: '00_NAMED/EVENT_KIND/event_kinds.json',
  lead: '00_NAMED/LEAD_KIND/lead_kinds.json',
  pair: '00_NAMED/PAIR_RELATION/pair_relations.json',
  animal: '00_NAMED/ANIMAL/animals.json',
  state: '00_NAMED/DOMAIN_STATE/domain_states.json',
  reaction: '00_NAMED/YEAR_REACTION/year_reactions.json',
  hexagram: '00_NAMED/HEXAGRAM/hexagrams.json',
  polarity: '00_NAMED/POLARITY/polarities.json',
  branch: '00_NAMED/BRANCH/branches.json',
};
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: ${JSON.stringify(a)} is not ${JSON.stringify(b)}`); };
const text = (x, what) => { if (typeof x !== 'string' || !x) throw new Error(`${what}: not a word: ${JSON.stringify(x)}`); return x; };

export function spec(root) {
  const cr = codeRead(root);
  const axes = JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/axes.json'), 'utf8')).axes;
  const members = (id) => axes.find((a) => a.id === id).members.map(String);
  const files = {}; const prov = []; const extra = {};
  const put = (file, key, value, variable, places, fills = {}, note = '') => { (files[file] ||= {})[key] = value; prov.push({ file, field: key, variable, places, fills, note }); };
  const at = (file, n) => `${file}:${cr.line(n)}`;
  const prop = (obj, k) => obj.properties.find((p) => p.type === 'Property' && (p.key.name === k || p.key.value === k));

  // ---------------- the six landings: the verb, and the classical name (chaptersResolve.js, engine/almanac/index.js)
  const CH = 'components/reading/chaptersResolve.js'; const AR = 'components/dashboard/almanac/almanacResolve.js'; const AI = 'engine/almanac/index.js';
  const KINDS = members('EVENT_KIND');
  const lvN = cr.decl(CH, 'LAND_VERB'); const lv = cr.value(lvN);
  eq(Object.keys(lv).sort(), [...KINDS].sort(), 'LAND_VERB');
  const verbN = cr.decl(AR, 'VERB'); const verb = cr.value(verbN);
  // the second table holds the same six verbs with a small first letter
  for (const k of KINDS) eq(verb[k], text(lv[k], `LAND_VERB.${k}`).toLowerCase(), `VERB.${k}`);
  eq(Object.keys(verb).sort(), [...KINDS].sort(), 'VERB');
  put(F.event, 'land_verb', Object.fromEntries(KINDS.map((k) => [k, lv[k]])), 'code.chaptersResolve.LAND_VERB', [at(CH, lvN), at(AR, verbN)], {},
    'LAND_VERB[kind], set before "your {gate name}" (chaptersResolve.js). almanacResolve.js VERB holds the same six verbs with a small first letter, set into the landing clause: the word in lower case.');

  // the classical name of a landing is the name the engine gives the bond (b.type): a key of BOND_KIND, or 伏吟
  const bkN = cr.decl(AI, 'BOND_KIND'); const bk = cr.value(bkN);
  const names = Object.fromEntries(KINDS.map((k) => [k, []]));
  for (const [zh, kind] of Object.entries(bk)) { if (!names[kind]) throw new Error(`BOND_KIND: ${kind} is not a landing`); names[kind].push(zh); }
  // the exact return of a pillar: the one bond the Almanac engine writes itself, { kind, type } typed in a push
  const own = cr.find(AI, (n) => n.type === 'ObjectExpression' && prop(n, 'kind') && prop(n, 'type') && prop(n, 'kind').value.type === 'Literal' && prop(n, 'type').value.type === 'Literal');
  eq(own.length, 1, 'the bond the Almanac engine writes itself');
  const ownKind = prop(own[0], 'kind').value.value; const ownType = prop(own[0], 'type').value.value;
  if (!names[ownKind] || names[ownKind].includes(ownType)) throw new Error('the exact return');
  names[ownKind].push(ownType);
  for (const k of KINDS) if (!names[k].length) throw new Error(`no name for ${k}`);
  put(F.event, 'sign_zh', Object.fromEntries(KINDS.map((k) => [k, Object.fromEntries(names[k].map((zh) => [zh, text(zh, k)]))])), 'code.almanac.BOND_KIND', [at(AI, bkN), at(AI, prop(own[0], 'type'))], {},
    `The form is the name the engine gives the bond (b.type), and the word is that name as printed. A kind holds one name or two: ${KINDS.map((k) => `${k} ${names[k].join(' and ')}`).join(', ')}. The names stay keys of the engine (owner Q35): BOND_KIND maps each to its kind, and ${ownType} is the exact return of a pillar, led as a ${ownKind} (index.js:${cr.line(own[0])}).`);
  extra.bond = { names, ownKind, ownType };

  // ---------------- what leads a period: how often it comes round (engine/almanac/index.js RARITY, RARITY_EXACT)
  const LEADS = members('LEAD_KIND'); const PERIODS = members('PERIOD');
  const rN = cr.decl(AI, 'RARITY'); const R = cr.value(rN);
  eq(Object.keys(R), PERIODS, 'RARITY periods');
  for (const p of PERIODS) for (const k of Object.keys(R[p])) if (!LEADS.includes(k)) throw new Error(`RARITY.${p}.${k} is not a lead`);
  const rxN = cr.decl(AI, 'RARITY_EXACT'); const RX = cr.value(rxN);
  for (const p of Object.keys(RX)) if (!PERIODS.includes(p)) throw new Error(`RARITY_EXACT.${p}`);
  const rarity = {};
  for (const k of LEADS) {
    const row = {};
    for (const p of PERIODS) if (R[p][k]) row[p] = text(R[p][k], `RARITY.${p}.${k}`);
    // the exact return (lead.type 伏吟) is led as the kind the engine gives it
    if (k === ownKind) row.exact = Object.fromEntries(Object.entries(RX).map(([p, w]) => [p, text(w, `RARITY_EXACT.${p}`)]));
    if (Object.keys(row).length) rarity[k] = row;
  }
  put(F.lead, 'rarity', rarity, 'code.almanac.RARITY', [at(AI, rN), at(AI, rxN)], {},
    `RARITY[period][lead kind]: day, month, year. A kind with no phrase for a period has no word there, and a quiet period has none. exact.month and exact.year are RARITY_EXACT: the phrase when the lead is the exact return of a pillar (${ownType}, led as a ${ownKind}), which takes the place of the plain phrase of that period. A day has no exact phrase. The engine keeps the choice (index.js readPeriod).`);
  extra.rarity = { R, RX };

  // ---------------- the tie between two Day Masters (CompatB1.jsx TIE)
  const CB = 'components/dashboard/tabs/CompatB1.jsx';
  const tieN = cr.decl(CB, 'TIE'); const tie = cr.value(tieN);
  eq(Object.keys(tie).sort(), members('PAIR_RELATION').sort(), 'TIE');
  put(F.pair, 'tie', Object.fromEntries(members('PAIR_RELATION').map((m) => [m, { said: text(tie[m].said, m), sign: text(tie[m].zh, m) }])), 'code.CompatB1.TIE', [at(CB, tieN)], {},
    'said: TIE[relation].said, the sentence under the mark and its aria-label. sign: TIE[relation].zh, the sign printed beside it. left and verb of the same table draw the mark and are not printed: they stay in the code.');

  // ---------------- the twelve animals (engine/almanac/yearSign.js YEAR_ANIMAL, a second copy in AlmanacViews.jsx)
  const YS = 'engine/almanac/yearSign.js'; const AV = 'components/dashboard/almanac/AlmanacViews.jsx';
  const yaN = cr.decl(YS, 'YEAR_ANIMAL'); const ya = cr.value(yaN); const ya2N = cr.decl(AV, 'YEAR_ANIMAL');
  eq(cr.value(ya2N), ya, 'the two YEAR_ANIMAL copies');
  eq(Object.keys(ya), members('BRANCH'), 'YEAR_ANIMAL branches');
  eq(Object.values(ya), members('ANIMAL'), 'YEAR_ANIMAL names');
  put(F.animal, 'name', Object.fromEntries(Object.values(ya).map((w) => [w, text(w, 'animal')])), 'code.yearSign.YEAR_ANIMAL', [at(YS, yaN), at(AV, ya2N)], {},
    `YEAR_ANIMAL[branch of the year], in the order of the twelve branches (${Object.entries(ya).map(([b, w]) => `${b} ${w}`).join(', ')}). The member is the animal as the map spells it, and the engine keeps the branch as its key (owner Q35). The animal is the sign of the year, never of the reader.`);
  extra.animal = ya;

  // ---------------- how a period touches a part of life (AlmanacViews.jsx CUE, a second copy in DepthViews.jsx)
  const DV = 'components/journey/DepthViews.jsx';
  const cueN = cr.decl(AV, 'CUE'); const cue = cr.value(cueN); const cue2N = cr.decl(DV, 'YEAR_CUE');
  eq(cr.value(cue2N), cue, 'CUE and YEAR_CUE');
  eq(Object.keys(cue).sort(), members('DOMAIN_STATE').sort(), 'CUE');
  // the word of a part that is not lit, typed beside CUE on the month and year pages
  const quiet = [];
  for (const f of ['components/dashboard/almanac/AlmanacYearB2.jsx', 'components/dashboard/almanac/AlmanacMonthB1.jsx']) {
    for (const n of cr.find(f, (x) => x.type === 'Literal' && x.value === cue.quiet)) quiet.push(at(f, n));
  }
  put(F.state, 'cue', Object.fromEntries(members('DOMAIN_STATE').map((m) => [m, text(cue[m], m)])), 'code.AlmanacViews.CUE', [at(AV, cueN), at(DV, cue2N), ...quiet], {},
    'CUE[direction of the part]. DepthViews.jsx holds its own copy (YEAR_CUE), and the month and year pages type the word of quiet for a part that is not lit. The Almanac also prints the word in lower case in a draft row (AlmanacViews.jsx, dev site only).');
  extra.quietPlaces = quiet;

  // ---------------- the reactions of a year: the classical name (engine/almanac/yearReactions.js)
  const YR = 'engine/almanac/yearReactions.js';
  const ridN = cr.decl(YR, 'REACTION_ID'); const rid = cr.value(ridN);
  const REACT = members('YEAR_REACTION');
  eq(Object.values(rid), REACT, 'REACTION_ID ids');
  const nameZh = {};
  for (const [zh, id] of Object.entries(rid)) if (zh !== id) nameZh[id] = text(zh, id); // a reaction with no classical name is keyed by its own id
  // every name the engine pushes is one of these: the table, and the two typed in a push
  const tableN = cr.decl(YR, 'TABLE'); const tableNames = cr.value(tableN).map((r) => r[2]);
  const pushed = cr.find(YR, (n) => n.type === 'ObjectExpression' && prop(n, 'name') && prop(n, 'name').value.type === 'Literal' && prop(n, 'meets')).map((n) => prop(n, 'name'));
  const engineNames = new Set([...tableNames, ...pushed.map((p) => p.value.value)]);
  eq([...engineNames].filter((x) => rid[x] !== x).sort(), Object.values(nameZh).sort(), 'the names the engine pushes');
  const pushPlaces = pushed.filter((p) => rid[p.value.value] !== p.value.value).map((p) => at(YR, p));
  put(F.reaction, 'name_zh', Object.fromEntries(REACT.filter((id) => nameZh[id]).map((id) => [id, nameZh[id]])), 'code.yearReactions.REACTION_ID', [at(YR, ridN), at(YR, tableN), ...pushPlaces], {},
    `The classical name of a reaction, printed small beside its heading. The member is the id of the reaction, as REACTION_ID gives it for the name. The names stay keys of the engine (owner Q35): REACTION_ID is keyed by them, TABLE and two pushes write them. ${REACT.filter((id) => !nameZh[id]).join(', ')} has no classical name and no word.`);
  extra.reaction = { rid, tableNames };

  // ---------------- the sixty-four hexagrams: the Chinese name (engine/almanac/heluo.js GRID)
  const HL = 'engine/almanac/heluo.js';
  const gridN = cr.decl(HL, 'GRID'); const grid = cr.value(gridN);
  const hex = {};
  for (const row of Object.values(grid)) for (const [n, zh] of row) { if (hex[n]) throw new Error(`GRID holds ${n} twice`); hex[n] = text(zh, `hexagram ${n}`); }
  eq(Object.keys(hex), members('HEXAGRAM'), 'GRID numbers');
  // the world sign of each entered year repeats a name
  const worldN = cr.decl(YR, 'WORLD'); const world = cr.value(worldN);
  for (const [y, [n, zh]] of Object.entries(world)) eq(zh, hex[n], `WORLD ${y}`);
  put(F.hexagram, 'name_zh', hex, 'code.heluo.GRID', [at(HL, gridN), at(YR, worldN)], {},
    'GRID[upper trigram][lower trigram] = [King Wen number, name]. The member is the King Wen number, and the word is the name. The engine keeps the grid and its numbers (owner Q35). yearReactions.js WORLD repeats the name of the world sign of each entered year.');
  extra.hex = { grid, world };

  // ---------------- the energy current of the Day Master (ProfileScreen.jsx)
  const PS = 'components/dashboard/tabs/ProfileScreen.jsx';
  const ecN = cr.decl(PS, 'energyCurrent');
  if (ecN.type !== 'ConditionalExpression' || !/polarity === 'yin'$/.test(cr.src(ecN.test))) throw new Error('energyCurrent is not the choice by polarity');
  const ec = { yang: cr.render(ecN.alternate), yin: cr.render(ecN.consequent) };
  eq(Object.keys(ec), members('POLARITY'), 'POLARITY');
  put(F.polarity, 'energy_current', ec, 'code.ProfileScreen.energy_current', [at(PS, ecN)], {},
    'The value of the field Energy current in the Birth Data card: the word of yin when the Day Master is yin, else the word of yang.');

  // ---------------- the twelve hours of the hour finder (ChartResonanceScreen.jsx HOURS)
  const CR = 'components/dashboard/ChartResonanceScreen.jsx';
  const hoursN = cr.decl(CR, 'HOURS'); const hours = cr.value(hoursN);
  eq(hours.map((h) => h.br), members('BRANCH'), 'HOURS branches');
  put(F.branch, 'hour', Object.fromEntries(hours.map((h) => [h.br, { sign: text(h.br, 'br'), animal: text(h.animal, 'animal'), window: text(h.win, 'win') }])), 'code.ChartResonanceScreen.HOURS', [at(CR, hoursN)], {},
    'sign: HOURS[].br, the character of the hour. animal: HOURS[].animal, printed only where the design pass is off (owner Q9 of 4 December 2026: sign and clock, no animal). window: HOURS[].win, the clock window. h and tags of the same table score the answers and are not printed: they stay in the code.');
  extra.hours = hours;

  return { files, prov, members, cr, extra };
}
