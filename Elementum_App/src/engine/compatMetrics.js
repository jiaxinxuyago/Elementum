// ===================================================================
// ELEMENTUM · engine/compatMetrics.js · the relationship measures
// ===================================================================
// THE NAMES ARE RULED (CM3, owner 2026-12-03): "Chemistry, Comfort,
// Trust, Growth, Lasting, plus who gives and who leads". Five levels
// and two threads between the two people.
// THE RULES ARE STILL A DRAFT. No BaZi reader has checked them. They are
// shown only behind the dev-only design switch.
//
// Computed from BOTH whole charts, never authored (the same law as the
// energy pages' bars, REA_19). Each measure reads the part of the chart
// the classical pairing texts (合婚) read for that question:
//
//   Chemistry   (level) the Day stems' five pairings (天干五合), a checking
//               pair (each is the other's 财 or 官), opposite polarity,
//               and the Peach Blossom branch (桃花) found in the other
//   Comfort     (level) the two Day Master elements (same, feeding,
//               checking), the two Year branches (the outer, social
//               self) and whether the two signs share a polarity
//   Trust       (level) the two Day branches (日支, the seat of the
//               partner): 六合 and 三合 join, 冲 刑 害 pull
//   Growth      (level) how much of each chart is made of the energies
//               the other chart grows on (喜用互补), and the two Month
//               branches (the working seat)
//   Lasting     (level) every same-seat pair of branches (year with year,
//               month with month, day with day, hour with hour) and
//               whether the two charts together are more even than each
//               alone
//   Who gives   (thread) whose chart carries more of what the other
//               grows on
//   Who leads   (thread) whose element checks the other's (the strong
//               weight), who is more fuelled (the share of the chart in
//               the Day Master's own element and in the element that
//               feeds it), and yang over yin (a light weight)
//
// THE NUMBER IN THE RING (MMR-3 A, owner 2026-12-03: "the ring number is computed
// from the five measures", so the number and the measures never disagree). One
// rule, a draft like the rest of this file: the number starts at 50 and adds 2
// for every level above the first on each of the five level measures. All five
// at level 1 is 50. All five at level 5 is 90. One level up on any one measure is
// always 2 more. The two threads do not move it: who gives and who leads have no
// better end. Shown behind the dev-only design switch (CompatB1). The older
// version keeps the table of 15 element pairs (engine/compatibility.js SCORES).
//
// A level runs 1 to 5. A thread runs from You (1, clearly you) through
// even (3) to Them (5, clearly them), with no better end. Each measure
// returns the facts it was read from, so the Advisor door can show why.
// A birth hour that is unknown on either side leaves the Hour seat out.
// Pure: takes two engine charts, returns plain data.
// ===================================================================
import { buildEnergyChart } from './buildEnergyChart.js'; import { unit } from '../content/readingContentEager.js';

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
const F = (m, form, values) => unit('code.compatMetrics.facts', m, form, '-', values ? { values } : undefined); const L = (m, form) => unit('code.compatMetrics.labels', m, form);   // B26 G4: the words of the measures are read from the content file, its early slice (this file loads with the first screens). Keys, rules and order stay here (Q35)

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
const TIE_KINDS = ['bind', 'join', 'clash', 'punish', 'harm', 'repeat', 'same']; const tieWord = (kind) => (TIE_KINDS.includes(kind) ? unit('code.compatMetrics.TIE_WORD', kind, 'word') : null);   // the seven kinds branchTie gives (keys, Q35)
const tieFact = (m, seat, t) => (t.kinds.length ? F(m, `tie_${seat}`, { tie: tieWord(t.kinds.find((k) => ['clash', 'bind'].includes(k)) || t.kinds[0]) }) : null);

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
 * → { bars: [{ key, label, kind: 'trait' | 'style', level, facts: [string], ends? }], hourUsed, number }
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

  // Comfort (drafted as Ease)
  const easeFacts = [same ? F('comfort', 'same_element') : feeds ? F('comfort', 'element_feeds') : F('comfort', 'element_checks'), tieFact('comfort', 'year', tie.year), samePol ? F('comfort', 'same_polarity') : null];
  const ease = (same ? 1.5 : feeds ? 2 : 0) + tie.year.v * 0.75 + (samePol ? 0.5 : 0);

  // Growth (drafted as Teamwork)
  const supplyPts = mutual >= 55 ? 3 : mutual >= 45 ? 2.5 : mutual >= 35 ? 2 : mutual >= 25 ? 1 : mutual >= 15 ? 0.5 : 0;
  const teamFacts = [mutual >= 35 ? F('growth', 'carries') : mutual >= 25 ? F('growth', 'carries_some') : F('growth', 'carries_little'), tieFact('growth', 'month', tie.month), feeds ? F('growth', 'element_feeds') : null];
  const team = supplyPts + tie.month.v * 0.75 + (feeds ? 0.5 : 0);

  // Chemistry (drafted as Spark)
  const peachU = [PEACH[U.day.branch], PEACH[U.year.branch]]; const peachO = [PEACH[O.day.branch], PEACH[O.year.branch]];
  const peach = (peachU.includes(O.day.branch) || peachU.includes(O.year.branch) ? 1 : 0) + (peachO.includes(U.day.branch) || peachO.includes(U.year.branch) ? 1 : 0);
  const sparkFacts = [combine ? F('chemistry', 'stems_pair', { your_stem: U.day.stem, their_stem: O.day.stem }) : checks ? F('chemistry', 'element_checks') : null, samePol ? null : F('chemistry', 'polarity_opposite'), peach ? F('chemistry', 'peach') : null, same && samePol ? F('chemistry', 'same_sign') : null];
  const spark = (combine ? 3 : checks ? 1.5 : 0) + (samePol ? 0 : 1) + Math.min(1.5, peach) - (same && samePol ? 0.5 : 0);

  // Trust (drafted as Closeness)
  const closeFacts = [tieFact('trust', 'day', tie.day) || F('trust', 'day_alone'), combine ? F('trust', 'stems_pair') : null, mutual >= 45 ? F('trust', 'carries') : null];
  const close = 1.5 + (tie.day.v > 0 ? tie.day.v + 1 : tie.day.v) + (combine ? 1 : 0) + (mutual >= 45 ? 0.5 : 0);

  // Lasting (drafted as Staying power)
  const sum = seats.reduce((a, s) => a + tie[s].v, 0); const clashes = seats.filter((s) => tie[s].kinds.includes('clash')).length; const joins = seats.filter((s) => tie[s].v > 0).length;
  const pU = Object.fromEntries(ecU.energies.map((e) => [e.el, e.presence])); const pO = Object.fromEntries(ecO.energies.map((e) => [e.el, e.presence]));
  const both = Object.fromEntries(Object.keys(pU).map((k) => [k, (pU[k] + (pO[k] || 0)) / 2]));
  const evener = (spread(both) < spread(pU) ? 1 : 0) + (spread(both) < spread(pO) ? 1 : 0);
  const NUM = (n) => F('lasting', `number.${n}`); const nSeats = F('lasting', `seats.${seats.length}`);
  const stayFacts = [joins && !clashes ? F('lasting', joins === 1 ? 'joins_one' : 'joins_many', { Number: NUM(joins), seats: nSeats }) : clashes ? F('lasting', clashes === 1 ? 'clashes_one' : 'clashes_many', { Number: NUM(clashes), seats: nSeats }) : F('lasting', 'seats_alone'), evener === 2 ? F('lasting', 'more_even_both') : evener === 1 ? F('lasting', 'more_even_one') : F('lasting', 'lean_same')];
  const stay = 1.5 + sum * 0.5 + evener * 0.75 - (clashes >= 2 ? 1 : 0);

  // Who gives (a thread between the two, no better end)
  const diff = toO.feeds - toU.feeds;   // what you carry for them, less what they carry for you
  const gives = diff >= 20 ? 1 : diff >= 8 ? 2 : diff > -8 ? 3 : diff > -20 ? 4 : 5;

  const bar = (key, label, raw, steps, facts) => ({ key, label, kind: 'trait', level: level(raw, steps), facts: facts.filter(Boolean) });

  // Who leads (a thread between the two, no better end)
  const capKeys = (p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k.charAt(0).toUpperCase() + k.slice(1), v]));   // the energy chart spells its elements in lower case
  const fuelU = fuelShare(capKeys(pU), ue); const fuelO = fuelShare(capKeys(pO), oe);
  const youCheck = CTL[ue] === oe; const theyCheck = CTL[oe] === ue;
  const yangU = /yang/i.test(String(user.dayMaster.polarity)); const yangO = /yang/i.test(String(other.dayMaster.polarity));
  const lead = (youCheck ? 14 : theyCheck ? -14 : 0) + (fuelU - fuelO) * 0.5 + (yangU === yangO ? 0 : yangU ? 3 : -3);   // yours less theirs
  const leads = lead >= LEAD_STEPS[1] ? 1 : lead >= LEAD_STEPS[0] ? 2 : lead > -LEAD_STEPS[0] ? 3 : lead > -LEAD_STEPS[1] ? 4 : 5;
  const leadFacts = [youCheck ? F('leads', 'you_check') : theyCheck ? F('leads', 'they_check') : null,
    F('leads', 'fuel', { your_share: fuelU, their_share: fuelO }),
    yangU === yangO ? null : yangU ? F('leads', 'you_yang') : F('leads', 'they_yang')];

  const bars = [
      bar('chemistry', L('chemistry', 'label'), spark, [0.5, 1.5, 2.5, 3.5], sparkFacts),
      bar('comfort', L('comfort', 'label'), ease, [0, 1, 2, 3], easeFacts),
      bar('trust', L('trust', 'label'), close, [0.5, 1.5, 3, 4], closeFacts),
      bar('growth', L('growth', 'label'), team, [0.5, 1.5, 2.5, 3.5], teamFacts),
      bar('lasting', L('lasting', 'label'), stay, [0.5, 1.5, 3, 4], stayFacts),
      { key: 'gives', label: L('gives', 'label'), kind: 'style', level: gives, ends: [L('gives', 'ends.1'), L('gives', 'ends.2')], facts: [gives === 3 ? F('gives', 'even') : gives < 3 ? F('gives', 'you_carry') : F('gives', 'they_carry')] },
      { key: 'leads', label: L('leads', 'label'), kind: 'style', level: leads, ends: [L('leads', 'ends.1'), L('leads', 'ends.2')], facts: leadFacts.filter(Boolean) },
  ];
  return { hourUsed, bars, number: ringNumber(bars) };
}

// the ring's rule (MMR-3 A), in the file header: 50, and 2 for every level above the first on the five level measures
export const RING_BASE = 50;
export const RING_STEP = 2;
/** The pair's number in the ring, from the five level measures alone. Null unless all five are there. */
export function ringNumber(bars) {
  const levels = (bars || []).filter((b) => b.kind === 'trait').map((b) => b.level);
  if (levels.length !== 5 || levels.some((l) => !(l >= 1 && l <= 5))) return null;
  return RING_BASE + RING_STEP * levels.reduce((a, l) => a + (l - 1), 0);
}

// how far the two must stand apart before Who leads leans a little, and before it leans clearly. Set from the spread
// over random pairs, so that the thread reads "even" well under half the time.
const LEAD_STEPS = [6, 15];

/** How fuelled a chart is: the share (0 to 100) of the Day Master's own element and of the element that feeds it. `p` is presence by element, capitalised. */
function fuelShare(p, d) {
  const feeder = Object.keys(GEN).find((k) => GEN[k] === d);
  return (p[d] || 0) + (p[feeder] || 0);
}
