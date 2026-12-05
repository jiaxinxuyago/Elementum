// ===================================================================
// ELEMENTUM · BaZi Calculation Engine
// Extracted verbatim from Code/Elementum_Engine.jsx (lines 1585–2103
// + getEnergyBand at 4084). Pure JavaScript — no React dependencies.
// Input: { year, month, day, hour, gender, location }
// Output: Canonical JSON chart per DEV_01 §4.
// ===================================================================

import { termInstant, setLegacyTermTable } from './almanac/solarTerms.js';
// ENG8: the older 节 table, set by the app's store wherever the older version shows. Delete with ENG8_LIVE.
export { setLegacyTermTable };

// ---------- Engine version (chart-cache invalidation) ----------
// Bump this WHENEVER the chart math changes (calculator / buildEnergyChart /
// dominanceWheel / energyRoles — anything that alters computed output). A
// persisted chart stamped with a different version is discarded and recomputed
// from birthData on load (see chartContext.jsx), so engine fixes propagate to
// every returning user instead of being masked by a stale localStorage chart.
// v1 = pre-合而不化 · v2 = polarity-aware faces + 合而不化/relative-冲 (commit 975122a).
// v3 (2026-07-09): solar-time sign fix + January 五虎遁 wrap fix — bumping
// forces cached charts to recompute on next open (affects non-120°E
// birthplaces and 小寒–立春 births; all previously-verified charts unchanged).
// v5 (2026-11-29, LC-M1R A): the luck start counts from the birth instant to the exact 节 (term-day births).
// v6 (2026-12-02, ENG1 A): the current flow's year turns at 立春, its month on the 节's local day and
// its day at the reader's midnight, as Your Almanac reads them. The birth chart is unchanged. Where the
// older version shows (elementum.life until ENG1_LIVE), setLegacyCurrentFlow keeps the output as it was.
export const ENGINE_VERSION = 7; // 7: ENG6, ENG7 and ENG8 live on both links (owner 2026-12-05)

// ---------- Heavenly Stems / Earthly Branches / element maps ----------
export const HS = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
export const EB = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
export const STEM_ELEM   = {甲:"Wood",乙:"Wood",丙:"Fire",丁:"Fire",戊:"Earth",己:"Earth",庚:"Metal",辛:"Metal",壬:"Water",癸:"Water"};
export const BRANCH_ELEM = {子:"Water",丑:"Earth",寅:"Wood",卯:"Wood",辰:"Earth",巳:"Fire",午:"Fire",未:"Earth",申:"Metal",酉:"Metal",戌:"Earth",亥:"Water"};
export const STEM_YIN    = {甲:0,乙:1,丙:0,丁:1,戊:0,己:1,庚:0,辛:1,壬:0,癸:1};
export const BRANCH_YIN  = {子:0,丑:1,寅:0,卯:1,辰:0,巳:1,午:0,未:1,申:0,酉:1,戌:0,亥:1};
export const SOLAR_TERMS = [[1,6],[2,4],[3,6],[4,5],[5,6],[6,6],[7,7],[8,7],[9,8],[10,8],[11,7],[12,7]];

export function getSolarTermDate(year, idx) {
  const [m, d] = SOLAR_TERMS[idx];
  const offset = year - 2000;
  const corr = offset * 0.2422 - Math.floor((offset + 1) / 4);
  return new Date(year, m - 1, Math.floor(d + corr));
}
export function getSolarMonthIndex(date) {
  const y = date.getFullYear(); let idx = 0;
  for (let i = 0; i < 12; i++) if (date >= getSolarTermDate(y, i)) idx = i;
  return idx;
}
// ── AM6 (owner 2026-11-14, A: held for sign-off) ────────────────────────────
// The month and year pillars from the exact 节 table (almanac/solarTerms.js,
// Meeus, ±15 min) read at the birth's local solar time, and the January rule:
// a date from 1 January to 小寒 is still the 子 month of the year before (the
// approximate path gives it 丑). OFF until the owner signs off on the impact
// list (tools/qa-exact-terms-impact.mjs); a caller can pass exactTerms: true
// to compare one chart.
export const EXACT_TERMS = true; // owner AM6-ON A (2026-11-14): exact 节 instants and the January rule
// a 节 as a Date whose local fields are the solar time at longitude lon
function termAtLon(year, idx, lon) {
  const at = termInstant(year, idx); if (at == null) return getSolarTermDate(year, idx);
  const t = new Date(at + (lon / 15) * 3600000);
  return new Date(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes());
}
function exactMonthAndYear(birth, lon) {
  const y = birth.getFullYear(); let idx = 11;            // before this year's 小寒: last year's 大雪, the 子 month
  for (let i = 0; i < 12; i++) if (birth >= termAtLon(y, i, lon)) idx = i;
  return { idx, baziYear: birth < termAtLon(y, 1, lon) ? y - 1 : y };
}
export function getBaziYear(date) {
  const y = date.getFullYear();
  return date < getSolarTermDate(y, 1) ? y - 1 : y;
}
// ── ENG1 (owner A, 2026-12-02; DEV_01 §2.8) ─────────────────────────────────
// The year, month and day the chart carries for "now", on the Almanac's reckoning
// (almanac/index.js periodOf): the reader's own calendar day; a 节's whole
// local day belongs to the month it opens; 立春 opens the year, not 1 January.
// The day is counted in calendar days from 1 January 1900 (甲戌), so it turns at
// midnight on the reader's clock whatever that clock's offset is in summer or
// was in 1900 (elapsed milliseconds from a local 1900 midnight turned it late).
// periodOf cannot be imported here (its module imports this one), so
// tools/qa-flow-calendar.mjs holds the two together on every day of the year.
const isoLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayBefore = (iso) => { const [y, m, d] = iso.split('-').map(Number); return isoLocal(new Date(y, m - 1, d - 1, 12)); };
/** @returns {{ year: { year, start, end, stem, branch }, month: { start, end, stem, branch }, day: { stem, branch } }} for a local Date */
export function currentFlowAt(date) {
  const y = date.getFullYear(), today = isoLocal(date);
  // the 节 of last year, this year and next year in order, each on the local day it falls
  // (outside the exact table, 1900–2100, the approximate date)
  const terms = [];
  for (const yy of [y - 1, y, y + 1]) for (let i = 0; i < 12; i++) {
    const at = termInstant(yy, i);
    terms.push({ idx: i, year: yy, day: isoLocal(at == null ? getSolarTermDate(yy, i) : new Date(at)) });
  }
  let k = 0; for (let j = 0; j < terms.length; j++) if (terms[j].day <= today) k = j;
  const lichun = terms.filter((t) => t.idx === 1);
  const cur = lichun.filter((t) => t.day <= today).pop(), nxt = lichun.find((t) => t.day > today);
  const t = terms[k], by = cur.year, ysi = ((by - 4) % 10 + 10) % 10;
  const dn = Math.round((Date.UTC(y, date.getMonth(), date.getDate()) - Date.UTC(1900, 0, 1)) / 86400000);
  return {
    day: { stem: HS[(dn % 10 + 10) % 10], branch: EB[((dn + 10) % 12 + 12) % 12] },
    year: { year: by, start: cur.day, end: dayBefore(nxt.day), stem: HS[ysi], branch: EB[((by - 4) % 12 + 12) % 12] },
    // 五虎遁 from the 立春 year's stem; the month's place counts from 寅 (小寒, the 丑 month, is +11)
    month: { start: t.day, end: dayBefore(terms[k + 1].day), stem: HS[(((ysi % 5) * 2 + 2) % 10 + (t.idx + 11) % 12) % 10], branch: EB[(t.idx + 1) % 12] },
  };
}
export function getTenGod(dmStem, targetStem) {
  const dmEl = STEM_ELEM[dmStem], tEl = STEM_ELEM[targetStem];
  const same = STEM_YIN[dmStem] === STEM_YIN[targetStem];
  const GEN = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const CTL = {Wood:"Earth",Fire:"Metal",Earth:"Water",Metal:"Wood",Water:"Fire"};
  if (dmEl===tEl) return same ? {zh:"比肩",en:"Parallel Self",family:"self"} : {zh:"劫财",en:"Rob Wealth",family:"self"};
  if (GEN[dmEl]===tEl) return same ? {zh:"食神",en:"Food God",family:"output"} : {zh:"伤官",en:"Hurt Officer",family:"output"};
  if (GEN[tEl]===dmEl) return same ? {zh:"偏印",en:"Indirect Seal",family:"seal"} : {zh:"正印",en:"Direct Seal",family:"seal"};
  if (CTL[dmEl]===tEl) return same ? {zh:"偏财",en:"Indirect Wealth",family:"wealth"} : {zh:"正财",en:"Direct Wealth",family:"wealth"};
  if (CTL[tEl]===dmEl) return same ? {zh:"七杀",en:"Seven Killings",family:"officer"} : {zh:"正官",en:"Direct Officer",family:"officer"};
  return {zh:"—",en:"—",family:"none"};
}

// ── BRANCH-RELATIONSHIP PATTERN DETECTION (合冲刑害) ─────────────────────────
// DES_04 §11 Chart Patterns. Detects classical 地支 relationships across the
// chart's pillars: Six Combinations 六合, Six Clashes 六冲, Six Harms 六害,
// Three Penalties 三刑 (+ self-penalty 自刑). Pure structural detection.
const SIX_COMBO = [['子','丑'],['寅','亥'],['卯','戌'],['辰','酉'],['巳','申'],['午','未']];
const SIX_CLASH = [['子','午'],['丑','未'],['寅','申'],['卯','酉'],['辰','戌'],['巳','亥']];
const SIX_HARM  = [['子','未'],['丑','午'],['寅','巳'],['卯','辰'],['申','亥'],['酉','戌']];
const PENALTY_TRIPLES = [['寅','巳','申'],['丑','戌','未']]; // 无恩之刑 · 恃势之刑
const PENALTY_PAIRS   = [['子','卯']];                       // 无礼之刑
const SELF_PENALTY    = ['辰','午','酉','亥'];                // 自刑

export function detectPatterns(pillars) {
  const branches = [
    pillars.year?.branch, pillars.month?.branch,
    pillars.day?.branch,  pillars.hour?.branch,
  ].filter(Boolean);
  const present = new Set(branches);
  const out = [];
  const elOf = (b) => BRANCH_ELEM[b];
  for (const [a, b] of SIX_COMBO)
    if (present.has(a) && present.has(b)) out.push({ type: 'combination', zh: '六合', en: 'Combination', branches: [a, b], elements: [elOf(a), elOf(b)] });
  for (const [a, b] of SIX_CLASH)
    if (present.has(a) && present.has(b)) out.push({ type: 'clash', zh: '六冲', en: 'Clash', branches: [a, b], elements: [elOf(a), elOf(b)] });
  for (const [a, b] of SIX_HARM)
    if (present.has(a) && present.has(b)) out.push({ type: 'harm', zh: '六害', en: 'Harm', branches: [a, b], elements: [elOf(a), elOf(b)] });
  for (const tri of PENALTY_TRIPLES)
    if (tri.every((x) => present.has(x))) out.push({ type: 'penalty', zh: '三刑', en: 'Penalty', branches: tri, elements: tri.map(elOf) });
  for (const [a, b] of PENALTY_PAIRS)
    if (present.has(a) && present.has(b)) out.push({ type: 'penalty', zh: '相刑', en: 'Penalty', branches: [a, b], elements: [elOf(a), elOf(b)] });
  for (const b of SELF_PENALTY)
    if (branches.filter((x) => x === b).length >= 2) out.push({ type: 'penalty', zh: '自刑', en: 'Self-Penalty', branches: [b, b], elements: [elOf(b), elOf(b)] });
  return out;
}

// ── HYBRID ELEMENT CALCULATION — Method C + D with Method B modifier ─────────
// Documented in DEV_01 §3. Sources: 子平真诠 · 黄景泓打分法 · 藏干理论 · 穷通宝鉴.

// Method D — 藏干 Hidden Stems
export const HIDDEN_STEMS = {
  "子":[{s:"癸",e:"Water",w:1.0}],
  "丑":[{s:"己",e:"Earth",w:0.6},{s:"癸",e:"Water",w:0.3},{s:"辛",e:"Metal",w:0.1}],
  "寅":[{s:"甲",e:"Wood", w:0.6},{s:"丙",e:"Fire", w:0.3},{s:"戊",e:"Earth",w:0.1}],
  "卯":[{s:"乙",e:"Wood", w:1.0}],
  "辰":[{s:"戊",e:"Earth",w:0.6},{s:"乙",e:"Wood", w:0.3},{s:"癸",e:"Water",w:0.1}],
  "巳":[{s:"丙",e:"Fire", w:0.6},{s:"庚",e:"Metal",w:0.3},{s:"戊",e:"Earth",w:0.1}],
  "午":[{s:"丁",e:"Fire", w:0.7},{s:"己",e:"Earth",w:0.3}],
  "未":[{s:"己",e:"Earth",w:0.6},{s:"丁",e:"Fire", w:0.3},{s:"乙",e:"Wood", w:0.1}],
  "申":[{s:"庚",e:"Metal",w:0.6},{s:"壬",e:"Water",w:0.3},{s:"戊",e:"Earth",w:0.1}],
  "酉":[{s:"辛",e:"Metal",w:1.0}],
  "戌":[{s:"戊",e:"Earth",w:0.6},{s:"辛",e:"Metal",w:0.3},{s:"丁",e:"Fire", w:0.1}],
  "亥":[{s:"壬",e:"Water",w:0.7},{s:"甲",e:"Wood", w:0.3}],
};

// Method B — 12-branch seasonal phase multipliers
export const SEASONAL_PHASE = {
  "寅":{Wood:1.3,Fire:1.1,Earth:0.6,Metal:0.7,Water:0.9},
  "卯":{Wood:1.3,Fire:1.1,Earth:0.6,Metal:0.7,Water:0.9},
  "辰":{Wood:0.8,Fire:0.9,Earth:1.3,Metal:1.1,Water:0.8},
  "巳":{Wood:0.9,Fire:1.3,Earth:1.1,Metal:0.6,Water:0.7},
  "午":{Wood:0.9,Fire:1.3,Earth:1.1,Metal:0.6,Water:0.7},
  "未":{Wood:0.7,Fire:1.0,Earth:1.3,Metal:0.9,Water:0.6},
  "申":{Wood:0.6,Fire:0.7,Earth:0.9,Metal:1.3,Water:1.1},
  "酉":{Wood:0.6,Fire:0.7,Earth:0.9,Metal:1.3,Water:1.1},
  "戌":{Wood:0.6,Fire:0.8,Earth:1.3,Metal:1.2,Water:0.8},
  "亥":{Wood:1.1,Fire:0.6,Earth:0.7,Metal:0.9,Water:1.3},
  "子":{Wood:1.1,Fire:0.6,Earth:0.7,Metal:0.9,Water:1.3},
  "丑":{Wood:0.9,Fire:0.6,Earth:1.3,Metal:1.0,Water:0.9},
};

// Method C — Position weights
export const POS_WEIGHTS = {yearStem:0.05,yearBranch:0.05,monthStem:0.15,monthBranch:0.40,dayBranch:0.20,hourStem:0.10,hourBranch:0.05};

export function getRootMod(stemEl, pillars, pillarKey) {
  const branchMap = {yearBranch:pillars.year.branch,monthBranch:pillars.month.branch,dayBranch:pillars.day.branch,hourBranch:pillars.hour.branch};
  const samePillar = {yearStem:"yearBranch",monthStem:"monthBranch",hourStem:"hourBranch"};
  let hasRoot=false, samePillarRoot=false;
  for (const [bKey,branch] of Object.entries(branchMap)) {
    const hidden = HIDDEN_STEMS[branch]||[];
    if (hidden.some(h=>h.e===stemEl)) {
      hasRoot=true;
      if (samePillar[pillarKey]===bKey) samePillarRoot=true;
    }
  }
  return samePillarRoot?1.30:hasRoot?1.15:0.85;
}

export function computeElementComposition(pillars) {
  const phase = SEASONAL_PHASE[pillars.month.branch] || SEASONAL_PHASE["辰"];
  const posContrib = {};
  const raw = {Metal:0, Wood:0, Fire:0, Earth:0, Water:0};

  const stemPos = [
    {key:"yearStem",  stem:pillars.year.stem,   w:POS_WEIGHTS.yearStem},
    {key:"monthStem", stem:pillars.month.stem,  w:POS_WEIGHTS.monthStem},
    {key:"hourStem",  stem:pillars.hour.stem,   w:POS_WEIGHTS.hourStem},
  ];
  for (const {key,stem,w} of stemPos) {
    const el = STEM_ELEM[stem]; if (!el) continue;
    const score = w * getRootMod(el,pillars,key) * (phase[el]||1);
    posContrib[key] = [{element:el, score}];
    raw[el] += score;
  }

  const branchPos = [
    {key:"yearBranch",  branch:pillars.year.branch,  w:POS_WEIGHTS.yearBranch},
    {key:"monthBranch", branch:pillars.month.branch, w:POS_WEIGHTS.monthBranch},
    {key:"dayBranch",   branch:pillars.day.branch,   w:POS_WEIGHTS.dayBranch},
    {key:"hourBranch",  branch:pillars.hour.branch,  w:POS_WEIGHTS.hourBranch},
  ];
  for (const {key,branch,w} of branchPos) {
    posContrib[key] = [];
    for (const {e,w:hw} of (HIDDEN_STEMS[branch]||[])) {
      const score = w * hw * (phase[e]||1);
      posContrib[key].push({element:e, score});
      raw[e] += score;
    }
  }
  return {raw, posContrib};
}

// v2.1 — 合而不化 by default; a combination TRANSFORMS only when the 真化 gate
// passes (DEV_01 §3.7). Previously every present 合 transformed (and counted as
// DM-support), with no adjacency and no 化 conditions — which inflated both the
// dominant element and the DM strength (QA-F2). Now: a 合 binds for the reading
// layer (recorded by detectPatterns) but touches NO numbers unless 真化 fires.
export function applyBondModifiers(raw, posContrib, pillars, dayStem) {
  const MAIN_QI = {"子":"Water","丑":"Earth","寅":"Wood","卯":"Wood","辰":"Earth","巳":"Fire","午":"Fire","未":"Earth","申":"Metal","酉":"Metal","戌":"Earth","亥":"Water"};
  const monthMQi = MAIN_QI[pillars.month.branch];
  const GEN = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const dmEl = STEM_ELEM[dayStem];

  const allStems    = [pillars.year.stem,  pillars.month.stem,  dayStem,            pillars.hour.stem];
  const allBranches = [pillars.year.branch,pillars.month.branch,pillars.day.branch, pillars.hour.branch];

  // ordered positions (year→month→day→hour) for the adjacency requirement —
  // a 合 only forms between neighbouring pillars.
  const stemOrder   = [pillars.year.stem,   pillars.month.stem,   pillars.day.stem,   pillars.hour.stem];
  const branchOrder = [pillars.year.branch, pillars.month.branch, pillars.day.branch, pillars.hour.branch];
  const adjacentIn = (order, x, y) => {
    for (let i = 0; i < order.length - 1; i++) {
      const a = order[i], b = order[i+1];
      if ((a===x && b===y) || (a===y && b===x)) return true;
    }
    return false;
  };

  // 冲破 — the bond's anchoring (month) branch is split by a present 六冲, so 化 fails.
  const branchClashed = b => SIX_CLASH.some(([x,y]) =>
    (b===x && allBranches.includes(y)) || (b===y && allBranches.includes(x)));
  const monthIntact = !branchClashed(pillars.month.branch);

  const branchPosKey = b =>
    pillars.year.branch===b?"yearBranch":pillars.month.branch===b?"monthBranch":
    pillars.day.branch===b?"dayBranch":"hourBranch";
  const stemPosKey = s =>
    pillars.year.stem===s?"yearStem":pillars.month.stem===s?"monthStem":"hourStem";

  const adj = {...raw};
  const bondedDMStems = new Set();

  function shift(fromEl, toEl, amount) {
    adj[fromEl] = Math.max(0, (adj[fromEl]||0) - amount);
    adj[toEl]   = (adj[toEl]||0) + amount;
  }

  const STEM_BOND_PAIRS = [
    {s1:"甲",s2:"己",result:"Earth"},{s1:"乙",s2:"庚",result:"Metal"},
    {s1:"丙",s2:"辛",result:"Water"},{s1:"丁",s2:"壬",result:"Wood"},
    {s1:"戊",s2:"癸",result:"Fire"},
  ];
  const SIX_COMBO = [
    {b1:"子",b2:"丑",result:"Earth"},{b1:"寅",b2:"亥",result:"Wood"},
    {b1:"卯",b2:"戌",result:"Fire"},{b1:"辰",b2:"酉",result:"Metal"},
    {b1:"巳",b2:"申",result:"Water"},{b1:"午",b2:"未",result:"Earth"},
  ];
  const THREE_COMBO = [
    {branches:["寅","午","戌"],result:"Fire"},{branches:["申","子","辰"],result:"Water"},
    {branches:["亥","卯","未"],result:"Wood"},{branches:["巳","酉","丑"],result:"Metal"},
  ];

  // 天干五合 — 真化 gate: adjacent + 月令 commands the result + month not 冲破.
  for (const {s1,s2,result} of STEM_BOND_PAIRS) {
    if (!allStems.includes(s1) || !allStems.includes(s2)) continue;
    if (!adjacentIn(stemOrder, s1, s2)) continue;            // non-adjacent → no 合 at all
    const transforms = monthMQi === result && monthIntact;   // else 合而不化 (bind only)
    if (!transforms) continue;
    for (const s of [s1,s2]) {
      if (s === dayStem) continue;
      const contribs = posContrib[stemPosKey(s)] || [];
      for (const c of contribs) {
        if (c.element === result) continue;
        shift(c.element, result, c.score * 0.80);
      }
      if (result === dmEl || GEN[result] === dmEl) bondedDMStems.add(s);
    }
  }

  // 地支六合 — same 真化 gate (六合 is weak; it needs the command to transform).
  for (const {b1,b2,result} of SIX_COMBO) {
    if (!allBranches.includes(b1) || !allBranches.includes(b2)) continue;
    if (!adjacentIn(branchOrder, b1, b2)) continue;
    const transforms = monthMQi === result && monthIntact;
    if (!transforms) continue;
    for (const b of [b1,b2]) {
      const contribs = posContrib[branchPosKey(b)] || [];
      for (const c of contribs) {
        if (c.element === result) continue;
        shift(c.element, result, c.score * 0.80);
      }
    }
  }

  // 地支三合/半合 — a full 三合 bureau (3 present) is self-sufficient (gate = no 冲破);
  // a 半合 (2 present) is weaker, so it needs adjacency + 月令, like the others.
  for (const {branches,result} of THREE_COMBO) {
    const present = branches.filter(b => allBranches.includes(b));
    if (present.length < 2) continue;
    const full = present.length === 3;
    const transforms = full
      ? monthIntact
      : (adjacentIn(branchOrder, present[0], present[1]) && monthMQi === result && monthIntact);
    if (!transforms) continue;
    const sf = full ? 0.90 : 0.55;
    for (const b of present) {
      const contribs = posContrib[branchPosKey(b)] || [];
      for (const c of contribs) {
        if (c.element === result) continue;
        shift(c.element, result, c.score * sf);
      }
    }
  }

  return {adj, bondedDMStems};
}

export function computeDMStrength(pillars, dmStem, bondedDMStems = new Set()) {
  const dmEl = STEM_ELEM[dmStem];
  const GEN  = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const MAIN_QI = {"子":"Water","丑":"Earth","寅":"Wood","卯":"Wood","辰":"Earth","巳":"Fire","午":"Fire","未":"Earth","申":"Metal","酉":"Metal","戌":"Earth","亥":"Water"};
  const monthMainQi = MAIN_QI[pillars.month.branch] || "Earth";
  const gotLing = monthMainQi === dmEl || GEN[monthMainQi] === dmEl;

  // 得地 (鸣根) with relative 冲 (滴天髓 旺者冲衰衰者拔): a DM root sitting on the
  // WEAKER side of a present 六冲 is uprooted and no longer anchors the DM. Strength
  // is approximated by position weight (月令 strongest), per DEV_01 §3.7b / §3.8.
  const BPOS = {year:0.05, month:0.40, day:0.20, hour:0.05};
  const branchAt = {year:pillars.year.branch, month:pillars.month.branch, day:pillars.day.branch, hour:pillars.hour.branch};
  const uprooted = pos => {
    const b = branchAt[pos];
    for (const [x,y] of SIX_CLASH) {
      const other = b===x ? y : (b===y ? x : null);
      if (!other) continue;
      for (const op of Object.keys(branchAt))
        if (branchAt[op]===other && BPOS[op] > BPOS[pos]) return true; // stronger opponent uproots
    }
    return false;
  };
  const gotDi = Object.keys(branchAt).some(pos =>
    (HIDDEN_STEMS[branchAt[pos]]||[]).some(h=>h.e===dmEl) && !uprooted(pos));
  const nonDMStems = [pillars.year.stem,pillars.month.stem,pillars.hour.stem].filter(Boolean); // two when the hour is unknown
  const supporting = nonDMStems.filter(s=>{
    const el = STEM_ELEM[s];
    return el===dmEl || GEN[el]===dmEl || bondedDMStems.has(s);
  });
  const gotShi = supporting.length > (nonDMStems.length - supporting.length);
  const g = (gotLing?4:0)+(gotDi?2:0)+(gotShi?1:0);
  // The three tests themselves (the Codex panel under "How am I running?",
  // owner 2026-10-20): season 得令 4, root 得地 2, allies 得势 1. Added
  // fields only; strength and strengthScore are unchanged.
  const tests = {score:g, season:{ok:gotLing, monthEl:monthMainQi}, root:{ok:gotDi}, allies:{ok:gotShi, n:supporting.length, of:nonDMStems.length}};
  if (g===7) return {strength:"extremely_strong",strengthScore:0.92,tests};
  // The month decides (子平真诠 论用神; 滴天髓 得时): out of season, a root and
  // allies (3) read balanced, not strong (E2, owner 2026-10-22).
  if (g===6||g===5) return {strength:"strong",strengthScore:0.72,tests};
  if (g===4||g===3) return {strength:"moderate",strengthScore:0.50,tests};
  if (g===2||g===1) return {strength:"weak",strengthScore:0.30,tests};
  return {strength:"extremely_weak",strengthScore:0.12,tests};
}

// ── CATALYST + TG PATTERN ────────────────────────────────────────────────────
export const CATALYST_MAP = {
  Metal: {concentrated:["Fire","Water"], balanced:["Fire","Earth"],  open:["Earth","Metal"]},
  Wood:  {concentrated:["Metal","Fire"], balanced:["Metal","Water"], open:["Water","Wood"]},
  Water: {concentrated:["Earth","Wood"], balanced:["Earth","Metal"], open:["Metal","Water"]},
  Fire:  {concentrated:["Water","Earth"],balanced:["Water","Wood"],  open:["Wood","Fire"]},
  Earth: {concentrated:["Wood","Metal"], balanced:["Wood","Fire"],   open:["Fire","Earth"]},
};

export function getEnergyBand(strength) {
  if (strength === "extremely_strong" || strength === "strong") return "concentrated";
  if (strength === "moderate") return "balanced";
  return "open";
}

// Per-element polarity split — the weighted yang vs yin mass of `domEl` across
// all stems + hidden branch stems. (v2.1: this accumulation was computed inside
// getDominantElementPolarity and then discarded; it is now exposed so the
// reading can resolve BOTH polarity faces of an element, not just the winner.)
export function getElementPolaritySplit(domEl, dmStem, pillars) {
  if (!pillars) return { yangW: 0, yinW: 0 };
  const { year, month, day, hour } = pillars;
  let yangW = 0, yinW = 0;

  const stemSlots = [
    [month?.stem, 3],
    [hour?.stem,  2],
    [year?.stem,  1],
  ];
  for (const [stem, w] of stemSlots) {
    if (stem && STEM_ELEM[stem] === domEl)
      STEM_YIN[stem] === 0 ? (yangW += w) : (yinW += w);
  }

  const branchSlots = [
    [month?.branch, 4],
    [day?.branch,   2],
    [hour?.branch,  1.5],
    [year?.branch,  1],
  ];
  for (const [branch, baseW] of branchSlots) {
    if (!branch || !HIDDEN_STEMS[branch]) continue;
    for (const hs of HIDDEN_STEMS[branch]) {
      if (hs.e === domEl) {
        const w = baseW * hs.w;
        STEM_YIN[hs.s] === 0 ? (yangW += w) : (yinW += w);
      }
    }
  }
  return { yangW, yinW };
}

export function getDominantElementPolarity(domEl, dmStem, pillars) {
  if (!pillars) return STEM_YIN[dmStem];
  const { yangW, yinW } = getElementPolaritySplit(domEl, dmStem, pillars);
  if (yangW === 0 && yinW === 0) return STEM_YIN[dmStem];
  return yangW >= yinW ? 0 : 1;
}

export function computeTgPattern(chart) {
  const dmEl   = chart.dayMaster.element;
  const GEN    = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const CTL    = {Wood:"Earth",Earth:"Water",Water:"Fire",Fire:"Metal",Metal:"Wood"};

  const sorted = Object.entries(chart.elements)
    .filter(([,d]) => d.present)
    .sort(([,a],[,b]) => (b.score||0) - (a.score||0));
  if (!sorted.length) return "pure";

  const dominant = sorted[0][0];

  if (dominant === dmEl)          return "pure";
  if (GEN[dominant] === dmEl)     return "rooted";
  if (CTL[dmEl]     === dominant) return "forging";
  if (GEN[dmEl]     === dominant) return "flowing";
  if (CTL[dominant] === dmEl)     return "tested";

  return "pure";
}

export function getDominantTenGod(domEl, dmStem, pillars) {
  const dmEl  = STEM_ELEM[dmStem];
  const dmYin = STEM_YIN[dmStem];
  const domYin = getDominantElementPolarity(domEl, dmStem, pillars);
  const same  = dmYin === domYin;
  const GEN   = {Wood:"Fire",Fire:"Earth",Earth:"Metal",Metal:"Water",Water:"Wood"};
  const CTL   = {Wood:"Earth",Earth:"Water",Water:"Fire",Fire:"Metal",Metal:"Wood"};
  if (domEl === dmEl)          return same ? "比肩" : "劫财";
  if (GEN[domEl] === dmEl)     return same ? "偏印" : "正印";
  if (GEN[dmEl]  === domEl)    return same ? "食神" : "伤官";
  if (CTL[dmEl]  === domEl)    return same ? "偏财" : "正财";
  if (CTL[domEl] === dmEl)     return same ? "七杀" : "正官";
  return "比肩";
}

// The two stems of each element — its yang form and its yin form. Used to
// resolve an element's two polarity FACES relative to the Day Master.
const ELEMENT_STEMS = {
  Wood:  { yang: '甲', yin: '乙' },
  Fire:  { yang: '丙', yin: '丁' },
  Earth: { yang: '戊', yin: '己' },
  Metal: { yang: '庚', yin: '辛' },
  Water: { yang: '壬', yin: '癸' },
};

// v2.1 — polarity-aware FACE resolution for one element relative to the Day
// Master. Returns the 1–2 Ten-God faces actually present (by polarity weight,
// dominant first), the would-be god of the absent polarity (when exactly one
// is present), and a `leadGod` that is ALWAYS defined (a DM-polarity fallback
// for a fully-absent / ghost element). This REPLACES the polarity-BLIND
// `tenGodForEnergy` display lookup, which hard-coded the same-polarity (偏)
// register and so could never surface the 正 half of the Ten Gods.
export function resolveElementFaces(domEl, dmStem, pillars) {
  const stems = ELEMENT_STEMS[domEl];
  if (!stems) return { presentFaces: [], absentGod: null, leadGod: null };
  const yangGod = getTenGod(dmStem, stems.yang).zh;
  const yinGod  = getTenGod(dmStem, stems.yin).zh;
  const { yangW, yinW } = getElementPolaritySplit(domEl, dmStem, pillars);

  const faces = [];
  if (yangW > 0) faces.push({ god: yangGod, weight: yangW, polarity: 'yang' });
  if (yinW > 0)  faces.push({ god: yinGod,  weight: yinW,  polarity: 'yin'  });
  faces.sort((a, b) => b.weight - a.weight); // dominant-led

  let absentGod = null;
  if (faces.length === 1) absentGod = faces[0].polarity === 'yang' ? yinGod : yangGod;

  // ghost / fully-absent element: keep a sensible lead for the cultivation read
  // — the element stem matching the DM's OWN polarity (the old convention).
  const fallbackGod = STEM_YIN[dmStem] === 0 ? yangGod : yinGod;
  const leadGod = faces.length ? faces[0].god : fallbackGod;

  return { presentFaces: faces, absentGod, leadGod };
}

export function getPrimaryCatalyst(chart) {
  const dmEl = chart.dayMaster.element;
  const band = getEnergyBand(chart.dayMaster.strength);
  const [primary, secondary] = CATALYST_MAP[dmEl]?.[band] || ["Fire","Water"];
  return primary === dmEl ? secondary : primary;
}

export function getArchetypeKey(chart) {
  const tgPattern = computeTgPattern(chart);
  const band      = getEnergyBand(chart.dayMaster.strength);
  return `${chart.dayMaster.stem}_${band}_${tgPattern}`;
}

export const TG_PATTERN_LABELS = {
  pure:    "Pure",
  rooted:  "Rooted",
  flowing: "Flowing",
  forging: "Forging",
  tested:  "Tested",
};

// ── The older version of the current flow (before ENG1) ─────────────────────
// Kept only while elementum.life stays on the older version (owner REL1 and
// ENG1-REL, 2026-12-02: ENG1 goes to the dev link's new version first). The
// app turns it on where the older version shows (store/chartContext.jsx, from
// ENG1 in designPass.js); tools and every other caller get the calendar above.
// The code is as it was: the Western year, the 节 at its Beijing clock time on
// the reader's clock, the day in elapsed milliseconds. Delete with ENG1_LIVE.
let legacyCurrentFlow = false;
export function setLegacyCurrentFlow(on) { legacyCurrentFlow = !!on; }
// ENG5: the older turn of the current chapter, on 1 January. The app's store sets it wherever the older version
// shows (elementum.life until ENG5_LIVE, and the dev bar's "before" view). Delete with ENG5_LIVE.
let legacyChapterTurn = false;
export function setLegacyChapterTurn(on) { legacyChapterTurn = !!on; }
// ENG6, with ENG3 and ENG4 (owner A, 2026-12-03 and 2026-12-04): the older reading of the birth instant. The
// app's store sets it wherever the older version shows (elementum.life until ENG6_LIVE, and the dev bar's
// "before" view). Delete with ENG6_LIVE, and legacyBirthInstantOf with it.
let legacyBirthInstant = false;
export function setLegacyBirthInstant(on) { legacyBirthInstant = !!on; }
function legacyCurrentFlowAt(now, anchor, exact) {
  const cy=now.getFullYear();
  const fysi=((cy-4)%10+10)%10, fybi=((cy-4)%12+12)%12;
  const fmIdx=exact ? exactMonthAndYear(now, 120).idx : getSolarMonthIndex(now);
  const fdEl=Math.floor((now-anchor)/86400000);
  return {
    year: { year: cy, stem: HS[fysi], branch: EB[fybi] },
    month: { stem: HS[(((fysi%5)*2+2)%10+fmIdx-1+10)%10], branch: EB[(fmIdx+1)%12] },
    day: { stem: HS[fdEl%10], branch: EB[(fdEl+10)%12] },
  };
}

// ── The birth instant (真太阳时, DEV_01 §2.9) ─────────────────────────────────
// One instant of true solar time, date and hour together, and every pillar is read from it.
//   solar = clock + 4 min × 经度 − the clock's own offset from UTC
// ENG4: the clock is read in the birthplace's zone (utcOffsetMinutes, summer time included, worked out by the
//   caller from the place's time zone). Without one it is UTC+8, the 120°E meridian, as before.
// ENG6: when the correction crosses midnight the DATE moves with the hour. Before, the hour wrapped and the
//   date stayed, so 00:00 in Beijing (116.4°E, 23:46 the evening before) took the day after the right one.
// ENG3: the day is counted in calendar days from 1 January 1900 (甲戌), the same on every device. Before, it
//   was elapsed milliseconds between two local midnights, which a device's summer time or its 1900 offset shifted.
// The 23:00 rule is unchanged: 子时 from 23:00 belongs to the next day (晚子时 is not split).
const DAY_MIN = 1440;
function birthInstantOf({ year, month, day, hour }, lon, utcOffsetMinutes) {
  const clock = (Number.isFinite(hour) ? hour : 12) * 60;
  const total = clock + lon * 4 - utcOffsetMinutes;
  const dayShift = Math.floor(total / DAY_MIN);
  const trueSolarHour = (total - dayShift * DAY_MIN) / 60;
  const solarDate = new Date(Date.UTC(year, month - 1, day + dayShift));
  const sy = solarDate.getUTCFullYear(), sm = solarDate.getUTCMonth(), sd = solarDate.getUTCDate();
  const daysElapsed = Math.round((Date.UTC(sy, sm, sd) - Date.UTC(1900, 0, 1)) / 86400000) + (trueSolarHour >= 23 ? 1 : 0);
  // local fields carry the solar date and time, the frame termAtLon answers in
  const birthSolar = new Date(sy, sm, sd, Math.floor(trueSolarHour), Math.round((trueSolarHour % 1) * 60));
  return { trueSolarHour, daysElapsed, birthSolar, civil: new Date(sy, sm, sd) };
}
// The older reading, as it was: every clock taken as UTC+8, the hour wrapped without the date, the day in
// elapsed milliseconds. Kept only while elementum.life stays on it (setLegacyBirthInstant).
function legacyBirthInstantOf({ year, month, day, hour }, lon) {
  const trueSolarHour = (((hour + (lon - 120) / 15) % 24) + 24) % 24;
  const dateForDay = new Date(year, month-1, day, trueSolarHour);
  if (trueSolarHour >= 23) dateForDay.setDate(dateForDay.getDate() + 1);
  const birthSolar = new Date(year, month-1, day, Number.isFinite(trueSolarHour) ? Math.floor(trueSolarHour) : 12, Number.isFinite(trueSolarHour) ? Math.round((trueSolarHour % 1) * 60) : 0);
  return { trueSolarHour, daysElapsed: Math.floor((dateForDay - new Date(1900,0,1)) / 86400000), birthSolar, civil: new Date(year, month-1, day) };
}

// ── MAIN ENTRY POINT ────────────────────────────────────────────────────────
// input: {
//   year, month, day, hour, gender,
//   longitude?: number,          // preferred — from geocoding service
//   utcOffsetMinutes?: number,   // the birth clock's offset from UTC (ENG4); UTC+8 when absent
//   location?: string,           // legacy string fallback (well-known cities)
// }
// If neither longitude nor a recognised location string is provided,
// the calc falls back silently to Beijing longitude (120°E) per DES_04 §22.
export function calculateBaziChart(input) {
  const { year, month, day, hour, gender, longitude, location } = input;
  // An unknown birth hour reads as three pillars (E3, owner 2026-10-22): the
  // hour pillar is still returned for display, but scores from a null hour, so
  // it adds nothing to the element shares, the strength tests or the bonds.
  const hourUnknown = !!input.hourUnknown;
  const cityLongitudes = { beijing: 120, shanghai: 121, guangzhou: 113, chengdu: 104, newyork: -74, london: 0, tokyo: 139, paris: 2, sydney: 151 };
  const lon =
    typeof longitude === 'number' && !Number.isNaN(longitude)
      ? longitude
      : (cityLongitudes[location?.toLowerCase?.()] ?? 120);
  // 真太阳时: east of the clock's meridian the sun is AHEAD of the clock, west it lags. (Sign was inverted
  // until 2026-07-09 — found by tools/qa-pillar-crosscheck.mjs; invisible near 120°E.)
  const utcOffsetMinutes = Number.isFinite(input.utcOffsetMinutes) ? input.utcOffsetMinutes : 480;
  const { trueSolarHour, daysElapsed, birthSolar, civil } = legacyBirthInstant
    ? legacyBirthInstantOf(input, lon)
    : birthInstantOf(input, lon, utcOffsetMinutes);

  const exactTerms = input.exactTerms ?? EXACT_TERMS;
  const exact = exactTerms ? exactMonthAndYear(birthSolar, lon) : null;
  const baziYear = exact ? exact.baziYear : getBaziYear(civil);
  const solarMonthIdx = exact ? exact.idx : getSolarMonthIndex(civil);
  // the luck start still counts whole days (3 days = 1 year); only the term's date comes from the exact table
  const termDate = exact ? (yy, ti) => { const t = termAtLon(yy, ti, lon); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); } : getSolarTermDate;
  const ysi = ((baziYear-4)%10+10)%10, ybi = ((baziYear-4)%12+12)%12;
  const yearStem = HS[ysi], yearBranch = EB[ybi];
  const monthBranchIdx = (solarMonthIdx+1)%12;
  const monthBranch = EB[monthBranchIdx];
  // 五虎遁: the year stem fixes the 寅-month stem; stems run in order through
  // the 12 solar months ending at 丑. SOLAR_TERMS[0] is 小寒 (the 丑 month) —
  // its offset from 寅 is +11, not −1 (wrap bug until 2026-07-09: January
  // births got a stem inconsistent with their own year pillar).
  const monthOffsetFromYin = (solarMonthIdx + 11) % 12;
  const msi = (((ysi%5)*2+2)%10 + monthOffsetFromYin) % 10;
  const monthStem = HS[msi];
  const anchor = new Date(1900,0,1);
  // the solar date of a 1 January 1900 birth can fall in 1899, so the count can be negative
  const dayStem = HS[((daysElapsed%10)+10)%10], dayBranch = EB[(((daysElapsed+10)%12)+12)%12];
  const hourBranchIdx = Math.floor((trueSolarHour+1)/2)%12;
  const hourBranch = EB[hourBranchIdx];
  const hourStem = HS[(HS.indexOf(dayStem)*2+hourBranchIdx)%10];

  const pillarsObj = {year:{stem:yearStem,branch:yearBranch},month:{stem:monthStem,branch:monthBranch},day:{stem:dayStem,branch:dayBranch},hour:hourUnknown?{stem:null,branch:null}:{stem:hourStem,branch:hourBranch}};
  const {raw: rawScores, posContrib} = computeElementComposition(pillarsObj);
  const {adj: bondAdj, bondedDMStems} = applyBondModifiers(rawScores, posContrib, pillarsObj, dayStem);
  const totalRaw = Object.values(bondAdj).reduce((s,v)=>s+v,0)||1;
  const elements = Object.fromEntries(
    Object.entries(bondAdj).map(([el,raw])=>{
      const pct = raw/totalRaw;
      const count = raw > 0.001 ? Math.max(1, Math.round(pct*10)) : 0;
      return [el,{count,score:parseFloat(pct.toFixed(3)),dominant:false,present:raw>0.001}];
    })
  );
  const maxCount = Math.max(...Object.values(elements).map(e=>e.count));
  if (maxCount>0) Object.values(elements).forEach(e=>{ e.dominant = e.count===maxCount; });
  const dmStrengthResult = computeDMStrength(pillarsObj, dayStem, bondedDMStems);
  const { strength, strengthScore } = dmStrengthResult;

  const combinations = [];
  const tgMap = k => ({yearStem:getTenGod(dayStem,yearStem),monthStem:getTenGod(dayStem,monthStem),hourStem:getTenGod(dayStem,pillarsObj.hour.stem)}[k]);
  const outputCt = ["食神","伤官"].filter(g=>["yearStem","monthStem","hourStem"].some(k=>tgMap(k)?.zh===g)).length;
  const wealthCt  = ["偏财","正财"].filter(g=>["yearStem","monthStem","hourStem"].some(k=>tgMap(k)?.zh===g)).length;
  const officerCt = ["七杀","正官"].filter(g=>["yearStem","monthStem","hourStem"].some(k=>tgMap(k)?.zh===g)).length;
  const patternKey = outputCt>=1&&wealthCt>=1?"output_to_wealth":officerCt>=1?"institutional":"balanced";
  const PATTERNS = {
    output_to_wealth:{name:"食神生财格",en:"Creativity Generates Wealth",family:"output_to_wealth",description:"Creative output is the primary engine of wealth and success"},
    institutional:   {name:"正官格",    en:"Institutional Authority",    family:"institutional",    description:"Success through structured recognition"},
    balanced:        {name:"通关格",    en:"Balance and Flow",            family:"balanced",          description:"Harmony and adaptability across contexts"},
  };

  const yangYear = STEM_YIN[yearStem]===0;
  const male = gender==="male";
  const forward = (male&&yangYear)||(!male&&!yangYear);
  const birthDate = new Date(year,month-1,day);
  let termDays=0;
  if (exact) {
    // LC-M1R A (owner 2026-11-29): with the exact table, count from the birth instant (local solar time) to the
    // exact 节 instant, so a birth on a term day falls on the same side as its month pillar. 3 days = 1 year.
    const ts=[]; for (const yy of [baziYear-1, baziYear, baziYear+1]) for (let ti=0;ti<12;ti++) ts.push(termAtLon(yy,ti,lon));
    ts.sort((x,y)=>x-y);
    const t = forward ? ts.find((x)=>x>birthSolar) : [...ts].reverse().find((x)=>x<=birthSolar);
    termDays = Math.abs(t-birthSolar)/86400000;
  } else if (forward) {
    outer: for (let off=0;off<=1;off++) for (let ti=0;ti<12;ti++) { const td=termDate(baziYear+off,ti); if (td>birthDate){termDays=Math.round((td-birthDate)/86400000);break outer;} }
  } else {
    // Backward: the previous 节. A birth from 小寒 to 立春 sits in the NEXT
    // Gregorian year, so that year's 小寒 is checked first (E1, owner 2026-10-22).
    let prev=null;
    outer: for (const yy of [baziYear+1, baziYear]) for (let ti=11;ti>=0;ti--) { const td=termDate(yy,ti); if (td<birthDate){prev=td;break outer;} }
    if (!prev) prev=termDate(baziYear-1,11);
    termDays=Math.round((birthDate-prev)/86400000);
  }
  const startAge=Math.max(1,Math.round(termDays/3));
  // ENG5 (owner A, 2026-12-03): the age counts the birthday, as the Life Chapters pages do (R17 A), so a chapter
  // turns at the birthday. The older version (setLegacyChapterTurn) turns it on 1 January.
  const today0=new Date();
  const hadBirthday=today0.getMonth()+1>month||(today0.getMonth()+1===month&&today0.getDate()>=day);
  const currentAge=today0.getFullYear()-year-(legacyChapterTurn||hadBirthday?0:1);
  const luckPillars=Array.from({length:9},(_,i)=>{
    const ns=HS[(forward?(msi+i+1)%10:((msi-i-1+10)%10))];
    const nb=EB[(forward?(monthBranchIdx+i+1)%12:((monthBranchIdx-i-1+12)%12))];
    const sa=startAge+i*10;
    return {order:i+1,stem:ns,branch:nb,element:STEM_ELEM[ns],stemTenGod:getTenGod(dayStem,ns),branchTenGod:getTenGod(dayStem,nb),startAge:sa,endAge:sa+9,startYear:year+sa,endYear:year+sa+9,isCurrent:currentAge>=sa&&currentAge<=sa+9,isPast:currentAge>sa+9};
  });

  const now=new Date();
  // ENG1: the year from 立春, the month from its 节 and the day from midnight, on the reader's own clock, as Your Almanac reads them
  const flow=legacyCurrentFlow ? legacyCurrentFlowAt(now, anchor, !!exact) : currentFlowAt(now);
  const fyStem=flow.year.stem,fyBranch=flow.year.branch;
  const fmStem=flow.month.stem,fmBranch=flow.month.branch;
  const fdStem=flow.day.stem,fdBranch=flow.day.branch;

  const dmEl = STEM_ELEM[dayStem];
  const partialChart = {
    dayMaster: { element: dmEl, strength, stem: dayStem },
    elements,
    pillars: {
      year:  { stem: yearStem,  branch: yearBranch  },
      month: { stem: monthStem, branch: monthBranch },
      day:   { stem: dayStem,   branch: dayBranch   },
      hour:  { stem: pillarsObj.hour.stem, branch: pillarsObj.hour.branch },
    },
  };
  const tgPattern    = computeTgPattern(partialChart);
  const catalyst     = getPrimaryCatalyst(partialChart);
  const archetypeKey = `${dayStem}_${getEnergyBand(strength)}_${tgPattern}`;
  return {
    meta:{birthDate:`${year}-${String(month).padStart(2,"0")}-${String(day).padStart(2,"0")}`,birthHour:hour,hourUnknown,location:location||"Beijing",longitude:lon,gender,calculatedAt:now.toISOString().split("T")[0]},
    pillars:{year:{stem:yearStem,branch:yearBranch,stemElement:STEM_ELEM[yearStem],branchElement:BRANCH_ELEM[yearBranch],stemPolarity:STEM_YIN[yearStem]?"yin":"yang",branchPolarity:BRANCH_YIN[yearBranch]?"yin":"yang"},month:{stem:monthStem,branch:monthBranch,stemElement:STEM_ELEM[monthStem],branchElement:BRANCH_ELEM[monthBranch],stemPolarity:STEM_YIN[monthStem]?"yin":"yang",branchPolarity:BRANCH_YIN[monthBranch]?"yin":"yang"},day:{stem:dayStem,branch:dayBranch,stemElement:STEM_ELEM[dayStem],branchElement:BRANCH_ELEM[dayBranch],stemPolarity:STEM_YIN[dayStem]?"yin":"yang",branchPolarity:BRANCH_YIN[dayBranch]?"yin":"yang"},hour:{stem:hourStem,branch:hourBranch,stemElement:STEM_ELEM[hourStem],branchElement:BRANCH_ELEM[hourBranch],stemPolarity:STEM_YIN[hourStem]?"yin":"yang",branchPolarity:BRANCH_YIN[hourBranch]?"yin":"yang"}},
    dayMaster:{stem:dayStem,element:dmEl,polarity:STEM_YIN[dayStem]?"yin":"yang",strength,strengthScore,strengthTests:dmStrengthResult.tests},
    elements,
    missingElements:Object.keys(elements).filter(e=>!elements[e].present),
    tension: tgPattern, tgPattern, catalyst, archetypeKey,
    tenGods:{yearStem:getTenGod(dayStem,yearStem),yearBranch:getTenGod(dayStem,yearBranch),monthStem:getTenGod(dayStem,monthStem),monthBranch:getTenGod(dayStem,monthBranch),dayStem:{zh:"日主",en:"Day Master",family:"self"},dayBranch:getTenGod(dayStem,dayBranch),hourStem:getTenGod(dayStem,hourStem),hourBranch:getTenGod(dayStem,hourBranch)},
    combinations,pattern:PATTERNS[patternKey],luckPillars,patterns:detectPatterns(pillarsObj),
    currentFlowYear:{year:flow.year.year,start:flow.year.start,end:flow.year.end,stem:fyStem,branch:fyBranch,stemElement:STEM_ELEM[fyStem],branchElement:BRANCH_ELEM[fyBranch],stemTenGod:getTenGod(dayStem,fyStem),branchTenGod:getTenGod(dayStem,fyBranch)},
    currentFlowMonth:{start:flow.month.start,end:flow.month.end,stem:fmStem,branch:fmBranch,stemElement:STEM_ELEM[fmStem],branchElement:BRANCH_ELEM[fmBranch],stemTenGod:getTenGod(dayStem,fmStem),branchTenGod:getTenGod(dayStem,fmBranch)},
    currentFlowDay:{stem:fdStem,branch:fdBranch,stemElement:STEM_ELEM[fdStem],branchElement:BRANCH_ELEM[fdBranch],stemTenGod:getTenGod(dayStem,fdStem),branchTenGod:getTenGod(dayStem,fdBranch)},
  };
}

// NOTE — Archetype names, manifestos, and element pigment colors are content,
// not calculation, and therefore do NOT belong in this file.
//   • Archetype content (archetypeName, manifesto, elementIntro, gifts, shadows,
//     manual, etc.) → src/content/archetypeSource.js (STEM_CARD_DATA[stem].identity)
//   • Element pigment hexes (PIG_METAL / PIG_WOOD / PIG_WATER / PIG_FIRE /
//     PIG_EARTH) → src/styles/tokens.jsx
// DEV_01 §1 mandates the calculator be pure computation with no content strings.
