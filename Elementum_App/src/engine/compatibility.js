// ===================================================================
// ELEMENTUM · engine/compatibility.js  (DES_04 §13 Friends V2)
// ===================================================================
// Pure-JS elemental compatibility between two charts. Computes a score,
// a relationship archetype, a headline category, and a reading from the
// five-element relationship between the two Day Master elements.
//
// 15 unordered element pairs (5 same + 10 mixed) cover all 25 ordered
// combinations. Scoring follows the generating/controlling cycle:
//   generating  → harmonious (high)   · same → kindred (mid-high)
//   controlling → productive tension / challenging (mid–low)
// ===================================================================

import { COMPAT_PAIR_TEXT, COMPAT_TEASER } from '../content/compatContent.js';

const GEN = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CTL = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };

const key = (a, b) => [a, b].sort().join('×');

// score per pair (the words live in src/content/compatContent.js, station TEMPLATED/tpl_compat)
const SCORES = {"Metal×Metal":70,"Wood×Wood":72,"Fire×Fire":66,"Earth×Earth":74,"Water×Water":71,"Metal×Fire":78,"Metal×Wood":64,"Metal×Water":84,"Earth×Metal":83,"Fire×Wood":85,"Earth×Wood":62,"Water×Wood":84,"Earth×Fire":82,"Fire×Water":56,"Earth×Water":63};
const PAIRS = Object.fromEntries(Object.entries(SCORES).map(([k, score]) => [k, { ...COMPAT_PAIR_TEXT[k], score }]));

const STEM_PINYIN_POLARITY = {
  '甲': 'Yang Wood', '乙': 'Yin Wood', '丙': 'Yang Fire', '丁': 'Yin Fire',
  '戊': 'Yang Earth', '己': 'Yin Earth', '庚': 'Yang Metal', '辛': 'Yin Metal',
  '壬': 'Yang Water', '癸': 'Yin Water',
};

// Resolve the pair record for two element strings (symmetric).
export function pairFor(elA, elB) {
  return PAIRS[key(elA, elB)] || PAIRS['Metal×Fire'];
}

// Full compatibility result. `user` + `other` are dayMaster-ish objects:
//   { stem, element, polarity }  and optional archetype names.
export function computeCompatibility(user, other) {
  if (!user || !other) return null;
  const p = pairFor(user.element, other.element);
  // Relationship from the user's perspective (for the teaser verb).
  let relation = 'same';
  if (user.element !== other.element) {
    if (GEN[user.element] === other.element) relation = 'you-generate';
    else if (GEN[other.element] === user.element) relation = 'they-generate';
    else if (CTL[user.element] === other.element) relation = 'you-control';
    else if (CTL[other.element] === user.element) relation = 'they-control';
  }
  const teaser = COMPAT_TEASER[relation].replaceAll('{You}', user.element).replaceAll('{They}', other.element);
  return {
    score: p.score,
    archetype: p.archetype,
    headline: p.headline,
    reading: p.reading,
    teaser,
    relation,
    user: { ...user, label: STEM_PINYIN_POLARITY[user.stem] || user.element },
    other: { ...other, label: STEM_PINYIN_POLARITY[other.stem] || other.element },
  };
}
