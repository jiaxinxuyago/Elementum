# Recheck of the corrections to B15 and F10

Checker 11, 2026-12-04. Only the corrections were checked, against the code as it stands (no change under `Elementum_App` or `Reading` since the first check). Everything that writes ran on my own copy, made again from origin/main and removed at the end. New scripts are in `work/11/scripts/`: `s2new.mjs`, `s2round.mjs`, `s2dup.mjs`, `chartC.mjs`, `step7.mjs`.

## Verdicts

B15_RULES_FOR_THE_BAZI_READER.md: PASS WITH NOTES (the must fix is corrected. One new should fix, in S2)

F10_RETIRE_DEAD_CONTENT_BRIEF.md with F10_dead_units.json: PASS WITH NOTES (the must fix is corrected. No must fix and no should fix left)

One error of my own in the first check: I wrote that December 2026 is a 子 month. On 4 December the month in force is still 亥 (己亥, 7 November to 6 December). The writer has it right.

---

## B15

### 1. S2 as now written

I wrote S2 again from its sentences alone (`s2new.mjs`: seat weights, root factor, the season table, the hidden stems with their season factor, the three kinds of 合化 with their conditions and 80, 55 and 90 percent, the two rounding steps) and ran it beside the engine.

- The three charts: the tenths come out as the engine's, to the digit. A: Wood 33.3, Earth 32.4, Metal 23.4, Water 5.7, Fire 5.2. B: Earth 33.4, Metal 30.0, Wood 23.5, Water 10.1, Fire 2.9. C: Earth 33.1, Wood 31.0, Metal 17.6, Water 16.7, Fire 1.7. The must fix of the first check is corrected.
- The large run: 100,000 charts, births 1900 to 2026, 8 in 100 with no hour, 21,213 of them with a 合化 that moves weight. The rule as written gives the engine's tenths on 97,295 charts. It differs on 2,705 (finding S1 below). With that one case read as the code has it, 99,910 agree, and the other 90 are a last digit of rounding.
- The second rounding step: the engine's whole percents are among the results the sentence allows on all but 6 charts in 100,000 (note N1).

### Should fix

S1 (new). S2 does not say what happens when a stem or a branch of a transforming pair stands in two pillars, and the code does not do what the sentence says.
- The sentence: "80 percent of what each of the two holds in other elements then moves".
- The code: for each of the two letters it moves the first pillar that holds that letter, counted from the Year, and no other (`calculator.js:267` to 271, used at 304, 320 and 340). That pillar is not always the one beside its partner. A second pillar with the same letter never moves. A stem that has the Day stem's letter is skipped (line 303).
- Example: 乙巳 乙酉 庚申 丙子. 乙庚 stand side by side at Month and Day, and 酉 commands Metal. By the sentence the Month 乙 (weight 0.15) moves. The code moves the Year 乙 (0.05) and leaves the Month 乙. Wood is 7.8 percent in the engine and 3.9 by the sentence.
- Worst case found: 乙未 癸未 辛亥 辛卯, a full 亥卯未. The code moves the Year 未 and leaves the Month 未 (weight 0.40). Wood is 30.8 in the engine and 73.8 with both moved.
- How often (`s2dup.mjs`): 2,705 charts in 100,000 (13 in 100 of the charts with a 合化). 1,827 differ by 5 points or more. On 250 an element crosses the 40 percent line of S3 and S4.
- I missed this in the first check. It reads as a defect of the code, not a choice. Either say it in one sentence in S2, or log the defect for a code session and tell the reader the rule is as written. As it stands the reader judges a rule the code does not hold on these charts.

### 2. The should fix findings of the first check

All seven are corrected, and each is true against the code.

| Finding | Now | Against the code |
|---|---|---|
| S1, 真太阳时 | Longitude only, 4 minutes a degree, no 均时差, named 平太阳时. Question S1d | True (`calculator.js:594`) |
| S1, the turn of the day | Birth day at 23:00, 子时 not split, Hour stem follows. Measured day at midnight on the clock. Questions S1e, S1f | True (`calculator.js:590`, 599, 663. `almanac/index.js:82`) |
| S2, the weight moved | 80, 55 and 90 percent with their conditions | True (lines 300, 307, 317, 323, 334 to 338), but for S1 above |
| S6, the names | 半合 and 拱合 in the table, the example and measure 4. Question S6d | True (`compatMetrics.js:72` counts both) |
| S8, the bases | "the birth ..." in every row, 流月 not read, the other verse of 天乙 named. Question S8d | True (`stars.js:28` to 52, 113) |
| Q14, the third treatment | Told, with Q14d | True for a day and a month (`almanacResolve.js:113` to 124). See note N2 |
| Q14, Chart B | Question B1 asks whether B is 中和. Chart C added | See 3 below |

The new questions (S1d, S1e, S1f, S6d, S8d, B1, Q14d, the new half of 1a) are fair. None leans. 1c and 5c no longer lean. The two "close to" are numbers now.

### 3. Chart C

The engine (`chartC.mjs`): 癸丑 乙丑 乙卯 辛巳 for a man born 1974-01-14 at 10:00. 得令 no, 得地 yes, 得势 yes, 3 points, Balanced. Shares Earth 33, Wood 31, Metal 17, Water 17, Fire 2. No 合化. No 六合, 冲, 刑, 害 or 自刑 among the branches in the app's own reading. It grows Metal and Water. First decade 甲子, age 3 to 12, heavy under rule one. The year 2034 甲寅 and the day 2026-12-06 甲寅: 劫财, sign 0, Career, Wealth and Social marked opened, and on the day no pair for 劫财. All as the document says.

Would a classical reader plainly call it 中和? My view: it is a fair 中和 chart and far better than Chart B, and it is not beyond dispute.
- For the body: 乙 sits on 卯, its 禄. 乙 stands on the Month stem. 癸 on the Year stem is 印 with a root in both 丑.
- Against it: the month is 丑, so 财 holds the season, twice. 辛 (七杀) shows on the Hour stem beside 日主, rooted in 丑 and in the 庚 of 巳.
- The two sides are close in weight. I expect most readers to say 中和, some 中和偏弱 (财 in season and 杀 showing), and a few 偏强 (those who take 丑 as a winter month, where Water feeds Wood).
- Two things a classical reader will see that the document does not say: 巳 and 丑 stand as 拱合 for Metal, which by the document's own S6 is a tie of +1, and 乙 and 辛 clash on the stems. And 乙 born in 丑 is cold Wood, which 穷通宝鉴 reads by 调候 (丙) before strength. None makes the chart a bad choice. One line naming the 拱合 and the 乙辛 would be candid.
- Q14a already gives the reader the way out ("If Chart C is not 中和 in your reading, say so"). That is enough.

### 4. The sentence on the public site

True. With the design switch off (`liveFlags.js`): `ENG6_LIVE` is false (line 113), so `chartContext.jsx:107` sets the older birth instant: the longitude correction against 120°E for every clock, the hour wrapped and the date left (`calculator.js:606` to 611). The 23:00 turn is the same in both forms. The exact 节 is on in both (`EXACT_TERMS`, line 54). S2, S3 and S4 have no switch. The lift and the star tables are read by the Almanac and Life Chapters, and `ALMANAC_LIVE` and `DEPTH_LIVE` are true. `branchTie` and `lifeStage` are read only by the two measure files, as said. "Reaches the public site with the next release" is a plan and cannot be checked in code.

### 5. Numbers that changed

- The spread, on 72,000 days of 3,000 charts and 59,986 pairs (`spread.mjs 3000 24 60000`): all twelve rows within 1.1 points of the document. 8b's 48 percent holds (48.0). "5 charts in 100" Balanced holds (158 of 3,000).
- Chart A's tenths and Chart C's figures: as above.
- The appendix lines added (592 to 602, 606, 642, 673, 107, 113, 30, 113 to 118 and 124): all right.
- Words: no em dash, no semicolon, no italic, no banned word.

### Notes

N1. The second rounding. In 17 charts in 100 two remainders tie for the last point. The code settles it by the last digits of its own arithmetic and holds no order for it. The document says "on a tie" for Chart A and gives no rule, which is honest. One clause would say there is none. Also the five tenths are scaled to add to 100 before they are rounded down (`buildEnergyChart.js:43`). It matters on 6 charts in 100,000.

N2. The third treatment and Q14d say "on a sign of 0 the Almanac writes no line for the god". That holds for a day and a month. For a year the Almanac writes one line for the god in each of the three parts of life whatever the sign (`almanacResolve.js:107` to 110). The Chart C sentence says "on the day", which is right. Add "for a day or a month" to the first sentence and to Q14d.

N3. S2 does not list the element each 合 turns to. The code takes 午未 and 子丑 to Earth (`calculator.js:287` to 289). 午未 is a school choice.

### Not done

The twelve measure rules, S3 to S9 and the worked examples were not run again. Nothing in them changed but names.

---

## F10

### 1. The 18 Hour Gate lines on hold

The JSON, its `meta` and every table of the brief agree with each other and with my own count.

- Rows: retire 310 units, 7,744 words, 29 files. Hold 20 units, 910 words, 3 files. With code 382 / 1,420 / 64. Code only 34 / 156 / 2. Keep 1 / 18 / 1. All 747 / 10,248 / 94 station files and 2 code files.
- The five steps add to 310 and 7,744. `by_group`, `totals`, `by_file_to_retire` (92 files, none of them `tpl_stars`) and `map_step` (33 variables, 310 lines) all agree with the rows.
- The 18 rows read `hold`, `reachable`, with the true proof. The count against the 741 still holds: 741 plus 4 plus 2.
- Step 0 on the corrected list: all 310 rows and all 713 station rows are there with their `sha1`.

### 2. Steps 0 to 8, as written

Done on my copy by script (`retire.mjs`, `pairs.mjs`, `step7.mjs`). Every number of the brief came out.

- Steps 1 to 5: 29 files, 310 rows, 91 lines out of `pairs.js`, the 8 emptied `carry_yin`.
- Step 6: all five commands exit 0. The recount then names 33 variables as ahead.
- Step 7: 29 variables edited from `meta.map_step` (28 lose the key at 0, `STRUCTURE · status` goes to 19, 25 have `station_units`, every one had `notes`). The four commands again: all exit 0. The recount names the 4 variables left and 9 sets, 7 of them old.
- The four left alone: I made the plain edit on each in turn. The map tool exits 1 on each, with the reason the brief gives ("dormant and written 0 of 17", "a sign written is not whole"). The instruction to leave them is right.
- Step 8: `npm run check` exits 0. eslint 0 errors and 90 warnings, then the 29 node steps.
- 137 files differ from the start: 29 station files, 5 content modules, the push copy, 95 twins (29, 33, 33) and 7 outputs of the map. As the brief says.

Clear to a session that has only the brief: yes. I had to guess nothing.

### 3. The widened run and section 7

Fair. I ran one chart in five of the same set (15,240 charts, births 1900 to 2026) before and after: the same 1,642 keys the same number of times, the same 1,177 year reads, the same hash on all 13 page models. The 18 held star lines are drawn 1,343 times, written, on both sides. Section 7 now says what the run cannot see (a chart it does not hold, another day as today, the 137 pair lines) and that step 5 rests on the code search.

### Notes

N1. The sentence of step 7 reads "1 lines retired" for the six variables that lose one line. Harmless.

N2. The rows of the list still cite the first run in their proofs ("0 draws in 51,000 charts (births 1940 to 2024)"), 164 times. Each is true as a statement of that run. The brief and `meta` name the wider one.

N3. Section 7 could add one more thing the run cannot see: each chart reads the Almanac on one day only, so a lead that falls on a birthday (the decade mark) is almost never drawn. The rule in code covers it, and my run of 255,855 such birthdays in the first check found none.

N4. Step 7 lists `variables.json` among the files "the map tool writes". It is edited by hand, as rule 4 says.

### Not done

- The full 76,200 charts: one in five was run.
- The warning of step 6 (a twin run after a failed map run leaves the views gone) was not tried.
