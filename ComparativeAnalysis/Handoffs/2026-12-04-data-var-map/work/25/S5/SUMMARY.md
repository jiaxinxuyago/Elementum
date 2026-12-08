# B26 S5 summary: new tpl_journey and tpl_hour_finder

Builder of batch S5, 8 December 2026. Worktree `scratchpad/wtS5`, one local commit e1f537b3 on origin/main bf5bb2ff (3937b929 plus notes). Not pushed. Ledger: `PROGRESS.md`. Evidence: `scripts/`.

## What is done

All 8 variables have their words in two new station files, and their map records point there. 42 units, each read from the code by script (`scripts/spec.mjs`, `scripts/write-station.mjs`). The long bodies and the ROUNDS table are picked from the files by pattern, so no word is typed in the scripts.

| Variable | Station key | Units (forms) |
|---|---|---|
| `code.journeyData.words_sheet` | `tpl_journey.json` `candidates.words_sheet` | 9 (core, cond, cond_balanced, cat, fric, seat, gate, decade, star) |
| `code.RunSequence.body_mind_line` | `tpl_journey.json` `candidates.body_mind_line` | 1 |
| `code.journeyData.mechTitle` | `tpl_journey.json` `candidates.mech_title` | 2 (core, other) |
| `code.V5Views.AcrossChart` | `tpl_journey.json` `candidates.across_chart` | 9 (decade_one, decade_many, decade_one_aged, decade_many_aged, returns_one, returns_many, period_day, period_month, period_year) |
| `code.JourneyStage.v5Next` | `tpl_journey.json` `candidates.next_chapters` | 1 |
| `code.ChartResonanceScreen.ROUNDS` | `tpl_hour_finder.json` `candidates.rounds` | 15 (1.question, 1.answers.1 to 3.answers.4) |
| `code.ChartResonanceScreen.confNote` | `tpl_hour_finder.json` `candidates.conf_note` | 3 (high, moderate, approximate) |
| `code.ChartResonanceScreen.result_templates` | `tpl_hour_finder.json` `candidates.result` | 2 (runner, add) |

- Address: `unit(<variable>, 'one', <form or '-'>)`. The fill-ins are `{name}` tokens for what the code computes. Each key has a `$provenance` row (batch `B26 S5`) with its code lines, what each fill-in stands for, and the glue the code keeps.
- Station files made: `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_journey.json` and `tpl_hour_finder.json`, with their md twins written by the twin tool. No generator reads either file, so no app module changes.
- The condition clause of Balanced fills `{balanced_line}` with the closing line of Balanced (FOLD_VERDICT.Balanced in code).
- `variables.json`: the 8 records point at the station. Each `source.also` lists every code place that still holds the words (21 places, file:line, a name only where it is on that line). `NOT_IN_STATION` is off. The notes say the app still reads code until its screen batch (R7 for journeyData.js, J1 for JourneyStage.jsx, RunSequence.jsx and V5Views.jsx, J4 for ChartResonanceScreen.jsx). `lock_base` holds the 42 words (`lockBase.mjs --write`). The md shows all 42 read-only.
- Counts the map changes: `words_sheet` goes from 8 to 9 (the condition body has two clauses, Channel or Refill, and Balanced). `across_chart` goes from 3 to 9. It now holds the two DP2 lines, the plural forms of the return line and the three period names the code joins into `{periods}`. The other six keep their count.
- The ROUNDS tags stay in code. They score the hours and act as keys (Q35).

## Proof

`scripts/proof.mjs` (out `scripts/proof.out.txt`), exit 0:
- 42 of 42 units read back with `unit()` from the built content file equal the code words. Each source piece is found in its code file, and the app source files equal origin/main's (0 differ).
- 58 of 58 renders: the code's own expression gives the same string as `fill(unit)`. journeyData.js is imported whole and `buildGlossary` is called for the three conditions. DEPTH_WORDS, ROUNDS and confNote are evaluated from their files. The templates and the JSX text are run on test values under DP2 and on the live build. The returns line is built from the station's own period names.
- Content file: 7,922 units of 234 variables (base 7,880 of 226). Base units changed 0, removed 0. Added 42, all of them in the spec. The bag of words is equal for every old variable, and `out_of_reach` is equal.

## Every tool that writes these files

`scripts/tools-proof/prove-tools.sh` (out `prove-tools.out.txt`), run on a scratch worktree of the commit: 63 passed, 0 failed. No tool needed a mend.
- These modes leave both files byte for byte the same: the twin tool (default, `--restore`), the map tool (default, `--check`), the content tool (default, `--check`), `lockBase.mjs` (`--check`, `--write` again), the sync with no edit (`--check`, `--dry`, default, `--no-code --check`). The seven content generators also do, in their default and `--check` modes, and so do `build-year-content --gate` and `export-reading-templates` (check).
- An md edit of a locked word, one in each file: the sync, `--dry`, `--keep md` and `--keep json` write nothing and name the code file, and `sync --check` fails. The twin tool stops, and the md keeps the typed word.
- A hand edit of a locked word in the JSON: the content tool refuses to build and names the word, and the content file is unchanged. `--check`, `lockBase --check` and `sync --check` fail. A key renamed by hand is named by `lockBase --check`.
- Lock taken off, as a screen batch would: three md edits (`rounds[1].answers[1]`, `result.add`, `across_chart.period_month`) sync. Only those three words change, the old words go to `__ore`, rounds keeps its shape (3 items, 4 answers each), and the content file carries the new words.
- Not run: `export-reading-templates.mjs --harvest`, which the rules forbid (it removes the whole station folder and rebuilds it from code). The generators' `--adopt` modes each write only their own named station file (a constant path in each tool). They were read, not run.

## Gates

- The four map steps: map exit 0, twins exit 0, map again wrote 0, `--check` exit 0. `build-reading-content.mjs --check` is current.
- `npm run check` exit 0 (`scripts/check.out.txt`): eslint 0 errors and 91 warnings, the recount gives no warning, and 261 twins agree.
- `npm run build` exit 0. The live dist matches origin/main's byte for byte: `diff -rq` is empty (`scripts/dist-diff.txt`). No screen imports the content file yet, so no reading-content chunk exists. No DevBar, data-devbar or dataVarMap.

## For the J batches

These words live only in code, and the map never counted them as variable words. They were not moved.
- `Elementum_App/src/components/journey/V5Views.jsx:173` and `Elementum_App/src/components/journey/DepthViews.jsx:135`: after "You are in your {chapter}" (named in the `source.also` of `code.JourneyStage.v5Next`), the decade clause " · {a or an} {persona} decade".
- `Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx:148`: "The {animal} Hour", the result title on the live build. The page note says it is not drawn, which holds under DP2 only.
- The word sheet's labels (Core, Grow, Release, Seat, Gate, Decade, Star) stay in code as fixed labels of the page. J1 owns JourneyStage.jsx, which holds DEPTH_WORDS, so the J1 switch has to cover `code.journeyData.words_sheet` too. Its list does not name it today. The lock on `words_sheet` holds until R7 and J1 both take their places out of `source.also`.
- `Elementum_App/src/components/journey/V5Views.jsx:259, 262, 265, 273`: the labels around the AcrossChart lines: "{NAME} ACROSS YOUR CHART" (259), "When it comes" (262), "Age" (265, under DP2), "When it returns" (273). (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)
- `Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx:99 to 107, 118, 144`: the hour finder's eyebrow "Chart Resonance" (99), its title "Discover your birth hour" (100), its opening paragraph (101 to 106), "Begin →" (107), "{n} of {N}" (118) and the eyebrow "Your hour resonates with" (144). (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)

## Not done, or weak

- L0 has not landed. After it lands: rebase, keep main's side of every generated file, then rerun the twin tool, the four map steps, `build-reading-content.mjs` and its `--check`, then `scripts/proof.mjs <wt> origin/main` and the dist compare.
- The copy check reads each place in `source.also` as "cannot verify" because none of them is a table of plain entries. The lock is the guard, as in S2 and S3.
- The `{mark}` fill of `result.add` leaves two spaces when it is empty, as the app's own text does (the browser shows one).
