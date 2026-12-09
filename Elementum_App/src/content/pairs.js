// ===================================================================
// ELEMENTUM · pairs — the ELEMENT_PAIR corpus (element-page restructure)
// ===================================================================
// Owner rulings 2026-08-19: the element page's section 1 (MECHANISM) and
// section 2 (FUNCTION) read at DM-element × energy-element grain (×25).
//   · mechanism: base (the 生/克 chemical reaction, quoting the §5d
//     equation + image line, deriving the §5b seat noun) + catalyst_turn /
//     friction_turn (role-resolved in the view; friction speaks the §5b-ii
//     shadow noun). Core self-pairs read as reinforcement.
//   · function: the seat's §5f primary (Core→body · Root→mind · Voice→
//     expression · Drive→action · Duty→order; bijection re-ruled
//     2026-09-01) as the body + dip lines.
// Station truth: by_axis/json/ELEMENT_PAIR/*.json. This file holds no words
// (B26 R1, 9 December 2026): every cell is read from the content file
// (reading-content.json, built from the station) through the loader. Edit
// the station, never this file.
// Corpus LOCKED ×25 (owner 2026-08-19: 金_水 template approved → batch;
// §5f function re-ruling applied 2026-09-01).
// ===================================================================

import { unit } from './readingContentLoader.js';

// The 25 pairs in the order the cells have always been listed: the Day Master's element, then the energy's.
const ELEMENTS = ['木', '火', '土', '金', '水'];
const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
// One block of a cell: [key in the cell, form in the content file], in the order the cell lists them.
// A form the station does not hold is left out, and a block that holds none is no block (null). Only the two Yin variables are read here, and most cells hold no Yin words: the read says the miss is expected ({ optional: true }).
const block = (variable, member, forms) => {
  const out = {};
  for (const [key, form] of forms) { const words = unit(variable, member, form, '-', { optional: true }); if (words != null) out[key] = words; }
  return Object.keys(out).length ? out : null;
};
const MECHANISM = [['classic', 'classic'], ['base', 'base'], ['catalyst_turn', 'catalyst.turn'], ['friction_turn', 'friction.turn']];
const MECHANISM_YIN = MECHANISM.slice(1);
const FUNCTION = [['primary', 'primary'], ['definition_catalyst', 'definition.catalyst'], ['definition_friction', 'definition.friction'], ['definition_balanced', 'definition.balanced'],
  ['advise_catalyst', 'advise.catalyst'], ['advise_friction', 'advise.friction'], ['advise_balanced', 'advise.balanced']];
// The carry states in the order a cell lists them: the core's own pair, then the other twenty.
const CARRY_CORE = ['catalyst', 'friction', 'unrooted', 'excess', 'thin'];
const CARRY_OTHER = ['catalyst', 'friction', 'wide', 'missing', 'spared', 'thin', 'excess'];
const CARRY_LINE = [['clause', 'clause'], ['remedy', 'remedy']];
// The two turns are addressed `${pair}.catalyst` and `${pair}.friction`, the other states `${pair}_${state}`.
const carryMember = (pair, state) => (state === 'catalyst' || state === 'friction' ? `${pair}.${state}` : `${pair}_${state}`);
const carry = (variable, pair, states) => {
  const out = {};
  for (const state of states) { const line = block(variable, carryMember(pair, state), CARRY_LINE); if (line) out[state] = line; }
  return Object.keys(out).length ? out : null;
};

function pairCell(dm, energy) {
  const pair = `${dm}_${energy}`;
  const states = dm === energy ? CARRY_CORE : CARRY_OTHER;
  const mechanismYin = block('ELEMENT_PAIR.mechanism_yin', pair, MECHANISM_YIN);
  const carryYin = carry('ELEMENT_PAIR.carry_yin', pair, states);
  const mechanism = {}; for (const [key, form] of MECHANISM) mechanism[key] = need('ELEMENT_PAIR.mechanism', pair, form);
  const fn = {}; for (const [key, form] of FUNCTION) fn[key] = need('ELEMENT_PAIR.function', pair, form);
  const carried = {}; for (const state of states) carried[state] = { clause: need('ELEMENT_PAIR.carry', carryMember(pair, state), 'clause'), remedy: need('ELEMENT_PAIR.carry', carryMember(pair, state), 'remedy') };
  return {
    mechanism,
    // sparse: only the cells whose Yang words do not fit the Yin sibling carry mechanism_yin and carry_yin
    ...(mechanismYin ? { mechanism_yin: mechanismYin } : {}),
    function: fn,
    cta_verdict: need('ELEMENT_PAIR.cta_verdict', pair),
    carry: carried,
    ...(carryYin ? { carry_yin: carryYin } : {}),
  };
}

// Pair cells, keyed `${dmElementHanzi}_${energyElementHanzi}`.
export const PAIR_CELLS = Object.fromEntries(ELEMENTS.flatMap((dm) => ELEMENTS.map((energy) => [`${dm}_${energy}`, pairCell(dm, energy)])));
