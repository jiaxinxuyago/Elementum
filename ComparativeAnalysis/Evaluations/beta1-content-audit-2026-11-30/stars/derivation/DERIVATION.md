# Stars (神煞) · derivation check

Beta 1 content audit, 2026-11-30. Read-only: no engine or content file was changed.

## Summary

- **Lookup tables: 19 of 19 stars match the classical table in every cell.** 204 cells were compared (five stem stars × 10 stems, twelve branch stars × 12 branches, the six 旬 of 空亡, the four 魁罡 days); 0 differ. `voidOf` was also run over all 60 pillars: 0 differ.
- **Natal stars: 0 mismatches.** The engine's `starsOf` equals an independent derivation from the tables in all 32 audit charts and in a sweep of 3,000 further births. My hand derivation from the printed pillars agrees with the engine in 25 of 25 charts.
- **Empty Seat notes: 0 mismatches** against the tables (32 charts and the 3,000 sweep).
- **5 differences** sit in the rules around the tables, none in a table cell:

| id | what | charts touched (of 32) | sweep (of 3,000) |
|---|---|---|---|
| E-01 | 空亡 is read from the day pillar only; the table also marks the year pillar as a common base | 12 | 1,166 |
| E-02 | With the hour unknown, a guest that sits only on the unread hour pillar disappears from the decade and year lists | 5 of the 6 hour-unknown charts | 466 of 802 hour-unknown charts |
| E-03 | A guest already in the chart is never listed again when a decade or a year meets it | 31 | 2,858 |
| E-04 | Help / test grouping against the table's valence: 桃花 is a helper, and "a helper is on the way" can rest on 桃花, 华盖 or 驿马 alone | 11 with 桃花 as a helper; 5 titles | 1,088; 380 titles |
| E-05 | "No star on its own base" (W13): a base branch still carries its own star when the other base points at it | 6 | 650 |

- **Year pillar at 立春: correct.** All 8 charts born between 1 January and 立春 get the previous year's pillar, to the hour (C09 and C13 are born on the 立春 day, either side of its hour).
- **Page checks: clean.** No guest has two cards, the title count equals the cards in every chart, and no natal guest is also listed as arriving.

What was run: `derive.mjs` in this folder. Charts are built with `calculateBaziChart` as `tools/qa-reading-coverage.mjs` builds them, and `resolveStars` gets the same options with year 2026 and today '2026-11-30'. The QA tool's own file still has today as '2026-11-14'; I used the date in the task. The full printout is `derive-output.txt`.

## Row by row

Base and target for every star. "Cells" is the number of lookup cells compared between `stars.js` and `shensha-rules.json`.

| star | base in code | base in the table (common) | matched against, code | matched against, table | cells | cells that differ | verdict |
|---|---|---|---|---|---|---|---|
| 天乙贵人 | day stem | day stem + year stem | branch | branches of all four pillars | 10 | 0 | matches; year stem kept as an alternate (W7) |
| 文昌 | day stem | day stem + year stem | branch | branches of all four pillars | 10 | 0 | matches; year stem kept as an alternate (W7) |
| 天德贵人 | month branch | month branch | any (stem or branch) | stems; 卯午酉子 months as the branch 申亥寅巳 | 12 | 0 | matches; "any" gives the same result as the table's split, because no stem is also a branch |
| 月德贵人 | month branch | month branch | stem | stems of the four pillars | 12 | 0 | matches |
| 禄神 | day stem | day stem | branch | branches of all four pillars | 10 | 0 | matches |
| 金舆 | day stem | day stem | branch | branches of all four pillars | 10 | 0 | matches |
| 将星 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches; see E-05 |
| 红鸾 | year branch | year branch | branch | the other branches | 12 | 0 | matches |
| 天喜 | year branch | year branch | branch | the other branches | 12 | 0 | matches; season version kept out (I1) |
| 华盖 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches; see E-05; group, E-04 |
| 驿马 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches; group, E-04 |
| 桃花 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches; group, E-04 |
| 羊刃 | day stem, yang stems only | day stem, yang stems only | branch | branches of all four pillars | 10 | 0 | matches; the five yin cells are empty in both |
| 劫煞 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches |
| 亡神 | year branch + day branch | year branch + day branch | branch | the other branches | 12 | 0 | matches |
| 孤辰 | year branch | year branch | branch | the other branches | 12 | 0 | matches (built by 方, as the table) |
| 寡宿 | year branch | year branch | branch | the other branches | 12 | 0 | matches (built by 方, as the table) |
| 魁罡 | day pillar | day pillar | the day pillar itself | the day pillar itself | 4 | 0 | matches (庚辰 庚戌 壬辰 戊戌; 甲 and 壬戌 out) |
| 空亡 | day pillar | day pillar + year pillar | year, month and hour branch | branches of the other pillars | 6 旬 (60 pillars) | 0 | cells match; the year-pillar base is not read, E-01 |

The two alternates kept in code and not shown (`alt`) also match the variants in the table: 庚 → 寅午 for 天乙, and 乙辰 丁未 己未 辛戌 癸丑 for 羊刃.

### The rules around the tables

| rule | what the code does | research file | verdict |
|---|---|---|---|
| A base never lights its own seat | The year branch is skipped for a year-branch lookup, the day branch for a day-branch lookup | "Decide this explicitly" (Implementation notes) | Ruled W13. One nuance, E-05 |
| Day stem excluded, except the two Virtues | The day stem is skipped unless the star has `dayStem`; only 天德 and 月德 are matched on stems at all, so the exclusion changes nothing else | Majority: any of the four stems; minority: day stem only | Ruled S5 |
| 天德's trigram months | `on: 'any'`: the target is tried on the stem and on the branch of every gate | 卯午酉子 months are matched as the branch 申亥寅巳 | Same result. 0 differences in 3,032 charts |
| One star per gate | A `star:gate` key; the first base to hit wins | not addressed | No double rows. The part and base shown are the first hit's |
| 空亡 from the day pillar, skipped on the day gate | Day pillar only; year, month and hour branches checked | Day pillar primary, year pillar secondary, both marked common | Cells match. The day gate can never hold its own void, so the skip is moot. Year pillar: E-01 |
| 魁罡 on the day pillar only | Identity check on the day pillar | Day pillar; any-pillar marking is "a modern habit" | Matches |
| Hour skipped when unknown | `starsOf` skips the hour gate | not addressed | Works for natal stars (0 of 802). Not applied in `arrivingStars`: E-02 |
| `arrivingStars`: bases | Every base of the star, no own-seat rule; first hit wins | "Also luck-pillar and annual branches when reading timing" | Matches the table |
| `arrivingStars`: stem or branch | Branch for branch stars, stem for 月德, either for 天德; 空亡 by the day pillar's void; 魁罡 never arrives | as above | Matches the table |
| `arrivingStars`: the natal flag | A star is flagged natal if it is natal in any gate, by star id, with the hour always read | not addressed | E-02 and E-03 |
| Help / test grouping | Help: 天乙 文昌 天德 月德 禄 金舆 将星 红鸾 天喜 华盖 驿马 桃花. Test: 羊刃 劫煞 亡神 孤辰 寡宿 魁罡 空亡. The comment allows `mixed`; no star uses it | Auspicious: the first nine. Mixed: 驿马 华盖 羊刃 空亡 魁罡. Inauspicious: 桃花 孤辰 寡宿 劫煞 亡神 | Nine helpers and four testers agree. Six differ in label: E-04 |

## Differences

### E-01 · 空亡: the year pillar is not read

- **Star:** 空亡, the Empty Seat.
- **Code:** `voidOf(p.day)` only. The year pillar's 旬 is never computed, for natal cards, for the notes under other guests, or for decades and years.
- **Table:** `shensha-rules.json` lists two bases and marks both common: the day pillar ("此空亡只用生日旬中空亡极紧", 神白经 in 五行精纪; also 三命通会) and the year pillar. When the year and the day void each other it is 互换空亡, "the heaviest case" (三命通会, 五行精纪). The summary table reads "day pillar (+ year pillar)".
- **Reader sees:** no Empty Seat card and no note for a branch that only the year pillar voids. Example C08 (己巳 丁丑 己亥 庚午): the year pillar voids 戌亥, which holds the day branch 亥, and the day pillar voids 辰巳, which holds the year branch 巳. The page shows the Empty Seat in the Year Gate only, and the Post Rider's Day Gate reading carries no note.
- **Touches:** 12 of 32 charts (C01 C04 C07 C08 C09 C16 C19 C20 C21 C28 C30 C31); 互换空亡 in 1. Sweep: 1,166 of 3,000; 互换空亡 in 93.
- **Ruling question:** should the Empty Seat also be read from the year pillar?
  - A. Keep the day pillar only (the base the texts call the tightest). Record it as a ruling.
  - B. Add the year pillar as a second base. About 39% of charts gain an Empty Seat or a note.
  - C. Read the year pillar only for 互换空亡 (about 3% of charts).

### E-02 · Hour unknown: guests on the unread hour pillar vanish from the decade and year lists

- **Star:** any; seen for 天乙, 文昌, 天德, 月德, 驿马, 桃花, 华盖, 孤辰.
- **Code:** `arrivingStars` builds its natal set with `starsOf(chart, { alt, yearStem })`, without `hourUnknown`. The calculator still returns an hour pillar when the hour is unknown (the app fills it from noon). A star that sits only on that pillar is flagged natal and filtered out, while `starsOf` hides its card.
- **Table:** a star arrives when the decade or year branch is its target (each star's `match`: "also luck-pillar and annual branches when reading timing").
- **Reader sees:** the guest nowhere. No card, because the hour is not read; no line under the decade or year, because the engine counts it as already present. C03 (壬申 乙巳 辛丑, hour unknown): 2026 丙午 brings 天乙贵人 and 桃花 and the page shows no guest for 2026; the current decade 壬寅 brings 天乙贵人 and the page shows only the Post Rider. C11: the next decade 戊申 brings 文昌, 驿马 and 孤辰 and the page shows none.
- **Touches:** 5 of the 6 hour-unknown charts (C03 C11 C22 C29 C32). Sweep: 466 of 802 hour-unknown charts, 1,045 missing listings.
- **Same call elsewhere:** `chaptersResolve.js` (the year stars in Life Chapters) and `engine/almanac/index.js` (star days) call `arrivingStars` the same way.
- **Ruling question:** this reads as a bug, not a school choice.
  - A. Pass `hourUnknown` into `arrivingStars`, so the natal set matches the cards.
  - B. Leave it. Hour-unknown readers lose these lines.

### E-03 · A guest already in the chart is never listed when a decade or year meets it again

- **Star:** all 17 table stars and 空亡.
- **Code:** the natal flag is by star id, in any gate. `resolveStars` drops every flagged star from both lists. The Empty Seat is treated the same way: one natal Empty Seat hides it for every decade and year.
- **Table:** the classics read the decade and year branch for every star, natal or not. 驿马: "以上巳酉丑申年月日时发应" (三命通会). 红鸾: annual branches for marriage timing (紫微斗数全书, 神峰通考). 孤辰: "岁星莫犯于孤辰". 寡宿: "天年忌逢于寡宿".
- **Reader sees:** "Guests on their way" lists only guests who are new to the chart. Nothing on the page says so. C11, aged 59: the Noble Helper has one card, for the Month Gate, in the past tense; the current decade 丁未 and the year 2027 both meet 天乙 again and the page is silent. C23: the current decade 癸卯 carries 天德 and the page lists three other guests for it.
- **Touches:** 31 of 32 charts. Sweep: 2,858 of 3,000.
- **Ruling question:** should a guest who already has a card be shown again when a decade or year meets it?
  - A. Keep as is, and add one line to the page that this list holds new guests only.
  - B. List returning guests in the decade and year lists, marked as returning. This needs a new unit per star.
  - C. List them for the years only.

### E-04 · Grouping against the table's valence

- **Stars:** 桃花, 华盖, 驿马 (help in code); 羊刃, 空亡, 魁罡 (test in code).
- **Code:** two groups; no star uses `mixed`. The title adds "and a helper is on the way" when any arriving decade guest has kind `help`.
- **Table:** 桃花 is **inauspicious** ("咸池非吉煞", "有破无成，非为吉兆", 三命通会; mixed only in modern writing). 华盖 and 驿马 are mixed ("华盖虽吉亦有妨", 三命通会; "常人马多奔波", 神峰通考). 羊刃, 空亡 and 魁罡 are mixed, not inauspicious ("杀无刃不显，刃无杀不威", 渊海子平; "恶煞祸聚之地，全要空亡解之", 三命通会).
- **Reader sees:** the Blossom Charmer under "Guests who help". The title promises "a helper" when the only helper arriving is 桃花, 华盖 or 驿马.
- **Touches:** 桃花 is a help card in 11 of 32 charts; the title rests on those three alone in 5 (C03 C07 C17 C27 C29). Sweep: 1,088 and 380.
- **Already ruled in part:** two groups (P4, S1) and the mixed frames (H1–H10: "mixed stars carry the price inside the gift"). The auditor brief calls 桃花 "classically mixed"; the research file says inauspicious.
- **Ruling question:** only the title wording is open.
  - A. Keep. The gift-with-price framing covers it.
  - B. Say "a helper is on the way" only for the nine stars the table calls auspicious.

### E-05 · W13: a base branch still carries its own star through the other base

- **Stars:** 将星 and 华盖 (the two whose target can equal the base branch).
- **Code:** the own-seat skip is per base. A 戌 year is not its own 华盖 from the year base, but with a 寅午戌 day branch the day base lights the year branch all the same.
- **Table:** leaves it open ("varies by app. Decide this explicitly"). Each lookup on its own is as the table gives it: the day base finds its target on another branch.
- **Reader sees:** C06 (庚戌 乙酉 庚戌 辛巳): the Temple Poet in the Year Gate and the Day Gate. C11 (丙午 year, 戌 day): the Banner Captain in the Year Gate, on the 午 that W13 would leave dark.
- **Touches:** 6 of 32 charts (C06 C11 C14 C15 C29 C31). Sweep: 650 of 3,000.
- **Ruling question:** what does "no star on its own base" (W13) mean when two bases are read?
  - A. As built: a base does not light itself, the other base may.
  - B. A branch that is its own star for one base stays dark for both.

## Already ruled (restated, not filed)

- The yin-stem 羊刃 (乙辰 丁未 己未 辛戌 癸丑) is kept as an alternate and not shown; the page reads the five yang stems only (I1).
- 庚's 天乙 on 寅午 (the 甲戊兼牛羊 rhyme) is kept as an alternate and not shown; the page reads 甲戊庚 → 丑未 (I1).
- The season-based 天喜 (春戌 夏丑 秋辰 冬未) is not read; the page uses the branch opposite 红鸾 (I1, W8).
- The year-stem bases for 天乙 and 文昌 are behind a switch that is off; the page reads the day stem (W7).
- The 19 sourced stars, with 太极贵人 out (W8).
- No star on its own base (W13); the nuance is E-05.
- 天德 and 月德 count on the day stem (S5).

## Open engine question: year stars and 立春 (restated, not fixed)

`resolveStars` builds each year's pillar from the year number: stem `(y - 4) % 10`, branch `(y - 4) % 12`, for `y` from `nowYear` to `nowYear + 4`. The 流年 with that pillar starts at 立春, not on 1 January.

- **In the app** no `year` option is passed, so `nowYear` comes from `periodOf('year', today).baziYear` and turns at 立春. The pillar under each label is the right one for the 立春 year of that number. What the reader sees:
  - From 1 January to the day before 立春, the list still starts with last year's number. On 15 January 2027 the rows run from 2026 to 2030 (a year with no guest has no row), and the Advisor lock line names the first and last of them. The guests under "2026" are the ones in force.
  - A row's number is a calendar year, and its guests hold from 立春 of that year to the eve of the next. By the app's own `periodOf`: "2027" runs 4 February 2027 to 3 February 2028, "2028" runs 4 February 2028 to 2 February 2029. For about 34 days at the start of each calendar year the guests under that year's number are not yet in force. The texts say "That year" and the page gives no dates.
- **In the QA sweep and the audit pages** `year: 2026` is passed, so the rows are 2026 to 2030 whatever the date. With today at 2026-11-30 no row is off. A caller that passes the calendar year on a date between 1 January and 立春 would show the next 流年's guests as the first row up to 34 days early.

The question for the owner: label the rows by calendar year as now, or show the span ("from February 2027"), or keep the calendar label and switch the pillar by date.

## Engine observations (not content findings)

1. **Year pillar before 立春.** Correct in all 8 such charts: C05, C08, C09, C10, C11, C12, C14 and C31 take the previous year's pillar. C09 (4 February 1984 12:00, before 立春 at about 23h) is 癸亥; C13 (4 February 1990 12:00, after 立春 at about 10h) is 庚午. Natal year-branch stars are right.
2. **The same guest twice.** Never as a card (0 of 3,032). In "Guests on their way" a guest can sit under both decades: 4 of 32 charts (C05 C06 C26 C30), 136 of 3,000. All four cases here are the Empty Seat. The two void branches are neighbours and so are two decades in a row, so this pairing recurs. A guest can also sit under a decade and under a year in the same list (C01: the Noble Helper with the decade 丁丑 and again in 2027).
3. **The Empty Seat note more than once on a card.** Possible: once per gate reading. None of the 32 charts has it; the sweep has 107 cards. Example: 己卯 丁卯 丁未 丙午, void 寅卯, 将星 in the Year and Month Gates, both on 卯, the same note twice on one card. Each note is correct by the table.
4. **No note for a Virtue on the stem.** 天德 or 月德 matched on a stem gets no note when that pillar's branch is void (C02 C23 C24 C29). This follows the rule (the star is on the stem).
5. **No note on arriving guests.** A guest that arrives on a void decade branch carries no note (563 of 3,000 charts). When the Empty Seat is not natal it is listed beside that guest (C06, decade 己卯: the Empty Seat and the Blossom Charmer); when it is natal, nothing marks the branch as void. S4 rules the note for natal cards only.
6. **Natal guests and the arriving lists.** A star natal in any gate is dropped from both lists. No natal guest was ever listed as arriving (0 of 3,032). The page does not tell the reader this: E-03.
7. **Title count.** "N guests sit in your chart" equals the number of cards in every chart (32 and 3,000). The count includes the Empty Seat and the Thunder Champion, and a guest in two gates counts once.
8. **"A helper is on the way."** It looks only at the two decades, not the five years. It also fires for a guest of the current decade, which may have begun years ago (C03: the decade 壬寅 began in 2019).
9. **Nothing else** on the pages lacks support in the tables: every card, gate and note in the 32 charts is derivable from the printed pillars.

## The chart check

### Hand derivation, 25 charts

Derived by hand from the printed pillars and the tables, with the owner's rules (W13, S5, hour not read when unknown), then compared with `starsOf`. Y, M, D, H are the Year, Month, Day and Hour Gates. The hand lists are in `hand-check.json`. 25 of 25 agree.

| chart | birth | pillars (year month day hour) | hand derivation from the tables | engine `starsOf` | match |
|---|---|---|---|---|---|
| C01 | 1995-04-29 18h | 乙亥 庚辰 庚寅 乙酉 | 文昌@Y 红鸾@M 羊刃@H 劫煞@Y 亡神@D 孤辰@D | 文昌@Y 红鸾@M 羊刃@H 劫煞@Y 亡神@D 孤辰@D | yes |
| C02 | 1990-09-17 05h | 庚午 乙酉 乙酉 己卯 | 文昌@Y 月德@Y 禄@H 将星@M 红鸾@MD 天喜@H 桃花@YH 空亡@Y | 文昌@Y 月德@Y 禄@H 将星@M 红鸾@MD 天喜@H 桃花@YH 空亡@Y | yes |
| C03 | 1992-05-25 12h (hour unknown) | 壬申 乙巳 辛丑 甲午 (hour not read) | 天德@D 天喜@D 劫煞@M 亡神@Y 空亡@M | 天德@D 天喜@D 劫煞@M 亡神@Y 空亡@M | yes |
| C04 | 1985-04-29 10h | 乙丑 庚辰 戊戌 丁巳 | 天乙@Y 禄@H 亡神@H 寡宿@D 魁罡@D 空亡@MH | 天乙@Y 禄@H 亡神@H 寡宿@D 魁罡@D 空亡@MH | yes |
| C05 | 1992-01-05 10h | 辛未 庚子 庚辰 辛巳 | 天乙@Y 天德@H 将星@M 驿马@H 桃花@M 劫煞@H 寡宿@D 魁罡@D | 天乙@Y 天德@H 将星@M 驿马@H 桃花@M 劫煞@H 寡宿@D 魁罡@D | yes |
| C06 | 1970-09-27 10h | 庚戌 乙酉 庚戌 辛巳 | 月德@YD 金舆@YD 红鸾@H 华盖@YD 羊刃@M 亡神@H 魁罡@D | 月德@YD 金舆@YD 红鸾@H 华盖@YD 羊刃@M 亡神@H 魁罡@D | yes |
| C07 | 1995-08-29 10h | 乙亥 甲申 壬辰 乙巳 | 天乙@H 月德@D 禄@Y 红鸾@D 驿马@H 劫煞@MH 亡神@Y 魁罡@D | 天乙@H 月德@D 禄@Y 红鸾@D 驿马@H 劫煞@MH 亡神@Y 魁罡@D | yes |
| C08 | 1990-02-03 12h | 己巳 丁丑 己亥 庚午 | 天德@H 月德@H 禄@H 华盖@M 驿马@YD 桃花@H 空亡@Y | 天德@H 月德@H 禄@H 华盖@M 驿马@YD 桃花@H 空亡@Y | yes |
| C09 | 1984-02-04 12h | 癸亥 乙丑 戊辰 戊午 | 天乙@M 红鸾@D 羊刃@H 亡神@Y 空亡@Y | 天乙@M 红鸾@D 羊刃@H 亡神@Y 空亡@Y | yes |
| C10 | 2000-01-01 08h | 己卯 丙子 戊午 丙辰 | 红鸾@M 天喜@D 桃花@YM 羊刃@D 空亡@M | 红鸾@M 天喜@D 桃花@YM 羊刃@D 空亡@M | yes |
| C11 | 1967-02-03 15h (hour unknown) | 丙午 辛丑 戊戌 庚申 (hour not read) | 天乙@M 将星@Y 华盖@D 羊刃@Y 魁罡@D | 天乙@M 将星@Y 华盖@D 羊刃@Y 魁罡@D | yes |
| C12 | 1998-02-02 20h | 丁丑 癸丑 庚辰 丙戌 | 天乙@YM 天德@D 月德@D 金舆@H 华盖@M 寡宿@H 魁罡@D | 天乙@YM 天德@D 月德@D 金舆@H 华盖@M 寡宿@H 魁罡@D | yes |
| C13 | 1990-02-04 12h | 庚午 戊寅 庚子 壬午 | 将星@H 驿马@M | 将星@H 驿马@M | yes |
| C14 | 1995-01-19 09h | 甲戌 丁丑 庚戌 辛巳 | 天乙@M 天德@D 月德@D 金舆@YD 红鸾@H 华盖@YD 亡神@H 魁罡@D | 天乙@M 天德@D 月德@D 金舆@YD 红鸾@H 华盖@YD 亡神@H 魁罡@D | yes |
| C15 | 1976-07-15 03h | 丙辰 乙未 戊辰 甲寅 | 天乙@M 天德@H 月德@H 金舆@M 华盖@YD 驿马@H | 天乙@M 天德@H 月德@H 金舆@M 华盖@YD 驿马@H | yes |
| C16 | 1988-11-08 14h | 戊辰 癸亥 丁卯 丁未 | 天乙@M 红鸾@M 华盖@H 亡神@M 空亡@M | 天乙@M 红鸾@M 华盖@H 亡神@M 空亡@M | yes |
| C18 | 1961-06-10 22h | 辛丑 甲午 甲戌 乙亥 | 天乙@Y 天德@H 将星@M 驿马@H 桃花@M 劫煞@H 寡宿@D | 天乙@Y 天德@H 将星@M 驿马@H 桃花@M 劫煞@H 寡宿@D | yes |
| C19 | 1979-12-25 16h | 己未 丙子 丙寅 丙申 | 文昌@H 金舆@Y 红鸾@H 天喜@D 驿马@H 桃花@M 劫煞@H 亡神@D 孤辰@H | 文昌@H 金舆@Y 红鸾@H 天喜@D 驿马@H 桃花@M 劫煞@H 亡神@D 孤辰@H | yes |
| C20 | 2008-10-02 11h | 戊子 辛酉 乙亥 壬午 | 天乙@Y 文昌@H 天喜@M 桃花@YM 亡神@D 空亡@M | 天乙@Y 文昌@H 天喜@M 桃花@YM 亡神@D 空亡@M | yes |
| C21 | 1954-05-05 06h | 甲午 戊辰 辛酉 辛卯 | 天乙@Y 禄@D 红鸾@D 天喜@H 桃花@YH 寡宿@M | 天乙@Y 禄@D 红鸾@D 天喜@H 桃花@YH 寡宿@M | yes |
| C23 | 1982-08-18 19h | 壬戌 戊申 癸酉 壬戌 | 天德@D 月德@YH 华盖@H 驿马@M 亡神@M 空亡@YH | 天德@D 月德@YH 华盖@H 驿马@M 亡神@M 空亡@YH | yes |
| C26 | 1947-03-09 17h | 丁亥 癸卯 丁亥 己酉 | 天乙@YDH 文昌@H 将星@M | 天乙@YDH 文昌@H 将星@M | yes |
| C27 | 1993-12-12 23h | 癸酉 甲子 戊辰 壬子 | 月德@H 将星@MH 天喜@MH 桃花@Y | 月德@H 将星@MH 天喜@MH 桃花@Y | yes |
| C28 | 2005-07-07 00h | 乙酉 壬午 壬辰 庚子 | 将星@H 红鸾@M 天喜@H 桃花@YM 羊刃@H 魁罡@D 空亡@M | 将星@H 红鸾@M 天喜@H 桃花@YM 羊刃@H 魁罡@D 空亡@M | yes |
| C30 | 1972-10-30 04h | 壬子 庚戌 甲午 丙寅 | 天德@H 月德@H 禄@H 华盖@M 驿马@H 孤辰@H 寡宿@M | 天德@H 月德@H 禄@H 华盖@M 驿马@H 孤辰@H 寡宿@M | yes |

### All 32 charts

Coverage: all ten day stems, all twelve year branches, all twelve month branches, the four 魁罡 days (each twice), 8 births between 1 January and 立春, 6 with the hour unknown, 2 readers under sixteen. Decade guests are written guest@decade.

| chart | birth | pillars | engine = table (natal) | title · cards | Empty Seat notes | decade guests shown | arriving lists = table |
|---|---|---|---|---|---|---|---|
| C01 | 1995-04-29 18h | 乙亥 庚辰 庚寅 乙酉 | yes | Six · 6 | — | 天乙@丁丑 桃花@丙子 | yes |
| C02 | 1990-09-17 05h | 庚午 乙酉 乙酉 己卯 | yes | Eight · 8 | taohua@year, wenchang@year | 天乙@戊子 华盖@己丑 | yes |
| C03 | 1992-05-25 12h · hour unknown | 壬申 乙巳 辛丑 甲午 | yes | Five · 5 | jiesha@month | 驿马@壬寅 华盖@辛丑 | NO (E-02) |
| C04 | 1985-04-29 10h | 乙丑 庚辰 戊戌 丁巳 | yes | Six · 6 | lu@hour, wangshen@hour | 文昌@甲申 天喜@甲申 驿马@甲申 将星@乙酉 | yes |
| C05 | 1992-01-05 10h · before 立春 1992-02-04 about 21h | 辛未 庚子 庚辰 辛巳 | yes | Eight · 8 | — | 空亡@丁酉 羊刃@丁酉 空亡@丙申 禄@丙申 红鸾@丙申 孤辰@丙申 | yes |
| C06 | 1970-09-27 10h | 庚戌 乙酉 庚戌 辛巳 | yes | Seven · 7 | — | 空亡@己卯 桃花@己卯 空亡@戊寅 天德@戊寅 | yes |
| C07 | 1995-08-29 10h | 乙亥 甲申 壬辰 乙巳 | yes | Eight · 8 | — | 华盖@庚辰 | yes |
| C08 | 1990-02-03 12h · before 立春 1990-02-04 about 10h | 己巳 丁丑 己亥 庚午 | yes | Seven · 7 | yima@year | — | yes |
| C09 | 1984-02-04 12h · before 立春 1984-02-04 about 23h | 癸亥 乙丑 戊辰 戊午 | yes | Five · 5 | wangshen@year | 桃花@辛酉 文昌@庚申 天德@庚申 月德@庚申 劫煞@庚申 | yes |
| C10 | 2000-01-01 08h · before 立春 2000-02-04 about 20h | 己卯 丙子 戊午 丙辰 | yes | Five · 5 | hongluan@month, taohua@month | 将星@己卯 | yes |
| C11 | 1967-02-03 15h · hour unknown · before 立春 1967-02-04 about 20h | 丙午 辛丑 戊戌 庚申 | yes | Five · 5 | — | 金舆@丁未 | NO (E-02) |
| C12 | 1998-02-02 20h · before 立春 1998-02-04 about 8h | 丁丑 癸丑 庚辰 丙戌 | yes | Seven · 7 | — | 劫煞@丁巳 | yes |
| C13 | 1990-02-04 12h · after 立春 1990-02-04 about 10h | 庚午 戊寅 庚子 壬午 | yes | Two · 2 | — | 空亡@辛巳 劫煞@辛巳 亡神@辛巳 | yes |
| C14 | 1995-01-19 09h · before 立春 1995-02-04 about 15h | 甲戌 丁丑 庚戌 辛巳 | yes | Eight · 8 | — | 羊刃@癸酉 | yes |
| C15 | 1976-07-15 03h | 丙辰 乙未 戊辰 甲寅 | yes | Six · 6 | — | 寡宿@己丑 | yes |
| C16 | 1988-11-08 14h | 戊辰 癸亥 丁卯 丁未 | yes | Five · 5 | hongluan@month, tianyi@month, wangshen@month | 驿马@丙寅 将星@丁卯 | yes |
| C17 | 2003-03-21 07h · hour unknown | 癸未 乙卯 癸巳 丙辰 | yes | Five · 5 | — | 桃花@戊午 | yes |
| C18 | 1961-06-10 22h | 辛丑 甲午 甲戌 乙亥 | yes | Seven · 7 | — | 月德@丙戌 华盖@丙戌 | yes |
| C19 | 1979-12-25 16h | 己未 丙子 丙寅 丙申 | yes | Nine · 9 | — | 天德@辛巳 禄@辛巳 月德@壬午 将星@壬午 羊刃@壬午 | yes |
| C20 | 2008-10-02 11h | 戊子 辛酉 乙亥 壬午 | yes | Six · 6 | taohua@month, tianxi@month | 将星@甲子 | yes |
| C21 | 1954-05-05 06h | 甲午 戊辰 辛酉 辛卯 | yes | Six · 6 | — | 将星@辛酉 驿马@庚申 亡神@庚申 孤辰@庚申 | yes |
| C22 | 1999-06-30 01h · hour unknown | 己卯 庚午 癸丑 癸丑 | yes | Six · 6 | tianyi@year, wenchang@year | 将星@丁卯 | NO (E-02) |
| C23 | 1982-08-18 19h | 壬戌 戊申 癸酉 壬戌 | yes | Six · 6 | huagai@hour | 天乙@癸卯 文昌@癸卯 桃花@癸卯 金舆@壬寅 劫煞@壬寅 | yes |
| C24 | 2012-04-12 09h | 壬辰 甲辰 癸卯 丁巳 | yes | Ten · 10 | guchen@hour, huagai@month, jiesha@hour, tianxi@hour, tianyi@hour, yima@hour | — | yes |
| C25 | 2019-09-09 13h | 己亥 癸酉 己酉 辛未 | yes | Four · 4 | — | 天喜@甲戌 寡宿@甲戌 | yes |
| C26 | 1947-03-09 17h | 丁亥 癸卯 丁亥 己酉 | yes | Three · 3 | — | 空亡@乙未 华盖@乙未 空亡@甲午 月德@甲午 禄@甲午 | yes |
| C27 | 1993-12-12 23h | 癸酉 甲子 戊辰 壬子 | yes | Four · 4 | — | 华盖@戊辰 | yes |
| C28 | 2005-07-07 00h | 乙酉 壬午 壬辰 庚子 | yes | Seven · 7 | hongluan@month, taohua@month | 华盖@庚辰 天乙@己卯 | yes |
| C29 | 1986-03-03 21h · hour unknown | 丙寅 庚寅 丙午 己亥 | yes | Four · 4 | — | 华盖@丙戌 | NO (E-02) |
| C30 | 1972-10-30 04h | 壬子 庚戌 甲午 丙寅 | yes | Seven · 7 | — | 空亡@丙辰 金舆@丙辰 空亡@丁巳 文昌@丁巳 劫煞@丁巳 亡神@丁巳 | yes |
| C31 | 2006-01-20 14h · before 立春 2006-02-04 about 7h | 乙酉 己丑 己酉 辛未 | yes | Four · 4 | — | 空亡@辛卯 | yes |
| C32 | 1964-11-22 08h · hour unknown | 甲辰 乙亥 乙亥 庚辰 | yes | Four · 4 | — | 金舆@辛巳 天喜@辛巳 驿马@辛巳 劫煞@辛巳 孤辰@辛巳 文昌@壬午 | NO (E-02) |

## Files in this folder

- `DERIVATION.md`: this report.
- `derive.mjs`: the script (`node derive.mjs`). Sections A and B compare the tables cell by cell, C prints the 32 charts, D the tallies, E the hand check, F the 3,000 sweep.
- `derive-output.txt`: the full printout, including every year row for every chart.
- `hand-check.json`: my hand derivation. `chart-table.md`, `all-charts.md`, `derive-result.json`: generated tables and data.
