// ===================================================================
// ELEMENTUM · the in-depth layer's golden check (owner P6 A, round 8)
// ===================================================================
// Asserts the structure, bonds, characters present, years, stars and season
// on the three review charts against the values the owner read on the
// round-8 page (https://claude.ai/artifact/J5JMZEioCtMy3x7dadZkVN).
//   node tools/qa-depth-golden.mjs        # exit 1 on any mismatch
// ===================================================================
import { calculateBaziChart } from '../src/engine/calculator.js';
import { buildEnergyChart } from '../src/engine/buildEnergyChart.js';
import fs from 'node:fs';
import { buildJourneyModel, buildMergedModel, buildElementScreen, POOL_DOORS } from '../src/components/journey/journeyData.js';
import { STEM_CARD_DATA } from '../src/content/index.js';
import { resolvePositions } from '../src/components/reading/positionsResolve.js';
import { resolveEnergyChapters } from '../src/components/reading/chaptersResolve.js';
import { withUnwritten } from '../src/components/reading/stationUnits.js';
import { resolveStars, resolveBlueprint, resolveDomainView } from '../src/components/reading/depthResolve.js';
import { resolveDomains } from '../src/components/reading/domainsResolve.js';
import { readingContent } from '../src/content/readingContentLoader.js'; // B26 G6: the generated modules depth.js and domains.js are gone
import { stationWords } from '../src/components/reading/stationUnits.js';
import { structureOf, branchBonds, godProfile, flowYears, starsOf, arrivingStars, voidOf, seasonOf } from '../src/engine/depth/index.js';

const CHARTS = {
  golden: [{ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }, false],
  B: [{ year: 1990, month: 9, day: 17, hour: 5, location: 'Beijing', gender: 'male' }, false],
  C: [{ year: 1992, month: 5, day: 25, hour: 12, location: 'Beijing', gender: 'female' }, true],
  // owner S1 A (2026-10-21): a Twin or Rival never names the structure (子平真诠 论建禄月劫 · 论杂气)
  yuejie: [{ year: 1988, month: 2, day: 10, hour: 12, location: 'Beijing', gender: 'female' }, false],
  passed: [{ year: 1985, month: 2, day: 9, hour: 12, location: 'Beijing', gender: 'female' }, false],
  store: [{ year: 1986, month: 1, day: 15, hour: 12, location: 'Beijing', gender: 'female' }, false],
};
const EXPECT = {
  golden: {
    structure: '正财格 strained 比劫 officer', bonds: '六合 亥寅 year-day | 六合 辰酉 month-hour', absent: '正官 正印',
    stars: '文昌@year 红鸾@month 羊刃@hour 劫煞@year 亡神@day 孤辰@day', void: '午未',
    decadeStars: '2023:天乙贵人 2033:桃花', season: '甲:rooted 丁:absent',
    years: '2026:七杀:半合@day 2028:偏印:六冲@day 2030:比肩:六冲@month',
  },
  B: { structure: '七杀格 strained 官杀混杂 output', bonds: '自刑 酉酉 month-day | 六冲 酉卯 month-hour | 六冲 酉卯 day-hour', absent: '劫财 伤官 正财 偏印 正印', season: '癸:absent 壬:absent' }, // R4 A: born before 秋分, 丙 waits (八月乙木 秋分后用丙) and 上半月无癸 brings 壬
  // owner E-1 A (2026-12-01): hour unknown, so 天乙贵人 and 桃花 (only on the unread hour pillar 甲午) are not natal: 丙午 2026 brings both, the 壬寅 decade brings 天乙贵人
  C: { structure: '正官格 formed', bonds: '六合 申巳 year-month | 刑 申巳 year-month', absent: '正财 七杀', decadeStars: '2029:华盖', guests2026: '天乙贵人,桃花', guestsCurDecade: '2019:天乙贵人,驿马', stars: '天德贵人@day 天喜@day 劫煞@month 亡神@year 空亡@month' /* owner STAR-S5 A (2026-11-14): 天德 on the day stem 辛 */, season: '壬:shown 癸:hidden' }, // R4 A: 甲 is the cure only when 戊 shows (四月辛金)
  yuejie: { structure: '月劫格 formed' }, // 乙 in 寅: the month's main stem 甲 is the Rival
  passed: { structure: '正官格 strained 七杀 output' }, // 己 in 寅: the 戊 on show is the Rival, so the main stem 甲 decides
  store: { structure: '建禄格 formed' }, // 己 in 丑: only the Twin 己 shows, so the main stem reads as 建禄
};
const PRI = { 六冲: 5, 刑: 4, 六害: 3, 六合: 2, 半合: 2, 三合: 2, 自刑: 1 };
const RANK = { month: 4, day: 3, hour: 2, year: 1 };
let fails = 0;
const eq = (k, what, got, want) => { if (want === undefined) return; if (got !== want) { fails++; console.log(`✗ ${k} ${what}\n    got  ${got}\n    want ${want}`); } };
for (const [k, [birth, hu]] of Object.entries(CHARTS)) {
  const ch = calculateBaziChart(birth); const e = EXPECT[k];
  const s = structureOf(ch, { strength: ch.dayMaster.strength, hourUnknown: hu });
  eq(k, 'structure', [s.zh, s.status, s.breaker, s.rescue].filter(Boolean).join(' '), e.structure);
  eq(k, 'bonds', branchBonds(ch, { hourUnknown: hu }).map((b) => `${b.type} ${b.branches} ${b.gates.join('-')}`).join(' | '), e.bonds);
  eq(k, 'absent', godProfile(ch, { hourUnknown: hu }).filter((g) => g.state === 'absent').map((g) => g.god).join(' '), e.absent);
  eq(k, 'stars', starsOf(ch, { hourUnknown: hu }).map((x) => `${x.zh}@${x.gate}`).join(' '), e.stars);
  eq(k, 'void', voidOf(ch.pillars.day).join(''), e.void);
  eq(k, 'decadeStars', ch.luckPillars.filter((l) => l.startYear >= 2023 && l.startYear <= 2033).map((l) => `${l.startYear}:${arrivingStars(ch, l, { hourUnknown: hu }).filter((x) => !x.natal).map((x) => x.zh).join(',')}`).join(' '), e.decadeStars);
  eq(k, 'guests2026', arrivingStars(ch, { stem: '丙', branch: '午' }, { hourUnknown: hu }).filter((x) => !x.natal).map((x) => x.zh).join(','), e.guests2026);
  eq(k, 'guestsCurDecade', ch.luckPillars.filter((l) => l.startYear <= 2026 && 2026 <= (l.endYear ?? l.startYear + 9)).map((l) => `${l.startYear}:${arrivingStars(ch, l, { hourUnknown: hu }).filter((x) => !x.natal).map((x) => x.zh).join(',')}`).join(' '), e.guestsCurDecade);
  const se = seasonOf(ch, { hourUnknown: hu }); eq(k, 'season', se.asks.map((a) => `${a.stem}:${a.state}`).join(' '), e.season);
  if (e.years) {
    const ys = flowYears(ch, 2026, 2032, { hourUnknown: hu }).filter((y) => [2026, 2028, 2030].includes(y.year)).map((y) => {
      const b = y.bonds.map((x) => ({ ...x, g: x.gates.find((g) => !String(g).startsWith('year ')) })).sort((a, c) => (PRI[c.type] - PRI[a.type]) || (RANK[c.g] - RANK[a.g]))[0];
      return `${y.year}:${y.god}:${b ? `${b.type}@${b.g}` : '-'}`; });
    eq(k, 'years', ys.join(' '), e.years);
  }
}
// owner R1 A (2026-11-14): the dev-site state rules, one golden case per rule (子平真诠 论用神成败救应 and the chapters on each 格)
const V2 = [
  [{year: 1996, month: 7, day: 9, hour: 13, location: 'Beijing', gender: 'female'}, '偏印格 strained starved wealth'], // 丙子 乙未 丁未 丁未 · moderate · 枭神夺食
  [{year: 1984, month: 7, day: 9, hour: 4, location: 'Beijing', gender: 'female'}, '正财格 formed cured'], // 甲子 辛未 甲辰 丙寅 · weak · 财格佩印 / 比劫帮身
  [{year: 1983, month: 4, day: 8, hour: 1, location: 'Beijing', gender: 'male'}, '正官格 formed cured'], // 癸亥 丙辰 丙寅 己丑 · weak · 官逢伤而透印以解之
  [{year: 1991, month: 10, day: 26, hour: 5, location: 'Beijing', gender: 'female'}, '食神格 formed cured'], // 辛未 戊戌 己巳 丁卯 · extremely_strong · 食逢枭而就杀以成格
  [{year: 1983, month: 1, day: 1, hour: 7, location: 'Beijing', gender: 'male'}, '偏财格 formed cured'], // 壬戌 壬子 己丑 戊辰 (AM6-ON 2026-11-14: 1 January is before 小寒, so the month is 子, not 丑) · 月令子 癸 = 偏财
  [{year: 1986, month: 2, day: 15, hour: 1, location: 'Beijing', gender: 'female'}, '七杀格 formed cured'], // 丙寅 庚寅 庚寅 丁丑 · weak · 去官留杀 / 官杀化印
  [{year: 1993, month: 10, day: 1, hour: 23, location: 'Beijing', gender: 'male'}, '正财格 strained heavywealth seal'], // 癸酉 辛酉 丙辰 戊子 · extremely_weak · 财多身弱
  [{year: 1977, month: 12, day: 19, hour: 19, location: 'Beijing', gender: 'female'}, '伤官格 formed cured'], // 丁巳 壬子 庚戌 丙戌 · weak · 金水伤官要见官
  [{year: 1983, month: 3, day: 22, hour: 7, location: 'Beijing', gender: 'male'}, '七杀格 strained heavy seal'], // 癸亥 乙卯 己酉 戊辰 · weak · 杀重身轻，以印化杀
  [{ year: 2000, month: 10, day: 4, hour: 18, location: 'Beijing', gender: 'female' }, '七杀格 strained mixed output'], // 庚辰 乙酉 乙未 乙酉 · moderate · 官杀混杂, no output and no seal seated
  [{ year: 1979, month: 9, day: 6, hour: 21, location: 'Beijing', gender: 'female' }, '七杀格 formed cured'], // 己未 壬申 丙子 己亥 · weak · 去官留杀: the Virtuoso (己) clears the Magistrate
  [{year: 1988, month: 10, day: 9, hour: 12, location: 'Beijing', gender: 'female'}, '伤官格 broken magistrate seal'], // 戊辰 壬戌 丁酉 丙午 · weak · 伤官见官
  [{year: 2001, month: 9, day: 28, hour: 10, location: 'Beijing', gender: 'male'}, '正官格 broken virtuoso seal'], // 辛巳 丁酉 甲午 己巳 · extremely_weak · 官逢伤克
  [{year: 2002, month: 2, day: 18, hour: 5, location: 'Beijing', gender: 'female'}, '正印格 strained excess wealth'], // 壬午 壬寅 丁巳 癸卯 · extremely_strong · 印重身强，透财以抑太过
  [{year: 1979, month: 10, day: 14, hour: 13, location: 'Beijing', gender: 'female'}, '正官格 strained heavy seal'], // 己未 甲戌 甲寅 辛未 · weak · 官重身轻，用印
  [{year: 1986, month: 9, day: 22, hour: 9, location: 'Beijing', gender: 'female'}, '食神格 broken alchemist wealth'], // 丙寅 丁酉 己巳 己巳 · moderate · 食神逢枭
  [{ year: 2003, month: 11, day: 6, hour: 14, location: 'Beijing', gender: 'female' }, '正官格 strained mixed seal'], // 癸未 壬戌 癸未 己未 (AM6-ON 2026-11-14: 立冬 2003 falls on 8 November, so 6 November is still the 戌 month) · 戌 戊 = 正官, 戊 on the hour
  [{ year: 1990, month: 8, day: 24, hour: 3, location: 'Beijing', gender: 'male' }, '月劫格 formed none'], // 庚午 甲申 辛酉 庚寅 · the General only inside a branch, wealth on a stem: 透财
  [{year: 1973, month: 6, day: 21, hour: 0, location: 'Beijing', gender: 'male'}, '月刃格 strained idle officer'], // 癸丑 戊午 戊子 壬子 · strong · 刃无官杀
  [{year: 1993, month: 8, day: 26, hour: 15, location: 'Beijing', gender: 'male'}, '伤官格 strained drained seal'], // 癸酉 庚申 己卯 壬申 · weak · 伤官泄身太过
  [{year: 1980, month: 3, day: 24, hour: 3, location: 'Beijing', gender: 'female'}, '正印格 strained money officer'], // 庚申 己卯 丙申 庚寅 · moderate · 印轻逢财
  [{year: 1989, month: 4, day: 8, hour: 7, location: 'Beijing', gender: 'female'}, '建禄格 strained idle officer'], // 己巳 戊辰 戊戌 丙辰 · extremely_strong · 无财官
];
for (const [birth, want] of V2) {
  const ch = calculateBaziChart(birth); const st = structureOf(ch, { strength: ch.dayMaster.strength, rules: 'v2' });
  eq('v2 ' + birth.year + '-' + birth.month + '-' + birth.day, 'state', [st.zh, st.status, st.breakerId, st.rescue].filter(Boolean).join(' '), want);
}
// owner DM-4 A (2026-12-01): with the hour unknown the god pick reads three pillars. D022 (壬寅 甲辰 乙酉, hour 癸未 not read):
// Water leads with the Sage (正印, the 壬 on the year), not the Alchemist the unread 癸 gave. D013 (辛卯 庚寅 甲午): Water has no face.
for (const [birth, el, want] of [
  [{ year: 1962, month: 4, day: 17, hour: 14, location: 'Beijing', gender: 'male', hourUnknown: true }, 'water', '正印 · 正印,偏印'],
  [{ year: 1962, month: 4, day: 17, hour: 14, location: 'Beijing', gender: 'male' }, 'water', '偏印 · 偏印,正印'],
  [{ year: 1951, month: 2, day: 23, hour: 2, location: 'Beijing', gender: 'male', hourUnknown: true }, 'water', '偏印 · '],
]) {
  const e = buildEnergyChart(calculateBaziChart(birth)).energies.find((x) => x.el === el);
  eq(`god pick ${birth.year}-${birth.month}-${birth.day}${birth.hourUnknown ? ' no hour' : ''}`, el, `${e.leadGod} · ${e.faces.map((f) => f.god).join(',')}`, want);
}
// ── the Beta 1 engine batch (owner rulings 2026-12-01): one case per fix, read through the page resolvers ──
const reader = (birth, hu = false) => {
  const chart = calculateBaziChart({ location: 'Beijing', ...birth, hourUnknown: hu }); const ec = buildEnergyChart(chart);
  const m = buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] });
  return { chart, ec, m, opts: { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), year: 2026, today: '2026-12-01' } };
};
{ // E-2 A: a reader of 76 or over keeps the current decade on Life Chapters (L106: aged 77, the decade from 76)
  const { chart, opts } = reader({ year: 1949, month: 11, day: 20, hour: 21, gender: 'female' });
  const L = resolveEnergyChapters(chart, resolvePositions(chart, false), opts);
  eq('E-2 1949-11-20', 'strip', L.strip.map((x) => `${x.startAge}${x.now ? '*' : ''}`).join(' '), '6 16 26 36 46 56 66 76*');
  eq('E-2 1949-11-20', 'now decade', L.chapters.flatMap((c) => (c.decades || []).filter((d) => d.tense === 'now').map((d) => `${c.key}:${d.startAge}:${d.key}`)).join(' '), 'hour:76:ENERGY mind · decade.release.late.now');
}
{ // DM-9 A: the energy page cover reads the pair headline from the merged rows (the journey row has none), so every merged row carries one
  const { chart, m } = reader({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }); const g = buildMergedModel(m, chart);
  eq('DM-9 golden', 'cover heads', ['Wood', 'Fire', 'Earth', 'Metal', 'Water'].map((El) => String(g.rows[El.toLowerCase()].head || '').startsWith(`${El} `)).join(' '), 'true true true true true');
  eq('DM-9 golden', 'journey row has no head', String(m.byEl.fire.head), 'undefined'); // if this ever fails, the cover can read the journey row again
}
{ // DOM-4 A: the seat card hides "The body." line on a seat that rules Health (13 of the 70 seats). The rule is one condition in
  // the card, so this reads the source: wherever a card prints "The body.", the Health-paragraph guard stands just before it.
  const dir = new URL('../src/components/journey/', import.meta.url); let cards = 0; let guarded = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsx'))) { const t = fs.readFileSync(new URL(f, dir), 'utf8');
    for (let i = t.indexOf('The body.'); i >= 0; i = t.indexOf('The body.', i + 1)) { cards++; if (/healthLine && !p\.domainReadings\?\.Health/.test(t.slice(Math.max(0, i - 400), i))) guarded++; } }
  eq('DOM-4', 'seat cards with the health line guarded', `${guarded} of ${cards}`, '1 of 1');
}
{ // ST-6 A: by year, one row per guest with every year in its label; one card and one chip for a guest in this decade and the next
  const g = reader({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }); const S = resolveStars(g.chart, g.opts);
  eq('ST-6 golden', 'by year', S.yearStars.map((x) => x.label).join(' | '), '2026 and 2027 · the Empty Seat | 2026 · the Banner Captain | 2027 · the Noble Helper | 2027 and 2030 · the Temple Poet | 2028 · the Rice Planter | 2028 · the Post Rider | 2030 · the Golden Courtier | 2030 · the Joyful Herald | 2030 · the Quiet Hermit');
  const h = reader({ year: 1977, month: 5, day: 9, hour: 10, gender: 'female' }); const T = resolveStars(h.chart, h.opts);
  eq('ST-6 1977-05-09', 'decade cards', T.arriving.map((x) => `${x.id}:${x.decade.startYear}-${x.decade.endYear}`).join(' '), 'kongwang:2026-2045 yuede:2026-2035 hongluan:2026-2035 huagai:2026-2035 tianyi:2036-2045 tiande:2036-2045 yima:2036-2045');
  eq('ST-6 1977-05-09', 'Empty Seat card', `${T.arriving[0].where} · ${T.arriving[0].reading.key}`, 'With your Horizon and Steward decades, 2026 to 2045 · STAR kongwang · arriving.decade.now');
}
{ // ST-3 A: the Empty Seat note. Its lived form under a lived reading; once per card, under the last reading that carries it;
  // when three or more cards carry it, once only, on the Empty Seat's own card.
  const notes = (birth) => { const g = reader(birth); const S = resolveStars(g.chart, g.opts);
    return [...S.help, ...S.test].flatMap((s) => s.readings.filter((r) => r.emptyNote).map((r) => `${s.id}.${r.gate}.${r.tense}:${r.emptyNote.key.split('star_void.')[1]}${r.emptyNote.draft ? ' DRAFT' : ''}`)).join(' | '); };
  // T108 (庚戌 丙戌 丙寅 庚寅, void 戌亥): the Temple Poet visits two void gates, both lived. One note, in the lived form (it printed twice, in the present).
  eq('ST-3 1970-10-13', 'one note on a card of two void gates', notes({ year: 1970, month: 10, day: 13, hour: 3, gender: 'female' }), 'huagai.year.lived:help.lived');
  // T025: two cards carry it, each under a lived reading: each keeps its own note.
  eq('ST-3 1980-03-08', 'two cards, each its own lived note', notes({ year: 1980, month: 3, day: 8, hour: 7, gender: 'female' }), 'tiande.year.lived:help.lived | lu.year.lived:help.lived');
  // T001 (丁未 戊申 甲戌 壬申, void 申酉): four guests on two void gates carried eight notes. One note, on the Empty Seat's own card.
  eq('ST-3 1967-09-07', 'three or more cards: the Empty Seat card only', notes({ year: 1967, month: 9, day: 7, hour: 16, gender: 'male' }), 'kongwang.hour.now:own');
  // a note under a reading that is now or still ahead keeps the present form (the golden chart C, 劫煞 on the void month)
  eq('ST-3 1992-05-25', 'present form under a now reading', notes({ year: 1992, month: 5, day: 25, hour: 12, gender: 'female' }), 'jiesha.month.now:test');
}
{ // P-3 A: a reader under sixteen. Life Chapters: no Career, Wealth or Love line or chip; a year lived under sixteen shows a
  // landing only in its child form (.early, the rewrite batch of 2026-12-03), and none where no child line is written.
  // Stars: neither romance guest (红鸾, 桃花) with a decade or under a year lived under sixteen.
  const adult = /Career|Wealth|Love/;
  for (const [birth, yearsWant, guestsWant] of [
    // the landings follow the age today (Life Chapters re-score R4-001, 2026-12-04): a reader of 14 reads child lines in the years
    // she turns 16 to 19 too, and none for the Hour Gate, which has no child line (it read punish.hour, clash.day, clash.month, clash.hour)
    [{ year: 2012, month: 4, day: 12, hour: 9, gender: 'female' }, '2026:14:- 2027:15:frame.day.early 2028:16:- 2029:17:clash.day.early 2030:18:clash.month.early 2031:19:-', '2029 · the Blossom Charmer'], // 桃花 comes at 17, so it stays
    [{ year: 2015, month: 8, day: 20, hour: 15, gender: 'male' }, null, '2026 · the Ram Warrior | 2027 · the Temple Poet | 2030 · the Empty Seat'], // 桃花 at 14 (2029) is held back
  ]) {
    const { chart, opts } = reader(birth); const L = resolveEnergyChapters(chart, resolvePositions(chart, false), opts); const S = resolveStars(chart, opts); const k = `P-3 ${birth.year}-${birth.month}-${birth.day}`;
    eq(k, 'adult chips, lines or favours', String(L.chapters.some((c) => c.board?.some((b) => adult.test(b.domain)) || c.lines?.some((x) => adult.test(x.domain)) || c.decades.some((d) => d.favours?.some((f) => adult.test(f.domain))))), 'false');
    eq(k, 'landings and romance guests under 16', String(L.years.some((y) => L.age + y.year - L.years[0].year < 16 && ((y.land && !/\.early$/.test(y.land.key)) || y.stars.some((x) => /hongluan|taohua/.test(x.id))))), 'false');
    if (yearsWant) eq(k, 'year landings', L.years.map((y) => `${y.year}:${L.age + y.year - L.years[0].year}:${y.land ? y.land.key.split('land.year.')[1] : '-'}`).join(' '), yearsWant);
    eq(k, 'year guests', S.yearStars.map((x) => x.label).join(' | '), guestsWant);
    eq(k, 'romance decade guests under 16', String(S.arriving.some((a) => /hongluan|taohua/.test(a.id) && a.decade.startAge < 16)), 'false');
  }
  const g = reader({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }); const LG = resolveEnergyChapters(g.chart, resolvePositions(g.chart, false), g.opts);
  eq('P-3 golden, aged 31', 'board keeps eight domains', String(LG.chapters.every((c) => c.closed || c.board.length === 8)), 'true');
}
{ // The Life Chapters rewrite batch (2026-12-03), the four reads its new keys need. Each falls back to the line read before
  // when its key is not written, which the last case of each block checks by taking the keys out of the content for one call.
  const page = (birth) => { const { chart, opts } = reader(birth); return resolveEnergyChapters(chart, resolvePositions(chart, false), opts); };
  const sk = (u) => (u ? u.key.replace(/^(ENERGY |TEMPLATED tpl_\w+ · )/, '') : '-');
  const decs = (L, f = () => true) => L.chapters.flatMap((c) => c.decades || []).filter(f).map((d) => `${d.startAge}:${sk(d)}`).join(' ');
  const grounds = (L) => [...L.chapters.map((c) => (c.groundU ? `${c.key}:${sk(c.groundU).replace('ground.', '')}` : null)), ...L.chapters.flatMap((c) => (c.decades || []).map((d) => (d.ground ? `decade:${sk(d.ground).replace('ground.', '')}` : null)))].filter(Boolean).join(' ');
  const lands = (L) => L.years.map((y) => (y.land ? sk(y.land).replace('land.year.', '') : '-')).join(' ');
  const without = (re, fn) => withUnwritten((k) => re.test(k), fn); // B26 G2: the resolver reads the content file, so the keys are named unwritten for one call
  const kid = { year: 2012, month: 4, day: 12, hour: 9, gender: 'female' }; // aged 14, in the decade from 13
  // P-3: a reader under sixteen reads the child line for the decade they are in
  eq('LC batch 2012-04-12', 'now decade, under 16', decs(page(kid), (d) => d.tense === 'now'), '13:body · decade.grow.early.now');
  eq('LC batch 2012-04-12', 'now decade, key missing', without(/early\.now$/, () => decs(page(kid), (d) => d.tense === 'now')), '13:body · decade.grow.now');
  eq('LC batch golden, aged 31', 'now decade, adult', decs(page({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }), (d) => d.tense === 'now').replace(/^\d+:/, '').includes('early'), false);
  // P-3: a year lived under sixteen reads the landing's child line, and none where no child line is written (the Hour Gate)
  // (by the age today, R4-001: the years she turns 16 to 19 read child lines too, and the Hour Gate none)
  eq('LC batch 2012-04-12', 'landings', lands(page(kid)), '- frame.day.early - clash.day.early clash.month.early -');
  eq('LC batch 2012-04-12', 'landings, keys missing', without(/land\.year\..*\.early$/, () => lands(page(kid))), '- - - - - -');
  // LC-3: a lived decade that began at 11 to 15 reads its teen line, and the next lived decade of that energy reads .a
  const teen = { year: 1990, month: 5, day: 4, hour: 9, gender: 'male' };
  eq('LC batch 1990-05-04', 'lived decades', decs(page(teen), (d) => d.tense === 'lived'), '1:expression · decade.grow.early.a 11:action · decade.grow.teen.a 21:action · decade.grow.lived.a');
  eq('LC batch 1990-05-04', 'lived decades, key missing', without(/\.teen\.a$/, () => decs(page(teen), (d) => d.tense === 'lived')), '1:expression · decade.grow.early.a 11:action · decade.grow.lived.a 21:action · decade.grow.lived.b');
  // LC-2: a ground key read a second time on the page reads .b (the chapters in order, then the current decade)
  const gr = { year: 1951, month: 8, day: 4, hour: 15, gender: 'male' };
  eq('LC batch 1951-08-04', 'ground lines', grounds(page(gr)), 'year:presses.grow.lived month:presses.grow.lived.b hour:presses.grow decade:presses.grow.b');
  eq('LC batch 1951-08-04', 'ground lines, keys missing', without(/ground\..*\.b$/, () => grounds(page(gr))), 'year:presses.grow.lived month:presses.grow.lived hour:presses.grow decade:presses.grow');
  // LC-2: the second year card that reads one landing key reads .b
  const ld = { year: 1954, month: 5, day: 22, hour: 9, gender: 'male' };
  eq('LC batch 1954-05-22', 'landings', lands(page(ld)), 'frame.year.late bind.year.late clash.day frame.month.late frame.year.late.b clash.month.late');
  eq('LC batch 1954-05-22', 'landings, keys missing', without(/land\.year\..*\.b$/, () => lands(page(ld))), 'frame.year.late bind.year.late clash.day frame.month.late frame.year.late clash.month.late');
}
{ // The Life Chapters corrective batch (re-score, 2026-12-04): one case per resolver change; each new read falls back to the
  // line read before when its key is not written (the keys taken out of the content for one call).
  const page = (birth) => { const { chart, opts } = reader(birth); return resolveEnergyChapters(chart, resolvePositions(chart, false), opts); };
  const sk = (u) => (u ? u.key.replace(/^(ENERGY |TEMPLATED tpl_\w+ · )/, '') : '-');
  const without = (re, fn) => withUnwritten((k) => re.test(k), fn); // B26 G2: the resolver reads the content file, so the keys are named unwritten for one call
  const kid = { year: 2012, month: 4, day: 12, hour: 9, gender: 'female' }; // aged 14
  const golden = { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }; // aged 31
  const ys = (L) => L.years.map((y) => sk(y)).join(' ');
  // 4a: a reader under 16 today reads the child year line (.early, .b.early) for every year shown
  eq('LC corrective 2012-04-12', 'year lines, under 16', ys(page(kid)), 'action · year.heavy.early action · year.heavy.b.early order · year.heavy.early order · year.heavy.b.early mind · year.need.early mind · year.need.b.early');
  eq('LC corrective 2012-04-12', 'year lines, keys missing', without(/· year\..*\.early$/, () => ys(page(kid))), 'action · year.heavy action · year.heavy.b order · year.heavy order · year.heavy.b mind · year.need mind · year.need.b');
  eq('LC corrective golden', 'year lines, adult', String(/\.early/.test(ys(page(golden)))), 'false');
  // 4c: a reader under 16 reads the child coming Home Chapter line
  const home = (L) => sk(L.chapters.find((c) => c.key === 'day').energyU);
  eq('LC corrective 2012-04-12', 'coming Home line, under 16', home(page(kid)), 'expression · chapter.day.release.coming.early');
  eq('LC corrective 2012-04-12', 'coming Home line, key missing', without(/chapter\.day\..*\.coming\.early$/, () => home(page(kid))), 'expression · chapter.day.release.coming');
  // 4b (P-3 A): the current chapter of a reader under 16 has no domain lines (WHERE IT LANDS) and no manual (WORKING WITH IT)
  const nowCh = (L) => { const c = L.chapters.find((x) => x.status === 'now'); return `${c.key} lines:${c.lines.length} manual:${c.manual ? 'yes' : 'no'}`; };
  eq('LC corrective 2012-04-12', 'current chapter, under 16', nowCh(page(kid)), 'year lines:0 manual:no');
  eq('LC corrective golden', 'current chapter, adult', nowCh(page(golden)), 'month lines:3 manual:yes');
  // 5: from 65, a current Late Chapter picks no Career, and a decade from 65 shows no Career chip; the next domain fills in
  const late = (L) => { const c = L.chapters.find((x) => x.key === 'hour'); const d = c.decades.find((x) => x.tense === 'now'); return `${L.age} ${c.lines.map((x) => x.domain).join(',')} | ${d ? `${d.startAge}:${(d.favours || []).map((f) => f.domain).join(',')}` : '-'}`; };
  eq('LC corrective 1953-01-04', 'Late Chapter at 73', late(page({ year: 1953, month: 1, day: 4, hour: 9, gender: 'female' })), '73 Family,Health,Growth | 69:Social,Mind'); // read Family,Career,Health
  eq('LC corrective 1953-05-18', 'decade from 66', late(page({ year: 1953, month: 5, day: 18, hour: 9, gender: 'female' })).split(' | ')[1], '66:Wealth'); // read Career,Wealth
  eq('LC corrective 1962-01-04', 'Late Chapter at 64 keeps Career', late(page({ year: 1962, month: 1, day: 4, hour: 9, gender: 'female' })).split(' | ')[0], '64 Family,Social,Career');
}
{ // The Life Chapters final pass (2026-12-04, second re-score Q1-001, Q1-002, Q4-001): one case per resolver change, each
  // with the fallback when its key is not written (the keys taken out of the content for one call)
  const page = (birth, hu = false) => { const { chart, opts } = reader(birth, hu); return resolveEnergyChapters(chart, resolvePositions(chart, false), opts); };
  const sk = (u) => (u ? u.key.replace(/^(ENERGY |TEMPLATED tpl_\w+ · )/, '') : '-');
  const without = (re, fn) => withUnwritten((k) => re.test(k), fn); // B26 G2: the resolver reads the content file, so the keys are named unwritten for one call
  // Q4-001: from the reader's 65th year the current decade shows no Career chip, even when it began before 65
  const chips = (L) => { const d = L.chapters.flatMap((c) => c.decades).find((x) => x.tense === 'now'); return `${L.age} ${d.startAge}:${(d.favours || []).map((f) => f.domain).join(',')}`; };
  eq('LC final 1959-11-09', 'decade from 59 at 67', chips(page({ year: 1959, month: 11, day: 9, hour: 21, gender: 'female' })), '67 59:Growth,Social'); // read Career,Growth,Social (L056)
  eq('LC final 1960-11-16', 'decade from 63 at 66', chips(page({ year: 1960, month: 11, day: 16, hour: 21, gender: 'female' })), '66 63:Health,Growth'); // read Career,Health,Growth (L060)
  eq('LC final 1960-02-07', 'decade from 59 at 66, no birth hour', chips(page({ year: 1960, month: 2, day: 7, hour: 3, gender: 'male' }, true)), '66 59:Social,Wealth,Family'); // read Career,Social,Wealth (L057)
  eq('LC final 1962-09-18', 'at 64 the current decade keeps Career', chips(page({ year: 1962, month: 9, day: 18, hour: 9, gender: 'female' })), '64 63:Career,Wealth');
  // Q1-001: ground uses counted in page order (each chapter, then its current decade, then the later chapters); the second
  // use reads .b, the third .c, and the base line where neither is written
  const grounds = (L) => L.chapters.flatMap((c) => [c.groundU ? `${c.key}:${sk(c.groundU).replace('ground.', '')}` : null, ...c.decades.map((d) => (d.ground ? `decade:${sk(d.ground).replace('ground.', '')}` : null))]).filter(Boolean).join(' ');
  const l021 = { year: 1996, month: 5, day: 19, hour: 9, gender: 'female' }; // aged 30, the Rising Chapter now (L021)
  eq('LC final 1996-05-19', 'ground lines', grounds(page(l021)), 'year:resists.release.lived month:presses.grow decade:presses.grow.b hour:presses.grow.c'); // read month:presses.grow decade:presses.grow hour:presses.grow.b (L021)
  eq('LC final 1996-05-19', 'ground lines, .c missing', without(/ground\..*\.c$/, () => grounds(page(l021))), 'year:resists.release.lived month:presses.grow decade:presses.grow.b hour:presses.grow');
  eq('LC final 1996-05-19', 'ground lines, .b and .c missing', without(/ground\..*\.[bc]$/, () => grounds(page(l021))), 'year:resists.release.lived month:presses.grow decade:presses.grow hour:presses.grow');
  for (const [b, id, want] of [[{ year: 1998, month: 5, day: 6, hour: 9, gender: 'female' }, 'L029', 'year:resists.release.lived month:matches.release decade:matches.release.b hour:matches.release.c'],
    [{ year: 2014, month: 2, day: 7, hour: 3, gender: 'male' }, 'L101', 'year:drains.grow decade:feeds.release month:feeds.release.b hour:feeds.release.c']]) // L101 read the decade's line again under the Rising Chapter, word for word
    eq(`LC final ${b.year}-${b.month}-${b.day}`, `ground lines (${id})`, grounds(page(b)), want);
  // Q1-001: the second year card that reads the child frame landing reads its .b (L105 printed it for 2027 and 2031)
  const lands = (L) => L.years.map((y) => (y.land ? `${y.year}:${sk(y.land).replace('land.year.', '')}` : `${y.year}:-`)).join(' ');
  const l105 = { year: 2015, month: 11, day: 23, hour: 21, gender: 'female' }; // aged 11
  eq('LC final 2015-11-23', 'landings', lands(page(l105)), '2026:bind.year.early 2027:frame.year.early 2028:harm.month.early 2029:clash.day.early 2030:punish.year.early 2031:frame.year.early.b');
  eq('LC final 2015-11-23', 'landings, .early.b missing', without(/land\.year\..*\.early\.b$/, () => lands(page(l105))), '2026:bind.year.early 2027:frame.year.early 2028:harm.month.early 2029:clash.day.early 2030:punish.year.early 2031:frame.year.early');
}
{ // The Domains rewrite batch (2026-12-03). DOM-6 A: a bond line reads its past version once the reader has left the bond's
  // later gate (after 34 for a Month Gate bond, after 47 for a Day Gate bond), and the line read before when none is written.
  const bonds = (birth) => { const { chart, opts } = reader(birth); return resolveBlueprint(chart, resolvePositions(chart, false), opts).pairs.bonds.map((b) => b.key.split('· bond.')[1]).join(' '); };
  const old = { year: 1950, month: 11, day: 18, hour: 3, gender: 'female' }; // 庚寅 丁亥 丁巳 壬寅, aged 76: past the Month and Day Gates, inside the Hour Gate (whose bonds have no past version)
  eq('DOM-6 1950-11-18', 'bond lines at 76', bonds(old), 'bind.year_month.lived_past punish.year_day.lived_past clash.month_day.lived_past bind.month_hour.lived punish.day_hour.lived');
  // aged 46: past the Month Gate, still inside the Day Gate, so the Month and Day bond keeps its present-perfect line
  eq('DOM-6 1980-12-12', 'bond lines at 46', bonds({ year: 1980, month: 12, day: 12, hour: 9, gender: 'female' }), 'punish.year_hour.coming harm.month_day.lived frame.year_month.lived_past');
  // chart B, aged 36: the same for a self-punishment
  eq('DOM-6 1990-09-17', 'bond lines at 36', bonds({ year: 1990, month: 9, day: 17, hour: 5, gender: 'male' }), 'selfpunish.month_day.lived clash.month_hour.coming clash.day_hour.coming');
  // R4-16 A: 辛 born in 子 asks for 丙 first and 壬 second (it read 壬 then 丙, the text's order 壬丙两透); 壬戌 壬子 辛未 癸巳
  { const { chart } = reader({ year: 1982, month: 12, day: 14, hour: 10, gender: 'male' }); const se = seasonOf(chart, {});
    eq('R4-16 1982-12-14', 'season needs in order', `${chart.pillars.day.stem}${se.month} ${se.asks.map((a) => `${a.stem}:${a.rank}:${a.state}`).join(' ')}`, '辛子 丙:primary:rooted 壬:primary:shown 戊:secondary:rooted 甲:secondary:absent'); }
  // every past version is a unit the resolver can reach: 15 for the dated lines that end at the Month or Day Gate, 4 for the undated Year and Month lines
  eq('DOM-6', 'past versions written', String(Object.entries(readingContent.units('tpl_depth · TEMPLATED · bond') || {}).filter(([m, forms]) => /_(year_month|year_day|month_day|year_month_day)$/.test(m) && 'lived.past' in forms).length), '19');
}
{ // The Domains corrective batch (2026-12-04), re-score rule 6 (person first, owner 2026-12-02; RD-003): the Domains notes are
  // station keys (tpl_domains domain_note.ahead.<Domain>, domain_note.love.before35 / from35), read through resolveDomainView;
  // a missing key reads the note built in code before
  const notes = (birth, content = null) => { const { chart, opts } = reader(birth); return resolveDomains(chart, resolvePositions(chart, false), content, opts).pages
    .map((p) => `${p.domain}: ${resolveDomainView(p, chart, content, opts).notes.join(' / ')}`).filter((x) => !x.endsWith(': ')).join(' | '); };
  const golden = { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }; // aged 31
  eq('DOM corrective golden', 'notes at 31', notes(golden), 'Career: From here your work moves with the rest of your life. | Health: From here your body follows the habits you keep. | Love: What you look for in love is already part of you, and it grows clearer with the years. | Mind: From here your mind follows the questions your life puts to you. | Growth: From here you grow through the choices you make, one year at a time.');
  eq('DOM corrective 1960-03-03', 'notes at 66', notes({ year: 1960, month: 3, day: 3, hour: 10, gender: 'female' }), 'Growth: From here you grow through the choices you make, one year at a time. | Love: What you look for in love holds steady through the years. | Mind: From here your mind follows the questions your life puts to you.');
  eq('DOM corrective golden', 'notes, keys missing', withUnwritten((k) => /· domain_note\./.test(k), () => notes(golden)).split(' | ').slice(0, 1).join(''), 'Career: Nothing in your later chapters rules your work, so your decades set its course from here.');
  // Domains final pass (2026-12-04), item 7: domain_note.ahead.Love is in the station and carried to the app. No chart reaches
  // it today: Love is ruled by the Day branch seat alone, which is a later seat for every reader under 48, and from 48 the
  // Love page takes love.from35 (domainsResolve.js). These pin both facts, so a change that makes the note reachable is seen.
  eq('DOM final pass', 'ahead.Love carried', stationWords('TEMPLATED tpl_domains · domain_note.ahead.Love') || '', 'From here your love life follows what you learn about yourself.');
  eq('DOM final pass golden', 'Love notes at 31', notes(golden).split(' | ').filter((x) => x.startsWith('Love:')).join(''), 'Love: What you look for in love is already part of you, and it grows clearer with the years.');
}
{ // DM-1 A step 1: below the rungs the energy page follows the amount. R = THE REMEDY, E = THE EDGE, - = held back; * = a state line shows.
  const sheet = (birth, hu) => { const { chart, m } = reader(birth, hu); const g = buildMergedModel(m, chart);
    return `${g.rx} || ${g.order.map((el) => { const r = m.byEl[el]; const sc = buildElementScreen(m, el); const f = sc.fnReading; const fr = r.role === 'friction' || r.coreExcess;
      return `${r.name} ${r.volume} ${fr ? (f.remedy ? 'R' : f.advise ? 'advice' : '-') : (f.edge ? 'E' : f.advise ? 'advice' : '-')}${sc.mech?.turn ? '*' : ''}`; }).join(' · ')}`; };
  // D013 (Overfueled, Water absent and to release): no remedy for Water, and the ribbon does not ask the reader to release it
  eq('DM-1 D013', 'sheet', sheet({ year: 1951, month: 2, day: 23, hour: 2, gender: 'male' }, true), 'Release Wood. Grow Metal, Fire and Earth. || Wood dominant R* · Water absent -* · Metal present E* · Fire abundant E* · Earth thin E*');
  // D015 (Overfueled, Wood thin and to release, Metal absent and to grow): no remedy for Wood, no edge for Metal; a thin Wood stays on the Release list
  eq('DM-1 D015', 'sheet', sheet({ year: 1983, month: 6, day: 16, hour: 23, gender: 'male' }, true), 'Release Fire and Wood. Grow Water, Metal and Earth. || Fire abundant R* · Wood thin -* · Water abundant E* · Metal absent -* · Earth abundant E*');
  // D028 (Balanced, the core absent): no carry line with a step, and no edge on the absent core
  eq('DM-1 D028', 'sheet', sheet({ year: 2003, month: 4, day: 8, hour: 8, gender: 'male' }, false), 'Keep all five as they are. || Earth abundant E · Water abundant E · Fire present E · Wood present E · Metal absent -');
  // the golden chart: nothing thin to release and nothing absent, so every block stays
  eq('DM-1 golden', 'sheet', sheet({ year: 1995, month: 4, day: 29, hour: 18, gender: 'male' }, false), 'Release Metal and Earth. Grow Fire, Wood and Water. || Metal abundant R* · Earth abundant R* · Fire thin E* · Wood abundant E* · Water thin E*');
}
{ // RB-003 (live): "no decade of yours brings it" only where no decade the engine computes brings it. B095 (born 2000):
  // the General comes from 89 and the Magistrate from 79, past the reading window of 75
  const { chart, opts } = reader({ year: 2000, month: 12, day: 8, hour: 23, gender: 'male' }); const B = resolveBlueprint(chart, resolvePositions(chart, false), opts);
  eq('RB-003 B095', 'missing labels', B.runs.missing.filter((m) => /General|Magistrate/.test(m.label)).map((m) => m.label).join(' | '), 'no General · it arrives with your decade 2089 to 2098 | no Magistrate · your season asks for it too · it arrives with your decade 2079 to 2088');
  // its rescue: the Artisan decade from 85 (a 建禄 strained by the unchecked General) read the .none form
  const g = reader({ year: 1979, month: 12, day: 22, hour: 9, gender: 'female' }); const x = resolveBlueprint(g.chart, resolvePositions(g.chart, false), g.opts).structure.rescue;
  eq('RB-003 1979-12-22', 'rescue', `${x.key.split('· ')[1]} | ${x.label}`, 'rescue.output | what protects it · Artisan decade 2064 to 2073');
}
// ── DOM-7 A (owner 2026-12-01, "on the dev site first"): each case reads both states of the switch. dom7: false is
// elementum.life (today's output, unchanged), dom7: true is the dev site (DOM7 in domainsResolve.js). ──
{ // item 1 (D-001, RD-005): two seats in one gate. D074 (己 born 戌, Wealth): How you are reads the Rival inside the Month
  // Gate, and the joined block read the Steward's beat on the month stem ("counted on regular money") beside it
  const { chart, opts } = reader({ year: 1993, month: 11, day: 4, hour: 21, gender: 'female' });
  const page = resolveDomains(chart, resolvePositions(chart, false), null, opts).pages.find((p) => p.domain === 'Wealth');
  const joined = (dom7) => resolveDomainView(page, chart, null, { ...opts, dom7 }).blocks.filter((b) => b.count > 1).map((b) => b.src).join(' ');
  eq('DOM-7.1 D074', 'how you are', page.howSrc, 'POSITION jiecai_month_branch · domain_climb.Wealth.recognition');
  eq('DOM-7.1 D074', 'joined block, switch off', joined(false), 'POSITION zhengcai_month_stem · domain_climb.Wealth.lived');
  eq('DOM-7.1 D074', 'joined block, switch on', joined(true), 'POSITION jiecai_month_branch · domain_climb.Wealth.lived');
}
{ // item 2 (B-001, B-010 to B-012, RB-002): part 4 holds back a pairing the state names as its cure or overrules
  const pairs = (birth, dom7, hu = false) => { const { chart, opts } = reader(birth, hu); return resolveBlueprint(chart, resolvePositions(chart, hu), { ...opts, dom7 }).pairs.pairs.map((p) => p.key.split(' ')[1]).join(' '); };
  // B075 (己巳 癸酉 甲戌 庚午): 正官格 formed through the seal (官逢伤而透印), so 伤官配印, 杀印相生 and 官印相生 restate the state
  const b075 = { year: 1989, month: 9, day: 11, hour: 12, gender: 'female' };
  eq('DOM-7.2 B075', 'pairings, switch off', pairs(b075, false), 'shang_guan_pei_yin sha_yin_xiang_sheng guan_yin_xiang_sheng');
  eq('DOM-7.2 B075', 'pairings, switch on', pairs(b075, true), '');
  // B074 (丁酉 癸丑 辛亥 癸巳): 食神格 formed.cured (食逢枭而就杀), so the Artisan does not also master the General
  eq('DOM-7.2 B074', 'pairings, switch off', pairs({ year: 1958, month: 2, day: 3, hour: 10, gender: 'female' }, false), 'shishen_zhi_sha');
  eq('DOM-7.2 B074', 'pairings, switch on', pairs({ year: 1958, month: 2, day: 3, hour: 10, gender: 'female' }, true), '');
  // B017 (戊寅 丁巳 丙寅 戊戌): the Alchemist only inside two branches while the Artisan shows twice, so no 枭神夺食
  eq('DOM-7.2 B017', 'pairings, switch off', pairs({ year: 1998, month: 5, day: 19, hour: 19, gender: 'female' }, false), 'xiao_shen_duo_shi');
  eq('DOM-7.2 B017', 'pairings, switch on', pairs({ year: 1998, month: 5, day: 19, hour: 19, gender: 'female' }, true), '');
}
{ // item 3 (B-002, RB-007): the season bridge names an element, so it is held where the season asks for that element
  // through another stem. B095 (辛 born in 子: avoids 癸, asks 丙 壬 戊 甲) loses it; D074's chart (己 in 戌, avoids 戊) keeps it
  const bridge = (birth, dom7) => { const { chart, opts } = reader(birth); return resolveBlueprint(chart, resolvePositions(chart, false), { ...opts, dom7 }).runs.bridge?.key || '-'; };
  const b095 = { year: 2000, month: 12, day: 8, hour: 23, gender: 'male' }; const d074 = { year: 1993, month: 11, day: 4, hour: 21, gender: 'female' };
  eq('DOM-7.3 B095', 'bridge, switch off', bridge(b095, false), 'TEMPLATED tpl_depth · bridge.season_structure');
  eq('DOM-7.3 B095', 'bridge, switch on', bridge(b095, true), '-');
  eq('DOM-7.3 D074 chart', 'bridge, switch on', bridge(d074, true), 'TEMPLATED tpl_depth · bridge.season_structure');
}
{ // item 4 (B-005, B-023): an idle 建禄 or 月劫 takes its nearest officer, wealth or output decade; 财多身弱 takes peer decades
  // too. 月刃 is held as it was (the question for the owner: 子平真诠 论阳刃 reads only 官杀 as the cure of a blade)
  const rescue = (birth, dom7, hu = false) => { const { chart, opts } = reader(birth, hu); const x = resolveBlueprint(chart, resolvePositions(chart, hu), { ...opts, dom7 }).structure.rescue; return `${x.key.split('· ')[1]} | ${x.label}`; };
  const b138 = { year: 1988, month: 5, day: 3, hour: 9, gender: 'male' }; // 戊辰 丙辰 戊午 丁巳, 建禄 idle, aged 38 in the Artisan decade
  eq('DOM-7.4 B138', 'rescue, switch off', rescue(b138, false), 'rescue.officer | what protects it · General decade 2059 to 2068');
  eq('DOM-7.4 B138', 'rescue, switch on', rescue(b138, true), 'rescue.output | what protects it · Artisan decade 2019 to 2028 · Virtuoso decade 2029 to 2038');
  const b157 = { year: 1982, month: 7, day: 4, hour: 8, gender: 'female' }; // 壬戌 丙午 戊子 丙辰, 月刃 idle
  eq('DOM-7.4 B157', 'rescue, switch on (月刃 held)', rescue(b157, true), rescue(b157, false));
  const b016 = { year: 1982, month: 1, day: 13, hour: 16, gender: 'male' }; // 辛酉 辛丑 丙申, no hour, 正财 heavywealth, in the Twin decade
  eq('DOM-7.4 B016', 'rescue, switch off', rescue(b016, false, true), 'rescue.seal | what protects it · Sage decade 2035 to 2044 · Alchemist decade 2045 to 2054');
  eq('DOM-7.4 B016', 'rescue, switch on', rescue(b016, true, true), 'rescue.seal | what protects it · Rival decade 2015 to 2024 · Twin decade 2025 to 2034 · Sage decade 2035 to 2044 · Alchemist decade 2045 to 2054');
}
{ // B26 G6 (CLEANUP, G2): the door and the face of each Day Master gift and shadow are keys of the code (journeyData.js
  // POOL_DOORS, one order for all ten stems, the face by the door before it). The station holds them on each item. A
  // station that reorders a stem's items would pair a phrase with another door: held here, stem by stem.
  const dir = new URL('../../Reading/Database/templates/by_axis/json/STEM/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.endsWith('.template.json')).sort()) {
    const c = JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8')).candidates || {};
    for (const kind of ['gifts', 'shadows']) {
      const want = POOL_DOORS.map((door, i) => `${door}/${POOL_DOORS[i - 1] === door ? (kind === 'shadows' ? 'excess' : 'wide') : 'echo'}`).join(' ');
      eq(`POOL ${f}`, `${kind}, door and face in the station's order`, (c[kind] || []).map((x) => `${x.door}/${x.face}`).join(' '), want);
    }
  }
}
if (fails) { console.log(`\n${fails} mismatch(es).`); process.exit(1); }
console.log('PASS: the in-depth layer matches the round-8 golden values, the S1 structure cases and the R1 state rules.');
