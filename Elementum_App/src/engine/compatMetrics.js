// ===================================================================
// ELEMENTUM · engine/compatMetrics.js · the relationship measures
// ===================================================================
// DRAFT for the owner's ruling (MET, owner 2026-12-02: "metrics on the
// reveal page which reads better than a paragraph of teaser"). Shown
// only behind the dev-only design switch until ruled.
//
// Five bars and one two-ended bar, computed from BOTH whole charts,
// never authored (the same law as the energy pages' bars, REA_19).
// Each bar reads the part of the chart the classical pairing texts
// (合婚) read for that question:
//
//   Ease          the two Day Master elements (same, feeding, checking),
//                 the two Year branches (the outer, social self) and
//                 whether the two signs share a polarity
//   Teamwork      how much of each chart is made of the energies the
//                 other chart grows on (喜用互补), and the two Month
//                 branches (the working seat)
//   Spark         the Day stems' five pairings (天干五合), a checking
//                 pair (each is the other's 财 or 官), opposite polarity,
//                 and the Peach Blossom branch (桃花) found in the other
//   Closeness     the two Day branches (日支, the seat of the partner):
//                 六合 and 三合 join, 冲 刑 害 pull
//   Staying power every same-seat pair of branches (year with year, month
//                 with month, day with day, hour with hour) and whether
//                 the two charts together are more even than each alone
//   Who gives     two plain ends, no better end: whose chart carries
//                 more of what the other grows on
//
// Each bar returns its level (1 to 5) and the facts it was read from,
// so a screen can show why. A birth hour that is unknown on either side
// leaves the Hour seat out.
// Pure: takes two engine charts, returns plain data.
// ===================================================================
import { buildEnergyChart } from './buildEnergyChart.js';

const GEN = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CTL = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };
const WUHE = [['甲', '己'], ['乙', '庚'], ['丙', '辛'], ['丁', '壬'], ['戊', '癸']];
const LIUHE = [['子', '丑'], ['寅', '亥'], ['卯', '戌'], ['辰', '酉'], ['巳', '申'], ['午', '未']];
const CHONG = [['子', '午'], ['丑', '未'], ['寅', '申'], ['卯', '酉'], ['辰', '戌'], ['巳', '亥']];
const HAI = [['子', '未'], ['丑', '午'], ['寅', '巳'], ['卯', '辰'], ['申', '亥'], ['酉', '戌']];
const XING = [['寅', '巳'], ['巳', '申'], ['寅', '申'], ['丑', '戌'], ['戌', '未'], ['丑', '未'], ['子', '卯']];
const SELF_XING = ['辰', '午', '酉', '亥'];
const SANHE = [['申', '子', '辰'], ['亥', '卯', '未'], ['寅', '午', '戌'], ['巳', '酉', '丑']];
// 桃花: read from a person's Day or Year branch, by its trio
const PEACH = { 申: '酉', 子: '酉', 辰: '酉', 寅: '卯', 午: '卯', 戌: '卯', 巳: '午', 酉: '午', 丑: '午', 亥: '子', 卯: '子', 未: '子' };
const pairIn = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const SEAT = { year: 'Year', month: 'Month', day: 'Day', hour: 'Hour' };

/** How two branches stand: a value (joins above zero, pulls below) and the kinds found. */
export function branchTie(a, b) {
  if (!a || !b) return { v: 0, kinds: [] };
  const kinds = []; let v = 0;
  if (pairIn(LIUHE, a, b)) { kinds.push('bind'); v += 2; }
  if (a !== b && SANHE.some((t) => t.includes(a) && t.includes(b))) { kinds.push('join'); v += 1; }
  if (pairIn(CHONG, a, b)) { kinds.push('clash'); v -= 2; }
  if (pairIn(XING, a, b)) { kinds.push('punish'); v -= 1; }
  if (pairIn(HAI, a, b)) { kinds.push('harm'); v -= 1; }
  if (a === b) { if (SELF_XING.includes(a)) kinds.push('repeat'); else { kinds.push('same'); v += 0.5; } }
  return { v, kinds };
}
const TIE_WORD = { bind: 'bind', join: 'join', clash: 'clash', punish: 'punish each other', harm: 'harm each other', repeat: 'repeat', same: 'match' };
const tieFact = (seat, t) => (t.kinds.length ? `Your ${SEAT[seat]} branches ${TIE_WORD[t.kinds.find((k) => ['clash', 'bind'].includes(k)) || t.kinds[0]]}` : null);

const level = (raw, steps) => (raw >= steps[3] ? 5 : raw >= steps[2] ? 4 : raw >= steps[1] ? 3 : raw >= steps[0] ? 2 : 1);

/** The share (0 to 100) of the giver's chart made of the energies the taker's chart grows on, and the share it is weighed by. */
function supply(taker, giver) {
  const grows = taker.energies.filter((e) => e.roles.includes('catalyst')).map((e) => e.el);
  const weighs = taker.energies.filter((e) => e.roles.includes('friction') && !e.roles.includes('core')).map((e) => e.el);
  const share = (els) => giver.energies.filter((e) => els.includes(e.el)).reduce((a, e) => a + e.presence, 0);
  return { feeds: share(grows), weighs: share(weighs) };
}
const spread = (p) => { const v = Object.values(p); return Math.max(...v) - Math.min(...v); };

/**
 * compatMetrics(userChart, otherChart, { hourUnknownUser, hourUnknownOther })
 * → { bars: [{ key, label, kind: 'trait' | 'style', level, facts: [string], ends? }], hourUsed }
 */
export function compatMetrics(user, other, { hourUnknownUser = false, hourUnknownOther = false } = {}) {
  if (!user?.pillars || !other?.pillars) return null;
  const U = user.pillars; const O = other.pillars;
  const ue = user.dayMaster.element; const oe = other.dayMaster.element;
  const same = ue === oe; const feeds = GEN[ue] === oe || GEN[oe] === ue; const checks = CTL[ue] === oe || CTL[oe] === ue;
  const samePol = user.dayMaster.polarity === other.dayMaster.polarity;
  const combine = pairIn(WUHE, U.day.stem, O.day.stem);
  const hourUsed = !hourUnknownUser && !hourUnknownOther && !!U.hour?.branch && !!O.hour?.branch;
  const seats = ['year', 'month', 'day', ...(hourUsed ? ['hour'] : [])];
  const tie = Object.fromEntries(seats.map((s) => [s, branchTie(U[s].branch, O[s].branch)]));
  const ecU = buildEnergyChart(user); const ecO = buildEnergyChart(other);
  const toU = supply(ecU, ecO); const toO = supply(ecO, ecU);
  const mutual = (toU.feeds + toO.feeds) / 2;

  // 1 · Ease
  const easeFacts = [same ? 'You are the same element' : feeds ? 'One element feeds the other' : 'One element checks the other', tieFact('year', tie.year), samePol ? 'You share a polarity' : null];
  const ease = (same ? 1.5 : feeds ? 2 : 0) + tie.year.v * 0.75 + (samePol ? 0.5 : 0);

  // 2 · Teamwork
  const supplyPts = mutual >= 55 ? 3 : mutual >= 45 ? 2.5 : mutual >= 35 ? 2 : mutual >= 25 ? 1 : mutual >= 15 ? 0.5 : 0;
  const teamFacts = [mutual >= 35 ? 'Each chart carries what the other grows on' : mutual >= 25 ? 'Each chart carries some of what the other grows on' : 'Neither chart carries much of what the other grows on', tieFact('month', tie.month), feeds ? 'One element feeds the other' : null];
  const team = supplyPts + tie.month.v * 0.75 + (feeds ? 0.5 : 0);

  // 3 · Spark
  const peachU = [PEACH[U.day.branch], PEACH[U.year.branch]]; const peachO = [PEACH[O.day.branch], PEACH[O.year.branch]];
  const peach = (peachU.includes(O.day.branch) || peachU.includes(O.year.branch) ? 1 : 0) + (peachO.includes(U.day.branch) || peachO.includes(U.year.branch) ? 1 : 0);
  const sparkFacts = [combine ? `Your Day stems pair (${U.day.stem}${O.day.stem})` : checks ? 'One element checks the other' : null, samePol ? null : 'Your polarities are opposite', peach ? 'A Peach Blossom branch sits between you' : null, same && samePol ? 'You are the same sign' : null];
  const spark = (combine ? 3 : checks ? 1.5 : 0) + (samePol ? 0 : 1) + Math.min(1.5, peach) - (same && samePol ? 0.5 : 0);

  // 4 · Closeness
  const closeFacts = [tieFact('day', tie.day) || 'Your Day branches leave each other alone', combine ? 'Your Day stems pair' : null, mutual >= 45 ? 'Each chart carries what the other grows on' : null];
  const close = 1.5 + (tie.day.v > 0 ? tie.day.v + 1 : tie.day.v) + (combine ? 1 : 0) + (mutual >= 45 ? 0.5 : 0);

  // 5 · Staying power
  const sum = seats.reduce((a, s) => a + tie[s].v, 0); const clashes = seats.filter((s) => tie[s].kinds.includes('clash')).length; const joins = seats.filter((s) => tie[s].v > 0).length;
  const pU = Object.fromEntries(ecU.energies.map((e) => [e.el, e.presence])); const pO = Object.fromEntries(ecO.energies.map((e) => [e.el, e.presence]));
  const both = Object.fromEntries(Object.keys(pU).map((k) => [k, (pU[k] + (pO[k] || 0)) / 2]));
  const evener = (spread(both) < spread(pU) ? 1 : 0) + (spread(both) < spread(pO) ? 1 : 0);
  const NUM = ['', 'One', 'Two', 'Three', 'Four']; const nSeats = ['', 'one', 'two', 'three', 'four'][seats.length];
  const stayFacts = [joins && !clashes ? `${NUM[joins]} of your ${nSeats} seats ${joins === 1 ? 'joins' : 'join'}` : clashes ? `${NUM[clashes]} of your ${nSeats} seats ${clashes === 1 ? 'clashes' : 'clash'}` : 'Your seats leave each other alone', evener === 2 ? 'Together your charts are more even than either alone' : evener === 1 ? 'Together your charts are more even than one of them alone' : 'Together your charts lean the same way'];
  const stay = 1.5 + sum * 0.5 + evener * 0.75 - (clashes >= 2 ? 1 : 0);

  // 6 · Who gives (two plain ends)
  const diff = toO.feeds - toU.feeds;   // what you carry for them, less what they carry for you
  const gives = diff >= 20 ? 1 : diff >= 8 ? 2 : diff > -8 ? 3 : diff > -20 ? 4 : 5;

  const bar = (key, label, raw, steps, facts) => ({ key, label, kind: 'trait', level: level(raw, steps), facts: facts.filter(Boolean) });
  return {
    hourUsed,
    bars: [
      bar('ease', 'Ease', ease, [0, 1, 2, 3], easeFacts),
      bar('teamwork', 'Teamwork', team, [0.5, 1.5, 2.5, 3.5], teamFacts),
      bar('spark', 'Spark', spark, [0.5, 1.5, 2.5, 3.5], sparkFacts),
      bar('closeness', 'Closeness', close, [0.5, 1.5, 3, 4], closeFacts),
      bar('staying', 'Staying power', stay, [0.5, 1.5, 3, 4], stayFacts),
      { key: 'gives', label: 'Who gives', kind: 'style', level: gives, ends: ['You', 'Them'], facts: [gives === 3 ? 'Each chart carries about as much for the other' : gives < 3 ? 'Your chart carries more of what theirs grows on' : 'Their chart carries more of what yours grows on'] },
    ],
  };
}
