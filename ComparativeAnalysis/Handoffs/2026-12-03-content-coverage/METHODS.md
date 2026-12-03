# The methods behind every measure (MM1, MM2)

Date 2026-12-03. Read-only audit. Companion to `COVERAGE.md`. Marks as there: [M4] is `spread.mjs` over 600 seeded charts, 3,600 days and 1,796 pairs. [M5] is `measure-lines.mjs`. Rules are read from the code named in each block.

## 1. The answer on one screen

**The owner's rule.** The app computes every measure in code at reading time and looks its words up. No model reads a measure.

**Does the app follow it today? Yes for computing. No for the database.**
- No measure and no reading line calls a model. The only model call in `src` is the Mentor chat (`components/dashboard/AIConsultantScreen.jsx`, line 174, `${LLM_URL}/chat`). The other `fetch` calls are the city lookup, the font embed, the push worker and analytics. No file under `src/engine`, `src/components/reading` or `src/components/dashboard/almanac` makes a network call.
- 18 measure families are computed. 13 are ruled. 5 are drafts or unruled: the function measures, the day measures, the pair measures, the pair's ring number, the domain measures. Those 5 hold 31 of the measures a reader sees.
- 1 family of 18 keeps its parameters in the station (the function measures' scale). The transcription check does not compare that scale. The other 17 are hard-coded.
- 5 families have no test: period keywords, day measures, pair measures, the ring number, domain measures.
- No BaZi reader has checked the day or pair rules. Their file headers say so.
- 1 defect makes a bar wrong today (D1). 2 measures are lopsided (D2, D3).

**What it takes.** One methods package: document, move the parameters into one station axis, test, fix D1. One session, $108.86 on the measured comparator [A6]. One dependency the owner arranges: a BaZi reader's check of the day and pair rules.

## 2. The measures

Each block: what it answers, what it reads, the rule with its numbers, what it returns, where the code is, where its numbers live, which document describes it, status, reader's check, test, and the measured share on each level.

### 2.1 Element shares
- Answers: how much of the chart is each of the five elements.
- Reads: the four pillars. The Day stem is not counted. An unknown hour adds nothing.
- Rule: each seat has a weight: Year stem 0.05, Year branch 0.05, Month stem 0.15, Month branch 0.40, Day branch 0.20, Hour stem 0.10, Hour branch 0.05. A stem scores weight times root (1.30 rooted in its own pillar's branch, 1.15 rooted elsewhere, 0.85 no root) times season (a table of 12 month branches by 5 elements, 0.6 to 1.3). A branch's weight is split over its hidden stems (寅: 甲 0.6, 丙 0.3, 戊 0.1 and so on) times season. Bonds then move score between elements. The five scores become whole percents that sum to 100, largest remainder first.
- Returns: five percents.
- Code: `engine/calculator.js` `computeElementComposition`, `applyBondModifiers`. `engine/buildEnergyChart.js` `roundTo100`.
- Numbers live: hard-coded (`POS_WEIGHTS`, `SEASONAL_PHASE`, `HIDDEN_STEMS`, `getRootMod`).
- Document: the file header, `Design/Documents/HANDOFF_PART1.md` section 3. Not restated here number by number: the bond rules, `calculator.js` lines 241 to 349.
- Status: ruled, live. Reader's check: the cross-site protocol of DEV_04. Test: `qa-engine-regression.mjs` tier B.

### 2.2 Amount band
- Answers: how much of one energy the chart holds, in a word.
- Rule: share at or under 0.5 is absent. At or under 10 is thin. 40 or more is dominant. 20 or more is abundant. Otherwise present.
- Code: `engine/energyRoles.js` `volumeOf`. Numbers hard-coded (`VOLUME`). Document: REA_02 section 5h. Status: ruled R2, 2026-09-16. Test: tier B.
- Spread over 3,000 energy rows [M4]: absent 7.5%, thin 32.6%, present 23.1%, abundant 20.2%, dominant 16.6%.

### 2.3 The Day Master's strength
- Answers: how well the chart supports the Day Master.
- Rule: three tests. Season, 4 points: the month branch's main element is the Day Master's element or feeds it. Root, 2 points: a branch hides the Day Master's element and no heavier seat clashes it (seat weights Year 0.05, Month 0.40, Day 0.20, Hour 0.05). Allies, 1 point: among the Year, Month and Hour stems, those of the same or the feeding element outnumber the rest. Score 7 is extremely strong. 6 or 5 strong. 4 or 3 moderate. 2 or 1 weak. 0 extremely weak.
- Code: `engine/calculator.js` `computeDMStrength`. Hard-coded. Document: the Codex panel text in the station (`tpl_codex_tests`). Status: ruled 2026-10-20, E2 on 2026-10-22. Test: tier B.
- Spread over 600 charts [M4]. Score 0: 8.2%. 1: 3.8%. 2: 28.7%. 3: 19.7%. 4: 1.8%. 5: 1.3%. 6: 23.3%. 7: 13.2%. Season passes on 39.7%, root on 84.8%, allies on 38.0%.

### 2.4 The condition
- Answers: is the chart Overfueled, Balanced or Underfueled.
- Rule: strong classes read Overfueled. Weak classes read Underfueled. Moderate reads Balanced unless another energy holds 40% or more: a feeding or same element then reads Overfueled, any other Underfueled.
- Code: `engine/energyRoles.js` `resolveBand`. Hard-coded. Status: ruled R5, 2026-09-16 and 09-17. Test: `qa-selection-fixtures.mjs` B11.
- Spread [M4]: Overfueled 40.3%, Balanced 6.2%, Underfueled 53.5%.

### 2.5 Grow or release
- Answers: which energies the chart wants more of and which less.
- Rule: Overfueled grows what the Day Master feeds, controls and is controlled by, and releases its own and its feeding element. Underfueled is the reverse. Balanced grows the two elements of a fixed table (`CATALYST_MAP`). Any other energy at 40% or more is released whatever the condition.
- Code: `engine/energyRoles.js` `classifyEnergyRoles`. Hard-coded. Status: ruled R1. The Balanced default carries a code comment that the owner's sign-off is pending. Test: tier B.
- Spread over 3,000 rows [M4]: to release 49.1%, to grow 47.2%, neither 3.6%. The 40% rule flips 399 rows, 13.3%.

### 2.6 The function measures (15)
- Answers: for each function, how strong each of its two characters is, and where its style sits between two ends.
- Reads: the energy's share, its two gods' shares, its amount band, the condition.
- Rule: a trait bar takes the god's share of the chart (energy share times the god's share of the energy, over 100). 0 is level 1. Up to 6 is level 2. Up to 14 is 3. Up to 24 is 4. Above is 5. A style bar takes the amount band: absent 1, thin 2, present 3, abundant 4, dominant 5. For the core element it takes the condition: Underfueled 2, Balanced 3, Overfueled 4, Overfueled in excess 5. Bands: low is 1 and 2, mid is 3, high is 4 and 5.
- Code: `engine/functionMetrics.js`. Numbers live: the station, `FUNCTION_METRICS/*.json` key `scale`, transcribed to `src/content/metrics.js`. Document: REA_19. Status: draft of 2026-10-14 by the station's own note. Reader's check: none recorded. Test: `qa-selection-fixtures.mjs` M1 checks the shape on 8 fixtures.
- Spread [M4]. Trait bars, 6,000 bars: 28.9%, 27.8%, 19.5%, 10.5%, 13.3%. Style bars of the four other energies, 2,400 bars: 7.6%, 32.7%, 23.3%, 19.8%, 16.6%. The core's Solo or Team bar, 600 charts: level 3 on 59.7%, level 5 on 40.3%, levels 1, 2 and 4 never. See D1.

### 2.7 The keywords of a day, a month, a year
- Answers: which two or three of the reader's own measure names a period brings.
- Rule: the bar name of the period stem's god, the bar name of the branch's main stem's god, then the function name of the stem's god. Repeats dropped.
- Code: `engine/functionMetrics.js` `periodKeywords`. Rule hard-coded, words from the station. Document: `METRICS_SPEC.md` section 3. Status: ruled MET, 2026-12-02. Test: none.
- Spread [M4]: a day returns 3 words on 87.3% and 2 on 12.8%. A month 3 on 93.4%. A year 3 on 100.0%.

### 2.8 The lift (weighs on you to lifts you)
- Answers: does the period carry energies the chart grows on or is weighed by.
- Rule: the period's mix is half its stem's element and half its branch, split by hidden stem weights. Each element has a sign for this reader: +1 to grow, -1 to release, +0.5 an ally, 0 otherwise. The value is the sum of sign times mix, from -1 to +1. The step is the value plus 1, times 2, rounded: 0 to 4.
- Code: `engine/almanac/index.js` `liftOf`. Hard-coded. The five words sit in `almanacResolve.js`. Document: `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/03_RULINGS.md`. Status: ruled, rounds 1 to 3. Test: `qa-almanac-golden.mjs` on the golden chart.
- Spread [M4]. Day: 16.1%, 19.2%, 29.5%, 21.0%, 14.3%. Month: 13.0%, 20.7%, 33.7%, 21.7%, 11.0%. Year: 23.8%, 22.3%, 10.6%, 26.4%, 16.9%.

### 2.9 Loudness
- Answers: how strongly a period stands out.
- Rule: every landing scores by kind: clash 60, punish 55, bind 40, harm 35, frame 30, repeat 20. Times 1.3 on the gate the reader lives in now (Year under 16, Month under 35, Day under 48, Hour after), times 1.2 on the Day gate otherwise. Plus 15 when the month hits the same gate hard. Star days score 25 to 45. The reader's own day returning scores 90, turned over 92. Markers 80 to 100. A sign that led any of the last six days scores half. The top score leads if it reaches 30. Loudness is 5 from 90, 4 from 70, 3 from 50, 2 from 35, otherwise 1.
- Code: `engine/almanac/index.js` `readPeriod`. Hard-coded (`KIND`, `STAR_DAY`, `MARK_SCORE`). Status: ruled S1 A, S2 A. Test: `qa-almanac-golden.mjs`.
- Spread [M4]. Day: 14.5%, 29.1%, 24.1%, 26.4%, 5.9%. Month: 21.7%, 22.9%, 34.1%, 21.3%, 0%. Year: 22.0%, 23.3%, 31.3%, 23.4%, 0%. Level 5 cannot be reached by a month or a year: their highest score is 60 times 1.3, which is 78.

### 2.10 The parts of life (eight areas, a level and a direction)
- Answers: which parts of life a period touches, how much, and whether it opens or tests them.
- Rule: the period stem's god adds 2 to each of its three ruled areas, signed plus when the energy is one to grow. Each landing adds to its gate's area (Year and Hour to Family, Month to Career, Day to Love): clash 3, punish 3, harm 2, bind 2, frame 1, repeat 1, signed minus for clash, punish, harm and repeat. A star day adds 1 to its area. Level 3 from weight 4, level 2 from 2, level 1 from 1. A Void day caps every area at 1. Direction: open when the signed sum is above zero, tested below, mixed at zero, quiet at level 0.
- Code: `engine/almanac/index.js` `readPeriod`. Hard-coded (`RULING`, `GATE_DOMAIN`, `KIND`). Status: ruled G3 A. Test: `qa-almanac-golden.mjs`.
- Spread [M4]. Day levels 0 to 3: 47.3%, 14.7%, 30.7%, 7.4%. Month: 47.5%, 6.7%, 36.9%, 9.0%. Year: 52.8%, 2.5%, 36.1%, 8.5%. Day directions: open 26.1%, tested 25.0%, mixed 1.6%, quiet 47.3%.

### 2.11 The day measures (5)
Shared inputs. Stage: the Day Master's life stage on the day's branch, valued 帝旺 2, 临官 1.75, 冠带 1.25, 长生 1.25, 沐浴 0.25, 养 0.25, 衰 0, 胎 -0.25, 病 -0.75, 墓 -0.75, 死 -1.5, 绝 -1.75. Tie: the day's branch against one of the reader's branches, valued 六合 +2, 三合 +1, the same branch +0.5, 冲 -2, 刑 -1, 害 -1. A raw sum becomes a level on four steps.

| Measure | Raw sum | Steps to levels 2, 3, 4, 5 |
|---|---|---|
| Drive | stage times 0.8, plus the lift times 1.0, minus 0.5 for a clash on the Day branch, minus 0.5 on a Void day | -1.5, -0.6, 0.45, 1.5 |
| Mood | Day tie times 0.6, Month tie times 0.3, Year tie times 0.15, plus the day god's value (食神 1, 正印 0.8, 正财 0.5, 正官 0.4, 偏财 0.3, 比肩 0.2, 偏印 -0.3, 劫财 -0.5, 伤官 -0.7, 七杀 -1), plus 0.5 when the day stem pairs with the Day stem, minus 0.5 when it clashes, plus 0.4 for a Noble star, plus 0.3 for a Virtue star, plus the lift times 0.4 | -1.3, -0.45, 0.45, 1.4 |
| Stamina | stage times 0.5, plus the day god's value for this condition (a table of 30), minus strain (Day clash 1.2, punish 0.8, harm 0.5, repeat 0.3, Month clash 0.4), plus 0.5 for a Virtue star, minus 0.3 on a Void day | -1.3, -0.5, 0.35, 1.1 |
| Intimacy | the Day branch's tie (bind +2, join +1, same +0.3, clash -2, punish -1, harm -1.3, repeat -0.4), plus 1.5 for a stem pair, minus 0.5 for a stem clash, plus 1 for the Peach Blossom, plus 0.8 for the Red Phoenix, plus the day god's value (正财 0.5, 正官 0.5, 偏财 0.3, 七杀 0.3, 食神 0.3, 正印 0, 偏印 -0.1, 比肩 -0.1, 伤官 -0.2, 劫财 -0.5) | -1.5, -0.3, 0.75, 1.5 |
| Instinct vs Intellect | the day god's side (measured gods +1: 正印 食神 正官 正财 比肩. Quick gods -1) times 1.0, plus the side of the branch's hidden stems times 0.8, plus the lean of the reader's own chart times 0.4, plus 0.5 for the Scholar star | level 1 at -1.2 or under, 2 at -0.4 or under, 3 under 0.4, 4 under 1.2, else 5 |

- Code: `engine/dayMetrics.js`. Every number hard-coded. Document: the file header and `METRICS_SPEC.md`. Status: names ruled AD4. Rules a draft (AD2). Reader's check: none. Test: none.
- Spread over 3,600 days [M4]. Drive: 10.4%, 24.4%, 30.7%, 23.3%, 11.1%. Mood: 8.4%, 18.9%, 28.1%, 32.3%, 12.3%. Stamina: 14.1%, 24.7%, 32.8%, 18.9%, 9.5%. Intimacy: 8.8%, 13.5%, 37.5%, 20.7%, 19.4%. Instinct vs Intellect: 21.1%, 13.7%, 29.1%, 14.6%, 21.6%. No level is dead.

### 2.12 The pair measures (7)
Shared inputs. Tie as in 2.11, between the same seat of the two charts. Supply: the percent of one chart made of the energies the other grows. Mutual: the mean of the two supplies.

| Measure | Raw sum | Steps |
|---|---|---|
| Chemistry | 3 when the Day stems pair, else 1.5 when one element checks the other. Plus 1 for opposite polarity. Plus up to 1.5 for a Peach Blossom branch found in the other. Minus 0.5 for the same sign | 0.5, 1.5, 2.5, 3.5 |
| Comfort | 1.5 same element, 2 one feeds the other, 0 one checks the other. Plus the Year tie times 0.75. Plus 0.5 for the same polarity | 0, 1, 2, 3 |
| Trust | 1.5, plus the Day tie (a join counts its value plus 1), plus 1 when the Day stems pair, plus 0.5 when mutual is 45 or more | 0.5, 1.5, 3, 4 |
| Growth | supply points (mutual 55 or more is 3, 45 is 2.5, 35 is 2, 25 is 1, 15 is 0.5), plus the Month tie times 0.75, plus 0.5 when one element feeds the other | 0.5, 1.5, 2.5, 3.5 |
| Lasting | 1.5, plus the sum of all seat ties times 0.5, plus 0.75 for each chart the pair makes more even, minus 1 for two or more clashes | 0.5, 1.5, 3, 4 |
| Who gives (thread) | what you carry for them less what they carry for you | 20 or more is You clearly, 8 or more You a little, above -8 Even, above -20 Them a little, else Them clearly |
| Who leads (thread) | 14 when your element checks theirs, -14 the other way. Plus half the gap in fuel (the share of the Day Master's element and its feeder). Plus 3 when you are yang and they are yin, -3 the other way | 15 or more is You clearly, 6 or more You a little, above -6 Even, above -15 Them a little, else Them clearly |

- Code: `engine/compatMetrics.js`. Every number hard-coded. The file was stable through this audit: the same checksum at the first and the last read, and the module loads. Document: the file header. `METRICS_SPEC.md` section 2 describes the earlier names (Ease, Teamwork, Spark, Closeness, Staying power) and has no Who leads. Status: names ruled CM3. Rules a draft. Reader's check: none. Test: none.
- Spread over 1,796 pairs [M4]. Chemistry: 17.1%, 23.3%, 28.5%, 15.5%, 15.6%. Comfort: 9.2%, 30.7%, 17.5%, 34.9%, 7.7%. Trust: 9.9%, 9.4%, 46.4%, 16.4%, 17.9%. Growth: 8.0%, 20.2%, 20.5%, 29.0%, 22.3%. Lasting: 4.1%, 7.6%, 37.5%, 33.6%, 17.1%. Who gives: 26.8%, 13.2%, 20.0%, 13.3%, 26.8%. Who leads: 23.4%, 16.0%, 24.3%, 12.9%, 23.4%. No level is dead.

### 2.13 The pair's number in the ring
- Answers: one percent for the pair.
- Rule: a table of 15 numbers by the two Day Master elements, 56 to 85. Feeding pairs 82 to 85. Same-element pairs 66 to 74. Checking pairs 56 to 78. The rest of both charts is not read.
- Code: `engine/compatibility.js` `SCORES`. Hard-coded. Document: DES_04 section 13. Status: live, not ruled. Test: none.
- Spread [M4]: 14 distinct values. 84 on 15.5% of pairs. See D4.

### 2.14 The domain measures (3)
- Weight: the number of the reader's seats that rule the domain, plus 1, capped at 5.
- This year: the level and direction of that area for the year in progress (2.10).
- How it comes: the share of the ruling seats held by energies to grow. 0.8 or more is step 1 (Easily). 0.6 is 2. 0.4 is 3. 0.2 is 4. Under is 5 (With effort). Not shown when no seat qualifies.
- Code: `components/journey/JourneyStage.jsx` `domMeasure`, inside a component, not the engine. Hard-coded. Document: `METRICS_SPEC.md` section 4. Status: draft MET, 2026-12-02. Test: none.
- Spread over 4,800 domain pages [M4]. Weight: 7.5%, 30.1%, 29.3%, 22.9%, 10.1%. This year: quiet 52.0%, open 20.7%, tested 25.1%, mixed 2.2%. How it comes: 30.2%, 1.5%, 9.4%, 2.3%, 40.5%, and not shown on 16.0%. See D3.

### 2.15 to 2.18 The figures of the Guidance readings and the year

| Measure | Code | Status | Test | Spread [M4] |
|---|---|---|---|---|
| Blueprint: elements named on top, the season's asks, characters shown | `components/reading/depthResolve.js` `resolveBlueprint`, `engine/depth/season.js` | ruled, rules v2 | `qa-depth-golden.mjs` | 1 element on 52.7%, 2 on 47.3%. Asks 1 to 5: 4.3%, 45.5%, 38.0%, 10.7%, 1.5% |
| Stars: the count | `engine/depth/stars.js`, `resolveStars` | ruled | `qa-depth-golden.mjs` | 1 to 12 stars. 5 is the most common, 20.0% |
| Life Chapters: the decade strip | `engine/calculator.js` luck pillars, `resolveChapters` | ruled | `qa-depth-golden.mjs` | 7 decades on 39.2%, 8 on 58.0%, 9 on 2.8% |
| The year's sign and hexagram | `engine/almanac/heluo.js`, `yearSign.js` | ruled YR1 A, REA_20 | `qa-heluo.mjs`, the worked examples of the 1592 text | not a level |

All four are hard-coded. Their rules are named here and not restated number by number. Restating them is part of the methods package.

## 3. Defects found

| # | What | Measured | Cause | Where |
|---|---|---|---|---|
| D1 | The core's Solo or Team bar reads 3 or 5 only | level 3 on 59.7%, level 5 on 40.3% [M4] | the screen passes the band key (`open`, `balanced`, `concentrated`). The scale table is keyed by condition name (`Underfueled`, `Balanced`, `Overfueled`). The lookup misses and falls to 3. Fixture M1 looks its expected value up with the same key, finds nothing, and skips the check | `journeyData.js` line 711, `functionMetrics.js` `styleLevel`, `qa-selection-fixtures.mjs` line 243 |
| D2 | The year's lift dips in the middle | "Even" on 10.6% of years against 29.5% of days [M4] | a year has one stem and one branch, so its mix seldom balances | by design. The owner should know |
| D3 | How it comes is close to two-valued | steps 1 and 5 carry 70.7%. Steps 2 and 4 carry 3.8% [M4] | most domains have 1 or 2 qualifying seats, so the share is 0, 0.5 or 1 | `JourneyStage.jsx` `domMeasure` |
| D4 | The ring number and the seven measures can disagree | the number reads 2 elements. The measures read both whole charts | two rules for one pair | `compatibility.js`, `compatMetrics.js` |
| D5 | The function measures' scale is not under the transcription check | the checker compares `candidates` only | `scale` sits beside `candidates` in the station file | `tools/export-reading-templates.mjs`, the last `file(...)` call |
| D6 | The domain measures are computed inside a component | no engine file, no test | built on 2026-12-02 inside the stage | `JourneyStage.jsx` |

D1 changes what a reader sees and needs the owner's go-ahead as an engine change. No file was changed by this audit.

## 4. The database question

**(a) Is each method data-driven today?**

| Family | Parameters live | To move it |
|---|---|---|
| Function measures | the station (`scale`), transcribed, not checked | add `scale` to the checker's comparison |
| The other 17 | hard-coded in the engine or a component | a station file a family, a transcription into `src/content/measures.js`, the engine reading from it, the checker comparing it |

**(b) Are the words for every level in the station?**

| Family | Level words needed | Written | Where they are today |
|---|---|---|---|
| Function measures | 75 lines, 15 ask lines | 0 lines live, 75 retired drafts. 15 ask lines live | `FUNCTION_METRICS/*.json` |
| Day measures | 30 lines, 5 ask lines | 0 | borrowed lines or nothing [M5] |
| Pair measures | 21 lines, 7 ask lines | 0 | 9 sentences built in code [M5] |
| Domain measures | 9 lines, 3 ask lines | 0 | cue words in code |
| Lift | 5 words | 0 | `almanacResolve.js` |
| Parts of life | "lean over" pairs by god, area and pole | 120 of 120 | `tpl_almanac` |
| Condition, amount band | written | written | `CONDITION` axis, `tpl_ladder` |

**(c) One station shape for every measure.** A new axis, `MEASURES`, one file a measure. The method and the words sit side by side, so one file answers "how is it computed" and "what does it say".

```json
{
  "$archetype": "function.action.ambition",
  "axis": "MEASURES",
  "family": "function",
  "label": "Ambition",
  "kind": "level",
  "ends": null,
  "status": "DRAFT 2026-10-14 (REA_19)",
  "reader_check": null,
  "method": {
    "answers": "how much you reach for the next opening",
    "inputs": ["energy share", "share of 偏财 in the energy"],
    "rule": "share = energy share x god share / 100",
    "steps": [0, 6, 14, 24],
    "bands": { "low": [1, 2], "mid": [3], "high": [4, 5] }
  },
  "candidates": {
    "ask": "how much you reach for the next opening",
    "lines": {
      "catalyst": {
        "low": "The next opening can wait, and you let it.",
        "mid": "You spot a good chance and take it when the timing is right.",
        "high": "You spot the chance before others do, and you are already moving."
      },
      "friction": {
        "low": "You chase little, and what you start you tend to finish.",
        "mid": "You start the next thing a little before this one is done.",
        "high": "You chase the next opening before this one is finished, and both pay less."
      }
    }
  }
}
```

The six lines above are the station's own retired drafts for Ambition, copied unchanged. They were never ruled.

```json
{
  "$archetype": "day.mood",
  "axis": "MEASURES",
  "family": "day",
  "label": "Mood",
  "kind": "level",
  "ends": null,
  "status": "NAME RULED AD4 . RULE DRAFT AD2",
  "reader_check": null,
  "method": {
    "answers": null,
    "inputs": ["day branch", "Day, Month, Year branches", "day stem's god", "Day stem", "stars of the day", "lift"],
    "terms": [
      { "id": "tie.day", "weight": 0.6 }, { "id": "tie.month", "weight": 0.3 }, { "id": "tie.year", "weight": 0.15 },
      { "id": "god", "table": { "食神": 1, "正印": 0.8, "正财": 0.5, "正官": 0.4, "偏财": 0.3, "比肩": 0.2, "偏印": -0.3, "劫财": -0.5, "伤官": -0.7, "七杀": -1 } },
      { "id": "stem.pair", "add": 0.5 }, { "id": "stem.clash", "add": -0.5 },
      { "id": "star.noble", "add": 0.4 }, { "id": "star.virtue", "add": 0.3 }, { "id": "lift", "weight": 0.4 }
    ],
    "tie": { "bind": 2, "join": 1, "same": 0.5, "clash": -2, "punish": -1, "harm": -1 },
    "steps": [-1.3, -0.45, 0.45, 1.4],
    "bands": { "low": [1, 2], "mid": [3], "high": [4, 5] }
  },
  "candidates": {
    "ask": null,
    "lines": { "low": { "a": null, "b": null }, "mid": { "a": null, "b": null }, "high": { "a": null, "b": null } }
  }
}
```

Every `null` is a unit not written. This audit writes no reading words.
A thread measure sets `"kind": "thread"` and `"ends": ["You", "Them"]`, and its lines are keyed by stand. A line is keyed by pole only where REA_19 already does so (the ten function trait measures). No line is keyed by Day Master (rule R3).

**What the full set needs.** 30 measure files (15 function, 5 day, 7 pair, 3 domain). 135 lines: 75 revived, 60 new. 30 ask lines: 15 live, 15 new. The 231 strings built in code move in as fixed words and sentence frames. 3 more files hold the lift, loudness and the parts of life, parameters only.

## 5. The methods package and its budget

| Item | Work | Done when |
|---|---|---|
| Document | this file placed in `Reading/Documents` beside REA_19, with the four rules of 2.15 to 2.18 and the bond rules restated in numbers | every block has its numbers |
| Station | the `MEASURES` axis, 33 files, parameters copied from the engines unchanged | the checker reports the axis in sync |
| Code | `src/content/measures.js`, the three engines read their parameters from it, the domain measures move into `src/engine` | `spread.mjs` prints the same shares as today, D1 aside |
| Tests | golden cases for the function, day and pair measures on the golden chart and two more | `npm run check` passes with them |
| D1 | pass the condition, not the band key, and fix the fixture's lookup | Solo or Team reads 2 on Underfueled charts |
| Reader's check | a BaZi reader reads sections 2.11 and 2.12 and signs or amends each weight | `reader_check` filled in every file. The owner arranges this |

Cost: one session, $108.86 [A6], the measured cost of the year session, which built one engine, its test and its document. At two sessions, $217.72. The reader's fee is not recorded and not in the total.
This package comes before the measure lines (rule R7). A weight the reader amends moves the levels, and a line is written for a level.

## 6. Rulings for the owner

**MMR-1. Where the methods live.**
- A. One station axis, `MEASURES`, holds every measure's parameters and words. The engines read the transcription. 33 files, one session.
- B. The parameters stay in the engines. This document describes them. 0 files. The transcription check cannot see a changed weight.

**MMR-2. The BaZi reader's check.**
- A. The owner names a reader before the measure lines are written. The day and pair measures stay behind the design switch until `reader_check` is filled.
- B. The drafts ship as they are. The lines are written for unchecked levels.

**MMR-3. The pair's ring number.**
- A. It is computed from the five levels, by a rule drafted in the methods package, so the number and the measures never disagree.
- B. The table of 15 stays.
