PASS

# Phase 3, second check: the corrections confirmed by running

Date 2026-12-04, 12:52 to 13:10 UTC. Everything below was run, nothing is taken from the builder's report. Source hash `c9a1438c73c2` (the changed `axes.json` and `obsolete.json`). The checker changed nothing but this file and `work/3/qa2/`. Every test that writes ran on a fresh copy of the repo under the scratchpad (`qa3/repo2`). No git command that writes.

Blockers: 0. Should fix: 1 (new, small). Notes: 4.

## 1. The parsers again, on the new source

The readers of the first check, brought to the new layouts and kept apart in `work/3/qa2/` (output: `qa2/run_real_tree.txt`). 0 differences everywhere.

| What | Source | Output | Differences |
|---|---|---|---|
| REA_03 M3: axes, basis, proof, members | 133 | 133 | 0 |
| REA_03 M4: variables | 358 | 358, each once | 0 |
| REA_03A: pages and bindings, and the M5 index with its anchors | 135, 1,600 | 135, 1,600 | 0 |
| REA_03 M6: obsolete rows, with `file_names` on 100 of them | 265 | 265, each once | 0 |
| M2 totals and M1 flags, every number recomputed | | | 0 |
| The workbook: Pages 38,400 cells, Variables 10,382, Axes 2,261, Obsolete 3,975, Axis members 6,902, Keys 175, By axis 2,527 (133 rows now), Totals 171 rows, Flags 2,066 rows | | | 0 |
| The slim copy: 133 axes, 358 variables, 135 pages, 1,042 fields, 1,600 bindings | | | 0 |
| REA_01 addendum | | | 0 |

289 links in the two documents resolve (the contents table of REA_03 now links to an anchor above each section). The hidden hash of the workbook equals `_generated.json`. The slim copy has exactly the keys of section 7. No axis of the slim copy holds more than thirty members: `JIAZI` (sixty in the source) gives `rule` and the four samples 甲子, 乙丑, 丙寅, 癸亥, and M3 prints the same. Sizes: REA_03 397,359 bytes (388 KiB), REA_03A 279,448 (273 KiB), the slim copy 840,398, the workbook 498,492.

## 2. S1 to S8, each by its own test

| Item | Done | The test |
|---|---|---|
| S1 | Yes | `Axes!E4` set to 99 with the hidden sheet left alone: `--check` exit 1, "1 cell differ from the source (Axes!R4C5)". A header cell edited: exit 1. A row added to Axes: exit 1. One thing left: see the should-fix below |
| S2 | Yes | On the real source the loader passes. On a broken copy each rule fires with one line: "ELEMENT_PAIR_OTHER: 25 less 6 is not 20", "locked_for advisor is not under from seeker", "icon.el carries NOT_IN_STATION, which its variable does not, and the field's flag_note does not name it", and with the note of `codex.hub` · Entry explanation taken away "locked_for free is not under from free". The head of `load.mjs` lists every rule left out |
| S3 | Yes | `QA_FAKE` × 7 added: `qa-data-var-map` exit 1, "no proof and no reason named. Add one to PROOFS or to NO_PROOF". Without it: 118 of 133, exit 0. A member dropped from `K2_FUNCTIONS`, `ROLE_ORDER`, `STAR_DAY`, `TIERS` and one scroll strip removed: exit 1 each, as before |
| S4 | Yes | The definitions read "V = vocabulary constants owned by REA_02, never a generation target", with the sentence that sets V apart from the type `text.vocab` |
| S5 | Yes | R6 and R7 are items 5 and 6 of §7 "Still open", in the words of the old §11, each with a dated line that is true (`reading.wordsheet` joins `CONDITION.defline`, and `elementIntro` is the live Mentor variable). The §11 row names R5 alone. The §5 row names the three templates, and the row `ore.TEMPLATED.retired_2026-10-17_diagnosis.in_candidates` prints "Files: tpl_carry_row, tpl_pool_bridge, tpl_pool_note" in M6 and in the Obsolete sheet. No file of the folder `TEMPLATED` is now unnamed in the map. A new row says where the renamed and never-written names went |
| S6 | Yes | "by area, then in the order of the source" in M5 and REA_03A. "draws them together or picks between them". With `STEM.manifesto` made partial in a scratch source the blocks print "8 variables are partial: the table gives what is written of each" and no longer claim the calendar. The members sentence states the rule of thirty |
| S7 | Yes | See point 1 |
| S8 | Yes | M1 and M2: "20 written (2 years). 10 due each year" for each of the seven. The units table: Units = Written + Missing on every row (all: 8,115 = 7,787 + 328) with 480 under Never written. REA_03A prints the note of the field under the tables of `codex.hub` and `codex.entry` |

## 3. The staleness cases, all of them again, and more

`qa2/staleness.py`, output in `qa2/staleness.out.txt`. 41 cases, 40 as they should be.

- Exit 1, as it should: a count changed on the axis alone, a count changed through the source, a field renamed, a count edited in the axes block of REA_03, a number in its totals block, a row deleted from its obsolete block, a row of §4b removed (now one plain line, no stack trace), the block of REA_01 edited, a row of REA_03A edited, the slim copy edited, an axis card edited, the card of a new axis deleted, the hidden hash zeroed, a workbook cell edited, a workbook header edited, a workbook row added, the workbook replaced by the archived one, each of REA_03A, the slim copy, the workbook, `_generated.json` and REA_03 deleted, `_generated.json` edited, a field whose var does not exist, a source file that is not JSON, a source file missing, the units of an obsolete row, the name of a variable, a blank line at the end of `axes.json`, the four broken copies of S2, a writer module removed, and a card of a new axis left under the wrong tier folder ("a generated card the map no longer places here").
- Exit 0, as it should: a word edited in the hand-written §10, two station text edits alone, and a station key added to the ten STEM files with the twin tool run (the by-variable files went from 401 to 402, the writers line from 1047 to 1049, `--check` 553 agree, exit 0) and with the twin tool not run.
- Not as it should: one case, the should-fix below.

## Should fix

**A normal run does not repair a workbook edited by hand.** After the cell edit of S1, `--check` fails and prints "Run: node tools/build-data-var-map.mjs". That run prints "wrote 0, unchanged 1053" and the next `--check` fails on the same cell (case 7b2). The cell compare is called under `--check` only (`build-data-var-map.mjs`: `const cells = CHECK && o.verify ? ...`), so a normal run sees the hash agree and leaves the file. The gate holds: it stays red until the workbook is deleted and written again. Correction: call `o.verify` in a normal run too, and when it returns a difference fall through to `build()` instead of counting the file as unchanged.

## Notes

1. The message reads "1 cell differ". One letter.
2. `NONE × 0` prints "0 members" in the members table of M3, where it printed nothing before. True, and odd to read.
3. With a partial variable on a chart class (the scratch test of S6) the line "Units to write on chart classes, all planned variables: 328" would leave its missing unit out, while M2 would count it. No such variable exists today.
4. Phase 5 changed `vite.config.js` since the first check: a build without `VITE_DEVTOOLS=1` takes the slim copy out of `dist` and the dev bar's chunk out of the precache. Not judged here, seen in the build below.

## 4. The hand-written law since the first check

The archive copy is still the REA_03 of HEAD byte for byte. §4b: heading, paragraph and table with no difference (52 table lines, 0 differ). `node tools/export-reading-templates.mjs --check`: 253 files in sync, exit 0. Against the archive, §2 loses the same one row as before (the count of templated globals), §7 loses no line, §10 changes the same four rules, Appendix A loses no line.

Every change to the hand-written part since the first check:
- Head: the sentence on the consolidation of 2026-07-28, the id REA_14, REA_02 and REA_06 is back.
- Contents: each row is a link, and an anchor stands above each section (`how-to-read`, `definitions`, `m1` to `m6`, `s2`, `s4b`, `s7`, `s10`, `older-sections`, `appendix-a`). The anchor `s4b` sits above the heading of §4, outside the table.
- How to read: the three examples are now rows of REA_03A as written.
- Definitions: "categorize" is back. The V sentence (S4).
- §7 Still open: items 5 and 6, R6 and R7 (S5). R7 keeps the dash and the word of the old text, as a quote.
- Where the older sections went: the §5 row, the §11 row, one new row for the names the map does not hold.
- Metadata: REA_04 is back among the companions.

Nothing else changed. House rules: 0 hits in the tools and in the 112 new or edited hand-written lines, but for the R7 quote and the two old sentences seen at the first check.

## 5. The gates

| Gate | Result |
|---|---|
| `npm run datamap`, twice, real tree | Both "wrote 0, unchanged 1053", exit 0. No file under `Reading/`, `tools/datamap/` or `src/components/dev/` changed its sha1, and `git status` listed the same files before and after |
| `node tools/build-data-var-map.mjs --check` | 553 agree, 500 station text files not compared, exit 0 |
| `node tools/qa-data-var-map.mjs` | 118 of 133, 15 with a reason, exit 0 |
| `npx eslint .` | 0 errors, 86 warnings, exit 0. The seven files of Phase 3 alone: clean |
| `npm run check` | Exit 0, all 25 steps |
| `npm run build -- --outDir <scratch>` | Exit 0. No JavaScript chunk holds the map. A plain build has no slim copy in its output. With `VITE_DEVTOOLS=1` (exit 0) it is the file `assets/dataVarMap.generated-<hash>.json`, 840,398 bytes, named by the chunk `schemaPage`, outside the entry chunk and the precache |
| The `check` line of `package.json` against HEAD | The 23 earlier steps are an unchanged prefix in the same order. Two steps added at the end. One new script, `datamap`. No dependency changed |

## Scripts (`work/3/qa2/`)

`common.py` and the readers `check_pages.py`, `check_axes_vars.py`, `check_totals_flags.py`, `check_xlsx.py`, `check_slim.py`, `check_rea01.py`, `check_rules_left_out.py`, `check_house.py`, run by `run_all.sh` (output `run_real_tree.txt`). `staleness.py` with `staleness.out.txt` and `engine_drop.py` with `engine_drop.out.txt`, which refuse any path but the temp copy. `qa_fake.out.txt` is the count test with `QA_FAKE`. The scripts of the first check stay in `work/3/qa/` as they were.
