// B26 R4 mends 1 and 3, on the records of variables.json. Each is checked against the code before it is written.
//   node mend13-records.mjs <worktree root> 1|3
// 1: code.MergedViews.pillOf: the four lines of characterLine in journeyData.js that hold the button words with a full
//    stop ("Release it.", "Grow it.") go under source.also.
// 3: code.almanac.RARITY: the four phrases no month and no year can lead with are marked written and out of reach
//    (written_unreachable_cells), the way S7 marked the rank word need.
import fs from 'node:fs';
import path from 'node:path';
const [root, which] = process.argv.slice(2);
const V = path.join(root, 'Reading/Database/datamap/variables.json');
const doc = JSON.parse(fs.readFileSync(V, 'utf8'));
const rec = (id) => doc.variables.find((v) => v.id === id);
const lines = (f) => fs.readFileSync(path.join(root, 'Elementum_App/src', f), 'utf8').split('\n');
const station = (rel) => JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/templates/by_axis/json', rel), 'utf8')).candidates;
if (which === '1') {
  const v = rec('code.MergedViews.pillOf'); const F = 'components/journey/journeyData.js';
  const pill = station(v.source.path).pill; const L = lines(F);
  // the button word of a pole, with a full stop, as a whole string on a line of the function characterLine
  const start = L.findIndex((l) => /function characterLine\b/.test(l)); if (start < 0) throw new Error('no characterLine');
  let end = start; while (end < L.length && !/^}/.test(L[end])) end++;
  const add = [];
  for (let i = start; i <= end; i++) for (const [pole, w] of Object.entries(pill)) {
    if (w.button === w.word) continue; // keep: the button word is the word itself, and the line here is another sentence
    if (L[i].includes(`'${w.button}.'`)) add.push(`${F}:${i + 1} (button: ${w.button} with a full stop, the line of an energy in characterLine. The energy page prints it)`);
  }
  if (add.length !== 4) throw new Error(`found ${add.length} lines, not 4`);
  for (const a of add) if (v.source.also.some((x) => x.split(' ')[0] === a.split(' ')[0])) throw new Error(`${a.split(' ')[0]} is listed already`);
  // after the last journeyData.js place the record holds
  const at = v.source.also.map((x) => x.startsWith(`${F}:`)).lastIndexOf(true);
  v.source.also.splice(at + 1, 0, ...add);
  v.notes = `${v.notes} Round 4 check (9 December 2026): four more places listed, the button words with a full stop in characterLine of journeyData.js.`;
  console.log(`pillOf: ${add.length} places added (${add.map((a) => a.split(' ')[0].split(':')[1]).join(', ')}), source.also now ${v.source.also.length}`);
} else if (which === '3') {
  const v = rec('code.almanac.RARITY'); const AI = 'engine/almanac/index.js';
  const r = station(v.source.path).rarity; const L = lines(AI);
  const cells = [];
  for (const k of ['repeat', 'void']) for (const p of ['month', 'year']) { if (typeof r[k][p] !== 'string') throw new Error(`no word at rarity.${k}.${p}`); cells.push(`rarity.${k}.${p}`); }
  // the three lines of the engine the reason rests on, each checked
  const find = (re, what) => { const i = L.findIndex((l) => re.test(l)); if (i < 0) throw new Error(`no line for ${what}`); return i + 1; };
  const gw = find(/const gw = \(g\) => \(g === live \? 1\.3/, 'the weight of a gate');
  const voidDay = find(/if \(kind === 'day'\) for \(const id of stars\).*kind: 'void'/, 'the Void signature of a day');
  const lead = find(/const lead = top && top\.score >= 30/, 'the score a lead needs');
  const kind = find(/export const KIND = .*repeat: \[20,/, 'the base score of a repeat');
  if ('written_unreachable' in v) throw new Error('RARITY is marked already');
  if (v.units !== 27 || v.written !== 27) throw new Error('RARITY counts are not 27');
  const why = `Four more phrases are written and out of reach: repeat and void of a month and of a year. A repeat scores 20 (${AI}:${kind}) times at most 1.3 (${AI}:${gw}), under the 30 a lead needs (${AI}:${lead}), and the echo that lifts it on a day is for a day only. Void is a signature of a day only (${AI}:${voidDay}). So a month or a year never leads with either, and its phrase is never printed.`;
  v.units = 23; v.written = 23; v.written_unreachable = 4; v.written_unreachable_cells = cells;
  v.units_reason = `Units 23 in reach: 21 phrases of RARITY (11 for a day, 5 for a month, 5 for a year) and the 2 of RARITY_EXACT for an exact return of the pillar. A quiet period has none. ${why}`;
  v.notes = `${v.notes} Round 4 check (9 December 2026): one rule for a written word no reader reaches, as for the rank word need of code.depthResolve.need_label. ${cells.join(', ')} are marked out of reach (written_unreachable_cells). The words stay in the station and in the content file, which lists them under out_of_reach.`;
  console.log(`RARITY: units 23, written 23, out of reach 4 (${cells.join(', ')}). Lines: KIND ${kind}, gw ${gw}, void ${voidDay}, lead ${lead}`);
} else throw new Error('1 or 3');
fs.writeFileSync(V, JSON.stringify(doc, null, 2) + '\n');
