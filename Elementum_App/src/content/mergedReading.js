// ===================================================================
// ELEMENTUM · the merged "Your reading" (owner 2026-10-18 →)
// ===================================================================
// The station fields opened for the merged journey (owner 2026-10-18:
// "map all fields"). The station (Reading/Database/templates/by_axis/json/)
// is the editing surface. This file holds no word of a map variable
// (B26 R2, 9 December 2026): every table is read from the content file
// (reading-content.json, built from the station) through the loader, with
// the keys and the key order the app has always had.
// Status per field lives in the station's field_status: the relation labels
// are LOCKED (2026-10-20); the rest were ruled 2026-11-29 (owner CC1 A, CC2 A)
// for every stem and condition.
// ===================================================================

import { unit } from './readingContentLoader.js';

const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
// a table { key: words } of one variable: the keys in the order given, each read at member(key)
const table = (variable, keys, member = (key) => key, form = '-') => Object.fromEntries(keys.map((key) => [key, need(variable, member(key), form)]));

const CONDITIONS = ['Overfueled', 'Underfueled', 'Balanced'];
const VOLUMES = ['absent', 'thin', 'present', 'abundant', 'dominant'];
// The five relations to the core, as the wheel keys them, and the function the map files each under.
const RELATION_FUNCTION = { own: 'body', feeds: 'mind', tames: 'order', you_feed: 'expression', you_tame: 'action' };
const RELATIONS = Object.keys(RELATION_FUNCTION);

// STEM.who — retired 2026-11-29 (owner CC5 A): the ladder's "who" card replaced it. The 庚 draft is in the station's ore.
export const STEM_WHO = {};

// CONDITION.run_line / run_short / run_headline. Ruled 2026-11-29 (owner CC2 A).
export const RUN_LINES = Object.fromEntries(CONDITIONS.map((condition) => [condition, {
  line: need('CONDITION.run_line', condition),
  short: need('CONDITION.run_short', condition),
  headline: need('CONDITION.run_headline', condition),
}]));

// ELEMENT_PAIR.head / story (the Yang stem of each core element) and head_yin / story_yin (its Yin stem).
// Ruled 2026-11-29 (owner CC1 A): 50 cells, one headline and one nature picture per stem × energy.
// The 25 pairs in the order each table has always listed them (the Yang tables, then the Yin tables).
const PAIRS_YANG = ['金_土', '金_金', '金_火', '金_木', '金_水', '木_水', '木_木', '木_金', '木_土', '木_火', '火_木', '火_火', '火_水', '火_金', '火_土', '土_火', '土_土', '土_木', '土_水', '土_金', '水_金', '水_水', '水_土', '水_火', '水_木'];
const PAIRS_YIN = ['木_水', '木_木', '木_金', '木_土', '木_火', '火_木', '火_火', '火_水', '火_金', '火_土', '土_火', '土_土', '土_木', '土_水', '土_金', '金_土', '金_金', '金_火', '金_木', '金_水', '水_金', '水_水', '水_土', '水_火', '水_木'];
export const PAIR_HEAD = table('ELEMENT_PAIR.head', PAIRS_YANG);
export const PAIR_STORY = table('ELEMENT_PAIR.story', PAIRS_YANG);
export const PAIR_HEAD_YIN = table('ELEMENT_PAIR.head_yin', PAIRS_YIN);
export const PAIR_STORY_YIN = table('ELEMENT_PAIR.story_yin', PAIRS_YIN);

// TEMPLATED/tpl_now_line — {fn_clause}, and {volume_clause}. (core: whole). Ruled 2026-11-29 (owner CC2 A).
export const NOW_LINE = {
  fn_clause: Object.fromEntries(CONDITIONS.map((condition) => [condition, table('tpl_now_line · fn_clause', ['mind', 'order', 'action', 'expression'], (fn) => `${condition}_${fn}`)])),
  core: table('tpl_now_line · core', CONDITIONS),
  volume_clause: table('tpl_now_line · volume_clause', VOLUMES),
};

// TEMPLATED/tpl_rx_ribbon. Ruled 2026-11-29 (owner CC2 A).
export const RX_RIBBON = {
  pattern: need('tpl_rx_ribbon · pattern', 'one'),
  clauses: { balanced: need('tpl_rx_ribbon · clauses', 'one', 'balanced'), start: need('tpl_rx_ribbon · clauses', 'one', 'start') },
};

// TEMPLATED/tpl_cycle_line.relation_labels — LOCKED 2026-10-20, read from
// the reader's core; the wheel never says "tames".
export const RELATION_LABELS = table('tpl_cycle_line · relation_labels', RELATIONS, (relation) => RELATION_FUNCTION[relation]);

// TEMPLATED/tpl_type — the Elementum Type (owner 2026-10-27, M1–M6 A): the
// archetype plus a plain mode, "The Blade · Mind mode", on the share card and
// the album hero. The mode is the function the chart holds most of; its phrase
// reads off the locked wheel words, keyed like RELATION_LABELS. The needs
// clause follows the needed energy's volume. All ruled 2026-10-27 (the needs
// clauses ×7, and "Your chart is heaviest in": the mode is the largest share,
// not always a majority).
export const TYPE_LINE = {
  name: need('tpl_type · name', 'one'),
  pattern: need('tpl_type · pattern', 'one'),
  mode: table('tpl_type · mode', RELATIONS, (relation) => RELATION_FUNCTION[relation]),
  needs: table('tpl_type · needs', [...VOLUMES, 'same', 'balanced']),
  // the album's Your circle tile (K4 A, 2026-10-27); balanced ruled 2026-11-14 (BC1 A)
  circle: { head: need('tpl_type · circle', 'one', 'head'), balanced: need('tpl_type · circle', 'one', 'balanced'), cta: need('tpl_type · circle', 'one', 'cta') },
  // `five` is no variable of the map (no file reads TYPE_LINE.five, obsolete.json) and stays typed here.
  // the Day Master page's five energies (owner 2026-10-27, F1 A; the face by amount, F2 A)
  five: { lead: 'Each energy brings out a side of {the archetype}: a gift through the energies that grow you, a shadow through the ones to release.', balanced: 'Each energy brings out a side of {the archetype}, and in a balanced chart every side shows as a gift.' },
};

// TEMPLATED/tpl_codex_tests — needs chart.dayMaster.strengthTests. Ruled 2026-11-29 (owner CC2 A).
export const CODEX_TESTS = {
  score: need('tpl_codex_tests · score', 'one'),
  reason: table('tpl_codex_tests · reason', ['season_and_root', 'neither', 'season_only', 'root_only']),
  season: table('tpl_codex_tests · season', ['pass', 'pass_same', 'fail']),
  root: table('tpl_codex_tests · root', ['pass', 'fail']),
  allies: table('tpl_codex_tests · allies', ['pass', 'fail']),
};
