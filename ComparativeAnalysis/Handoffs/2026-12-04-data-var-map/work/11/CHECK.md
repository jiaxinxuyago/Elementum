# Check of B15 (the rules for the BaZi reader) and F10 (the dead content brief)

Checker 11, 2026-12-04. Code read at `/home/user/elementum` (commit ddb0e8f, same code as origin/main bb809f9). Everything that writes ran on my own copy (`wtB`, removed at the end). My scripts are in `work/11/scripts/`.

## Verdicts

B15_RULES_FOR_THE_BAZI_READER.md: FAIL (one must fix, in S2. The twelve measure rules, the ring, the worked examples and Q14 all hold)

F10_RETIRE_DEAD_CONTENT_BRIEF.md with F10_dead_units.json: FAIL (one must fix: the 18 units of step 4 can be reached. The other 310 units, the totals and the steps all hold)

Both fixes are small. Neither document needs a rewrite.

---

## Document 1: B15

### What holds

- Measures 1 to 12 and the ring. I wrote the rules again from the document's own sentences (S3 to S9, the twelve measures, the ring) and ran them beside the engine (`scripts/indep.mjs`). 50,000 days of 2,500 charts (one in ten with no hour): Mood, Stamina, Intimacy and Instinct vs Intellect agree on every day. Drive agrees on every day once the lift is rounded as the code rounds it (note N4). 39,985 pairs: all seven measures and the ring number agree on every pair.
- Every weight, threshold, level cut and sign I read against `dayMetrics.js` and `compatMetrics.js` line by line is as the document says. So are the tables of S6, S7 and S8, the ten god tables, and the thirty values of the Stamina table.
- Worked examples (`scripts/ex.mjs`, both charts, 2026-12-04). Every number is as printed: pillars, points, shares, grow and release, 空亡, the day 壬子, 死, lift 1.0, the three ties, the three stars. Drive -0.2 level 3, Mood 2.0 level 5, Stamina 0.55 level 4, Intimacy 1.3 level 4, Instinct vs Intellect 0.26 place 3. Pair: 3, 2, 1, 3, 2, place 3, place 3, ring 62, supply 37 and 39, gaps 28, 30 and 29, fuel 56 and 27. The result does not change with gender. No number differs.
- Spread (`scripts/spread.mjs`, 72,000 days of 3,000 charts and 29,989 pairs). All twelve reproduce within 2.5 points. Three in full: Trust 9.2, 9.4, 47.9, 17.1, 16.3 against 9, 9, 48, 17, 16. Stamina 13.7, 23.9, 34.0, 18.7, 9.6 against 14, 24, 34, 19, 9. Comfort 9.5, 29.9, 17.0, 35.8, 7.8 against 10, 29, 16, 37, 8.
- Q14. Rule one is `decadePole` as stated (`domainsResolve.js:77` to 82). Rule two is the `pole` of `almanac/index.js:225` with the sign of line 111 as stated. `chaptersResolve.js:55` reads a sign of 0 with the grow side, as said. Chart B is Balanced with Fire at 3 percent, as said.
- Every line number of the appendix is right.
- Words: no em dash, no semicolon, no italic, none of fate, destiny, lucky, fortune, verdict.

### Must fix

M1. S2 leaves out the season factor on the hidden stems.
- Where: S2, the sentences "A stem counts its weight times 1.30 ... and times a season factor" and "A branch's weight is split over its hidden stems".
- The code: `calculator.js:228` multiplies every hidden stem's share by the season factor of its element (`w * hw * phase[e]`), the same as for a stem (line 214). The branches hold 0.70 of all weight.
- Evidence (`scripts/s2.mjs`): read as written, with the factor on stems only, Chart A comes to Wood 39, Earth 25, Metal 23, Water 7, Fire 6. The document prints Wood 33, Earth 33 (the code's numbers). Chart B comes to Earth 27, Wood 27, Water 13 against the printed 33, 24, 10. A reader who works the shares by hand cannot get the document's own figures, and judges a rule the code does not hold. S2 feeds S3, S4, S5 and measures 8 to 12.
- Fix: one clause. "Each hidden stem's part is also multiplied by the season factor of its element."

### Should fix

S1. S1 calls the birth time 真太阳时. The code uses clock time plus 4 minutes a degree of longitude and nothing else (`calculator.js:594`). No 均时差. A classical reader calls that 平太阳时. Name it as it is, or ask.

S2. S1 does not say when a day begins. For the birth chart 23:00 onward belongs to the next day and 子时 is not split (`calculator.js:590`, 599). For the day being measured the day turns at midnight on the clock (`almanac/index.js:82`, `temporal.js:42`). Two rules, neither stated, neither asked. 早晚子时 is a school choice.

S3. S2 does not say how much weight a 合化 moves: 80 percent for 五合 and 六合, 55 percent for two branches of a trio, 90 percent for a full 三合 (`calculator.js:307`, 323, 338). The reader is asked which weights are arbitrary and cannot see these.

S4. S6 and the examples call two branches of a trio 三合 ("子 with 辰 (Month) 三合"). A classical reader calls that 半合, and 拱合 when the middle branch is missing. The code counts both alike at +1 (`compatMetrics.js:72`): 申辰, 亥未, 寅戌 and 巳丑 too. The app's own chart reading counts only pairs with the middle branch (`chartDepth.js:216`). Name it 半合 and 拱合, and ask whether 拱合 counts.

S5. S8 says "the Month branch", "the Year branch", "the Day stem" and does not say these are the birth chart's. A reader used to day selection takes 天德 and 月德 from the month in force. The example's "a 辰 month" is the birth month. December 2026 is a 子 month. Say "the birth Month branch" in the table.

S6. Q14 tells two treatments. The app has a third. When the sign is 0 the Almanac shows no line for the god's pair at all (`almanacResolve.js:113` to 118, owner ALM-3), and the energy line reads its own "core_even" line. Rule two's "helping" is only the mark on the three parts of life. The reader should know.

S7. Q14 rests on Chart B as its 中和 chart. B is 丙 born in 辰, 失令, Fire 3 percent, one root in the Hour. Many readers will call it 身弱 and answer "helping" for that reason, which does not settle the question for a true 中和 chart. Say so, or add a chart at 4 points (得令 alone).

### Notes

N1. S7: 戊 follows 丙 and 己 follows 丁 (火土同宫). Stated in the table, not asked. 1a asks about the yin stems only.

N2. S8: 天乙 for 庚 is 丑未. The code holds the other verse (庚辛 at 寅午) as an alternate that is off (`stars.js:30`). Not asked.

N3. S3: a stem that truly transforms into the Day Master's element or its 印 counts on the 得势 side (`calculator.js:378`). With two elements at 40 percent or more the larger one decides (`energyRoles.js:45`). Neither is said.

N4. S5: the code rounds the lift to two decimals (`almanac/index.js:139`). It matters only when a sum lands on a threshold: 83 Drive days in 50,000.

N5. Supply counts the taker's own element when the taker is Underfueled (it grows 比劫). It follows from S4. One clause under "Four terms" would save the reader the step.

N6. Spread rests on 300 charts. Who leads prints 15 and 17 for places 2 and 4. The rule is symmetric and a larger run gives 15.0 and 14.5. Lasting prints 40 and 31 where I get 38.1 and 33.5.

N7. Appendix: "All paths are under `Elementum_App/src/`", and two rows cite `tools/`, which is beside `src`.

N8. "close to" stands for a number twice (4b, 8b). 8b is 48 percent.

N9. Mildly leading: 5c ("many read it as the star of unusual study") and 1c (it gives the builders' reason). Every other question is even.

N10. A Balanced chart is rare: 158 of 3,000 charts (5 percent). Q14 could say so.

### Not done

- "S1 to S4 are already in use across the public app": not checked.
- The claim sentences ("It claims to tell"): the document itself says they are unconfirmed.
- The writer's exact sample of 300 charts is not known, so the spread was reproduced on a larger one, not repeated.

---

## Document 2: F10

### What holds

- Step 0 (`scripts/step0.mjs`): all 328 retire rows, and all 713 station rows of the list, are in their file with the stated `sha1` and word count. All 94 station files read back unchanged through `JSON.stringify(doc, null, 2) + "\n"`.
- Totals. By my own count the JSON gives 747 units, 10,248 words, 94 station files and 2 code files. A 328 / 8,620 / 30. B 382 / 1,420 / 64. C 34 / 156 / 2. D 2 / 34 / 2. E 1 / 18 / 1. The six step rows add up. `meta` agrees. Against the 741: 420 dormant and 321 unreachable, plus the four child lines (`ENERGY mind` and `order · year.even.early` and `.even.b.early`), plus the two of class D, is 747. The list equals `Reading/Database/datamap/variables.json` variable by variable (no difference on any of its 44 variables).
- Steps 0 to 7 on my copy (`scripts/retire.mjs`, `scripts/pairs.mjs`). The five tools take 31, 34, 55, 18 and 53 lines out of their modules and 3 out of `almanacCopy.js`. `pairs.js` loses 91 lines. The 8 emptied `carry_yin` are the 8 named. `export-reading-templates.mjs --check` passes. `build-template-twins.mjs` passes. `npm run check` passes, exit 0, 3 minutes 21 seconds. `npx eslint .`: 0 errors, 90 warnings, exit 0.
- Proofs. I checked every one of the 42 reason groups, not a sample only. Read in code and then run:
  - Mind and Order never read even: 201,006 charts (every third day of 1900 to 2026, twelve hours and no hour), 0 cases (`scripts/even.mjs`).
  - The decade mark never leads: 255,855 birthdays on which a decade starts, 0 leads.
  - A punish landing never comes twice in six years: all 22,464 branch sets, only a frame does (`scripts/punish.mjs`).
  - `early.b`: the first decade starts at 1 or later (`calculator.js:715`), so the second starts at 11 or later.
  - Love: no god of `RULING` rules it.
  - Year units: a repeat scores 26 at most against the 30 a lead needs. 巳申 and 寅巳 are also 刑, which outscores them on the same gate. 魁罡 is not in the list a passing pillar can bring. The two reactions and the two strengths cannot meet.
  - Dormant sets (`scripts/proofs.mjs`): Life Chapters holds all 19 year energy keys and all 24 year landings. All 37 bonds have both tense lines. Every path note of the 11 structure notes is written. The live site runs the newer rules (`liveFlags.js:60`), and no component passes the older ones.
  - Carry: the only read is `journeyData.js:619` to 628, six states. Nothing reads the poles catalyst or friction.
- The before and after run, reproduced (`scripts/run.mjs`, the writer's chart set, one chart in five: 10,200 charts). 1,610 keys drawn the same number of times, 1,177 year reads the same. I added a hash of every string on every page model (13 models, the energy page among them): all 13 the same before and after.
- Class B is rightly split. Tested on my copy: the 19 structure notes retired alone make `qa-domains-coverage.mjs` exit 1 with 5 missing keys. `run_line` set to null alone makes the export check print 3 OWED and exit 1. The chips are read by `journeyData.js:450` to 463. None of class B can go by content alone.
- Class E: both births named draw the line, written.

### Must fix

M1. The 18 units of step 4 (`tpl_stars`, `STAR <id> · reading.hour.lived`, 876 words) can be reached.
- The proof says "The Hour Gate has no end, so it is never lived". The code gives it an end: `GATE_END.hour` is 120 (`depthResolve.js:35`) and `gateTense` reads lived past it (line 79). The birth year list of the app starts at 1900 (`OnboardingSteps.jsx:42`). Nothing caps the age.
- Evidence (`scripts/edge.mjs`): a chart born in 1900, in 1902, or in 1905 before 4 December draws `reading.hour.lived`, written ("In your late forties and after, you stayed open to romance ..."). In the run over births 1900 to 1939 (8,000 charts) the only difference before and after retirement is the Stars page: all 18 keys go from written to the draft sentence, 2,320 draws. Every other page is the same.
- Why the writer's run missed it: it starts at births in 1940.
- How bad: the reader is someone who enters a birth year of 1900 to 1905 (a late grandparent, say). The window grows by one year every year. They would get the code's fallback sentence in place of the written line.
- Fix: move the 18 to class D (hold) with one question for the owner (is a reader past 120 served, or does a code session cap the age first). Class A is then 310 units, 7,744 words, 29 files. Section 6 changes with it: `tpl_stars · STAR · reading` keeps its 18, the count of variables going to 0 is 30, and the row `in_candidates` gains 34, not 52.

### Should fix

S1. The 51,000 chart run proves less than section 2 lets a reader think.
- It does not see the 137 ELEMENT_PAIR lines at all. They are not keyed units. Test: I dropped the 25 `thin` carry lines (lines readers do see) and the key counts did not move. Only my hash of the page strings did (`scripts/run.mjs` with a drop).
- It does see a wrongly retired keyed unit, if a chart of the run reaches it. Test: with the Life Chapters copy of `ENERGY action · year.heavy` dropped, the key went from written to draft 780 times in 2,040 charts.
- It misses what its charts do not reach: births before 1940 (M1) and rare charts (class E itself: 10 in 413,101).
- Say in section 7 that the proof of step 6 rests on the code search alone, and that the run covers births 1940 to 2024.

S2. Step 7 does not say that `build-template-twins.mjs` rewrites 98 more files (30 under `by_axis/md`, 34 under `by_variable/json`, 34 under `by_variable/md`). Rule 2 says "nothing else" and rule 4 names only files of `Elementum_App`. A session with only the brief will not know whether these belong to the change. Say they do.

S3. Step 7: `npm run check` starts with `eslint .`, which the brief says was not run. It passes (0 errors). The brief can now say so. The node steps are 29, not 28.

### Notes

N1. Section 1 says the keys were opened at 22:50 UTC. `meta.checked` says 22:30 UTC.

N2. "The worker has its own line behind each" is true for `mind.even` and `order.even`. For `mark.decade` the worker drops the second half of the headline (`workers/push/index.js:43` to 44). Never an empty line.

N3. After the work `qa-data-var-map.mjs` prints 34 variables as ahead and 2 new sets with no obsolete row. Warnings, not failures, and as section 6 says.

N4. No instruction was ambiguous enough to stop my script. I had to choose only `count` as the units left in `candidates.units`, which the table does say.

### The sample

Seeded (`scripts/sample.mjs`): one unit from each of the 30 files and 30 more, 60 in all, plus all 18 of `tpl_stars` and all 31 of `tpl_almanac` (the two smallest groups). Every key is there with its `sha1`. The proof holds for all but the 18 of `tpl_stars` (M1). The 60:

- `tpl_almanac`: `ENERGY mind · year.even`
- `tpl_chapters`: `ENERGY order · year.even.b.early`, `ENERGY mind · year.even.b.early`
- `tpl_depth`: `bond.selfpunish.month_day`, `bond.frame.year_month`, `bond.punish.year_day`, `bond.clash.month_day`, `bond.selfpunish.day_hour`, `year_bond.bind.month`
- `tpl_stars`: `STAR wenchang · reading.hour.lived` (fails, M1)
- `tpl_year`: `feel.丙午.mind.even`, `lived.feel.乙巳.order.even`, `lived.star.kuigang`, `title.star.kuigang`, `lived.react.bijie_bang.self.strong`
- ELEMENT_PAIR, 45 lines over all 25 files, `carry` and `carry_yin`, both poles, clause and remedy

### Not done

- The full 51,000: I ran one chart in five, plus 8,000 births of 1900 to 1939 and 1,200 of 2025 to 2026.
- Class B's 363 dormant units and class C's 34: the claim that their fallback cannot fire was not checked. They are left in place, so nothing is lost if it is wrong.
- Section 6, items 4 to 6 (the ground count, section 12 of `counts.md`): not recounted.
- `npm run datamap:engine` (the slow test) was not run on the copy.
