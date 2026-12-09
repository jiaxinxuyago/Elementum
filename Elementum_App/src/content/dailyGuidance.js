// ===================================================================
// ELEMENTUM · dailyGuidance.js
// ===================================================================
// Deterministic daily-guidance generator. DES_04 §10 specifies a
// `getDailyGuidance(chart, todayElement)` that personalizes the day's
// message to the user's Day Master. The Free tier uses pre-authored
// templates per `DM × day element`; the Pro tier streams from Claude.
//
// We don't have the ~50 pre-authored templates or an LLM wired in, so
// this module derives a personalized reading from the relationship
// between today's stem and the Day Master — which the calculator
// already encodes as a Ten God family on `chart.currentFlowDay.stemTenGod`.
//
// The five relationships (五行 generating/controlling cycle, as seen
// from the Day Master's perspective):
//   self      (比肩/劫财) — same element · companion / competition
//   output    (食神/伤官) — DM generates it · expression / creation
//   wealth    (正财/偏财) — DM controls it · action / acquisition
//   officer   (正官/七杀) — it controls DM · pressure / authority
//   resource  (正印/偏印) — it generates DM · support / nourishment
//
// Each relationship carries a tone, a 2–3 sentence narrative (templated
// with the element names so it reads personalized), and DO / AVOID lists.
// This makes the Today screen a live projection of the same dynamics the
// reading layer (§11) already established — no LLM required.
// ===================================================================

import { unit, fill } from './readingContentLoader.js';

// Map a Ten God family (from calculator getTenGod, calculator.js:38–43)
// → guidance relationship. The calculator's family strings are:
//   self · output · seal (resource) · wealth · officer · none
const FAMILY_TO_RELATION = {
  self:    'self',
  output:  'output',
  seal:    'resource',   // 正印/偏印 — the element that generates the DM
  wealth:  'wealth',
  officer: 'officer',
  none:    'self',       // branch-only fallback; stems never return 'none'
};

// The words of the day's relation (code.dailyGuidance.RELATIONS, station FAMILY/*.json day_relation) and of the best
// hours (code.dailyGuidance.ELEMENT_HOURS, station ELEMENT/*.json best_hours) are read from the content file through
// the loader (B26 R4, 9 December 2026). This file holds none of them.
const need = (variable, member, form) => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};
// relationship → the function the map files its words under (the FAMILY member)
const RELATION_MEMBER = { self: 'body', output: 'expression', wealth: 'action', officer: 'order', resource: 'mind' };
const THREE = [1, 2, 3];
function dayRelation(member) {
  const at = (form) => need('code.dailyGuidance.RELATIONS', member, form);
  // the narrative is held with the fill-ins {dm} and {today}: the Day Master's element and the day's element
  const narrative = at('narrative');
  return {
    label: at('label'),
    tone: at('tone'),
    narrative: (dm, today) => fill(narrative, { dm: String(dm), today: String(today) }),
    doThis: THREE.map((n) => at(`doThis.${n}`)),
    avoid: THREE.map((n) => at(`avoid.${n}`)),
  };
}

// Exported for the REA_16 voice audit (tools/voice-audit.mjs) — the audit
// renders each narrative with {dm}/{today} placeholder tokens.
export const RELATIONS = Object.fromEntries(Object.entries(RELATION_MEMBER).map(([relation, member]) => [relation, dayRelation(member)]));

// Best-hours windows themed by today's element. The 12 earthly branches
// map to 2-hour windows; each element peaks in its seasonal hours. We
// surface three intuitive windows (morning / peak / evening) labeled by
// what the day's element favors — kept deterministic, no clock math beyond
// the canonical element-hour associations.
const ELEMENT_HOURS = Object.fromEntries(['Wood', 'Fire', 'Earth', 'Metal', 'Water'].map((element) => [element,
  THREE.map((n) => [need('code.dailyGuidance.ELEMENT_HOURS', element.toLowerCase(), `${n}.time`), need('code.dailyGuidance.ELEMENT_HOURS', element.toLowerCase(), `${n}.line`)])]));

/**
 * getDailyGuidance(chart) → personalized daily reading object.
 * Reads chart.currentFlowDay (today's pillar) + chart.dayMaster.
 * Returns null if the chart is missing.
 */
export function getDailyGuidance(chart) {
  if (!chart?.currentFlowDay || !chart?.dayMaster) return null;

  const dmElement = chart.dayMaster.element;
  const today = chart.currentFlowDay;
  const todayElement = today.stemElement;
  const family = today.stemTenGod?.family || 'self';
  const relationKey = FAMILY_TO_RELATION[family] || 'self';
  const rel = RELATIONS[relationKey];

  return {
    todayElement,
    todayStem: today.stem,
    todayStemTenGod: today.stemTenGod,
    dmElement,
    label: rel.label,
    tone: rel.tone,
    narrative: rel.narrative(dmElement, todayElement),
    doThis: rel.doThis,
    avoid: rel.avoid,
    bestHours: ELEMENT_HOURS[todayElement] || ELEMENT_HOURS.Metal,
    relation: relationKey,
  };
}
