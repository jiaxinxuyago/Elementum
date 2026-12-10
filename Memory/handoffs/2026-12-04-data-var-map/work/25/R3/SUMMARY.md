# R3 mend (8 December 2026): the two should fix points of the round 3 check

Head after the mend and the rebase: **84d3016f**, six local commits on origin/main a6fd109b, in scratchpad/wtR3. Not pushed.

## Point 1: source.also

Nine entries added on five records of `Reading/Database/datamap/variables.json`. Each was read in the code first. `scripts/mend/add-also.mjs` refuses an entry unless the file, the line, the name and the words are on that line.

| Record | Added | What is on the line |
|---|---|---|
| `code.AlmanacViews.season_month_line` | `AlmanacViews.jsx:483` | The same season line as :391, in AlmanacMonthOld, the month page the live site draws while DP2 is off |
| `code.AlmanacYearB2.lock_whole_year` | `AlmanacViews.jsx:557 Lock` | The same Advisor lock sentence, in AlmanacYearB1 |
| `code.RunSequence.body_mind_line` | `MergedViews.jsx:444` | The same sentence in RunPage (p.mg-you) |
| `code.RunSequence.body_mind_line` | `ReadingDayMasterCard.jsx:121` | The same sentence in ConditionReading (p.cr-you) |
| `code.stars.STARS` | `engine/depth/stars.js:104 kongwang` and `:115 kongwang` | The zh and en of the Empty Seat typed again in starsOf and arrivingStars |
| `tpl_relation_row · pattern` | `JourneyStage.jsx:841`, `:856`, `:864` | "{El} is your {Fn}" in the older design, the names in bold, at 856 and 864 the words in span.ik-is |

- `scripts/mend/also-check.mjs`: 36 records, 124 entries (115 and 9), 64 with a name, 0 problems (a real file and line, the name on the line).
- Each of the five records has a sentence added to its notes that names the mend.
- One thing differs from the check's words. Line 557 sits in AlmanacYearB1, which is the Fallback of the year kit. With DP2 off the live site draws AlmanacYearOld, which holds no such sentence. The place is listed all the same, because the words are there.

### The search of all 36 records

Two scripts in `scripts/mend/`, both read the units of each record from the content file and every js, jsx, mjs and ts file of `Elementum_App/src`, `workers` and `supabase` (185 files, generated files apart).

- `places2.mjs`, the wide net: every fixed piece of a unit of 4 letters or more (2 for Chinese), cut at the {slots}, on any line. 6,445 lines outside the listed places before the mend. Too many to be a list, used to look up a variable by eye.
- `places3.mjs`, the strict pass: a line counts when it holds every fixed piece of a unit (the line after it read with it). A one word unit under 8 letters counts only as a whole string or JSX text. A hit is listed, in the block a named entry opens, or outside. 686 lines outside before the mend, 677 after (`places3.out.txt`). The nine that left are the nine added (`places3.before-after.diff.txt`).
- By hand, after the scripts: a grep of the distinct words of every template variable, of every star name in zh and en, of the stage, lift, stand and tie words, of the Codex titles and of the measure labels.

I read the 677 remaining lines by variable. None is a missing place. What they are:

- Other variables' words that share a word: "Day Master" and "Life Chapters" as section names, "Today", "This month", "This year" as page titles, "Even" in three tables that are each listed on their own record, the tie words as keys of the engine.
- Reading prose in the content modules (k2.js, archetypeSource.js, positions.js) that holds a short piece such as "is your".
- Comments.

Places I judged and did not add:

- `components/journey/BlueprintFigures.jsx:26` TIE_WORD: six of the seven tie verbs, keyed by the bond kinds of a chart. S6 lists it under "For the J batches" as words the map never counted, and the check let that stand. I left it there. The director may want it under `source.also` of `code.compatMetrics.TIE_WORD` instead, since the words are the same.
- `components/journey/JourneyStage.jsx:1834` and `:1895`, `components/journey/journeyData.js:632`: "{El} is your core" and "{El} is your Core". The map knows this sentence as `tpl_share_coreline · pattern` (obsolete.json, ruled drawn nowhere at JourneyStage.jsx:1893). Lines 1834 and 632 hold the same words and the map names neither. Line 632 is drawn at JourneyStage.jsx:543 and as an alt text at EnergyJourney.jsx:354.
- `components/journey/journeyData.js:692`: "{El} is your {Fn}, and " is a prefix the code cuts off a reading. It is not drawn.
- `components/journey/JourneyStage.jsx:848`: "Nothing to force" with other words after it than the unit `cond_balanced`.
- `components/reading/chaptersResolve.js:210`: a longer sentence that begins "You are in your". pages.json notes it apart.
- `components/dashboard/tabs/CompatB1.jsx:319`: "Between the two of you", an eyebrow, not the stand word "Between the two".

## Point 2: the J lists

Added in the main folder, each read on its line in the code. No word moved.

- `work/25/S4/SUMMARY.md`: almanacResolve.js:189, "A" or "An".
- `work/25/S5/SUMMARY.md`: V5Views.jsx:259, 262, 265, 273 (the labels around the AcrossChart lines) and ChartResonanceScreen.jsx:99 to 107, 118, 144 (the hour finder's own words).
- `work/25/S6/SUMMARY.md`: AlmanacDayB1.jsx:333 "The ten gods", the door label "The terms, in the Codex" at its six places, MetricBars.jsx:62 and 66.

These six lines are on origin/main since the notes commit 25dfc116. They are notes, so they are not in the mend commit.

## Proof on 84d3016f

- Rebase: six commits onto origin/main a6fd109b, no conflict, no file merged by hand. Outside the notes the tree equals the head before the rebase (4b1f7adc).
- Twin tool exit 0. Map steps: wrote 0, twin, wrote 0, `--check` exit 0 (815 generated files agree).
- `build-reading-content.mjs` exit 0 and `--check` exit 0: 8,403 units of 262 variables. `reading-content.json` is byte for byte the file of 1482a04d (cmp). `source.also` does not show in it.
- The mend commit holds 31 files: `variables.json` typed, 30 written by the tools (the map documents, the workbook, the dev copy, 5 by_variable records in json and md, 5 placeholder templates, 4 README tables, tpl_almanac.md and tpl_journey.md whose read-only rows now name the added files, the sync base, the written files list, the recount). No station JSON, no lock base, no app file.
- `lockBase --check`: 793 words as moved. `sync-md-to-station.mjs --check` exit 0, 268 twins.
- eslint 0 errors, 91 warnings. `npm run check` exit 0, tree clean after it.
- `npm run build` exit 0. The live dist against a live build of origin/main a6fd109b: 334 files each, `diff -rq` empty. No DevBar, data-devbar or dataVarMap in it.

## Not done

- The dev build (VITE_DEVTOOLS=1) was not compared.
- The base worktree of the dist compare is removed, so only the log and the result stay (`logs/mend/`).
