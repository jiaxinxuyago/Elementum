// ===================================================================
// ELEMENTUM · THE FUNCTION METRICS (owner 2026-10-14; REA_19)
// ===================================================================
// Three bars per function on the energy page: two trait bars (one per god of
// the family, the height from that god's share of the chart) and one style
// bar (two plain ends, no better end, tilted by the energy's balance against
// the core). The words of the bars live in the station
// (Reading/Database/templates/by_axis/json/FUNCTION_METRICS/) and are read
// from the content file through the loader (B26 R1, 9 December 2026): this
// file holds the keys, the gods and the scale, and no word of a bar. The
// levels are computed by src/engine/functionMetrics.js. Edit the station.
// No gloss lines (owner 2026-10-15: no level glosses, static bars; the
// seventy-five drafts are retired in the station, never rendered). Each bar
// keeps its fixed ask line, the metric defined in one question, backlogged
// for the glossary and not rendered for now.
// ===================================================================

export const FUNCTION_METRIC_SCALE = {
  "trait_share_steps": [
    0,
    6,
    14,
    24
  ],
  "style_volume": {
    "absent": 1,
    "thin": 2,
    "present": 3,
    "abundant": 4,
    "dominant": 5
  },
  "style_core_band": {
    "Underfueled": 2,
    "Balanced": 3,
    "Overfueled": 4,
    "OverfueledExcess": 5
  },
  "bands": {
    "low": [
      1,
      2
    ],
    "mid": [
      3
    ],
    "high": [
      4,
      5
    ]
  }
};

import { unit } from './readingContentLoader.js';

// The words of a bar (FUNCTION_METRICS.bars), addressed `${Function}.${bar key}` with the forms label, persona, ask,
// ends.1 and ends.2. The element note of a function is no variable of the map (no page draws it) and stays here.
const need = (member, form) => {
  const words = unit('FUNCTION_METRICS.bars', member, form);
  if (words == null) throw new Error(`reading content: no unit at FUNCTION_METRICS.bars > ${member} > ${form}`);
  return words;
};
// a trait bar: one god of the family
const trait = (fn, key, god) => ({ key, label: need(`${fn}.${key}`, 'label'), god, persona: need(`${fn}.${key}`, 'persona'), ask: need(`${fn}.${key}`, 'ask') });
// the style bar: two plain ends, no better end
const style = (fn, key) => ({ key, label: need(`${fn}.${key}`, 'label'), style: true, ends: [need(`${fn}.${key}`, 'ends.1'), need(`${fn}.${key}`, 'ends.2')], ask: need(`${fn}.${key}`, 'ask') });

export const FUNCTION_METRICS = {
  Body: {
    function: 'body',
    gods: ['比肩', '劫财'],
    element_note: "the core element itself; the style bar reads the core band",
    bars: [trait('Body', 'independence', '比肩'), trait('Body', 'competitiveness', '劫财'), style('Body', 'solo_team')],
  },
  Mind: {
    function: 'mind',
    gods: ['偏印', '正印'],
    element_note: "the feeder element; the style bar reads its volume",
    bars: [trait('Mind', 'intuition', '偏印'), trait('Mind', 'stability', '正印'), style('Mind', 'instinct_research')],
  },
  Expression: {
    function: 'expression',
    gods: ['食神', '伤官'],
    element_note: "the fed element; the style bar reads its volume",
    bars: [trait('Expression', 'warmth', '食神'), trait('Expression', 'creativity', '伤官'), style('Expression', 'reserved_expressive')],
  },
  Action: {
    function: 'action',
    gods: ['偏财', '正财'],
    element_note: "the tamed element; the style bar reads its volume",
    bars: [trait('Action', 'ambition', '偏财'), trait('Action', 'discipline', '正财'), style('Action', 'focused_multitasking')],
  },
  Order: {
    function: 'order',
    gods: ['七杀', '正官'],
    element_note: "the tamer element; the style bar reads its volume",
    bars: [trait('Order', 'leadership', '七杀'), trait('Order', 'responsibility', '正官'), style('Order', 'flexible_structured')],
  },
};
