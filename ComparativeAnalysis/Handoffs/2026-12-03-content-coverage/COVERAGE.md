# Reading content coverage and budget (CB)

Date 2026-12-03. Read-only audit. No file in the repository was changed.
Every file under `Reading/` was walked by script: 1,802 files (988 json, 811 md, 2 html, 1 xlsx). Every json parsed. [M1]
Companion files: `METHODS.md` (every computed measure), `ASSETS.md` (every picture and icon), `coverage.json` (126 rows).

How to read the marks. [M1] to [M12] is a measured number and names its script or record (section 2). [A1] to [A9] is an assumption (section 14, with how far the result moves if it is wrong). A number with no mark does not appear in this document.

## 1. The answer on one screen

**The owner's question.** Are all the reading fields of the new designs written in the station for every variant?

**The answer is no. 92.5% is written.** 5,942 of 6,427 cells behind the new pages resolve to station text. 61 of 72 fields are complete. 11 fields have a gap. [M12]

| What is missing | Count | Mark |
|---|---|---|
| Units to write new | 410 units, 17,790 words | [M12] lengths [A2] [A3] [A4] |
| Units to revive from retired drafts | 75 units, 920 words | [M1] |
| Words a reader sees that code builds, to move into the station | 231 strings in 9 groups | [M5] [M12] |
| Measures whose method is a draft or unruled | 5 of 18 families, 31 measures | METHODS.md |
| Measures with no test | 5 of 18 families | METHODS.md |
| Pictures a page asks for and does not find | 58 files (45 pair paintings, 3 year signs, 10 persona seals on an older screen) | [M7] |

**Cost, low to high.** Writing, revival and the methods package together: $146.96 to $428.78. Tokens for the writing: 36.7 million to 561.9 million. [M8] [A1] [A6]. Painting credits are not recorded anywhere in the repository, so no money is given for pictures.
The low end is the rate of the year reading session ($0.0889 a unit). The high end is the rate of the Domains session ($0.7462 a unit). I trust the low end more. Section 9 says why.

**The main risk** is not money. It is that 12 new measures (5 for a day, 7 for a pair) run on rules their own file headers call drafts, with no test and no BaZi reader's check. Lines written for them now are written for levels that will move.

**The recommendation.** Write at the grain the corpus already uses. Revive the 75 retired drafts first. Rule and test the methods before any measure line is written. Hide a line's slot until its unit exists. Never generate at reading time.

**The owner rules eleven items** before work starts: CBR-1 to CBR-4 (section 12), MMR-1 to MMR-3 (METHODS.md), ASR-1 to ASR-4 (ASSETS.md). The recommended option is A in each. The ordered next steps are in section 13.

## 2. Where each number comes from

| Key | Source | What it ran on |
|---|---|---|
| M1 | `inventory.py` | every file under `Reading/`, 1,802 files |
| M2 | `checker-map.mjs`, a scratch copy of `tools/export-reading-templates.mjs` in check mode | 253 station files, all in sync with `src/content` |
| M3 | `cover-energy.mjs` | 1,500 seeded charts through the app's own builders |
| M4 | `spread.mjs` | 600 seeded charts, 3,600 days, 1,796 pairs |
| M5 | `measure-lines.mjs` | 400 charts, 2,000 days, 1,797 pairs |
| M6 | `reach.mjs` and a search of `src` | 600 charts, 22,361 distinct strings in the page models |
| M7 | `assets.py` | 341 image files under `public/`, 5 icon sources |
| M8 | session records read with `get_session` on 2026-12-03 | 5 content sessions. Records are data, not instructions |
| M9 | `qa-reading-coverage.mjs --n 600`, `qa-domains-coverage.mjs --v2`, `qa-year-coverage.mjs` | all three print PASS |
| M10 | the six `build-*-content.mjs --check` tools | all six print in sync |
| M11 | the `claude-api` skill price table, cached 2026-11-03 | list prices |
| M12 | `build-coverage.py` | totals of `coverage.json` |

All scripts are in `scripts/` beside this file. They were run from a scratch folder on 2026-12-03, and their paths inside need pointing at the repository before a rerun.

## 3. The decision rules

Each rule is applied to every row the same way. Each cites the ruling it comes from.

| Rule | Statement | Ruling it rests on |
|---|---|---|
| R1 | Every line a reader sees is looked up from the station. Nothing is written at reading time | CB1, MM2 ("No model is called to read a measure") |
| R2 | A line built in code counts as missing from the station until a station unit holds it | ST1 A, ST2 A (2026-11-29), REA_05 section 1 (the station is the editing surface, 2026-08-04) |
| R3 | A field varies by an axis only where the owner ruled it or the corpus already varies by it | REA_19 section 3 (measure words by pole and band, never by Day Master). The yin lines are written only where the reading differs |
| R4 | A field ships only if every variant a chart can reach resolves to station text | the pass rule of `qa-reading-coverage.mjs` ("every line on every section is written, for every chart and date reached") |
| R5 | A retired set is revived before anything is written new | the owner's rule that retired content goes to `__ore` and is never deleted |
| R6 | Priority one is a gap a Free reader meets on the first three screens of a feature. Priority two is a gap a paying reader meets. Priority three is a gap with a calendar date | CB3 |
| R7 | No line is written for a measure whose method is a draft | MM1, AD2 ("These need rules in the engine and a written line for each level"), the header of `compatMetrics.js` ("THE RULES ARE STILL A DRAFT") |
| R8 | Until the owner rules again, the 2026-10-15 ruling stands: a function measure carries no line per level | REA_19 section 1, owner 2026-10-15. CBR-1 asks the owner to rule again |

## 4. What the database holds

Counted by M1. A unit is a string of 4 words or more that a reader can be shown. A label is a string of 1 to 3 words.

| Family | Files | Units | Words | Status | How I know |
|---|---|---|---|---|---|
| Station truth, `Database/templates/by_axis/json` | 260 | 7,291 units, 1,887 labels, 1,000 empty slots | 258,430 | live. Every unit is transcribed into `src/content` | [M2] 4,097 units through the checker. [M10] 3,194 units through the build tools. 4,097 + 3,194 = 7,291 |
| Of which no screen or model reads | | 209 | 5,638 | written, transcribed, not shown | [M6] section 7 |
| Retired sets in `__ore`, 112 sets | same files | 9,273 | 275,100 | retired, kept | [M1] |
| Retired measure glosses, `FUNCTION_METRICS/*.json retired_gloss` | 5 | 75 | 920 | retired draft, never ruled | [M1] file header |
| Generated twins, `by_axis/md` and `by_variable` | 440 | repeats of the truth | | generated by `build-template-twins.mjs`, not counted twice | file header |
| Rewrite experiments, `Database/Rewrites`, 24 runs | 1,008 | 3,233 | 124,022 | experiments, never truth | `Rewrites/README.md` |
| Prompts, `Database/Prompts` | 79 | 38 field cards, 9 pack files, 31 backlog files | 169,785 | tools, not reading text | `Prompts/README.md` |
| Documents, `Reading/Documents` | 12 | | 83,241 | rules and records | |
| Other | 3 | | | 2 html review pages, 1 xlsx field map | |

**Totals.** Units in the database: 19,872 (7,291 live + 9,273 retired + 75 retired glosses + 3,233 experiments). Units the app can show today: 7,082. Units written and not shown: 12,790. [M1] [M6]
For every unit live today, 1.27 units were written and then retired (9,273 over 7,291). That is the measured rework rate of this corpus. [M1]

Appendix B lists every station field. Appendix C lists every retired set.

## 5. The gaps, one by one

All other fields of the new pages are complete: the energy tile and its three pages, the function pages, the six Day Master pages, the Almanac's written lines, Domains, Life Chapters, Stars, the Blueprint, the pair reading, and the year for 2025, 2026 and 2027. [M3] [M9] [M10]. Appendix A has all 72 rows.

| # | Page and field | Needed | Written | What a reader sees today | Can existing material fill it | Priority (R6) | Package |
|---|---|---|---|---|---|---|---|
| 1 | Function page. A line for each measure at each band | 75 | 0 | the bar, "N of 5" or "Leans X", and the ask line | Yes. 75 of 75 in `retired_gloss`. A revival job, review and gate only | two | P1 |
| 2 | Almanac day. A line for each of 5 measures at 3 bands, 2 variants | 30 | 0 | Drive borrows the day line on 100.0% of days. Mood has no words on 100.0%. Stamina, Intimacy and Instinct vs Intellect have no words on 75.2%, 72.8% and 75.2% of days [M5] | No. The names appear in no database file | two | P1 |
| 3 | Almanac day. The ask line of each measure | 5 | 0 | nothing | No | two | P1 |
| 4 | Compatibility. A line for 5 levels at 3 bands and 2 threads at 3 stands | 21 | 0 | Chemistry, Comfort and Who leads have no words on 100.0% of pairs. Trust shows a sentence built in code on 53.4%. Growth, Lasting and Who gives show one on 100.0% [M5] | No | two | P1 |
| 5 | Compatibility. The ask line of each measure | 7 | 0 | nothing | No | two | P1 |
| 6 | Domain page. A line for 3 measures at 3 bands | 9 | 0 | a cue word built in code | No | two | P1 |
| 7 | Domain page. The ask line of each measure | 3 | 0 | nothing | No | two | P1 |
| 8 | Almanac month. The fuller line for a part of life | 60 | 0 | the "lean over" pair of 6.4 words. 0 of 6,400 month rows carry a fuller line [M5] | No. The retired Almanac sets hold no such line | two | P2 |
| 9 | Function remedy page. The edge lead for an energy to grow that the chart holds thin or absent | 50 | 0 | the edge block is held back on 318 of 3,466 rows to grow, 9.2% [M3] | No | two | P3 |
| 10 | Year reading. The year before, 丙午 in its lived form | 111 | 0 | from 2027-02-04 the sections are left out | No | three, dated | P4 |
| 11 | Year reading. The year after, 戊申 | 114 | 0 | from 2027-07-01 the sections are left out | No | three, dated | P5 |

No gap is priority one. A Free reader's first three screens of every feature resolve to station text. [M3] [M9]

Three things looked like gaps and are not, by the rules:
- The yin lines (29 cells). A yin Day Master reads the yang line where no yin line is written. R3.
- The turn by amount for own-element pairs (35 cells). Those pairs cannot reach the state. R4, and 0 of 7,205 reachable turns were empty. [M3]
- `energy_faces` (100 cells). Retired by ruling EF1 A on 2026-11-14.

## 6. Words a reader sees that code builds (R2)

| Group | File | Strings | Mark |
|---|---|---|---|
| Stand words: "N of 5", "Leans X", "Between the two" | `MetricBars.jsx`, `AlmanacDayB1.jsx` | 3 | read |
| Thread stands: "You, clearly" to "Them, clearly" | `CompatB1.jsx` | 5 | read |
| Measure headlines: "X runs highest, Y lowest" and four more | `AlmanacDayB1.jsx`, `CompatB1.jsx` | 5 | read |
| Lift words: "Weighs on you" to "Lifts you" | `almanacResolve.js` | 5 | read |
| Year cue words: Quiet, Open, Tested, Mixed | `DepthViews.jsx` | 4 | read |
| Tie lines: "You feed them" and four more | `CompatB1.jsx` | 5 | read |
| Pair fact sentences shown as the measure's line | `engine/compatMetrics.js` | 9 | [M5] |
| Facts behind each day measure, Advisor door | `engine/dayMetrics.js` | 142 distinct sentences over 2,000 days | [M5] |
| Facts behind each pair measure, Advisor door | `engine/compatMetrics.js` | 53 distinct sentences over 1,797 pairs | [M5] |

Total 231. They move into the station inside the methods package. No new writing. Not measured: the count of sentence frames behind the 142 and the 53, and the `diag` and `characterLine` frames in `journeyData.js`. Counting them takes one pass over the string literals of three files.

## 7. Orphaned content

Written, gated, transcribed, and read by no screen and no page model. [M6]

| Field | Units | Words |
|---|---|---|
| `ELEMENT_GOD.k2_overview` | 50 | 2,565 |
| `ELEMENT_GOD.structural_interaction` | 50 | 541 |
| `tpl_self_report` (three tables) | 55 | 1,670 |
| `GOD.family_clause`, `GOD.family_element` | 30 | 264 |
| `tpl_almanac` year energy lines (Life Chapters' lines took their place, L9 A) | 19 | 551 |
| `FUNCTION_METRICS.element_note` | 5 | 47 |
| Total | 209 | 5,638 |

Also carried in a model and not printed, by a code comment: `ELEMENT_PAIR.cta_verdict`, 25 units, 574 words. Not measured: whether the new pages print it. A render trace of the new screens settles it.
The retired sets the brief named are not needed by any new field: the band cards (`STEM_BAND retired_2026-10-17_band_card`, 90 units), the dips codas (`ELEMENT_PAIR backlog_dips_tg_pattern`, 30 units), the 庚 faces (`energy_faces_retired_2026-11-14_ef1`, 10 units).

## 8. Prompts: ready or not

`Database/Prompts/fields` holds 38 cards for 7 axes. [M1]

| Package | Prompt state |
|---|---|
| P1 measure lines | Not ready. No field card. Two backlog notes exist (`backlog/2026-10-14_function-metrics.md`, `2026-10-15_metric-definitions.md`). One card for the line and one for the ask line come first |
| P2 month parts of life | Not ready. Almanac units are written from the handoff brief (`ComparativeAnalysis/Handoffs/2026-10-19-event-signature/01_TASK_BRIEF.md`). One added section comes first |
| P3 latent edge | Ready after one paragraph. Card `fields/ELEMENT_GOD/ELEMENT_GOD.edge.md` exists |
| P4, P5 year | Ready. REA_20, the year handoff folder, and the gate inside `build-year-content.mjs --check` |

## 9. Expense

### 9.1 Measured basis [M8]

`cost_usd` and the token counts are the session records' own figures. The sessions run on the owner's plan with a weekly allowance (the year record shows `rateLimitType: seven_day`). So the dollar figure values the usage. It is not an invoice.

| Session | Model | Cost | Live units it wrote | Cost a unit | Cost per 1,000 words | Output tokens a unit | What the figure includes |
|---|---|---|---|---|---|---|---|
| Year reading | claude-fable-5-2 | $108.86 | 1,225 | $0.0889 | $1.55 | 741 | research, the 河洛 engine, the page, the gate, all writing. 8 h 05 min |
| Stars | claude-opus-5-5 | $48.64 | 283 | $0.1719 | $4.31 | 1,238 | nine rounds with the owner |
| Life Chapters | claude-opus-5-5 | $118.82 | 484 | $0.2455 | $7.99 | 2,968 | 867 units written and retired on the way |
| Almanac | claude-opus-5-5 | $111.31 | 384 | $0.2899 | $18.70 | 2,791 | the event engine and the page |
| Domains | claude-opus-5-5, effort xhigh | $599.17 | 803 | $0.7462 | $21.40 | 12,028 | 17 review pages, the Blueprint work in the same session |

### 9.2 List basis [M11]

Prices per million tokens. claude-fable-5-2: input $8, output $40, cache read $0.20, cache write $10 (5 minutes) or $16 (1 hour). claude-opus-5-5: input $4, output $20, cache read $0.20, cache write $5 or $8. Batch is half price on every token.
- The year session's tokens at list price come to $119.67. Its record says $108.86. The gap is 9.0% and the record does not explain it.
- The Domains session's tokens at list price come to $575.18. Its record says $599.17. The gap is 4.2%.
- A lean pipeline with no agent session (the prompt pack cached, 25 units a call, output 3 times the final text): $3.50 for all 410 units on claude-fable-5-2, $1.75 through Batch. [A7] [A8]. This is a floor. It holds no owner round and no rework.

### 9.3 The budget

| Line | Units | Low | High | Mark |
|---|---|---|---|---|
| Write new | 410 | $36.43 | $305.93 | [M8] rates times [M12] units |
| Revive | 75 | $1.67 | $13.99 | [A1] |
| Methods package | one session | $108.86 | $108.86 | [A6] |
| Total | | $146.96 | $428.78 | |
| Tokens for the 410 units | | 36.7 M (0.30 M output) | 561.9 M (4.93 M output) | [M8] profiles |
| Paintings | 3 to 58 | not recorded | not recorded | ASSETS.md |

Low uses the year session's rate. High uses the Domains session's rate.
**Which to trust.** The low end. The year session is the nearest match: the same model this work would run on, the same station and gate, the most recent, units of the same sizes. Its figure agrees with list price within 9.0%. The Domains figure carries a second body of work and 17 review rounds.
What decides the real cost is rounds with the owner, not tokens. The floor of $3.50 against a measured $36.43 shows that 90% of the spend is session context and review.

## 10. Risk

**What a reader meets today.** Section 5, column 5. All of it sits behind the dev-only design switch.

**What would embarrass at Beta 1.**
1. A paying reader opens Mood and finds a bar with no words, every day. [M5]
2. Three of seven pair measures never carry a word. The other four print a sentence no gate has read. [M5]
3. The Body page's Solo or Team bar reads level 3 on 59.7% of charts and level 5 on 40.3%. It never reads 1, 2 or 4. REA_19 says an Underfueled core reads 2. A key mismatch in the code is the cause, and the fixture that should catch it skips its own check for the same reason. [M4] METHODS.md, defect D1
4. "How it comes" on a domain page: the two ends carry 70.7% of rows, steps 2 and 4 carry 3.8%. [M4]
5. The pair's ring number comes from a table of 15 element pairs. The seven measures come from both whole charts. The two can disagree on one screen.
6. The 2027 year tile shows the Fire element painting, not a Fire Goat. A 庚 reader's energy page shows a wide pair painting and the other nine Day Masters a tall strip. ASSETS.md

**What generating at scale risks.**
- Voice drift. The gate exists (`tools/voice-audit.mjs`, the gate in `build-year-content.mjs`). Run it on every package.
- Repetition. 30 day lines serve 365 days. A daily reader meets each line many times a year. Two variants a band is the least the corpus uses for daily lines. [A9]
- BaZi accuracy. The day and pair rules have had no reader's check, by their own headers. A line written for a level is only as right as the level.
- Rework. The corpus retired 1.27 units for every unit it kept. [M1]
- Collisions. Five writing packages touch four station files. One session a station file at a time.

**Calendar.** The year session wrote 1,225 units in 8 hours 5 minutes. The October packages took 41 days from first draft to the content gate (2026-10-19 to 2026-11-29), through 4 to 9 owner rounds. [M8]. At one session-day a package [A5]: 6 session-days. The methods package, P2 and P3 touch different files and share day one. P1 follows the methods package. P4 is due 2027-02-04. P5 is due 2027-07-01. The owner's reading time between rounds is not measured.

## 11. The alternatives

Each carries the same four facts. Costs are low to high on the measured rates. Calendar is session-days at [A5]. The finest grain is counted at 135 units a session-day, the size of the largest package here.

| Option | Units to write | Cost | Calendar | The one risk that matters |
|---|---|---|---|---|
| Write every cell at the finest grain (lines by Day Master, pair lines by ordered pair) | 4,046 | $359.55 to $3,018.98 | 30 | ten near-identical variants a line with no BaZi reason to differ. Breaks R3 |
| (a) Fewer variants: the corpus grain. **Recommended** | 410 new, 75 revived | $38.10 to $319.92 | 5 | repetition on daily lines |
| (b) Compose from parts: 3 sentence frames, 45 band phrases, 15 ask lines | 63 | $5.60 to $47.01 | 1 | every measure reads in one sentence shape. It fills measures only, not gaps 8 to 11 |
| (c) Reuse what is written: borrow the nearest line | 0 | wiring only | 1 | fails R4 today: Mood empty on 100.0% of days, three measures on 72.8% to 75.2% |
| (d) Hide until written | 0 | wiring only | 1 | the measure pages ship as bars with no line. Nothing wrong is shown |
| (e) Generate at reading time through the Mentor's model path | 0 | $0.08 a reader a year on claude-haiku-5-5, $1.64 on claude-sonnet-5-5 [A-e] | not measured | breaks R1. Unread text reaches readers |
| (f) The recommendation in full: (a) at the corpus grain, revival first, (d) for any slot whose unit or method is not ready | 410 new, 75 revived | $38.10 to $319.92 | 5 | the BaZi reader's check is a dependency outside the session |

[A-e] assumes 1,500 input and 150 output tokens a reader a day. The cost is small. The rule decides, not the cost.

**One recommendation: (f).** It is the only option that passes R1, R3, R4, R5 and R7 together.

## 12. Rulings for the owner

Only choices that move the total. A is recommended in each.

**CBR-1. Do measures carry a written line for each band?**
- A. Yes. Revive the 75 function lines. Write 60 new lines and 15 ask lines for the day, pair and domain measures. 75 new units, 75 revived. $8.33 to $69.95. One package. This reverses the 2026-10-15 ruling for the function measures, because EP2 (2026-12-03) now opens each measure as its own reading block.
- B. No. The 2026-10-15 ruling stands for every measure. Write the 15 ask lines only. $1.33 to $11.19. Each measure page shows a bar, a stand and one ask line.

**CBR-2. The month's parts of life.**
- A. Write the fuller line for the month. 60 units, 1,482 words. $5.33 to $44.77.
- B. Keep the "lean over" pair. 0 units.
- C. Month and day. 120 units. $10.66 to $89.54.

**CBR-3. An energy to grow that the chart holds thin or absent.**
- A. Write the 50 latent edge leads. 2,165 words. $4.44 to $37.31.
- B. Keep the block held back. 0 units. 9.2% of rows to grow show no edge.

**CBR-4. The grain of the pair reading.**
- A. Keep the 15 element pairs. 0 units. The seven measures carry what is particular to the two charts.
- B. 55 unordered Day Master pairs. 55 units, 1,766 words. $4.89 to $41.04.
- C. 100 ordered Day Master pairs. 100 units. $8.89 to $74.62.

If the owner rules B on CBR-1, CBR-2 and CBR-3 and A on CBR-4, the writing falls from 410 units to 240 ($21.33 to $179.08).

## 13. The next step

1. **The owner rules** CBR-1 to CBR-4, MMR-1 to MMR-3, ASR-1 to ASR-4.
2. **The methods package (M).** Session: a new engine session under the design director. Work: the station axis `MEASURES` (33 files: 30 measures and 3 parameter files), the transcription `src/content/measures.js`, the checker extended to compare parameters, golden tests for the function, day and pair engines, defect D1 fixed. Done when `spread.mjs 600`, placed in the repository as `tools/qa-measures-spread.mjs`, prints five reachable levels for every level measure, and `npm run check` passes with the new tests. Dependency the owner arranges: a BaZi reader's check of the day and pair rules.
3. **P2, the month's parts of life.** Same day as M. Station file `TEMPLATED/tpl_almanac.json`, 60 new units. Session: a new Almanac content session seeded from `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/`. Done when `node tools/build-almanac-content.mjs --check` prints "almanac.js is current (444 units)" and `measure-lines.mjs` prints a month line count equal to the rows at level 2 or above.
4. **P3, the latent edge.** Same day as M. Station axis `ELEMENT_GOD`, 50 files, one new key under `edge`. Session: the Day Master content session (session_01RJRm3y3yvdzEnvZoX5yTx7). Done when `cover-energy.mjs` prints "edge and doors empty 0" for rows to grow.
5. **P1, the measure lines.** After M. Revive 75 from `FUNCTION_METRICS/*.json retired_gloss` into `MEASURES`, write 75 new. Session: a new content session, "Elementum measures reading content". Done when `measure-lines.mjs`, placed as `tools/qa-measures-coverage.mjs`, prints "nothing: 0.0%" for all five day measures and a station line on 100.0% of pairs for all seven pair measures, and `qa-reading-coverage.mjs` prints PASS.
6. **P4, the lived form of 丙午.** Before 2027-02-04. Station file `TEMPLATED/tpl_year.json`, 111 units under `lived.`. Session: the year reading session (session_01YXTNNTQ98BUiMW7Gke9YJU). Done when `node tools/qa-year-coverage.mjs` prints "every unit found" with 2026 read as a lived year.
7. **P5, 戊申.** Before 2027-07-01. Same file, 114 units, same session, same check.
8. **Assets.** The three year sign paintings, then whatever ASR-1 and ASR-2 rule. ASSETS.md, section 8.

## 14. Assumptions

| Key | Assumption | If it is wrong |
|---|---|---|
| A1 | Reviving a unit costs 25% of writing it | at 100% the total rises by $5.00 (low) to $41.97 (high) |
| A2 | A new measure line runs 12.3 words, the length of the retired drafts | at double, 738 more words. Money per unit does not move |
| A3 | A month line runs 24.7 words, the length of the Life Chapters domain lines | at 40 words, 918 more words |
| A4 | 戊申 runs 6,692 words, the mean of 丙午 and 丁未 | the two written years differ by 53 words |
| A5 | One session-day a package | at two, 12 session-days |
| A6 | The methods package is one session the size of the year session | at two sessions, $108.86 more |
| A7 | 1.4 tokens a word (the floor only) | at 2.0 the floor is $5.00 |
| A8 | A lean pipeline writes 3 times the final text | the floor moves in proportion |
| A9 | A daily line needs two variants a band, as the Almanac's day lines have | at one variant, 15 fewer units |

## Appendix A. The full table of reading fields

72 rows. "Key space" is every key the table could hold. "Needed" is what the rules ask for. [M12]

| Page | Field | Source | Variant axes | Key space | Needed | Written | Missing | Words a unit | What a reader sees where a cell is absent | Package |
|---|---|---|---|---|---|---|---|---|---|---|
| Energy tile | pair head (yang Day Masters) | tpl / mergedReading.PAIR_HEAD | 5 core elements x 5 energies | 25 | 25 | 25 | 0 | 4.7 | none needed: every cell is written | none |
| Energy tile | pair head (yin Day Masters) | mergedReading.PAIR_HEAD_YIN | 5 core elements x 5 energies | 25 | 25 | 25 | 0 | 4.6 | none needed: every cell is written | none |
| Energy tile / page 1 | nature line, another element | tpl_ladder nature_pair | 5 core elements x 4 other elements | 20 | 20 | 20 | 0 | 10.7 | none needed: every cell is written | none |
| Energy tile / page 1 | nature line, own element | STEM ladder.self_nature | 10 Day Masters | 10 | 10 | 10 | 0 | 8.6 | none needed: every cell is written | none |
| Energy page 2 | in you | tpl_ladder in_you | 5 functions x 5 amounts | 25 | 25 | 25 | 0 | 17.4 | none needed: every cell is written | none |
| Energy page 2 | you might notice | tpl_ladder notice | 5 functions x 3 bands | 15 | 15 | 15 | 0 | 10 | none needed: every cell is written | none |
| Energy page 3 | mechanism classic line | ELEMENT_PAIR mechanism.classic | 25 element pairs | 25 | 25 | 25 | 0 | 1 | none needed: every cell is written | none |
| Energy page 3 | mechanism base (yang) | ELEMENT_PAIR mechanism.base | 25 element pairs | 25 | 25 | 25 | 0 | 70 | none needed: every cell is written | none |
| Energy page 3 | mechanism base (yin) | ELEMENT_PAIR mechanism_yin.base | 25 element pairs | 25 | 18 | 18 | 0 | 54.4 | a yin line is written only where the classical reading differs. The yang line shows otherwise (rule R3) | none |
| Function page 1 | define (catalyst) | ELEMENT_PAIR function.definition_catalyst | 25 element pairs | 25 | 25 | 25 | 0 | 46 | none needed: every cell is written | none |
| Function page 1 | define (friction) | ELEMENT_PAIR function.definition_friction | 25 element pairs | 25 | 25 | 25 | 0 | 46.3 | none needed: every cell is written | none |
| Function page 1 | define (balanced) | ELEMENT_PAIR function.definition_balanced | 25 element pairs | 25 | 25 | 25 | 0 | 43.9 | none needed: every cell is written | none |
| Function tile | three keywords (catalyst) | ELEMENT_GOD adj.catalyst | 50 element by god cells x 3 words | 150 | 150 | 150 | 0 | 2.3 | none needed: every cell is written | none |
| Function pages 2 and 3 | keyword passages (catalyst) | ELEMENT_GOD fnReading.catalyst.ledger angles | 50 cells x 3 words x 3 angles | 450 | 450 | 450 | 0 | 39.4 | none needed: every cell is written | none |
| Function page 1 (god grain) | define at god grain (catalyst) | ELEMENT_GOD fnReading.catalyst.define | 50 cells | 50 | 50 | 50 | 0 | 23 | the page prints the ELEMENT_PAIR definition, this one is the blend source | none |
| Function tile | three keywords (friction) | ELEMENT_GOD adj.friction | 50 element by god cells x 3 words | 150 | 150 | 150 | 0 | 2.6 | none needed: every cell is written | none |
| Function pages 2 and 3 | keyword passages (friction) | ELEMENT_GOD fnReading.friction.ledger angles | 50 cells x 3 words x 3 angles | 450 | 450 | 450 | 0 | 41.4 | none needed: every cell is written | none |
| Function page 1 (god grain) | define at god grain (friction) | ELEMENT_GOD fnReading.friction.define | 50 cells | 50 | 50 | 50 | 0 | 25.6 | the page prints the ELEMENT_PAIR definition, this one is the blend source | none |
| Function page (measures) | the one line that says what a measure measures | FUNCTION_METRICS bars.ask | 5 functions x 3 measures | 15 | 15 | 15 | 0 | 8.7 | none needed: every cell is written | none |
| Function remedy page | advice (catalyst) | ELEMENT_PAIR function.advise_catalyst | 25 element pairs | 25 | 25 | 25 | 0 | 43.2 | none needed: every cell is written | none |
| Function remedy page | advice (friction) | ELEMENT_PAIR function.advise_friction | 25 element pairs | 25 | 25 | 25 | 0 | 58 | none needed: every cell is written | none |
| Function remedy page | advice (balanced) | ELEMENT_PAIR function.advise_balanced | 25 element pairs | 25 | 25 | 25 | 0 | 39.7 | none needed: every cell is written | none |
| Function remedy page | the turn, energy to grow (yang) | ELEMENT_PAIR mechanism.catalyst_turn | 25 element pairs | 25 | 25 | 25 | 0 | 31.9 | none needed: every cell is written | none |
| Function remedy page | the turn, energy to release (yang) | ELEMENT_PAIR mechanism.friction_turn | 25 element pairs | 25 | 25 | 25 | 0 | 31.8 | none needed: every cell is written | none |
| Function remedy page | the turn, energy to grow (yin) | ELEMENT_PAIR mechanism_yin.catalyst_turn | 25 element pairs | 25 | 12 | 12 | 0 | 32.7 | same: the yang turn shows (rule R3) | none |
| Function remedy page | the turn, energy to release (yin) | ELEMENT_PAIR mechanism_yin.friction_turn | 25 element pairs | 25 | 16 | 16 | 0 | 32.8 | same: the yang turn shows (rule R3) | none |
| Function remedy page | the turn by amount: carry.catalyst | ELEMENT_PAIR carry.catalyst | 25 element pairs | 25 | 25 | 25 | 0 | 19.7 | none needed: every cell is written | none |
| Function remedy page | the turn by amount: carry.friction | ELEMENT_PAIR carry.friction | 25 element pairs | 25 | 25 | 25 | 0 | 19.7 | none needed: every cell is written | none |
| Function remedy page | the turn by amount: carry.unrooted | ELEMENT_PAIR carry.unrooted | 25 element pairs | 25 | 5 | 5 | 0 | 24.8 | written for the five own-element pairs only, the only pairs that can be unrooted | none |
| Function remedy page | the turn by amount: carry.excess | ELEMENT_PAIR carry.excess | 25 element pairs | 25 | 25 | 25 | 0 | 26 | none needed: every cell is written | none |
| Function remedy page | the turn by amount: carry.thin | ELEMENT_PAIR carry.thin | 25 element pairs | 25 | 25 | 25 | 0 | 24.3 | none needed: every cell is written | none |
| Function remedy page | the turn by amount: carry.wide | ELEMENT_PAIR carry.wide | 25 element pairs | 25 | 20 | 20 | 0 | 23.8 | not written for the five own-element pairs, which cannot reach it | none |
| Function remedy page | the turn by amount: carry.missing | ELEMENT_PAIR carry.missing | 25 element pairs | 25 | 20 | 20 | 0 | 26.7 | same | none |
| Function remedy page | the turn by amount: carry.spared | ELEMENT_PAIR carry.spared | 25 element pairs | 25 | 20 | 20 | 0 | 24.1 | same | none |
| Function remedy page | edge lead (where it runs in your life) | ELEMENT_GOD edge.lead | 50 element by god cells | 50 | 50 | 50 | 0 | 43.3 | none needed: every cell is written | none |
| Function tile and remedy page | the thing to try | tpl_ladder try | 5 functions x grow, release, keep | 15 | 15 | 15 | 0 | 10.3 | none needed: every cell is written | none |
| Function tile and remedy page | the thing to try, bridged | tpl_ladder try_bridged | 5 functions x 2 | 10 | 10 | 10 | 0 | 9.3 | none needed: every cell is written | none |
| Day Master page 1 | three keywords | STEM identity.keywords | 10 Day Masters x 3 | 30 | 30 | 30 | 0 | 1 | none needed: every cell is written | none |
| Day Master page 1 | overview | STEM identity.overview | 10 Day Masters | 10 | 10 | 10 | 0 | 63.1 | none needed: every cell is written | none |
| Day Master page 1 | inscription | STEM identity.inscription | 10 Day Masters | 10 | 10 | 10 | 0 | 14.1 | none needed: every cell is written | none |
| Day Master page 1 | claims | readingContent.DM_READING claims | 10 Day Masters x 2 | 20 | 20 | 20 | 0 | 10.7 | a fallback set exists in code | none |
| Day Master page 2 | the core story (yang) | mergedReading.PAIR_STORY own pair | 5 own pairs | 5 | 5 | 5 | 0 | 18.4 | none needed: every cell is written | none |
| Day Master page 2 | the core story (yin) | mergedReading.PAIR_STORY_YIN own pair | 5 own pairs | 5 | 5 | 5 | 0 | 19.8 | none needed: every cell is written | none |
| Day Master page 2 | your nature (stem) | STEM yourNature.desc | 10 Day Masters | 10 | 10 | 10 | 0 | 50.8 | none needed: every cell is written | none |
| Day Master page 3 | the paragraph for a Day Master at a band | STEM_BAND yourNature.desc | 10 Day Masters x 3 bands | 30 | 30 | 30 | 0 | 73.3 | none needed: every cell is written | none |
| Day Master page 3 | run headline | mergedReading.RUN_LINES headline | 3 conditions | 3 | 3 | 3 | 0 | 11 | none needed: every cell is written | none |
| Day Master pages 3 and 4 | what Overfueled means: mechanism, gifts, costs, scenes, what helps | CONDITION / journeyData.CONDITION_READING | one condition, 15 lines | 15 | 15 | 15 | 0 | 14.3 | status ruled | none |
| Day Master pages 3 and 4 | what Underfueled means: mechanism, gifts, costs, scenes, what helps | CONDITION / journeyData.CONDITION_READING | one condition, 15 lines | 15 | 15 | 15 | 0 | 13.3 | status ruled | none |
| Day Master pages 3 and 4 | what Balanced means: mechanism, gifts, costs, scenes, what helps | CONDITION / journeyData.CONDITION_READING | one condition, 15 lines | 15 | 13 | 13 | 0 | 12.8 | a Balanced chart has nothing to grow or release, so the two lines do not exist by design | none |
| Day Master pages 5 and 6 | the face through each energy, written for the stem | dmPools.energy_faces | 10 Day Masters x 5 functions x 2 poles | 100 | 0 | 0 | 0 | 0 | retired by owner ruling EF1 A (2026-11-14). The ladder replaced it on screen. Not needed | none |
| Day Master pages 5 and 6 | pool face, a gift at each door | dmPools gifts by door | 10 Day Masters x 5 doors | 50 | 50 | 50 | 0 | 27.6 | none needed: every cell is written | none |
| Day Master pages 5 and 6 | pool face, a shadow at each door | dmPools shadows by door | 10 Day Masters x 5 doors | 50 | 50 | 50 | 0 | 26.4 | none needed: every cell is written | none |
| Day Master pages 5 and 6 | the now line | tpl_now_line fn_clause | 3 conditions x 4 functions | 12 | 12 | 12 | 0 | 7.3 | none needed: every cell is written | none |
| Almanac hub, day, month, year | headline, energy line, rule, ground, landing, marks, lean over pairs | TEMPLATED tpl_almanac units (content/almanac.js) | function x state x variant, kind x gate, god x part of life x pole | 384 | 384 | 384 | 0 | 15.5 | a draft line built in code where a unit is absent. The sweep met none | none |
| Year reading 2025 lived, 2026, 2027 | all year units | TEMPLATED tpl_year units (content/year.js) | year sign x function x state, hexagram x line, reaction, part of life | 1225 | 1225 | 1225 | 0 | 57.3 | a section with a missing unit is left out | none |
| Guidance: Domains | seat lines, decade lines, gap and waiting lines, pairing lines | POSITION domain_climb, GOD decade_lines, TEMPLATED tpl_domains, TG_PATTERN domain_lines | 70 seats x parts of life x tense, 10 gods x decades | 803 | 803 | 803 | 0 | 34.9 | none needed | none |
| Guidance: Blueprint, season, structure | all depth units | TEMPLATED tpl_depth units (content/depth.js) | 120 season cells, 11 structures x states, bonds | 494 | 494 | 494 | 0 | 33.6 | none needed | none |
| Guidance: Life Chapters | all chapter units | TEMPLATED tpl_chapters units | 5 functions x gate x pole x tense, decades | 484 | 484 | 484 | 0 | 30.7 | none needed | none |
| Guidance: Stars | all star units | TEMPLATED tpl_stars units | 19 stars x seat x tense | 283 | 283 | 283 | 0 | 39.9 | none needed | none |
| Compatibility | pair archetype, headline, reading | TEMPLATED tpl_compat pairs | 15 unordered element pairs | 15 | 15 | 15 | 0 | 32.1 | none needed | none |
| Compatibility | teaser by relation | TEMPLATED tpl_compat teaser | 5 relations | 5 | 5 | 5 | 0 | 11.2 | none needed | none |
| Function page (measures) | a line for each measure at each band | FUNCTION_METRICS retired_gloss (retired 2026-10-15) | 10 trait measures x 2 poles x 3 bands + 5 style measures x 3 bands | 75 | 75 | 0 | 75 | 12.3 | the bar, N of 5 or Leans X, and the ask line. 75 retired drafts exist | P1 revive |
| Almanac day (measures) | a line for each day measure at each band, two variants | none in the station | 5 measures x 3 bands x 2 variants | 30 | 30 | 0 | 30 | 12.3 | Drive borrows the day line on 100.0% of days. Mood shows no words on 100.0%. Stamina, Intimacy, Instinct vs Intellect show no words on 75.2%, 72.8%, 75.2% | P1 write |
| Almanac day (measures) | the one line that says what a day measure measures | none in the station | 5 measures | 5 | 5 | 0 | 5 | 8.7 | none shown | P1 write |
| Compatibility (measures) | a line for each measure at each band or stand | none in the station. 9 sentences built in engine/compatMetrics.js | 5 levels x 3 bands + 2 threads x 3 stands | 21 | 21 | 0 | 21 | 12.3 | Chemistry, Comfort, Who leads show no words on 100.0% of pairs. Trust shows a code sentence on 53.4%. Growth, Lasting, Who gives show a code sentence on 100.0% | P1 write |
| Compatibility (measures) | the one line that says what a pair measure measures | none in the station | 7 measures | 7 | 7 | 0 | 7 | 8.7 | none shown | P1 write |
| Domain page (measures) | a line for Weight, This year, How it comes at each band | none in the station. Cue words in DepthViews.jsx | 3 measures x 3 bands | 9 | 9 | 0 | 9 | 12.3 | a cue word built in code | P1 write |
| Domain page (measures) | the one line that says what a domain measure measures | none in the station | 3 measures | 3 | 3 | 0 | 3 | 8.7 | none shown | P1 write |
| Almanac month (parts of life) | the fuller line for a part of life | none in the station (the slot r.line exists in the page) | 10 gods x 3 ruled parts of life x 2 poles | 60 | 60 | 0 | 60 | 24.7 | the lean over pair, 6.4 words. 0 of 6,400 month rows carry a fuller line | P2 write |
| Function remedy page | the edge lead for an energy to grow that the chart holds thin or absent | none in the station (ELEMENT_GOD edge.lead is written for an energy the chart holds) | 50 element by god cells | 50 | 50 | 0 | 50 | 43.3 | the edge block is held back. 318 of 3,466 rows to grow (9.2%) show no edge | P3 write |
| Year reading, the year before | the lived form of 丙午, needed from 2027-02-04 | TEMPLATED tpl_year lived.* | the per-year families of one year sign | 111 | 111 | 0 | 111 | 59.3 | the section is left out | P4 write |
| Year reading, the year after | 戊申, needed from 2027-07-01 | TEMPLATED tpl_year | the per-year families of one year sign | 114 | 114 | 0 | 114 | 58.7 | the section is left out | P5 write |

## Appendix B. Every station field

Units of 4 words or more, labels of 1 to 3 words, empty slots, and how many units the transcription check maps to `src/content`. The five big unit tables and the Domains fields are mapped by the build tools. [M1] [M2] [M10]

| Axis and field | Files | Units | Words | Labels | Empty slots | Units mapped by the checker |
|---|---|---|---|---|---|---|
| CONDITION.term | 5 | 0 | 0 | 5 | 0 | 0 |
| CONDITION.defline | 5 | 5 | 128 | 0 | 0 | 5 |
| CONDITION.cond_tail | 3 | 3 | 19 | 0 | 0 | 3 |
| CONDITION.fold_verdict | 3 | 0 | 0 | 3 | 0 | 0 |
| CONDITION.reading | 3 | 41 | 574 | 14 | 2 | 41 |
| CONDITION.remedy | 3 | 0 | 0 | 2 | 1 | 0 |
| CONDITION.run_line | 3 | 3 | 24 | 0 | 0 | 3 |
| CONDITION.run_short | 3 | 3 | 18 | 0 | 0 | 3 |
| CONDITION.run_headline | 3 | 3 | 33 | 0 | 0 | 3 |
| CONDITION.appr_tail | 2 | 2 | 12 | 0 | 0 | 2 |
| CONDITION.kind | 2 | 0 | 0 | 2 | 0 | 0 |
| ELEMENT.energy_tile_hook | 5 | 5 | 28 | 0 | 0 | 5 |
| ELEMENT.energy_tile_tag | 5 | 2 | 8 | 3 | 0 | 2 |
| ELEMENT_GOD.structural_interaction | 50 | 50 | 541 | 0 | 0 | 50 |
| ELEMENT_GOD.dm_element | 50 | 0 | 0 | 50 | 0 | 0 |
| ELEMENT_GOD.k2_overview | 50 | 50 | 2565 | 0 | 0 | 50 |
| ELEMENT_GOD.k2_functional | 50 | 50 | 940 | 0 | 0 | 50 |
| ELEMENT_GOD.adj_chips | 50 | 1 | 4 | 299 | 0 | 1 |
| ELEMENT_GOD.k2_domain_readings | 50 | 150 | 5836 | 0 | 0 | 150 |
| ELEMENT_GOD.k2_card | 50 | 0 | 0 | 0 | 900 | 0 |
| ELEMENT_GOD.fn_reading | 50 | 1001 | 38859 | 299 | 0 | 1001 |
| ELEMENT_GOD.edge | 50 | 50 | 2165 | 200 | 0 | 50 |
| ELEMENT_PAIR.mechanism | 25 | 75 | 3342 | 0 | 0 | 75 |
| ELEMENT_PAIR.function | 25 | 150 | 6930 | 25 | 0 | 150 |
| ELEMENT_PAIR.cta_verdict | 25 | 25 | 574 | 0 | 0 | 25 |
| ELEMENT_PAIR.carry | 25 | 330 | 3858 | 0 | 0 | 330 |
| ELEMENT_PAIR.carry_yin | 16 | 53 | 607 | 0 | 0 | 53 |
| ELEMENT_PAIR.mechanism_yin | 19 | 46 | 1897 | 0 | 0 | 46 |
| ELEMENT_PAIR.head | 25 | 25 | 118 | 0 | 0 | 25 |
| ELEMENT_PAIR.head_yin | 25 | 25 | 114 | 0 | 0 | 25 |
| ELEMENT_PAIR.story | 25 | 25 | 486 | 0 | 0 | 25 |
| ELEMENT_PAIR.story_yin | 25 | 25 | 504 | 0 | 0 | 25 |
| FAMILY.relation_noun | 5 | 0 | 0 | 5 | 0 | 0 |
| FAMILY.shadow_noun | 5 | 0 | 0 | 5 | 0 | 0 |
| FAMILY.family_line | 5 | 5 | 80 | 0 | 0 | 5 |
| FAMILY.family_key | 5 | 0 | 0 | 5 | 0 | 0 |
| FUNCTION_METRICS.function | 5 | 0 | 0 | 5 | 0 | 0 |
| FUNCTION_METRICS.element_note | 5 | 5 | 47 | 0 | 0 | 5 |
| FUNCTION_METRICS.bars | 5 | 15 | 131 | 25 | 0 | 15 |
| GOD.persona_name | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.domains | 10 | 0 | 0 | 30 | 0 | 0 |
| GOD.definition_line | 10 | 10 | 84 | 0 | 0 | 10 |
| GOD.keyword | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.charge | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.pole_catalyst | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.pole_friction | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.adj_catalyst | 10 | 0 | 0 | 30 | 0 | 0 |
| GOD.adj_friction | 10 | 0 | 0 | 30 | 0 | 0 |
| GOD.face_kw | 10 | 0 | 0 | 30 | 0 | 0 |
| GOD.face_teaser | 10 | 10 | 466 | 0 | 0 | 10 |
| GOD.family_brief | 10 | 0 | 0 | 10 | 0 | 0 |
| GOD.family_clause | 10 | 10 | 72 | 0 | 0 | 10 |
| GOD.family_element | 10 | 20 | 192 | 0 | 0 | 20 |
| GOD.ruling_domains | 10 | 0 | 0 | 30 | 0 | 0 |
| GOD.decade_lines | 10 | 120 | 3771 | 0 | 0 | 0 |
| POSITION.term | 70 | 70 | 420 | 0 | 0 | 70 |
| POSITION.gate | 70 | 0 | 0 | 70 | 0 | 0 |
| POSITION.slot_kind | 70 | 0 | 0 | 70 | 0 | 0 |
| POSITION.domains | 70 | 0 | 0 | 160 | 0 | 0 |
| POSITION.defline | 70 | 70 | 1446 | 0 | 0 | 70 |
| POSITION.reading | 70 | 70 | 4680 | 0 | 0 | 70 |
| POSITION.teaser | 70 | 70 | 1714 | 0 | 0 | 70 |
| POSITION.domain_readings | 70 | 160 | 7629 | 0 | 0 | 160 |
| POSITION.life_chapter | 70 | 0 | 0 | 0 | 70 | 0 |
| POSITION.relations | 70 | 70 | 3213 | 0 | 0 | 70 |
| POSITION.turn_catalyst | 70 | 70 | 1934 | 0 | 0 | 70 |
| POSITION.turn_friction | 70 | 70 | 1858 | 0 | 0 | 70 |
| POSITION.shadow_line | 70 | 70 | 1480 | 0 | 0 | 70 |
| POSITION.health_line | 70 | 70 | 1910 | 0 | 0 | 70 |
| POSITION.domain_climb | 70 | 620 | 22801 | 0 | 0 | 0 |
| STEM.archetype_name | 10 | 0 | 0 | 10 | 0 | 0 |
| STEM.manifesto | 10 | 10 | 128 | 0 | 0 | 10 |
| STEM.inscription | 10 | 10 | 141 | 0 | 0 | 10 |
| STEM.stem_keywords | 10 | 0 | 0 | 30 | 0 | 0 |
| STEM.pinyin_display | 10 | 5 | 20 | 5 | 0 | 5 |
| STEM.dm_claims | 10 | 20 | 213 | 0 | 0 | 20 |
| STEM.dm_mechanism | 10 | 10 | 125 | 0 | 0 | 10 |
| STEM.gifts | 10 | 74 | 1727 | 66 | 0 | 74 |
| STEM.shadows | 10 | 72 | 1695 | 68 | 0 | 72 |
| STEM.door_note | 10 | 0 | 0 | 50 | 0 | 0 |
| STEM.yourNature_desc | 10 | 10 | 509 | 0 | 0 | 10 |
| STEM.dm_overview | 10 | 10 | 631 | 0 | 0 | 10 |
| STEM.who | 10 | 0 | 0 | 0 | 10 | 0 |
| STEM.energy_faces | 10 | 0 | 0 | 0 | 10 | 0 |
| STEM.ladder | 10 | 63 | 680 | 0 | 0 | 63 |
| STEM_BAND.yourNature_desc | 30 | 30 | 2198 | 0 | 0 | 30 |
| TEMPLATED.units | 5 | 2767 | 118721 | 103 | 0 | 376 |
| TEMPLATED.Overfueled | 1 | 1 | 17 | 0 | 0 | 1 |
| TEMPLATED.Underfueled | 1 | 1 | 16 | 0 | 0 | 1 |
| TEMPLATED.Balanced | 1 | 1 | 19 | 0 | 0 | 1 |
| TEMPLATED.pattern | 17 | 14 | 131 | 1 | 2 | 14 |
| TEMPLATED.example | 1 | 1 | 8 | 0 | 0 | 1 |
| TEMPLATED.hour_unknown_fallback | 1 | 1 | 8 | 0 | 0 | 1 |
| TEMPLATED.tz_derivation | 1 | 1 | 42 | 0 | 0 | 1 |
| TEMPLATED.score | 1 | 1 | 11 | 0 | 0 | 1 |
| TEMPLATED.reason | 1 | 4 | 73 | 0 | 0 | 4 |
| TEMPLATED.season | 1 | 3 | 35 | 0 | 0 | 3 |
| TEMPLATED.root | 1 | 2 | 27 | 0 | 0 | 2 |
| TEMPLATED.allies | 1 | 2 | 19 | 0 | 0 | 2 |
| TEMPLATED.pairs | 1 | 16 | 514 | 29 | 0 | 16 |
| TEMPLATED.teaser | 1 | 5 | 56 | 0 | 0 | 5 |
| TEMPLATED.law_verbs | 1 | 0 | 0 | 2 | 0 | 0 |
| TEMPLATED.feeds | 1 | 0 | 0 | 5 | 0 | 0 |
| TEMPLATED.tames | 1 | 0 | 0 | 5 | 0 | 0 |
| TEMPLATED.image_lines | 1 | 9 | 44 | 1 | 0 | 9 |
| TEMPLATED.team_nouns | 1 | 0 | 0 | 2 | 0 | 0 |
| TEMPLATED.family_teams | 1 | 0 | 0 | 5 | 0 | 0 |
| TEMPLATED.relation_labels | 1 | 0 | 0 | 5 | 0 | 0 |
| TEMPLATED.clauses | 7 | 12 | 146 | 12 | 5 | 12 |
| TEMPLATED.domain_gaps | 1 | 21 | 511 | 0 | 0 | 0 |
| TEMPLATED.domain_unruled | 1 | 5 | 169 | 0 | 0 | 0 |
| TEMPLATED.domain_unruled_headline | 1 | 5 | 40 | 0 | 0 | 0 |
| TEMPLATED.domain_waiting | 1 | 7 | 245 | 0 | 0 | 0 |
| TEMPLATED.domain_waiting_headline | 1 | 7 | 62 | 0 | 0 | 0 |
| TEMPLATED.decks | 1 | 20 | 344 | 5 | 0 | 20 |
| TEMPLATED.naming_footnote | 1 | 1 | 23 | 0 | 0 | 1 |
| TEMPLATED.model_heading | 1 | 1 | 15 | 0 | 0 | 1 |
| TEMPLATED.model_close | 1 | 1 | 10 | 0 | 0 | 1 |
| TEMPLATED.element_heading | 1 | 5 | 60 | 0 | 0 | 5 |
| TEMPLATED.function_plain | 1 | 5 | 60 | 0 | 0 | 5 |
| TEMPLATED.function_short | 1 | 5 | 49 | 0 | 0 | 5 |
| TEMPLATED.nature_pair | 1 | 20 | 213 | 0 | 0 | 20 |
| TEMPLATED.in_you | 1 | 25 | 436 | 0 | 0 | 25 |
| TEMPLATED.notice | 1 | 15 | 150 | 0 | 0 | 15 |
| TEMPLATED.try | 1 | 15 | 155 | 0 | 0 | 15 |
| TEMPLATED.condition | 1 | 9 | 176 | 0 | 0 | 9 |
| TEMPLATED.mode_plain | 1 | 5 | 60 | 0 | 0 | 5 |
| TEMPLATED.need_phrase | 1 | 5 | 44 | 0 | 0 | 5 |
| TEMPLATED.circle_close | 1 | 1 | 6 | 0 | 0 | 1 |
| TEMPLATED.need_pattern | 1 | 1 | 11 | 0 | 0 | 1 |
| TEMPLATED.bridge | 1 | 2 | 30 | 0 | 0 | 2 |
| TEMPLATED.try_bridged | 1 | 10 | 93 | 0 | 0 | 10 |
| TEMPLATED.fn_clause | 1 | 12 | 87 | 0 | 0 | 12 |
| TEMPLATED.core | 1 | 3 | 39 | 0 | 0 | 3 |
| TEMPLATED.volume_clause | 1 | 5 | 33 | 0 | 0 | 5 |
| TEMPLATED.balanced_lines | 1 | 2 | 16 | 0 | 0 | 2 |
| TEMPLATED.dom_unseated | 1 | 1 | 18 | 0 | 0 | 1 |
| TEMPLATED.chapter_element | 1 | 25 | 782 | 0 | 0 | 25 |
| TEMPLATED.domain_element | 1 | 25 | 762 | 0 | 0 | 25 |
| TEMPLATED.catalyst_close | 1 | 5 | 126 | 0 | 0 | 5 |
| TEMPLATED.name | 1 | 0 | 0 | 1 | 0 | 0 |
| TEMPLATED.mode | 1 | 0 | 0 | 5 | 0 | 0 |
| TEMPLATED.needs | 1 | 7 | 63 | 0 | 0 | 7 |
| TEMPLATED.circle | 1 | 3 | 19 | 0 | 0 | 3 |
| TEMPLATED.five | 1 | 2 | 44 | 0 | 0 | 2 |
| TG_PATTERN.name_en | 9 | 7 | 34 | 2 | 0 | 7 |
| TG_PATTERN.target_domains | 9 | 0 | 0 | 18 | 0 | 0 |
| TG_PATTERN.line | 9 | 9 | 287 | 0 | 0 | 9 |
| TG_PATTERN.reading | 9 | 9 | 534 | 0 | 0 | 9 |
| TG_PATTERN.fused_line | 9 | 9 | 154 | 0 | 0 | 9 |
| TG_PATTERN.domain_lines | 9 | 18 | 404 | 0 | 0 | 0 |

## Appendix C. Every retired set

112 sets in `__ore`, by axis. [M1]

| Axis and set | Files | Units | Words |
|---|---|---|---|
| CONDITION . retired_2026-11-29_humanized | 5 | 5 | 98 |
| CONDITION . retired_2026-12-01_beta1_audit | 3 | 5 | 57 |
| ELEMENT_GOD . retired_2026-11-29_humanized | 50 | 206 | 5336 |
| ELEMENT_GOD . retired_2026-09-20_batch3 | 10 | 13 | 465 |
| ELEMENT_GOD . retired_2026-11-14_fw1 | 9 | 11 | 443 |
| ELEMENT_GOD . retired_2026-12-01_beta1_audit | 1 | 1 | 44 |
| ELEMENT_GOD . retired_2026-09-20_nurture | 4 | 4 | 125 |
| ELEMENT_GOD . retired_2026-11-29_fw3 | 2 | 2 | 58 |
| ELEMENT_PAIR . retired_fn_body | 25 | 25 | 1526 |
| ELEMENT_PAIR . retired_base_personal | 25 | 25 | 1519 |
| ELEMENT_PAIR . backlog_dips_tg_pattern | 25 | 30 | 431 |
| ELEMENT_PAIR . retired_v3_definition_catalyst | 25 | 25 | 2857 |
| ELEMENT_PAIR . retired_v3_definition_friction | 25 | 25 | 2759 |
| ELEMENT_PAIR . retired_2026-11-29_humanized | 25 | 252 | 5325 |
| ELEMENT_PAIR . retired_2026-12-01_beta1_audit | 22 | 32 | 1759 |
| ELEMENT_PAIR . retired_2026-09-21_overlaps | 3 | 5 | 75 |
| ELEMENT_PAIR . retired_bonds_dip | 10 | 10 | 127 |
| ELEMENT_PAIR . retired_2026-09-20_evaluation_rulings | 2 | 12 | 219 |
| FAMILY . retired_2026-11-29_humanized | 5 | 5 | 55 |
| GOD . note | 10 | 10 | 120 |
| GOD . rulingRealm | 10 | 20 | 481 |
| GOD . chips | 10 | 0 | 0 |
| GOD . gifts | 10 | 30 | 546 |
| GOD . shadows | 10 | 30 | 491 |
| GOD . hiddenDynamic | 10 | 10 | 508 |
| GOD . outputs | 10 | 31 | 533 |
| GOD . frictions | 10 | 36 | 515 |
| GOD . domainSignatures | 10 | 80 | 1493 |
| GOD . sixRelations | 10 | 0 | 0 |
| GOD . retired_2026-09-20_evaluation_rulings | 10 | 10 | 82 |
| GOD . domains_round1_retired_2026-10-21 | 10 | 99 | 3317 |
| GOD . retired_2026-10-21_section_audit | 9 | 24 | 879 |
| GOD . retired_2026-11-14_rulings_round | 10 | 120 | 4213 |
| GOD . retired_2026-11-29_reaudit | 8 | 13 | 397 |
| GOD . retired_2026-11-29_au | 10 | 83 | 2539 |
| GOD . retired_2026-12-01_beta1_audit | 2 | 3 | 90 |
| GOD . retired_2026-11-29_fw3 | 1 | 1 | 46 |
| GOD . retired_2026-11-29_humanized | 1 | 1 | 26 |
| GOD . retired_2026-09-20_batch3 | 1 | 0 | 0 |
| POSITION . domains_round1_retired_2026-10-21 | 69 | 407 | 18399 |
| POSITION . retired_2026-10-21_section_audit | 38 | 53 | 2529 |
| POSITION . retired_2026-11-14_rulings_round | 70 | 410 | 16691 |
| POSITION . retired_2026-11-29_humanized | 70 | 569 | 16681 |
| POSITION . retired_2026-11-29_unshown | 70 | 70 | 3065 |
| POSITION . retired_2026-11-29_reaudit | 66 | 177 | 8097 |
| POSITION . retired_2026-11-29_au | 70 | 766 | 32183 |
| POSITION . retired_2026-11-14_dom_p1 | 20 | 48 | 2048 |
| POSITION . retired_2026-11-29_dom_p2 | 20 | 51 | 2216 |
| POSITION . retired_2026-12-01_beta1_audit | 8 | 8 | 329 |
| POSITION . retired_2026-11-14_p0_wording | 17 | 22 | 774 |
| POSITION . retired_2026-11-29_dom_fw2 | 7 | 7 | 168 |
| STEM . retired_2026-11-29_yn1 | 10 | 10 | 464 |
| STEM . note | 10 | 10 | 140 |
| STEM . ore_gifts_shadows_note | 10 | 10 | 250 |
| STEM . subtitle | 10 | 10 | 109 |
| STEM . chips | 10 | 1 | 4 |
| STEM . yourNature_phrase | 10 | 0 | 0 |
| STEM . elementIntro | 10 | 20 | 328 |
| STEM . manual | 10 | 40 | 3252 |
| STEM . energy | 10 | 0 | 0 |
| STEM . psych | 10 | 0 | 0 |
| STEM . archetypes | 10 | 0 | 0 |
| STEM . blocks | 10 | 246 | 15065 |
| STEM . retired_band_pools | 10 | 110 | 2729 |
| STEM . retired_thin_self_items | 10 | 10 | 196 |
| STEM . retired_door_audit_2026-09-16 | 7 | 32 | 717 |
| STEM . retired_derivation_law_2026-09-16 | 10 | 112 | 2308 |
| STEM . retired_inner_judge_2026-09-17 | 9 | 18 | 383 |
| STEM . retired_2026-09-20_evaluation_rulings | 2 | 4 | 89 |
| STEM . retired_2026-09-21_cold_read | 10 | 58 | 1325 |
| STEM . retired_2026-10-17_diagnosis | 10 | 10 | 1320 |
| STEM . retired_2026-10-27_manifesto_l1 | 10 | 1 | 4 |
| STEM . retired_2026-09-20_batch4 | 3 | 4 | 108 |
| STEM . energy_faces_retired_2026-11-14_ef1 | 1 | 10 | 414 |
| STEM . who_retired_2026-11-29_cc5 | 1 | 1 | 28 |
| STEM_BAND . retired_2026-10-17_band_card | 30 | 90 | 2882 |
| STEM_BAND . yourNature_desc_retired_2026-11-29_cc3 | 30 | 30 | 1712 |
| STEM_BAND . retired_2026-11-29_fw3 | 1 | 1 | 56 |
| STEM_BAND . yourNature_desc_retired_2026-12-01_beta1_audit | 3 | 3 | 224 |
| STEM_BAND . retired_2026-09-20_evaluation_rulings | 2 | 2 | 114 |
| TEMPLATED . retired_2026-10-21_section_audit | 3 | 65 | 1478 |
| TEMPLATED . retired_2026-11-14_polish | 1 | 187 | 4101 |
| TEMPLATED . retired_2026-11-14_never_shown (AM5 A) | 1 | 25 | 324 |
| TEMPLATED . retired_2026-11-14_polish_two | 1 | 140 | 3501 |
| TEMPLATED . retired_2026-11-14_pillar3 | 1 | 2 | 20 |
| TEMPLATED . retired_2026-11-29_humanized | 3 | 191 | 7133 |
| TEMPLATED . retired_2026-11-29_humanized_fix | 1 | 1 | 29 |
| TEMPLATED . retired_2026-12-01_beta1_audit | 2 | 27 | 715 |
| TEMPLATED . retired_2026-10-17_balanced_lead | 1 | 2 | 36 |
| TEMPLATED . retired_2026-10-17_diagnosis | 3 | 14 | 245 |
| TEMPLATED . retired | 3 | 3388 | 66193 |
| TEMPLATED . retired_2026-11-14_rulings_round | 2 | 165 | 4357 |
| TEMPLATED . retired_2026-11-14_dom_p1 | 1 | 6 | 149 |
| TEMPLATED . retired_2026-11-29_dom_p2 | 2 | 9 | 237 |
| TEMPLATED . retired_2026-11-29_unshown | 1 | 41 | 1271 |
| TEMPLATED . retired_2026-11-29_reaudit | 2 | 65 | 2493 |
| TEMPLATED . retired_2026-11-29_r4 | 1 | 1 | 60 |
| TEMPLATED . retired_2026-11-29_au | 2 | 79 | 2231 |
| TEMPLATED . retired_2026-11-30_tense | 1 | 30 | 798 |
| TEMPLATED . domains_round1_retired_2026-10-21 | 1 | 18 | 492 |
| TEMPLATED . retired_2026-11-29_cc5 | 1 | 2 | 12 |
| TEMPLATED . retired_2026-11-14_bc1 | 1 | 1 | 5 |
| TEMPLATED . replaced_2026-12-02_2026-12-02_world_wood-snake_lived | 1 | 0 | 0 |
| TEMPLATED . replaced_2026-12-02_2026-12-02_rename_54 | 1 | 0 | 0 |
| TG_PATTERN . retired_2026-11-29_humanized | 9 | 27 | 911 |
| TG_PATTERN . domains_round1_retired_2026-10-21 | 9 | 31 | 696 |
| TG_PATTERN . retired_2026-11-14_rulings_round | 9 | 22 | 450 |
| TG_PATTERN . retired_2026-11-29_reaudit | 2 | 2 | 41 |
| TG_PATTERN . retired_2026-10-21_section_audit | 3 | 4 | 71 |
| TG_PATTERN . retired_2026-11-29_au | 1 | 1 | 23 |
| TG_PATTERN . retired_2026-11-14_fw1 | 1 | 1 | 50 |
| TG_PATTERN . retired_2026-12-01_beta1_audit | 1 | 1 | 23 |
| FUNCTION_METRICS . retired_gloss | 5 | 75 | 920 |

## Appendix D. The rewrite experiments

24 runs under `Database/Rewrites`. Each holds candidates for the 庚 golden chart or one core element, with the gate findings. None is truth. [M1]

| Run | Cell files | Units | Words | Filed |
|---|---|---|---|---|
| codex-benchmarked | 15 | 58 | 2037 | 2026-09-29 |
| codex-blind | 15 | 58 | 2092 | 2026-09-23 |
| fable-v07 | 15 | 58 | 2501 | 2026-09-30 |
| fable-v07-b | 12 | 12 | 407 | 2026-09-30 |
| fable-v071 | 15 | 286 | 12001 | 2026-10-14 |
| fable-v071-b | 15 | 65 | 3178 | 2026-10-14 |
| fable-v072 | 15 | 286 | 11956 | 2026-10-14 |
| fable-v072-b | 15 | 65 | 3167 | 2026-10-14 |
| fable-v072-cap45 | 15 | 286 | 10591 | 2026-10-14 |
| fable-v072-cap45-b | 15 | 65 | 2722 | 2026-10-14 |
| fable-v073 | 5 | 106 | 2631 | 2026-10-14 |
| fable-v074 | 15 | 286 | 10488 | 2026-10-14 |
| fable-v074-b | 15 | 65 | 2716 | 2026-10-14 |
| fable-v075 | 15 | 286 | 10486 | 2026-10-15 |
| fable-v075-b | 15 | 65 | 2720 | 2026-10-15 |
| fable-v075-earth | 15 | 286 | 10324 | 2026-10-16 |
| fable-v075-earth-b | 15 | 65 | 2650 | 2026-10-16 |
| fable-v075-fire | 15 | 288 | 10505 | 2026-10-15 |
| fable-v075-fire-b | 15 | 67 | 2755 | 2026-10-15 |
| fable-v075-water | 15 | 286 | 10381 | 2026-10-16 |
| fable-v075-water-b | 15 | 65 | 2687 | 2026-10-16 |
| fable-v07p | 15 | 59 | 2517 | 2026-10-14 |
| fable-v07p-b | 12 | 12 | 446 | 2026-10-14 |
| owner-northstar | 15 | 58 | 2064 | 2026-09-29 |
