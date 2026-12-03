// ===================================================================
// ELEMENTUM · engine/dayMetrics.js · the measures of one day
// ===================================================================
// DRAFT for the owner's ruling (AD2, owner 2026-12-03: "the metrics
// measuring days should be very different from years ... granular
// analytical metrics that could picture a person's condition of a
// day"). Shown only behind the dev-only design switch until ruled.
//
// A year is measured by the parts of a life it touches. A day is
// measured by the person's own condition. Four levels and one
// two-ended measure, computed from the day's pillar AND the reader's
// whole chart, never authored (the same law as the energy pages' bars,
// REA_19). Each reads the part of the chart the classical day-selection
// and 流日 texts read for that question:
//
//   Drive      (the owner's "Energy (Motivation)") the Day Master's
//              stage on the day's branch (十二长生, 阳顺阴逆: 帝旺 and
//              临官 at the top, 死 and 绝 at the bottom), and whether
//              the day's energies are ones the chart grows on or is
//              weighed by (the Almanac's own lift)
//   Mood       the day's branch against the reader's Day, Month and
//              Year branches (六合 and 三合 join, 冲 刑 害 pull), the
//              day stem's god (食神 and 正印 ease, 七杀 and 伤官 press),
//              and a 天干五合 or a 天干冲 with the Day stem
//   Stamina    (rest against strain) a 冲, 刑 or 害 on the Day branch,
//              the seat of the body. Whether the day's god feeds the
//              Day Master or draws on it, read against the chart's
//              band (a full chart is relieved by what spends it, a
//              thin one by what feeds it). The Day Master's stage
//   Intimacy   the Day branch (日支, the partner's seat) against the
//              day's branch, 天干五合 with the Day stem, the Peach
//              Blossom and 红鸾 branches, and the gods that stand for
//              a partner (财 and 官)
//   Instinct · Intellect   two plain ends, no better end: whether the
//              day's gods are the measured ones (正印 食神 正官 正财
//              比肩) or the quick ones (偏印 伤官 七杀 偏财 劫财), stem
//              and hidden stems, leaned a little by the same count in
//              the reader's own chart, with 文昌 toward Intellect
//
// The names avoid the five function names (Body, Mind) and the word
// "energy", which this app keeps for the five elements.
// Each bar returns its level (1 to 5) and the facts it was read from.
// The facts are the Advisor layer's. A screen never shows them as the
// reading (UX-R1).
// Pure: takes an engine chart and a date, returns plain data.
// ===================================================================
// AD4 (owner ruling 2026-12-03): the five are named Drive, Mood, Stamina, Intimacy, and Instinct vs Intellect.
// The keys keep their first names (closeness, mind) so nothing that looks them up moves.
import { STEM_ELEM, HIDDEN_STEMS, getTenGod } from './calculator.js';
import { almanacContext, periodOf, readPeriod } from './almanac/index.js';
import { branchTie } from './compatMetrics.js';
import { FUNCTION_METRICS } from '../content/metrics.js';

const EB = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const STAGES = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'];
const BORN_AT = { 甲: '亥', 丙: '寅', 戊: '寅', 庚: '巳', 壬: '申', 乙: '午', 丁: '酉', 己: '酉', 辛: '子', 癸: '卯' };
const YANG = '甲丙戊庚壬';
// how much life each stage holds, about a middle of zero
const STAGE_V = { 帝旺: 2, 临官: 1.75, 冠带: 1.25, 长生: 1.25, 沐浴: 0.25, 养: 0.25, 衰: 0, 胎: -0.25, 病: -0.75, 墓: -0.75, 死: -1.5, 绝: -1.75 };
const STAGE_EN = { 长生: 'newly born', 沐浴: 'unsettled', 冠带: 'coming of age', 临官: 'in office', 帝旺: 'at its peak', 衰: 'easing', 病: 'ailing', 死: 'spent', 墓: 'stored away', 绝: 'cut off', 胎: 'conceived', 养: 'nursed' };
const WUHE = [['甲', '己'], ['乙', '庚'], ['丙', '辛'], ['丁', '壬'], ['戊', '癸']];
const STEM_CLASH = { 甲: '庚', 乙: '辛', 丙: '壬', 丁: '癸', 庚: '甲', 辛: '乙', 壬: '丙', 癸: '丁' };
const pairIn = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const SEAT = { year: 'Year', month: 'Month', day: 'Day' };
const TIE_WORD = { bind: 'binds', join: 'joins', clash: 'clashes', punish: 'punishes', harm: 'harms', repeat: 'repeats', same: 'matches' };
// the app's own name for each god (the station's FUNCTION_METRICS axis), lower-cased for a sentence
const GOD_EN = Object.fromEntries(Object.values(FUNCTION_METRICS).flatMap((f) => f.bars.filter((b) => b.god).map((b) => [b.god, b.persona.replace(/^The /, 'the ')])));

/** The Day Master's stage on a branch (十二长生, yang stems forward, yin stems backward). */
export function lifeStage(stem, branch) {
  const i0 = EB.indexOf(BORN_AT[stem]); const i = EB.indexOf(branch);
  if (i0 < 0 || i < 0) return null;
  return STAGES[YANG.includes(stem) ? (i - i0 + 12) % 12 : (i0 - i + 12) % 12];
}

// the gods that ease a day and the gods that press on it
const MOOD_GOD = { 食神: 1, 正印: 0.8, 正财: 0.5, 正官: 0.4, 偏财: 0.3, 比肩: 0.2, 偏印: -0.3, 劫财: -0.5, 伤官: -0.7, 七杀: -1 };
// what the day's god does to the body, by the chart's band
const BODY_GOD = {
  Overfueled: { 正印: -0.2, 偏印: -0.3, 比肩: -0.3, 劫财: -0.4, 食神: 0.8, 伤官: 0.5, 正财: 0.3, 偏财: 0.3, 正官: 0, 七杀: -0.5 },
  Balanced: { 正印: 0.8, 偏印: 0.5, 比肩: 0.4, 劫财: 0.2, 食神: 0.2, 伤官: -0.4, 正财: -0.2, 偏财: -0.4, 正官: -0.4, 七杀: -1 },
  Underfueled: { 正印: 1, 偏印: 0.7, 比肩: 0.6, 劫财: 0.4, 食神: -0.3, 伤官: -0.7, 正财: -0.5, 偏财: -0.6, 正官: -0.6, 七杀: -1.2 },
};
const CLOSE_GOD = { 正财: 0.5, 正官: 0.5, 偏财: 0.3, 七杀: 0.3, 食神: 0.3, 正印: 0, 偏印: -0.1, 比肩: -0.1, 伤官: -0.2, 劫财: -0.5 };
// +1 the measured gods, -1 the quick ones
const MIND_SIDE = { 正印: 1, 食神: 1, 正官: 1, 正财: 1, 比肩: 1, 偏印: -1, 伤官: -1, 七杀: -1, 偏财: -1, 劫财: -1 };

const step = (raw, t) => (raw >= t[3] ? 5 : raw >= t[2] ? 4 : raw >= t[1] ? 3 : raw >= t[0] ? 2 : 1);
const tieFact = (seat, t) => (t.kinds.length ? `Today's branch ${TIE_WORD[t.kinds.find((k) => ['clash', 'bind'].includes(k)) || t.kinds[0]]} your ${SEAT[seat]} branch` : null);

/**
 * dayMetrics(chart, { date, hourUnknown, birthDate })
 * → { date, stem, branch, stage, bars: [{ key, label, kind: 'trait' | 'style', level, facts: [string], ends? }] }
 */
export function dayMetrics(chart, { date, hourUnknown = false, birthDate = null } = {}) {
  if (!chart?.pillars?.day?.stem) return null;
  const ctx = almanacContext(chart, { hourUnknown, birthDate });
  const period = periodOf('day', date || new Date());
  const r = readPeriod(ctx, period);
  const P = chart.pillars; const dm = P.day.stem; const dmEl = STEM_ELEM[dm];
  const { stem, branch } = r; const god = r.god;
  const stage = lifeStage(dm, branch); const sv = STAGE_V[stage] ?? 0;
  const tie = { day: branchTie(branch, P.day.branch), month: branchTie(branch, P.month.branch), year: branchTie(branch, P.year.branch) };
  const has = (seat, k) => tie[seat].kinds.includes(k);
  const combine = pairIn(WUHE, stem, dm); const stemClash = STEM_CLASH[stem] === dm;
  const stars = new Set(r.stars || []);
  const lift = r.lift.value;
  const liftFact = lift >= 0.3 ? "Today's energies are ones your chart grows on" : lift <= -0.3 ? "Today's energies are ones your chart is weighed by" : "Today's energies sit even with your chart";
  const godFact = `Today's stem is ${GOD_EN[god] || god} to you (${god})`;

  // 1 · Drive
  const drive = sv * 0.8 + lift * 1.0 - (has('day', 'clash') ? 0.5 : 0) - (r.isVoid ? 0.5 : 0);
  const driveFacts = [`Your ${dmEl} is ${STAGE_EN[stage]} on today's branch (${stage})`, liftFact, has('day', 'clash') ? "Today's branch clashes your Day branch" : null, r.isVoid ? 'The day falls in your Void' : null];

  // 2 · Mood
  const mood = tie.day.v * 0.6 + tie.month.v * 0.3 + tie.year.v * 0.15 + (MOOD_GOD[god] || 0) + (combine ? 0.5 : 0) - (stemClash ? 0.5 : 0)
    + (stars.has('tianyi') ? 0.4 : 0) + (stars.has('tiande') || stars.has('yuede') ? 0.3 : 0) + lift * 0.4;
  const moodFacts = [godFact, tieFact('day', tie.day), tieFact('month', tie.month), combine ? `Today's stem pairs with your Day stem (${stem}${dm})` : stemClash ? `Today's stem clashes your Day stem (${stem}${dm})` : null, stars.has('tianyi') ? 'A Noble star arrives' : null];

  // 3 · Stamina
  const bodyGod = (BODY_GOD[ctx.condition] || BODY_GOD.Balanced)[god] || 0;
  const strain = (has('day', 'clash') ? 1.2 : 0) + (has('day', 'punish') ? 0.8 : 0) + (has('day', 'harm') ? 0.5 : 0) + (has('day', 'repeat') ? 0.3 : 0) + (has('month', 'clash') ? 0.4 : 0);
  const stamina = sv * 0.5 + bodyGod - strain + (stars.has('tiande') || stars.has('yuede') ? 0.5 : 0) - (r.isVoid ? 0.3 : 0);
  const staminaFacts = [strain ? tieFact('day', tie.day) || tieFact('month', tie.month) : 'Nothing strikes your Day branch, the seat of the body',
    `${godFact}, which ${bodyGod > 0 ? 'rests' : bodyGod < 0 ? 'draws on' : 'leaves alone'} a chart that runs ${ctx.condition}`,
    `Your ${dmEl} is ${STAGE_EN[stage]} on today's branch (${stage})`, stars.has('tiande') || stars.has('yuede') ? 'A Virtue star arrives' : null];

  // 4 · Closeness
  const seat = (has('day', 'bind') ? 2 : 0) + (has('day', 'join') ? 1 : 0) + (has('day', 'same') ? 0.3 : 0) - (has('day', 'clash') ? 2 : 0) - (has('day', 'punish') ? 1 : 0) - (has('day', 'harm') ? 1.3 : 0) - (has('day', 'repeat') ? 0.4 : 0);
  const close = seat + (combine ? 1.5 : 0) - (stemClash ? 0.5 : 0) + (stars.has('taohua') ? 1 : 0) + (stars.has('hongluan') ? 0.8 : 0) + (CLOSE_GOD[god] || 0);
  const closeFacts = [tieFact('day', tie.day) || "Today's branch leaves your Day branch, the partner's seat, alone", combine ? `Today's stem pairs with your Day stem (${stem}${dm})` : null,
    stars.has('taohua') ? 'Your Peach Blossom branch arrives' : null, stars.has('hongluan') ? 'The Red Phoenix star arrives' : null, godFact];

  // 5 · Instinct · Intellect (two plain ends)
  const hs = HIDDEN_STEMS[branch] || []; const tot = hs.reduce((a, h) => a + h.w, 0) || 1;
  const under = hs.reduce((a, h) => a + (MIND_SIDE[getTenGod(dm, h.s)?.zh] || 0) * h.w, 0) / tot;
  let nat = 0; let nw = 0;
  for (const g of ['year', 'month', 'day', ...(hourUnknown ? [] : ['hour'])]) {
    const p = P[g]; if (!p?.branch) continue;
    if (g !== 'day' && p.stem) { nat += MIND_SIDE[getTenGod(dm, p.stem)?.zh] || 0; nw += 1; }
    for (const h of HIDDEN_STEMS[p.branch] || []) { nat += (MIND_SIDE[getTenGod(dm, h.s)?.zh] || 0) * h.w; nw += h.w; }
  }
  const lean = nw ? nat / nw : 0;
  const mindRaw = (MIND_SIDE[god] || 0) * 1.0 + under * 0.8 + lean * 0.4 + (stars.has('wenchang') ? 0.5 : 0);
  const mind = mindRaw <= -1.2 ? 1 : mindRaw <= -0.4 ? 2 : mindRaw < 0.4 ? 3 : mindRaw < 1.2 ? 4 : 5;
  const mindFacts = [`${godFact}, one of the ${MIND_SIDE[god] > 0 ? 'measured' : 'quick'} gods`, under > 0.2 ? "The stems inside today's branch are measured ones" : under < -0.2 ? "The stems inside today's branch are quick ones" : "The stems inside today's branch are mixed",
    lean > 0.15 ? 'Your own chart leans to the measured gods' : lean < -0.15 ? 'Your own chart leans to the quick gods' : null, stars.has('wenchang') ? 'The Scholar star arrives' : null];

  const bar = (key, label, raw, t, facts) => ({ key, label, kind: 'trait', level: step(raw, t), raw: Math.round(raw * 100) / 100, facts: facts.filter(Boolean) });
  return {
    date: period.start, stem, branch, stage,
    bars: [
      bar('drive', 'Drive', drive, [-1.5, -0.6, 0.45, 1.5], driveFacts),
      bar('mood', 'Mood', mood, [-1.3, -0.45, 0.45, 1.4], moodFacts),
      bar('stamina', 'Stamina', stamina, [-1.3, -0.5, 0.35, 1.1], staminaFacts),
      bar('closeness', 'Intimacy', close, [-1.5, -0.3, 0.75, 1.5], closeFacts),
      { key: 'mind', label: 'Instinct vs Intellect', kind: 'style', level: mind, raw: Math.round(mindRaw * 100) / 100, ends: ['Instinct', 'Intellect'], facts: mindFacts.filter(Boolean) },
    ],
  };
}
