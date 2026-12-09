// ===================================================================
// ELEMENTUM · engine/almanac/heluo.js · the reader's hexagram for a year
// ===================================================================
// Owner YR1 A (2026-12-02): a year's 卦象 is the reader's own, by 河洛理数.
// Pure computation, no reading words. The rule, its sources and the school
// choices are in Reading/Documents/REA_20 and in
// ComparativeAnalysis/Handoffs/2026-12-02-year-reading/01_RESEARCH_AND_RULINGS.md.
//
//   natal(pillars, sex, opts)   先天卦 and 后天卦 with their 元堂
//   yearHexagram(natal, birthBaziYear, baziYear)   the 流年卦 and its line
//
// A line array is bottom to top, 1 = yang. Lines are numbered 1 to 6.
// The year is the 立春 year (the app's calendar). Age is 虚岁: the birth
// year is year 1.
//
// School choices (each is a recorded variant, see the record):
//   · a 天数 above 25 loses 25 once (the 1592 text's worked examples)
//   · 乾 and 坤 take the 1592 main text's 元堂 rule
//   · the 至尊卦 exception is not applied
//   · when both natal hexagrams are spent the count starts again at 先天
//     (an assumption: no source read covers ages past the twelfth line)
// ===================================================================

import { unit } from '../../content/readingContentLoader.js';

const STEM_N = { 甲: 6, 乙: 2, 丙: 8, 丁: 7, 戊: 1, 己: 9, 庚: 3, 辛: 4, 壬: 6, 癸: 2 };
const BRANCH_N = { 亥: [1, 6], 子: [1, 6], 寅: [3, 8], 卯: [3, 8], 巳: [2, 7], 午: [2, 7], 申: [4, 9], 酉: [4, 9], 辰: [5, 10], 戌: [5, 10], 丑: [5, 10], 未: [5, 10] };
const YANG_STEM = new Set(['甲', '丙', '戊', '庚', '壬']);
const HOURS = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// trigram lines, bottom to top
const TRI = { 乾: [1, 1, 1], 兑: [1, 1, 0], 离: [1, 0, 1], 震: [1, 0, 0], 巽: [0, 1, 1], 坎: [0, 1, 0], 艮: [0, 0, 1], 坤: [0, 0, 0] };
const TRI_OF = Object.fromEntries(Object.entries(TRI).map(([k, v]) => [v.join(''), k]));
const LUOSHU = { 1: '坎', 2: '坤', 3: '震', 4: '巽', 6: '乾', 7: '兑', 8: '艮', 9: '离' };
// remainder 5 (寄宫), by 元 then by [阳男, 阴男, 阳女, 阴女]
const FIVE = [['艮', '艮', '坤', '坤'], ['艮', '坤', '坤', '艮'], ['离', '离', '兑', '兑']];
/** 上元 0, 中元 1, 下元 2. 1864 opens an 上元 (the text's anchors: 1504 上元, 1444 下元). */
export const yuanOf = (baziYear) => ((Math.floor((baziYear - 1864) / 60) % 3) + 3) % 3;

// the sixty-four hexagrams: GRID[upper][lower] = the King Wen number. The name of each is the station's word
// (code.heluo.GRID, by its number), read from the content file (B26 G3). The trigram names are the engine's keys.
const ORDER = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
const GRID = {
  乾: [1, 10, 13, 25, 44, 6, 33, 12],
  兑: [43, 58, 49, 17, 28, 47, 31, 45],
  离: [14, 38, 30, 21, 50, 64, 56, 35],
  震: [34, 54, 55, 51, 32, 40, 62, 16],
  巽: [9, 61, 37, 42, 57, 59, 53, 20],
  坎: [5, 60, 63, 3, 48, 29, 39, 8],
  艮: [26, 41, 22, 27, 18, 4, 52, 23],
  坤: [11, 19, 36, 24, 46, 7, 15, 2],
};
/** The name of a hexagram by its King Wen number, or null. */
export const hexName = (number) => unit('code.heluo.GRID', String(number));
/** { number, zh, upper, lower, lines } for a six-line array */
export function hexOf(lines) {
  const lower = TRI_OF[lines.slice(0, 3).join('')]; const upper = TRI_OF[lines.slice(3).join('')];
  const number = GRID[upper][ORDER.indexOf(lower)];
  return { number, zh: hexName(number), upper, lower, lines: [...lines] };
}

/** The six lines (bottom to top, 1 = yang) of a hexagram by its King Wen number, or null. */
export function linesOf(number) {
  for (const upper of ORDER) { const i = GRID[upper].findIndex((n) => n === number); if (i >= 0) return [...TRI[ORDER[i]], ...TRI[upper]]; }
  return null;
}

// 元堂 for hexagrams with one to five yang lines: [which kind, the nth of that kind from the bottom], by hour 子 to 亥
const Y = (n) => [1, n]; const N = (n) => [0, n];
const YUANTANG = {
  1: [Y(1), Y(1), N(1), N(2), N(3), N(4), N(1), N(2), N(3), N(4), N(5), Y(1)],
  2: [Y(1), Y(2), Y(1), Y(2), N(1), N(2), N(1), N(2), N(3), N(4), Y(1), Y(2)],
  3: [Y(1), Y(2), Y(3), Y(1), Y(2), Y(3), N(1), N(2), N(3), N(1), N(2), N(3)],
  4: [Y(1), Y(2), Y(3), Y(4), N(1), N(2), N(1), N(2), N(1), N(2), Y(1), Y(2)],
  5: [Y(1), Y(2), Y(3), Y(4), Y(5), N(1), N(1), N(1), Y(1), Y(2), Y(3), Y(4)],
};
function yuantang(lines, hourBranch, male, risingHalf) {
  const h = HOURS.indexOf(hourBranch); const yang = lines.reduce((a, b) => a + b, 0);
  if (yang === 0 || yang === 6) {
    // 乾 and 坤 (the 1592 main text): six hours over six lines, 子 and 午 on the first.
    // A man with 乾 and a woman with 坤 count upward. A woman with 乾 or a man with 坤
    // counts downward when born between 冬至 and 夏至.
    const k = h % 6; const own = (yang === 6) === male;
    return own || !risingHalf ? k + 1 : 6 - k;
  }
  const [kind, nth] = YUANTANG[yang][h]; let seen = 0;
  for (let i = 0; i < 6; i++) if (lines[i] === kind && ++seen === nth) return i + 1;
  return null;
}

const reduce = (n, cap) => { const v = n > cap ? n - cap : n; return v % 10 === 0 ? v / 10 : v % 10; };

/**
 * The two natal hexagrams.
 * @param pillars  { year, month, day, hour }, each { stem, branch }
 * @param sex      'male' | 'female'
 * @param opts     { baziYear: the birth's 立春 year, risingHalf: born from 冬至 up to 夏至 (only 乾 and 坤 read it) }
 * @returns null without an hour pillar, else { tian, di, xian: { hex, yuantang }, hou: { hex, yuantang } }
 */
export function natal(pillars, sex, opts = {}) {
  const ps = [pillars?.year, pillars?.month, pillars?.day, pillars?.hour];
  if (ps.some((p) => !p?.stem || !p?.branch) || (sex !== 'male' && sex !== 'female')) return null;
  const nums = ps.flatMap((p) => [STEM_N[p.stem], ...BRANCH_N[p.branch]]);
  const tian = nums.filter((n) => n % 2).reduce((a, b) => a + b, 0); const di = nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);
  const male = sex === 'male'; const yangYear = YANG_STEM.has(pillars.year.stem);
  const tri = (n) => LUOSHU[n] || FIVE[yuanOf(opts.baziYear ?? 1984)][(male ? 0 : 2) + (yangYear ? 0 : 1)];
  const tt = tri(reduce(tian, 25)); const dt = tri(reduce(di, 30));
  const tianAbove = male === yangYear; // 阳男 and 阴女
  const lines = tianAbove ? [...TRI[dt], ...TRI[tt]] : [...TRI[tt], ...TRI[dt]];
  const yt = yuantang(lines, pillars.hour.branch, male, opts.risingHalf ?? true);
  const flipped = lines.map((v, i) => (i === yt - 1 ? 1 - v : v));
  const hou = [...flipped.slice(3), ...flipped.slice(0, 3)];
  return { tian, di, xian: { hex: hexOf(lines), yuantang: yt }, hou: { hex: hexOf(hou), yuantang: yt > 3 ? yt - 3 : yt + 3 } };
}

/** The line periods of a life, in order: [{ of: 'xian'|'hou', line, yang, from, to }] in 虚岁, twelve lines. */
export function periods(nat) {
  const out = []; let age = 1;
  for (const of of ['xian', 'hou']) {
    const { hex, yuantang: yt } = nat[of];
    for (let k = 0; k < 6; k++) { const line = ((yt - 1 + k) % 6) + 1; const yang = hex.lines[line - 1] === 1; const len = yang ? 9 : 6; out.push({ of, line, yang, from: age, to: age + len - 1 }); age += len; }
  }
  return out;
}

/**
 * The reader's hexagram for one 立春 year.
 * @returns null before birth, else { age, hex, line, period: { of, line, yang, from, to, year }, changed }
 *          line is the line that moved this year (the period's line in an unmoved first year).
 */
export function yearHexagram(nat, birthBaziYear, baziYear) {
  if (!nat) return null;
  let age = baziYear - birthBaziYear + 1; if (age < 1) return null;
  const ps = periods(nat); const span = ps[ps.length - 1].to; age = ((age - 1) % span) + 1;
  const p = ps.find((x) => age >= x.from && age <= x.to); const n = age - p.from + 1;
  const lines = [...nat[p.of].hex.lines]; const flip = (l) => { lines[l - 1] = 1 - lines[l - 1]; };
  const up = (l, k) => ((l - 1 + k) % 6) + 1;
  let line = p.line; let changed = true;
  if (p.yang) {
    // the stem of the period's first year: a yang year leaves the hexagram as it is
    const firstYear = baziYear - (n - 1); const yangFirst = ((firstYear - 4) % 2 + 2) % 2 === 0;
    if (!yangFirst) flip(p.line);
    if (n === 1) changed = !yangFirst;
    if (n >= 2) { line = up(p.line, 3); flip(line); }
    if (n >= 3) { line = p.line; flip(line); }
    for (let k = 4; k <= n; k++) { line = up(p.line, k - 3); flip(line); }
  } else {
    for (let k = 1; k <= n; k++) { line = up(p.line, k - 1); flip(line); }
  }
  return { age: baziYear - birthBaziYear + 1, hex: hexOf(lines), line, changed, period: { ...p, year: n } };
}
