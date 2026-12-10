# Check of builder 15: B19 (720fc09) and B12 (c989c34)

Checked in my own worktree on c989c34 (base 2407d89). Logs beside this file.

## Verdict: PASS WITH NOTES

## Must fix
None.

## Should fix
1. DOMAIN_MEASURE_BAND: the name between `=` and `_` is never checked. A member changed from `weight=Weight_low` to `weight=Effort_low` passes the engine test (q_bandname.txt, exit 0) and the standing test `qa-data-var-map.mjs` (qa_bandname.txt, exit 0). Either compare the name with the name of the measure, or say in the comment that only the measure and the band are compared. The builder's summary says a changed band member fails: that holds for the band part only.

## B19: the engine test
- All six axes are compared cell by cell, plus DOMAIN_MEASURE and its product. Quick run: strays only. Full run: strays and unmet members. full.txt: 87/87, 17/17, 13/13, 42/42, 37/37, 5/5, 3, 9. Exit 0.
- Breaks on the map side (each exit 1, each cell named):
  - no list on PERIOD_LEAD (q_nolist.txt), and a members_rule in its place (q_rule.txt): the test names it.
  - a list one short (q_wronglen.txt), a duplicate with the count raised (q_dupe.txt), DOMAIN_MEASURE taken out (q_nodm.txt): the loader stops it first.
  - a renamed member: quick names the stray (q_rename.txt, q_stsmiss.txt). Full names stray and unmet on two axes (f_combo.txt).
- Breaks on the engine side, in a copy of src (q_engine.txt, exit 1): `core_even` renamed gives stray `body.core_level`. An extra key in domMeasure gives `extra` and `extra.low/mid/high`. A planted throw in yearSign gives "the engine threw 1858 times".
- Silent paths found: the band name (should fix 1). A cell the engine stops reaching passes --quick. That is by design and is said in the header and the README. The full run catches it.
- Time: full run 328 s and 285 s, quick 27 to 33 s, on 4 cores. The README and header say two and a half to four minutes and about twenty seconds. The machine was shared. Worth a look when the README is next touched.

## B12: REA_05
- Sections 1 to 3 read in full. Every cited path exists: the four datamap files, its README, REA_03A, the workbook, `dataVarMap.generated.json`, `00_NAMED`, `00_NEW_AXES/<TIER>`, `00_AXES.md`, `by_variable/00_INDEX.md`, `STEM/README.md`, `STEM.inscription.template.json`, `jia.json`, `tools/obsolete/build-field-map-xlsx.mjs`.
- The template example matches the real file (keys, variable, axis, first slot). The four slot states are the only ones in use: pointer 8707, empty 909, computed 756, unreachable 508. The station readers skip `.template.json`. `build-template-twins.mjs` calls `writeStationViews` last. REA_01 has two datamap blocks. REA_03 has headline plus M1 to M6.
- The four steps are listed in the right order: map tool, twin tool, map tool writing 0, --check.
- All hunks fall between lines 34 and 99, inside sections 1 to 3. Nothing else changed.
- Prose in the added lines: no em dash, no semicolon, no italic, no hedge, none of the banned words. The em dash and "not necessarily" on the sync-law line are old text.
- Notes: the heading of section 1 still says "three stations". Item 4 says the map is not a station, so it holds. Section 3 says --check "exits 1 when a generated file differs". It also skips outputs that repeat station text and passes templates that are behind. This is true for the outputs made from the source alone.

## Gates on c989c34
- eslint: 0 errors, 91 warnings. The two changed tool files are clean.
- `npm run check` exit 0 (check.txt not kept, tail clean).
- Map steps: 1 exit 0, 2 exit 0, 3 "wrote 0, unchanged 1418", 4 exit 0. Tree clean after (mapsteps.txt, step3.txt).
- `npm run build` exit 0. No DevBar, data-devbar or dataVarMap in dist.
- `git diff --stat 2407d89 c989c34 -- Elementum_App/src`: empty.

## Rebase
origin/main is 71ab0b9 (two notes-only commits after 2407d89). `git rebase --onto origin/main 2407d89` applies clean: 145e0ac, 8cf026c. range-diff shows both identical. Map --check on the rebased tree exits 0.

## Re-check of the mend (dd03401 on 689c370 and 12a4e8f, base origin/main 3eccd2f)

Verdict: PASS. Should fix 1 is closed.

- `git range-diff 2407d89..c989c34 3eccd2f..12a4e8f`: both commits are `=` (unchanged).
- The fix is in `tools/datamap/load.mjs`. Every member of a band axis, spelled `measure=name_band`, is checked three ways. The measure must be a member of the first part. The name must be that part's `member_names` entry. The band must be a member of the second part. All axes are indexed before the loop, so the order of the axes does not matter.
- Three breaks, each in a scratch copy of the source, each exit 1 with the cell named:
  - DOMAIN_MEASURE_BAND `weight=Effort_low` (my first break), wrong name: `npm run check`'s map test.
  - PAIR_MEASURE_BAND `chemistryX=Chemistry_low`, wrong measure: the map test and `qa-data-var-map-engine.mjs --quick`.
  - DAY_MEASURE_BAND `drive=Drive_middle`, wrong band: the map test and the map `--check`.
- No false alarm on today's data. The quick engine run exits 0. The full run was not repeated, because the mend leaves the engine-run logic as it was.
- Gates at dd03401:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0, and the tree is clean afterwards.
  - Map steps: 1 and 2 exit 0, 3 "wrote 0, unchanged 1418", 4 exits 0.
  - `npm run build`: exit 0. No DevBar, data-devbar or dataVarMap in dist.
  - No change under `src`.
- The time is now given as about five minutes and about thirty seconds, in the header and in the README.
- Note: the rule runs only on an axis where some member contains `=`. On a band axis with no `=` in any member, the rule does not run. For DOMAIN_MEASURE_BAND the engine test still fails on that case.
