// ===================================================================
// ELEMENTUM · the 河洛理数 check (owner YR1 A, 2026-12-02)
// ===================================================================
// engine/almanac/heluo.js against the worked examples of 《河洛真数》 (1592),
// 起例 卷上 and 卷中, and the table's own shape. Part of npm run check.
// Sources: ComparativeAnalysis/Handoffs/2026-12-02-year-reading/01_RESEARCH_AND_RULINGS.md
// ===================================================================
import { natal, yearHexagram, periods, hexOf, yuanOf } from '../src/engine/almanac/heluo.js';

let bad = 0; const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`✗ ${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); } };
const P = (s) => { const [y, m, d, h] = s.split(' ').map((x) => ({ stem: x[0], branch: x[1] })); return { year: y, month: m, day: d, hour: h }; };

// the classical births: pillars, sex → 天数, 地数, 先天卦, 元堂, 后天卦, its 元堂
const BIRTHS = [
  ['甲寅 甲戌 己卯 壬申', 29, 48, '渐', 4, '大畜', 1],
  ['乙亥 乙酉 戊寅 庚申', 26, 26, '讼', 1, '夬', 4],
  ['丙寅 庚子 丙子 己亥', 18, 42, '剥', 6, '坤', 3],
  ['戊子 甲子 癸巳 癸亥', 11, 30, '屯', 5, null, null],
  ['庚午 甲申 丙申 丁酉', 44, 28, '旅', 1, '离', 4],
];
for (const [s, tian, di, xian, yt, hou, hyt] of BIRTHS) {
  const n = natal(P(s), 'male', { baziYear: 1150 });
  eq(`${s} 天数`, n.tian, tian); eq(`${s} 地数`, n.di, di); eq(`${s} 先天卦`, n.xian.hex.zh, xian); eq(`${s} 元堂`, n.xian.yuantang, yt);
  if (hou) { eq(`${s} 后天卦`, n.hou.hex.zh, hou); eq(`${s} 后天元堂`, n.hou.yuantang, hyt); }
}
// the line periods (旅, 元堂 九三): 1–9, 10–18, 19–24, 25–33, 34–39, 40–45, then 后天 from 46
const lv = { xian: { hex: hexOf([0, 0, 1, 1, 0, 1]), yuantang: 3 }, hou: { hex: hexOf([1, 0, 1, 0, 0, 0]), yuantang: 6 } };
eq('旅 九三 大运', periods(lv).slice(0, 7).map((p) => `${p.from}-${p.to}`), ['1-9', '10-18', '19-24', '25-33', '34-39', '40-45', '46-51']);

// 流年 from 同人: a nine-year yang line and a six-year yin line, restarted at each period
const seq = (lines, yt, firstYear, len) => { const nat = { xian: { hex: hexOf(lines), yuantang: yt }, hou: { hex: hexOf(lines), yuantang: yt } }; return Array.from({ length: len }, (_, i) => yearHexagram(nat, firstYear, firstYear + i).hex.zh); };
const TONGREN = [1, 0, 1, 1, 1, 1];
eq('同人 九三, 阳年 first', seq(TONGREN, 3, 1984, 9), ['同人', '革', '随', '屯', '复', '颐', '剥', '蒙', '蛊']);
eq('同人 九三, 阴年 first', seq(TONGREN, 3, 1985, 9), ['无妄', '随', '革', '既济', '明夷', '贲', '艮', '蛊', '蒙']);
eq('同人 九四 next, 阴年 first', seq(TONGREN, 3, 1984, 18).slice(9), ['家人', '渐', '遁', '旅', '小过', '丰', '大壮', '归妹', '临']);
eq('同人 九四 next, 阳年 first', seq(TONGREN, 3, 1985, 18).slice(9), ['同人', '遁', '渐', '艮', '谦', '明夷', '泰', '临', '归妹']);
eq('同人 六二', seq(TONGREN, 2, 1984, 6), ['乾', '履', '中孚', '损', '临', '师']);

// shape: sixty-four hexagrams numbered once each, the three 元, and every chart gives a line 1 to 6 for every year of 110
const seen = new Set(); for (let i = 0; i < 64; i++) seen.add(hexOf([0, 1, 2, 3, 4, 5].map((b) => (i >> b) & 1)).number);
eq('sixty-four numbers', seen.size, 64);
{ const { linesOf } = await import('../src/engine/almanac/heluo.js'); let ok = 0; for (let n = 1; n <= 64; n++) if (hexOf(linesOf(n)).number === n) ok++; eq('linesOf round trip', ok, 64); eq('同人 lines', linesOf(13), [1, 0, 1, 1, 1, 1]); }
eq('三元', [1864, 1923, 1924, 1983, 1984, 2043, 2044].map(yuanOf), [0, 0, 1, 1, 2, 2, 0]);
const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥'; let charts = 0;
for (let y = 0; y < 60; y += 7) for (let m = 0; m < 60; m += 11) for (let d = 0; d < 60; d += 13) for (let h = 0; h < 12; h++) for (const sex of ['male', 'female']) for (const risingHalf of [true, false]) {
  const pil = (i) => ({ stem: HS[i % 10], branch: EB[i % 12] }); const by = 1924 + y;
  const n = natal({ year: pil(y), month: pil(m), day: pil(d), hour: { stem: HS[(d + h) % 10], branch: EB[h] } }, sex, { baziYear: by, risingHalf }); charts++;
  if (!n || !(n.xian.yuantang >= 1 && n.xian.yuantang <= 6)) { bad++; console.error('✗ no 元堂', y, m, d, h, sex); continue; }
  for (let a = 0; a < 110; a++) { const r = yearHexagram(n, by, by + a); if (!r || !(r.line >= 1 && r.line <= 6) || !r.hex.number) { bad++; console.error('✗ no year hexagram', y, m, d, h, sex, a); break; } }
}
eq('no hour, no hexagram', natal({ ...P('甲寅 甲戌 己卯 壬申'), hour: { stem: null, branch: null } }, 'male'), null);
// the year against the reference chart (REA_20 §3a, the approved sample): the Fire Horse year
{
  const { calculateBaziChart } = await import('../src/engine/calculator.js'); const { yearSign } = await import('../src/engine/almanac/yearSign.js');
  const { turningPoints } = await import('../src/engine/almanac/yearReactions.js'); const { almanacContext } = await import('../src/engine/almanac/index.js');
  const ch = calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }); const s = yearSign(ch, 2026);
  eq('reference chart, 2026 reactions', s.reactions.map((r) => r.name), ['羊刃驾杀', '食神制杀', '杀印相生', '官杀混杂', '财生官杀', 'feeds_heavy']);
  eq('reference chart, 2026 world sign', s.world.zh, '同人'); eq('reference chart, 2026 hexagram', [s.hexagram.zh, s.hexagram.line], ['大过', 5]);
  const t = turningPoints(almanacContext(ch, { birthDate: '1995-04-29' }), '2026-07-01');
  eq('reference chart, 2026 turning months', t.filter((x) => x.kind !== 'loud').map((x) => `${x.kind} ${x.stem}${x.branch}`), ['double 甲午', 'clash 庚子']);
}
if (bad) { console.error(`✗ 河洛理数: ${bad} difference(s)`); process.exit(1); }
console.log(`✓ 河洛理数: five classical births, the line periods, five 流年 runs and ${charts} charts over 110 years`);
