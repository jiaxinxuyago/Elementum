// R6: positions.js reads the loader. No word is typed: lines are cut and expressions put in their place.
import fs from 'node:fs';
const F = process.argv[2];
let s = fs.readFileSync(F, 'utf8');
const rep = (from, to) => { if (!s.includes(from)) throw new Error('not found: ' + from.slice(0, 60)); if (s.split(from).length !== 2) throw new Error('more than once: ' + from.slice(0, 60)); s = s.replace(from, () => to); };

rep(`// Station truth: by_axis/json/POSITION/*.json; this file is the
// deliberate transcription (REA_05).
// ===================================================================
`, `// Station truth: by_axis/json/POSITION/*.json.
// B26 (9 December 2026): the words of the live variables are read from the one
// content file through the loader (POSITION.domains, POSITION.term, POSITION.term_zh,
// POSITION.slot_zh, the gate and chapter names, the eight domain names). The keys
// stay here (owner Q35). The other fields of POSITION_READINGS are tables the map
// retired (obsolete.json): they stay as they were typed.
// ===================================================================
import { unit } from './readingContentLoader.js';

// the keys of the four gates, in the order of a life
const GATE_KEYS = ['year', 'month', 'day', 'hour'];
const gateWords = (form) => Object.fromEntries(GATE_KEYS.map((g) => [g, unit('code.positions.GATES', g, form)]));
`);
rep(`export const GATES = { year: 'Year Gate', month: 'Month Gate', day: 'Day Gate', hour: 'Hour Gate' };`, `export const GATES = gateWords('name');`);
rep(`export const CHAPTERS = {
  year: 'The Early Chapter', month: 'The Rising Chapter',
  day: 'The Home Chapter', hour: 'The Late Chapter',
};`, `export const CHAPTERS = gateWords('chapter');`);
rep(`export const DOMAIN_TAXONOMY = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'];`,
  `// the eight keys in the canonical order, each printed in the station's word for it (today the same word)
export const DOMAIN_TAXONOMY = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'].map((d) => unit('code.positions.DOMAIN_TAXONOMY', d));`);

// SLOTS: the zh of each seat from the loader
const slotRe = /\{ id: '(\w+)', gate: '(\w+)', kind: '(\w+)', zh: '[^']+' \},/g;
let n = 0;
s = s.replace(slotRe, (m, id, gate, kind) => { n++; return `{ id: '${id}', gate: '${gate}', kind: '${kind}', zh: slotZh('${id}') },`; });
if (n !== 7) throw new Error('slots ' + n);
rep(`export const SLOTS = [`, `// the seat's Chinese name is written in each of the ten POSITION files of its seat, the same word in all ten: read from the first
const slotZh = (id) => unit('POSITION.slot_zh', id, 'bijian');
export const SLOTS = [`);

rep(`export const positionTerm = (persona, slot) =>
  \`\${persona} \${slot.kind === 'stem' ? 'at' : 'inside'} the \${GATES[slot.gate]}\`;
export const positionZh = (godHz, slot) => \`\${godHz}在\${slot.zh}\`;`,
`// The 70 seat names, by god and seat. The callers name the god by its persona name (positionTerm) or its Chinese
// name (positionZh), as before: both are turned into the god's key here.
const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };
const GOD_OF_PERSONA = Object.fromEntries(Object.keys(GOD_ID).map((zh) => [unit('GOD.persona_name', zh), GOD_ID[zh]]));
export const positionTerm = (persona, slot) => unit('POSITION.term', \`\${GOD_OF_PERSONA[persona]}_\${slot.id}\`);
export const positionZh = (godHz, slot) => unit('POSITION.term_zh', \`\${GOD_ID[godHz]}_\${slot.id}\`);`);

rep(`// The locked corpus ×70, keyed \`\${godId}_\${slotId}\`.
export const POSITION_READINGS = {`, `// the parts of life a seat rules (POSITION.domains): two or three, in the station's order
const domainsOf = (id) => [1, 2, 3].map((i) => unit('POSITION.domains', id, String(i))).filter((d) => d != null);

// The locked corpus ×70, keyed \`\${godId}_\${slotId}\`.
export const POSITION_READINGS = {`);

// each entry's domains line
const lines = s.split('\n'); let cur = null; let d = 0;
for (let i = 0; i < lines.length; i++) {
  const m = /^  (\w+_(?:year|month|day|hour)_(?:stem|branch)): \{$/.exec(lines[i]); if (m) cur = m[1];
  if (/^    domains: \[[^\]]*\],$/.test(lines[i])) { if (!cur) throw new Error('domains with no entry at ' + i); lines[i] = `    domains: domainsOf('${cur}'),`; d++; }
}
if (d !== 70) throw new Error('domains ' + d);
fs.writeFileSync(F, lines.join('\n'));
console.log('positions.js: 7 slots, 70 domains');
