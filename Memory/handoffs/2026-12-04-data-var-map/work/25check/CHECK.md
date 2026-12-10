# Check of B26 round 3 (S4, S5, S6), head 1482a04d

Checker: an agent that built none of it. Checked 8 December 2026 in four worktrees of my own in the scratchpad, since removed: wtR3c (the head, gates), wtR3c0 (06e8d10a, the base build), wtR3cx (experiments), wtR3cr (the rebase). Ledger: `LEDGER.md`. My compare script: `words.mjs` (output `words.out.txt`). My other scripts: `scripts/`. Their outputs: `out/`.

I formed my view from the code first and read the builders' notes in `work/25/` after.

## Result: PASS WITH NOTES

- The words are right: 74,389 checks against the app code over the 36 variables, 0 differences, all 523 units reached.
- Nothing in the app changed: the live dist is byte for byte 06e8d10a's.
- No tool loses a word or a key in any mode.
- The lock holds for all 523 words from the md side and from the JSON side, on all 36 records.
- No must fix. One should fix to mend before the push, because round 4 builds on this head: nine code places are missing from `source.also` on five records. Two of them are the places elementum.life draws today.

## Must fix

None.

## Should fix

### 1. `source.also` misses nine code places on five records

The round 2 lesson in BRIEF_S.md binds this round: list every code place that still holds a variable's words. 115 places are listed and all 115 are right (a real file and line, the name on the line). These nine hold the same words and are not listed:

| Record | Missing place | What is there |
|---|---|---|
| `code.AlmanacViews.season_month_line` | `components/dashboard/almanac/AlmanacViews.jsx:483` | The same line as :391, in AlmanacMonthOld, the month page the live site draws while DP2 is off |
| `code.AlmanacYearB2.lock_whole_year` | `components/dashboard/almanac/AlmanacViews.jsx:557` | The same Advisor lock sentence, on the older year page, the one the live site draws while DP2 is off |
| `code.RunSequence.body_mind_line` | `components/journey/MergedViews.jsx:444` | The same sentence in RunPage (p.mg-you) |
| `code.RunSequence.body_mind_line` | `components/reading/ReadingDayMasterCard.jsx:121` | The same sentence (p.cr-you) |
| `code.stars.STARS` | `engine/depth/stars.js:104` and `:115` | The Empty Seat's names typed again where the engine builds the star (zh and en) |
| `tpl_relation_row · pattern` | `components/journey/JourneyStage.jsx:841`, `:856`, `:864` | "{El} is your {Fn}" in the older design, the names in bold or in their own spans |

- Today nothing is wrong: each of the five records still names a code file, so its words are locked, and `words.mjs` compares these places too (0 differences).
- The risk is later. A screen batch switches the places its record lists and takes them out of `source.also`. With none left the lock comes off by itself. A place nobody listed would then still show the old words on a live page while the md lets the owner edit the word.
- Mend: add the nine entries to the five records, then the twin tool and the four map steps. The md rows of these words then name the added files too. `lockBase --check` is not touched by it.
- How I found them: `scripts/places.mjs` searches every src line for the fixed words of each unit and sets the hits against the listed lines.

### 2. The "For the J batches" lists miss a few words that live only in code

None of these is a word the plan said would move. They belong in the lists of `work/25/S4,S5,S6/SUMMARY.md` so the J batches meet them:

- `components/dashboard/almanac/AlmanacDayB1.jsx:333`: the Codex door note "The ten gods". The station holds four door notes (`code.AlmanacViews.CODEX_NOTE`). This fifth one is typed at the door and counted nowhere.
- The door label "The terms, in the Codex" (AlmanacViews.jsx:369 and :572, AlmanacYearB2.jsx:146, AlmanacDayB1.jsx:333, CompatB1.jsx:342, DepthViews.jsx:59).
- `components/journey/V5Views.jsx:259, 262, 265, 273`: "{NAME} ACROSS YOUR CHART", "When it comes", "Age", "When it returns", the labels around the AcrossChart lines.
- `components/dashboard/ChartResonanceScreen.jsx:99 to 107, 118, 144`: the hour finder's eyebrow, title, opening paragraph, "Begin →", "{n} of {N}" and "Your hour resonates with".
- `components/journey/MetricBars.jsx:62, 66`: "HOW YOUR {FN} MEASURES" and the " or " that joins the two ends.
- `components/dashboard/almanac/almanacResolve.js:189`: "A" or "An", the {A} of `ahead.year`.

## Notes

- **The counts that changed, judged.** Each is explained in the builders' notes and each matches the code.
  - `POSITION.slot_zh` 7 to 70: the 70 seat files each hold their seat name. Member the seat, form the god of the file.
  - `code.journeyData.words_sheet` 8 to 9: the condition body has two frames (Channel or Refill, and Balanced).
  - `code.V5Views.AcrossChart` 3 to 9: the two DP2 lines, one and many, and the three period names.
  - `code.CompatB1.measuresHead` 6 to 8: each choice of You or They is a form, so no word of the headline stays in code.
  - `code.CodexScreen.ref` 7 to 10: band or none, dominant or none, one or many. The Void entry gives no line in code and has no unit.
  - `code.compatMetrics.TIE_WORD` 7 to 14: the engine has two tables, the pair words (compatMetrics.js:79) and the day verbs (dayMetrics.js:65).
  - `code.MetricBars.stand_words` 5 to 10: a level measure and a thread say their stand in different words.
  - `code.compatMetrics.labels` 9 to 11: both threads carry their two ends.
  - `code.dayMetrics.facts` 142 to 34 and `code.compatMetrics.facts` 53 to 35: the frames, as the plan says. I counted the sentences in the engine by hand: 34 and 35.
- **Glue the code keeps.** The frames leave these in code, each named in its `$provenance` row: the space between `also_touched.also` and `quiet` (and their order on the year page), the space before `measures_head.highest`, the full stop, " energy." and the aria tails after the relation row, the number words of the lasting frames, Yin and Yang, the article of `ahead.year`.
- **`POSITION.slot_zh` holds 7 words 70 times.** Once its lock is off, a change to one seat name has to be made in ten files. Nothing checks that the ten agree.
- **day_measures.json and pair_measures.json.** Besides the new keys, two header notes were rewritten (`candidate_note`, `status_note`). They are not reading words. `sources` names BACKLOG.md twice with different rulings. The files sit in `1_TO_WRITE` and now say LIVE for the facts and labels, with the ask lines still to write.
- **The almanac `--adopt` mend works and is needed.** With main's tool on the head station the 8 S4 keys, the top `__ore`, `__to_write` and `$provenance` are gone (1,390 string leaves). With the mended tool 0 are lost. A caution that is not a defect: its only handoff is the October one, so a real run puts 244 later units back to their October words (the later words kept in `candidates.__ore.retired`).
- **One locked edit holds back the whole md twin**, as in round 2. The word stays in the md and is named.
- **The by_variable records of the 14 S6 variables** list members and state, not the words (the builder says so). The words show in the md twin beside the card.
- **The stack's base.** The five commits sit on 0d718aa8, not 06e8d10a. Between the two only notes changed, so every compare against 06e8d10a holds.
- **Not done:** the dev build (VITE_DEVTOOLS=1) compare. The live build was compared.

## Evidence

### 1. Words

- `words.mjs` reads the code of the tree itself: tables sliced from the source or imported, each template's own expression sliced from its line and run with real values, the JSX text of each line with its expressions run, and the engine and the resolvers run on 500 seeded invented charts (never the birth the rules name).
  - S4: `positionTerm`, `positionZh` and `SLOTS` for 10 gods by 7 seats and `resolvePositions` on 200 charts. The relation row at 17 code places with each tail. `measuresHead()` itself on 12 sets of bars. The landing clause for 3 periods by 6 verbs by 4 gates.
  - S5: `buildGlossary` for the three conditions, `buildElementScreen` on 60 charts for the mechanism title, the AcrossChart lines for one, two and three decades and every mix of periods, the hour finder tables.
  - S6: each Codex `ref()` on mock charts and on 40 engine charts, the stars from the engine tables and from the engine run, 3,000 `dayMetrics` runs (38,760 fact sentences) and 2,400 `compatMetrics` runs (28,767), every sentence matched to a frame of its own measure with values from closed lists.
  - Result: 36 variables, 74,389 checks, 0 differences, 523 of 523 units reached (`words.out.txt`).
  - Mutation test: one word changed in each of the 36 variables in a scratch content file (`--content`). All 36 were caught.
- The content file (`out/content_cmp.txt`): main's 7,880 units all unchanged, 523 added in exactly the 36 changed records, each count equal to the map's `units`, `out_of_reach` and `about` the same, the order of main's variables kept. Every member of the 36 is a member of its axis.
- The station JSON against 06e8d10a, leaf by leaf (`out/station_diff.txt`): tpl_almanac +93 leaves (8 keys and their provenance rows), tpl_compat +18, 0 removed and 0 changed in both. day_measures and pair_measures: the empty `candidates` filled, provenance and sources rows, the two header notes. 9 new files. The 36 placeholder templates and the by_variable pages are generated, and the map tools write 0 over them.
- `variables.json`: exactly 36 records changed. `keys` and `fixed` unchanged.

### 2. Nothing missing

- Code to station: every table entry and every sentence the code makes was compared. Station to code: every unit was reached. So no member or form is missing on either side.
- No word the plan named to move is left only in code. The plan's 13 S4 variables, S3's `lock_whole_year`, the 8 of S5 and the 14 of S6 are all in the station.
- Words in code the map never counted: the builders' three lists, plus should fix 2.

### 3. Tools (`scripts/tools_test.sh`, `out/tools_test.txt`)

On wtR3cx, with a snapshot of every leaf of the 269 station files before and after each run (`scripts/snap.mjs`):

- Default and `--check` of the almanac, chapters, depth, stars, domains and year tools and dm-pools: exit 0, tree clean.
- chapters `--adopt`, `--polish --retire` and `--fix`, depth `--adopt`, stars `--adopt` (handoffs made from the station with two words changed and a pass-through gate), year `--adopt` (the real batch folder, 0 adopted), almanac `--adopt` (the real handoff, also run twice), the twin tool, the md sync with no edit: 0 strings lost in every run, every replaced word in `__ore`, the round's station keys unchanged in every run.
- Two md twins deleted: the twin tool writes them back byte for byte.
- An md sync of three unlocked words beside the round's words: written, the old words in `__ore`, the round's words untouched.

### 4. The lock

- md side, one word at a time (`out/lock_md.txt`): `void_line` (S4), a POSITION `term` and `tpl_hour_chip` (S4, the `switched_from_code` records), `mech_title.core` and a round answer (S5), LIFT `word.Even` and day `facts.drive.void` (S6, 00_ folders). Each: sync exit 1, the row named with its code files, 0 station files changed, the content file unchanged, the typed md kept, and the twin tool after it stops and keeps the md.
- md side, all at once: one read-only row changed in each of the 85 twins that hold the round's words. One sync run: exit 1, 85 twins named, nothing written.
- JSON side, all 36 records (`out/lock_json.txt`): one locked word of each changed by hand. 36 of 36: `lockBase --check` exit 1 and named, the content tool refuses and the content file stays byte for byte, its `--check` exit 1.
- `npm run check` with a hand-edited word of each batch (`out/npmcheck_red.txt`): exit 1 three times, the word, its variable and its code file named, the content file unchanged.
- The two extensions together: the 5 `switched_from_code` records and the 14 records in 00_ folders are among the 36 above. `lockBase --check` on the clean head: 793 words (270 and 523). `lock_base` has one entry for each of the 523 units. 523 read-only rows in the md.
- The rules, attacked: `switched_from_code` deleted or emptied, `source.also` emptied, `lock_base` deleted, one hash changed. Each turns the map or the lock check red.
- An unlocked word still syncs (item 3).
- `NOT_IN_STATION` is on none of the 36. All 36 notes say the app still reads code.

### 5. The app

- Under `Elementum_App/src` only `content/reading-content.json` and `components/dev/dataVarMap.generated.json` changed. No slice, no worker, no public file, no package file. Tools changed: `build-almanac-content.mjs` and five files of `tools/datamap/`.
- The live dist of 1482a04d is byte for byte 06e8d10a's: 334 files, `diff -rq` empty. No DevBar, data-devbar or dataVarMap in it. Both builds exit 0.
- Gates on 1482a04d (`out/gates.txt`), the tree status empty before and after each step:
  - eslint: 0 errors, 91 warnings.
  - The four map steps: wrote 0, twins exit 0, wrote 0, `--check` exit 0.
  - `build-reading-content.mjs --check`: current, 8,403 units of 262 variables, 1.68 MB.
  - `sync-md-to-station.mjs --check`: exit 0, 268 twins.
  - `npm run check`: exit 0, writing nothing.

### 6. Rebase

origin/main is 77a37b64 (notes only past 06e8d10a). The five commits rebase onto it cleanly (head b63db2fa in my scratch worktree). The result differs from 1482a04d only in 28 note files. On it: map `--check` 0, the content check current, sync `--check` 0, `lockBase --check` 0.
