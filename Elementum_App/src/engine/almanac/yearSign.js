// ===================================================================
// ELEMENTUM · engine/almanac/yearSign.js · what a year is, for one reader
// ===================================================================
// Owner ENG2 A and YR1 to YR5 A (2026-12-02). The data of the year reading:
// the year's name (element and animal), its dates with the Lunar New Year,
// what the animal carries, the year's meetings with the reader's own
// pillars, and the reader's hexagram for the year. No reading words here:
// they are station units, joined by the resolver. The animal's name is read
// from the content file. The rule is REA_20.
//
// The animal is the year's sign. Nothing here names an animal for the
// reader (owner YR2 A, pillar 1).
// ===================================================================
import { HS, EB, STEM_ELEM, HIDDEN_STEMS, getTenGod } from '../calculator.js';
import { periodOf } from './index.js';
import { lunarNewYear } from './lunarNewYear.js';
import { natal, yearHexagram } from './heluo.js';
import { reactions, worldSign } from './yearReactions.js';
import { unit } from '../../content/readingContentLoader.js';

// the animal of each year branch, by the member the map names it (the ANIMAL axis). A key (owner Q35): the year's
// painting is filed under it. The word a page prints is the station's (code.yearSign.YEAR_ANIMAL), read from the content
// file (B26 G3).
export const YEAR_ANIMAL_KEY = { 子: 'Rat', 丑: 'Ox', 寅: 'Tiger', 卯: 'Rabbit', 辰: 'Dragon', 巳: 'Snake', 午: 'Horse', 未: 'Goat', 申: 'Monkey', 酉: 'Rooster', 戌: 'Dog', 亥: 'Pig' };
export const YEAR_ANIMAL = Object.fromEntries(Object.entries(YEAR_ANIMAL_KEY).map(([branch, key]) => [branch, unit('code.yearSign.YEAR_ANIMAL', key) ?? key]));
const CLASH = (a, b) => (EB.indexOf(a) - EB.indexOf(b) + 12) % 12 === 6;
const OPPOSED = (a, b) => { const d = (HS.indexOf(a) - HS.indexOf(b) + 10) % 10; return d === 4 || d === 6; }; // one stem controls the other, same polarity

/** The birth's 立春 year, read back from the year pillar. */
export function birthBaziYear(chart) {
  const y = Number(String(chart?.meta?.birthDate || '').slice(0, 4)); if (!y) return null;
  const stemOf = (n) => HS[(((n - 4) % 10) + 10) % 10];
  return stemOf(y) === chart.pillars.year.stem ? y : y - 1;
}
/** The reader's two natal hexagrams, or null when the hour or the sex is not known. */
function natalHexagrams(chart) {
  if (!chart || chart.meta?.hourUnknown) return null;
  const [, m, d] = String(chart.meta?.birthDate || '').split('-').map(Number);
  // 冬至 to 夏至, to the day (22 December and 21 June). Only a 乾 or 坤 birth hexagram reads it.
  const risingHalf = m ? (m === 12 && d >= 22) || m < 6 || (m === 6 && d < 21) : true;
  return natal(chart.pillars, chart.meta?.gender, { baziYear: birthBaziYear(chart), risingHalf });
}

/**
 * @param chart  the engine chart
 * @param when   a local date ('YYYY-MM-DD' or Date) inside the year, or a 立春 year number
 * @returns { baziYear, start, end, stem, branch, pillar, element, animal, lunarNewYear,
 *            carries: { stem, god, family, surface, agrees }, meetings: [key], reactions: [{ name, … }], world: { number, zh }, hexagram }
 *   hexagram: null without a birth hour, else { number, zh, lines, line, changed, age, period }
 */
export function yearSign(chart, when = new Date()) {
  const p = periodOf('year', typeof when === 'number' ? `${when}-07-01` : when);
  const dm = chart.pillars.day.stem; const main = (HIDDEN_STEMS[p.branch] || [])[0]?.s;
  const surface = getTenGod(dm, p.stem); const under = main ? getTenGod(dm, main) : null;
  const same = (a, b) => a && b && a.stem === b.stem && a.branch === b.branch;
  const yp = { stem: p.stem, branch: p.branch }; const day = chart.pillars.day;
  const decade = (chart.luckPillars || []).find((l) => p.baziYear >= l.startYear && p.baziYear <= l.endYear);
  const meetings = [];
  if (same(yp, day)) meetings.push('day_same');
  if (OPPOSED(p.stem, day.stem) && CLASH(p.branch, day.branch)) meetings.push('day_opposed');
  if (decade && same(yp, decade)) meetings.push('decade_same');
  if (same(yp, chart.pillars.year) && p.baziYear !== birthBaziYear(chart)) meetings.push('birth_same');
  const nat = natalHexagrams(chart); const by = birthBaziYear(chart);
  const h = nat && by != null ? yearHexagram(nat, by, p.baziYear) : null;
  return {
    baziYear: p.baziYear, start: p.start, end: p.end, stem: p.stem, branch: p.branch, pillar: p.stem + p.branch,
    element: STEM_ELEM[p.stem], animal: YEAR_ANIMAL[p.branch], lunarNewYear: lunarNewYear(Number(p.start.slice(0, 4))),
    carries: under ? { stem: main, god: under.zh, family: under.family, surface: surface.zh, agrees: under.family === surface.family } : null,
    meetings,
    reactions: reactions(chart, p.stem, { decade }),
    world: worldSign(p.baziYear),
    hexagram: h ? { number: h.hex.number, zh: h.hex.zh, lines: h.hex.lines, line: h.line, changed: h.changed, age: h.age, period: h.period } : null,
  };
}
