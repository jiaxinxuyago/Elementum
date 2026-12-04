# Metrics on Compatibility, the Almanac and Guidance

> **From:** the design director (session_01YXTNNT8DuewSUcaXr48n1b), 2026-12-02. **State:** first build on the dev link behind the design switch. Every rule here is a proposal until the owner rules on it. Once ruled, the compatibility rules belong in `Reading/Documents/` beside REA_19.
> **The owner's direction** is quoted in full in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` ("Owner's direction, 2026-12-02 (MET)").

## 0 · The law

A measure a reader sees is computed from their chart by a written rule. Nobody types a number. This is the law the energy pages' bars already follow (REA_19). A bar shows a level in steps, never a percentage, because the rules are not that precise.

## 1 · What existed before this build

| Surface | What the engine measures | Where |
|---|---|---|
| Energy pages | Two character bars and one style bar per energy, 5 steps | `engine/functionMetrics.js`, REA_19 |
| Almanac, any day, month, year | Eight areas (Career, Wealth, Love, Family, Social, Health, Mind, Growth), each a weight 0 to 3 and a direction. A lift (weighs to lifts, 5 steps). A loudness 1 to 5. What the period adds to each of the reader's five energies | `engine/almanac/index.js` |
| Compatibility | One table number per pair of elements. The friend's whole chart is computed and only its Day Master is read | `engine/compatibility.js` |

## 2 · Compatibility: five bars and one two-ended bar (new rules, draft)

Code: `Elementum_App/src/engine/compatMetrics.js`. Both whole charts are read. Each bar returns a level 1 to 5 and the facts it was read from. A birth hour unknown on either side leaves the Hour seat out.

| Bar | The question | What it reads | Classical ground |
|---|---|---|---|
| **Ease** | How naturally do you get on? | The two Day Master elements (same 1.5, one feeds the other 2, one checks the other 0). The two Year branches, times 0.75. Same polarity 0.5 | 日主生克; 年支 as the outer, social self |
| **Teamwork** | How well do you get things done together? | The share of each chart made of the energies the other grows on, averaged (0 to 3 points by share). The two Month branches, times 0.75. One element feeding the other 0.5 | 喜用互补; 月支 as the working seat |
| **Spark** | How strong is the pull? | Day stems in one of the five pairings 3, else one element checking the other 1.5. Opposite polarity 1. A Peach Blossom branch of one found in the other, up to 1.5. The same sign, less 0.5 | 天干五合; 财 and 官 as the partner stars; 阴阳; 桃花 |
| **Closeness** | How is it at close range, at home? | The two Day branches: a start of 1.5, a join raises it (六合 3, 三合 2), a pull lowers it (冲 2, 刑 1, 害 1). Day stems pairing 1. Each chart carrying what the other grows on 0.5 | 日支, the seat of the partner |
| **Staying power** | How does it hold over years? | Every same-seat pair of branches (Year, Month, Day, Hour), half weight each. Whether the two charts together are more even than each alone (0.75 each). Two or more clashes, less 1 | 四柱合冲; 五行互补 |
| **Who gives** (two ends: You, Them) | Whose chart carries more for the other? | What your chart carries of their growing energies, less what theirs carries of yours | 喜用互补, by direction |

Branch ties, one value per pair: 六合 +2, 三合 (two of a trio) +1, the same branch +0.5, 冲 −2, 刑 −1, 害 −1, a self-punishing branch repeated 0.

Spread over 3,000 random pairs (level 1 to 5): Ease 9 30 18 35 8. Teamwork 9 20 20 29 22. Spark 17 24 28 15 16. Closeness 10 9 49 16 16. Staying power 4 7 39 33 17.

**Not done, said plainly:** the weights and the step lines are mine and have had no check by a BaZi reader. The headline percentage on the reveal is still the old table number and can disagree with the bars. No reading line is written for any bar. Gender is not used. The owner's "Sex" is folded into Closeness and Spark.

## 3 · The Almanac: the same eight areas for a day, a month and a year (existing rules, new display)

- **Eight bars** in place of the eight rings: three steps of weight, coloured by direction (open, tested, mixed), the word beside. The same eight on the Day, Month and Year pages, so a reader can compare a day with a year.
- **The lift** stays as the two-ended bar it is (weighs on you to lifts you). This is the owner's "exhaustion to motivation".
- **Keywords** (new rule, `periodKeywords` in `engine/functionMetrics.js`): the bar names of the two characters the period brings (its stem, and its branch's main stem), then the name of the function its stem belongs to. A Fire Horse year for a Geng Metal reader gives Leadership, Responsibility, Order. The words are the ones the reader's energy pages already use.
- **What the period favours** as two facing columns under a grow sign and a release sign (AL2 A).
- "Where it lands" and the five energies are drawn with the ink dot signs (AL1).

**The owner's day measures against what exists:** health is Health. Exhaustion to motivation is the lift. Intimacy is Love. Mood and energy have no rule of their own today. Two ways to add them are in the rulings (MET3).

## 4 · Guidance: a domain (built), a chapter (not built)

From numbers the engine already holds:
- **A domain page (built, `domMeasure` in `JourneyStage.jsx`):** Weight, five steps (the number of the reader's seats that rule it, plus one, capped at five). This year, three steps with its direction (the Almanac's level for that area in the year in progress). How it comes, two ends, Easily to With effort (the share of its ruling seats held by growing energies against weighing ones. The reader's own element is left out).
- **Life Chapters:** one bar per chapter for how much of the chart sits in that gate.
- **Stars:** no bar. A guest is present or absent.

## 5 · The year reading

The year-reading session owns REA_20 and the year's words. The keywords rule and the eight bars above read the engine only. If REA_20 gives the year its own levels by domain, the bars should read those instead.
