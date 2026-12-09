// ELEMENTUM · the compatibility result's words (station: TEMPLATED/tpl_compat; moved out of engine/compatibility.js 2026-11-29, owner ST1 A, ST2 A).
// The engine keeps the scores and the logic. {You} and {They} are the two Day Master elements.
// This file holds no words (B26 R1, 9 December 2026). The engine imports it and the engine loads with the first screens,
// so it reads the early slice of the content file (readingContentEager.js: tpl_compat · pairs and tpl_compat · teaser are
// on the list EAGER of tools/build-reading-content.mjs), never the whole file.
import { unit } from './readingContentEager.js';

const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
// The fifteen pairs and the five relations in the order they have always been listed.
const PAIRS = ['Metal×Metal', 'Wood×Wood', 'Fire×Fire', 'Earth×Earth', 'Water×Water', 'Metal×Fire', 'Metal×Wood', 'Metal×Water', 'Earth×Metal', 'Fire×Wood', 'Earth×Wood', 'Water×Wood', 'Earth×Fire', 'Fire×Water', 'Earth×Water'];
const RELATIONS = ['same', 'you-generate', 'they-generate', 'you-control', 'they-control'];

export const COMPAT_PAIR_TEXT = Object.fromEntries(PAIRS.map((pair) => [pair, {
  archetype: need('tpl_compat · pairs', pair, 'archetype'),
  headline: need('tpl_compat · pairs', pair, 'headline'),
  reading: need('tpl_compat · pairs', pair, 'reading'),
}]));

export const COMPAT_TEASER = Object.fromEntries(RELATIONS.map((relation) => [relation, need('tpl_compat · teaser', relation)]));
