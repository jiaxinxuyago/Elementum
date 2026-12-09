// ===================================================================
// ELEMENTUM · engine/almanac/yearReactions.js · the year against the chart
// ===================================================================
// REA_20 §3a (layer 4), §3 layer 8 and §4a. Pure computation, no words.
//   reactions(chart, yearStem, opts)   the named patterns the year's god forms with the chart and the decade
//   turningPoints(ctx, date)           the three months that turn the year for this chart
//   worldSign(baziYear)                the world's 卦象 for a year (皇极经世, owner YT2 A)
// ===================================================================
import { HS, EB, STEM_ELEM, HIDDEN_STEMS, getTenGod } from '../calculator.js';
import { buildEnergyChart } from '../buildEnergyChart.js';
import { periodOf, readPeriod } from './index.js';
import { linesOf, hexName } from './heluo.js';

const nextDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); const t = new Date(y, m - 1, d + 1, 12); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
/** The twelve 节 months of the 立春 year holding a local date, from the 寅 month. */
function yearMonths(date) {
  const y = periodOf('year', date); const out = [];
  for (let day = y.start; day <= y.end && out.length < 12;) { const m = periodOf('month', day); out.push({ start: m.start, end: m.end, stem: m.stem, branch: m.branch }); day = nextDay(m.end); }
  return out;
}

const GEN = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const BLADE = { 甲: '卯', 丙: '午', 戊: '午', 庚: '酉', 壬: '子' }; // 羊刃, the yang stems
const isStrong = (chart) => { const s = String(chart?.dayMaster?.strength || ''); return /strong/.test(s) && !/weak/.test(s); };

/** The gods standing in the chart: visible stems and each branch's main hidden stem. The Day Master itself is left out. */
function godsOf(chart, hourUnknown) {
  const dm = chart.pillars.day.stem; const out = new Set();
  for (const k of ['year', 'month', 'day', 'hour']) {
    if (k === 'hour' && hourUnknown) continue; const p = chart.pillars[k]; if (!p?.branch) continue;
    if (k !== 'day' && p.stem) out.add(getTenGod(dm, p.stem).zh);
    const main = (HIDDEN_STEMS[p.branch] || [])[0]?.s; if (main) out.add(getTenGod(dm, main).zh);
  }
  return out;
}
// the station's id for each reaction (REA_20 §8: react.<id>.<family of the year's god>.<strong|weak>)
export const REACTION_ID = { 羊刃驾杀: 'yangren_qisha', 食神制杀: 'shishen_qisha', 杀印相生: 'sha_yin', 官杀混杂: 'guansha', 财生官杀: 'cai_guansha', 伤官见官: 'shangguan_guan', 官印相生: 'guan_yin', 枭神夺食: 'xiao_shi', 食伤生财: 'shishang_cai', 伤官配印: 'shangguan_yin', 比劫夺财: 'bijie_cai', 财坏印: 'cai_yin', 比劫帮身: 'bijie_bang', feeds_heavy: 'feeds_heavy' };
// [the year's gods, the gods it must meet, the name, read by strength]
const TABLE = [
  [['七杀'], ['食神'], '食神制杀', false], [['七杀'], ['正印', '偏印'], '杀印相生', false],
  [['七杀'], ['正官'], '官杀混杂', false], [['正官'], ['七杀'], '官杀混杂', false],
  [['七杀', '正官'], ['正财', '偏财'], '财生官杀', true],
  [['正官'], ['伤官'], '伤官见官', false], [['正官'], ['正印', '偏印'], '官印相生', false],
  [['食神'], ['偏印'], '枭神夺食', false], [['食神', '伤官'], ['正财', '偏财'], '食伤生财', false],
  [['食神'], ['七杀'], '食神制杀', false], [['伤官'], ['正官'], '伤官见官', false], [['伤官'], ['正印'], '伤官配印', false],
  [['正财', '偏财'], ['比肩', '劫财'], '比劫夺财', true], [['正财', '偏财'], ['正印', '偏印'], '财坏印', false], [['正财', '偏财'], ['食神', '伤官'], '食伤生财', false],
  [['正印', '偏印'], ['食神'], '枭神夺食', false], [['正印'], ['正官'], '官印相生', false], [['正印', '偏印'], ['七杀'], '杀印相生', false], [['正印', '偏印'], ['正财', '偏财'], '财坏印', false],
  [['比肩', '劫财'], ['正财', '偏财'], '比劫夺财', true],
];
/**
 * @param chart     the engine chart
 * @param yearStem  the year's stem
 * @param opts      { hourUnknown, decade: { stem, branch } }
 * @returns [{ id, name, god, meets, where: 'chart'|'decade', strong }] in the table's order, each name once
 */
export function reactions(chart, yearStem, opts = {}) {
  const dm = chart.pillars.day.stem; const god = getTenGod(dm, yearStem).zh; const strong = isStrong(chart);
  const hourUnknown = opts.hourUnknown ?? !!chart.meta?.hourUnknown;
  const inChart = godsOf(chart, hourUnknown); const inDecade = new Set();
  if (opts.decade?.stem) { inDecade.add(getTenGod(dm, opts.decade.stem).zh); const m = (HIDDEN_STEMS[opts.decade.branch] || [])[0]?.s; if (m) inDecade.add(getTenGod(dm, m).zh); }
  const fam = getTenGod(dm, yearStem).family; // officer · wealth · output · seal · self
  const out = []; const seen = new Set(); const push = (r) => { if (!seen.has(r.name)) { seen.add(r.name); out.push({ ...r, id: `${REACTION_ID[r.name]}.${r.name === 'feeds_heavy' ? 'any' : fam}` }); } };
  const branches = ['year', 'month', 'day', 'hour'].filter((k) => !(k === 'hour' && hourUnknown)).map((k) => chart.pillars[k]?.branch);
  if (god === '七杀' && strong && BLADE[dm] && branches.includes(BLADE[dm])) push({ name: '羊刃驾杀', god, meets: '羊刃', where: 'chart', strong });
  for (const [ys, ms, name] of TABLE) {
    if (!ys.includes(god)) continue;
    const c = ms.find((m) => inChart.has(m)); const d = c ? null : ms.find((m) => inDecade.has(m));
    if (c || d) push({ name, god, meets: c || d, where: c ? 'chart' : 'decade', strong });
  }
  if ((god === '比肩' || god === '劫财') && !strong) push({ name: '比劫帮身', god, meets: '日主', where: 'chart', strong });
  // where the year costs: its element feeds an energy the chart already has too much of
  const fed = GEN[STEM_ELEM[yearStem]]; const e = buildEnergyChart(chart).energies.find((x) => x.el === fed.toLowerCase());
  if (e && (e.roles || []).includes('friction') && e.presence >= 25) push({ name: 'feeds_heavy', god, meets: fed, where: 'chart', strong });
  return out;
}

/**
 * The three months that turn the year: the month that doubles the year's branch, the month that clashes it,
 * and the loudest of the other ten for this chart.
 * @param ctx   from almanacContext
 * @param date  a local date inside the year
 * @returns [{ kind: 'double'|'clash'|'loud', start, end, stem, branch, sign }] in date order
 */
export function turningPoints(ctx, date) {
  const y = periodOf('year', date); const months = yearMonths(date); const yi = EB.indexOf(y.branch);
  const read = (m) => readPeriod(ctx, periodOf('month', m.start), { asOf: m.start });
  const pick = (m, kind) => { const r = read(m); return { kind, start: m.start, end: m.end, stem: m.stem, branch: m.branch, sign: r.energy.sign, loud: r.loud }; };
  const double = months.find((m) => m.branch === y.branch); const clash = months.find((m) => (EB.indexOf(m.branch) - yi + 12) % 12 === 6);
  const rest = months.filter((m) => m !== double && m !== clash).map((m) => pick(m, 'loud')).sort((a, b) => b.loud - a.loud || (a.start < b.start ? -1 : 1));
  return [double && pick(double, 'double'), clash && pick(clash, 'clash'), rest[0]].filter(Boolean).sort((a, b) => (a.start < b.start ? -1 : 1));
}

// 皇极经世 值年卦, entered for the years in scope (REA_20 §4a): the King Wen number. The name is the station's word
// (code.heluo.GRID), read from the content file by heluo.js hexName (B26 G3).
const WORLD = { 2024: 55, 2025: 49, 2026: 13, 2027: 19, 2028: 41, 2029: 60, 2030: 61, 2031: 54, 2032: 38 };
/** The world's sign for a 立春 year, or null outside the entered years. */
export function worldSign(baziYear) { const w = WORLD[baziYear]; return w ? { number: w, zh: hexName(w), lines: linesOf(w), pillar: HS[(((baziYear - 4) % 10) + 10) % 10] + EB[(((baziYear - 4) % 12) + 12) % 12] } : null; }
