// ===================================================================
// ELEMENTUM · the explanation ladder (owner 2026-11-06 EV1–EV5 A; words
// ruled 2026-11-13: the Blade's script V0–V9 A, then S1–S7 and P-* A)
// ===================================================================
// The first pass scored 37/100 against the four pillars (BIZ_07): labels
// stood on labels (CG1). Every first-pass label now climbs five rungs:
// what it is in nature, what it runs in a life, what the amount means in
// you, a moment you would notice, one thing to try. LADDER is shared by
// every stem; STEM_LADDER holds each Day Master's own lines (its two
// "what people notice" claims and its inscription stay where they are
// locked: DM_READING and the stem card). `overrides` are a stem's own
// versions of shared rows, keyed "table.Function.band".
// The words live in the station (TEMPLATED/tpl_ladder.json, STEM/*.json
// `ladder`). This file holds none of them (B26 R3, 9 December 2026): LADDER
// and STEM_LADDER are read from the content file (reading-content.json,
// built from the station) through the loader, with the keys and the key
// order the app has always had. The two logic tables and ladderTry stay.
// Record: ComparativeAnalysis/Evaluations/revelation-2026-11-05/.
// Not rendered yet: the revelation build is the design session's.
// ===================================================================

import { unit, readingContent } from './readingContentLoader.js';

const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
const lower = (x) => x.toLowerCase();
// a table { Key: words } of one variable of tpl_ladder: the keys in the order given, each read at member(key)
const row = (name, keys, member = lower) => Object.fromEntries(keys.map((key) => [key, need(`tpl_ladder · ${name}`, member(key))]));
// a table of tables { Outer: { inner: words } }: the cell is addressed `${outer}_${inner}`, in lower case
const grid = (name, outers, inners) => Object.fromEntries(outers.map((outer) => [outer, row(name, typeof inners === 'function' ? inners(outer) : inners, (inner) => `${lower(outer)}_${lower(inner)}`)]));

const FUNCTIONS = ['Body', 'Mind', 'Expression', 'Action', 'Order'];
const ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const CONDITIONS = ['Overfueled', 'Underfueled', 'Balanced'];
// the four other elements of each element, in the order nature_pair has always listed them
const NATURE_OTHERS = { Wood: ['Water', 'Fire', 'Earth', 'Metal'], Fire: ['Wood', 'Earth', 'Metal', 'Water'], Earth: ['Fire', 'Metal', 'Water', 'Wood'], Metal: ['Earth', 'Wood', 'Water', 'Fire'], Water: ['Metal', 'Wood', 'Fire', 'Earth'] };
const BRIDGES = ['low_release', 'high_grow'];

export const LADDER = {
  naming_footnote: need('tpl_ladder · naming_footnote', 'one'),
  model_heading: need('tpl_ladder · model_heading', 'one'),
  model_close: need('tpl_ladder · model_close', 'one'),
  element_heading: row('element_heading', ELEMENTS),
  function_plain: row('function_plain', FUNCTIONS),
  function_short: row('function_short', FUNCTIONS),
  nature_pair: grid('nature_pair', ELEMENTS, (element) => NATURE_OTHERS[element]),
  in_you: grid('in_you', FUNCTIONS, ['absent', 'thin', 'present', 'abundant', 'dominant']),
  notice: grid('notice', FUNCTIONS, ['low', 'mid', 'high']),
  try: grid('try', FUNCTIONS, ['grow', 'release', 'keep']),
  condition: Object.fromEntries(CONDITIONS.map((condition) => [condition, {
    heading: need('tpl_ladder · condition', condition, 'heading'),
    body: need('tpl_ladder · condition', condition, 'body'),
    try: need('tpl_ladder · condition', condition, 'try'),
  }])),
  mode_plain: row('mode_plain', FUNCTIONS),
  need_phrase: row('need_phrase', ['Order', 'Mind', 'Expression', 'Action', 'Body']),
  bridge: row('bridge', BRIDGES, (key) => key),
  try_bridged: grid('try_bridged', FUNCTIONS, BRIDGES),
  circle_close: need('tpl_ladder · circle_close', 'one'),
  need_pattern: need('tpl_ladder · need_pattern', 'one'),
};

// Each Day Master's own lines (STEM.ladder), the stems in the order the table has always listed them. A stem's own
// versions of shared rows sit under `overrides`, keyed "table.Function.band" (the forms `overrides.<key>` of the
// content file), and only the stems that have any carry the key.
const STEMS = ['庚', '辛', '甲', '乙', '丙', '丁', '戊', '己', '壬', '癸'];
const STEM_LINES = ['element_line', 'recognition', 'as_line', 'behaviour', 'contrast', 'self_nature'];
const OVERRIDE_TABLES = ['in_you', 'notice', 'try', 'need_phrase'];
const overridesOf = (stem) => {
  const forms = Object.keys(readingContent.units('STEM.ladder')?.[stem] || {}).filter((form) => form.startsWith('overrides.')).map((form) => form.slice('overrides.'.length));
  const rank = (key) => { const at = OVERRIDE_TABLES.indexOf(key.split('.')[0]); return at < 0 ? OVERRIDE_TABLES.length : at; };
  forms.sort((x, y) => rank(x) - rank(y) || (x < y ? -1 : x > y ? 1 : 0));
  return forms.length ? Object.fromEntries(forms.map((key) => [key, need('STEM.ladder', stem, `overrides.${key}`)])) : null;
};
export const STEM_LADDER = Object.fromEntries(STEMS.map((stem) => {
  const overrides = overridesOf(stem);
  return [stem, { ...Object.fromEntries(STEM_LINES.map((line) => [line, need('STEM.ladder', stem, line)])), ...(overrides ? { overrides } : {}) }];
}));

// amount band (engine volumeOf) → the notice row; pole → the try row
export const LADDER_NOTICE_BAND = { absent: 'low', thin: 'low', present: 'mid', abundant: 'high', dominant: 'high' };
export const LADDER_TRY_POLE = { catalyst: 'grow', friction: 'release', balanced: 'keep' };

// BR1 A (owner 2026-11-14): when the amount and the step pull apart (a low amount to release, a high
// amount to grow), a bridging line comes first and the step is the one written for that case.
const LADDER_LOW = new Set(['absent', 'thin']); const LADDER_HIGH = new Set(['abundant', 'dominant']);
export function ladderTry(fn, pole, volume) {
  const k = pole === 'friction' && LADDER_LOW.has(volume) ? 'low_release' : pole === 'catalyst' && LADDER_HIGH.has(volume) ? 'high_grow' : null;
  const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);
  const step = (k && LADDER.try_bridged[fn]?.[k]) || LADDER.try[fn]?.[LADDER_TRY_POLE[pole]];
  return k && LADDER.try_bridged[fn]?.[k] ? `${LADDER.bridge[k]} ${cap(step)}` : cap(step);
}
