# Check of work/14: B21 (ce60135), B14 (c0dafad), B13 (cbe5396)

Checker worktrees in the scratchpad: wt14c (cbe5396, gates), wt14b (c15d6df, the faults before), wt14d (cbe5396, fixtures, then the rebase). All three are removed. The builder's worktree was not touched. My view was formed from the code before I read work/14/SUMMARY.md.

## Result: FAIL, on one file

B21 and B14 pass. B13 has one must fix: the card `STEM_BAND.self_card.md` is read by the harness for a live field, so it is not stale. Everything else in B13 holds. Once that card is back in `Prompts/fields/STEM_BAND/`, the set passes with the notes below.

## Must fix

1. `Reading/Database/_archive/Prompts/fields/STEM_BAND/STEM_BAND.self_card.md` is read for work on the live field `STEM_BAND.yourNature_desc`. In `ComparativeAnalysis/Prompts/lib.mjs`, `FIELD_ALIASES` sends `STEM_BAND.yourNature_desc` to the template `STEM_BAND.yourNature_desc+self_card`, whose cards are `STEM_BAND.yourNature_desc` and `STEM_BAND.self_card`. `assemble.mjs --plan` and `--run` add that key for every chart (assemble.mjs:98), and `handoff.mjs` lists `cards/STEM_BAND.self_card.md` in the P4 package (handoff.mjs:75). Proof: `node assemble.mjs STEM_BAND.yourNature_desc 庚 --band balanced` exits 0 on c15d6df and on cbe5396, and the prompt holds the self_card card both times. On cbe5396 it comes from the archive through the new fallback. Cure: move that one card back to `Reading/Database/Prompts/fields/STEM_BAND/` and set the counts in `Reading/Database/README.md`, `Reading/Database/Prompts/README.md` and `_archive/README.md` to 17 archived and 21 kept. The other 17 cards are reached only by harness keys of retired fields (POSITION, TG_PATTERN line and reading, the three ELEMENT_GOD k2 fields), and the GOD cards by none.

## Should fix

1. `Operations/README.md` line 120 still says `elementum_profile_database.html` is "the HTML twin of `archetypeSource.js`", at the old path. It is a fifth document with the twin claim, outside the four the ruling named. Correct that sentence the same way.
2. The new row of `Reading/Database/Prompts/README.md` has a semicolon ("20 files; the 18 cards"). Prose rule.

## B21, the six notes

Each fault was set up on c15d6df and on cbe5396 with my own fixtures in throwaway worktrees.

| Note | c15d6df | cbe5396 |
|---|---|---|
| a. a station file in `00_NEW_AXES/1_TO_WRITE/JIAZI/` | no warning | warns, names the folder and the cure |
| b. `set-count ELEMENT 6 --dry`, `STRENGTH 3 --dry`, `STEM 11 --dry` (the loader still fails) | exit 0 | exit 1 with one line why. `STRENGTH 2` (no change) exits 0 |
| c. the Flags sheet | "NEW_AXIS 106 rows are 84 fields" against 94 bindings | 106 rows = 94 bindings that carry the flag + 6 listed again + 6 without the flag, each row marked. The other flags read rows = bindings (281, 4, 452) |
| d. `journeyData.js:60 EL_HZ` (in range, wrong line) | no warning | warns, "EL_HZ is now at line 30" |
| e. `ELEMENT_GOD/土_七杀.json` made not JSON | qa exit 0, "the check goes on" | qa exit 1, names the file |
| f. `_recount.json` tampered | source hash, map_says, station_holds, file missing: all `--check` exit 0 | source hash exit 1, map_says exit 1, missing exit 1, station_holds only: exit 0 with a warning and the cure |

False alarms on today's data: none. The recount says 197 of 197 agree, 1001 cites, "every line cited with a name of code still holds that name", no warning.

The 15 line numbers: a word diff of variables.json, pages.json and obsolete.json shows 15 changed tokens, numbers only. Each new line holds its name: journeyData.js 128 DEFLINE, 788 fnLabelFor, 30 EL_HZ, 29 EL_NAME, 125 APPROACH, JourneyStage.jsx 148 DEPTH_WORDS, UpgradeModal.jsx 487 SealMedallion, 501 CeremonyScreen, 478 FLOOD_COLOR, domainsResolve.js 45 GATE_SPAN, 50 OWN, calculator.js 32 STEM_ELEM, depthResolve.js 298 STATE_WORD, AlmanacViews.jsx 331 CODEX_NOTE, 174 CUE.

On (f): the rule is sound. `map_says` and `status` come from the source only (recount.mjs:316), and the rows are the map's station variables, so a content session that writes lines gets a warning and stays green, and a source change without the map run fails. Such a change fails `_generated.json` too, so the new failure adds the record, not a new way to fail.

## B14

No code reads the five after the move. In Elementum_App, workers, tools and ComparativeAnalysis/Prompts the names appear only in a comment of `export-reading-templates.mjs`, the frozen name set `OLD_MAP_TEMPLATED` in `stationViews.mjs` (names, no file read) and a string in `src/components/dev/obsolete/devVariables.js`. The live app's content tools read other TEMPLATED files (tpl_almanac, tpl_chapters, tpl_depth, tpl_stars, tpl_year). The change to `export-reading-templates.mjs` takes out the five `T()` audits, which would fail on a missing file, and puts a comment in. `_ORDER.json` loses the five names. Both are the minimum. Ten renames at 100 percent, five json with their five md twins. The six obsolete rows name the archive path.

## B13

974 renames, all R100 (1 page + 18 cards + 955 files of 23 stations). The other changes are the three harness files, the four documents, three folder READMEs and the new `_archive/README.md`. Nothing else was swept up. `owner-northstar/` stays. The 17 obsolete cards match the map. The 20 kept cards are live, or parts of live ELEMENT_PAIR mechanism and function, or `ELEMENT_GOD.adj_chips` (dormant).

The fallback (`lib.mjs` cardPath, `handoff.mjs` copy, `adopt.mjs` rewAt) prefers the old place and looks in the archive only when the file is not there. It is correct and minimal. `adopt.mjs` reaches the archived stations, but every adoption from them is dated 14 to 16 October 2026 (2443 provenance entries), none since. `handoff.mjs --chart` fails on both commits alike (`poolDoors is not a function`, chart.mjs:72), so its P4 path was already broken.

The four documents: REA_01 one table cell, REA_02 one clause, the archetypeSchema.js comment two lines (the second line follows from the first), DEV_02 two places (the tree line and the pairing row, both the twin claim). Each new sentence is true.

Dead paths after the move:
- `Reading/Documents/REA_06_Concept_Ladder.md` V4 and V6, `Operations/README.md:120`, `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/03_PHASES_3_TO_5.md:52` and the day log `Operations/Project_Management/PM_03_Day_Log.md` (history) cite the old profile page path.
- 75 live station files under `templates/by_axis/json/` (ELEMENT_GOD, ELEMENT_PAIR and others) hold 2443 `$provenance` entries whose `rewrite_station` names `Reading/Database/Rewrites/<model>/...`. No code reads the field. The archive README's rule (old path = new path without `_archive/`) resolves them.
- Eight files under `ComparativeAnalysis/Evaluations/` (batch-1 to batch-5 READMEs, the two handoff-geng-golden READMEs, polish-gap-analysis.md) and `Reading/Database/Prompts/backlog/2026-10-14_prompt-v072-conciseness-and-the-chip-action.md` cite a moved rewrite station.
- Field card paths in `Reading/Database/Prompts/backlog/` (2026-09-29 turn-opener, 2026-09-30 v06, 2026-10-01 v07, 2026-10-14 v071) and in `ComparativeAnalysis/Reference/competitor-voice/2026-09-30_public-excerpt-study.md`.
These are records. None is a tool path.

## Gates on cbe5396

- eslint: 0 errors, 91 warnings.
- `npm run check`: exit 0, `git status` empty after it.
- Map steps: step 1 exit 0 (wrote 0), twin tool exit 0, step 3 wrote 0, `--check` exit 0.
- `npm run datamap:engine`: exit 0, 8 of 8 axis counts.
- `npm run build` exit 0 on c15d6df and on cbe5396, no VITE_DEVTOOLS: `diff -r` of the two dist folders (334 files) is empty. No DevBar, data-devbar or dataVarMap in the live dist.

## Rebase

origin/main is now 71ab0b9 (handoff notes only, on top of c15d6df). The three commits rebase onto it with no conflict.

## Re-check of the mend (c5c0ad1, on origin/main cebaf05)

Result: PASS WITH NOTES. The must fix is mended. One should fix is new.

- `git range-diff c15d6df..cbe5396 cebaf05..e3f1de5`: all three commits `=` (ce60135 = e5f8740, c0dafad = fbf3d5b, cbe5396 = e3f1de5). Nothing changed in them.
- The mend is one rename at 100 percent (`STEM_BAND.self_card.md` from `_archive/Prompts/fields/` back to `Prompts/fields/STEM_BAND/`) and five documents. No code changed.
- `node assemble.mjs STEM_BAND.yourNature_desc 庚 --band concentrated` exits 0, the prompt holds the self_card card, and `cardPath('STEM_BAND.self_card')` is `Reading/Database/Prompts/fields/STEM_BAND/STEM_BAND.self_card.md`, its own place.
- My test of reach: every key of `FIELDS` and `FIELD_ALIASES` in `lib.mjs`, each part checked against the live variables of the map. 0 live keys reach any of the 17 archived cards. The 23 stations are read only by `adopt.mjs`, with a model named by hand. `deck.mjs` and `synth-picks.mjs` read `out/handoff/`, not `Rewrites/`. No app, tool or worker code reads them.
- The documents: `Operations/README.md` now calls the page a record in `_archive`, not a twin. REA_06 V4 and V6 carry the archive path, nothing else changed. The `Prompts/README.md` row has no semicolon. The counts (17 archived, 21 kept) agree in the three READMEs. Each new sentence is true and keeps the prose rules, but for the one below.
- Gates on c5c0ad1: eslint 0 errors, 91 warnings. `npm run check` exit 0, no warning of the recount, `git status` empty. Map steps: wrote 0, twin tool exit 0, wrote 0, `--check` exit 0 (917 agree). `datamap:engine` exit 0, 8 of 8. `npm run build` exit 0 on cebaf05 and on c5c0ad1 without VITE_DEVTOOLS, and `diff -r` of the two dist folders (334 files) is empty. No DevBar, data-devbar or dataVarMap in the live dist.
- origin/main is cebaf05, the base of the four commits.

Should fix: the new line of `Reading/Database/_archive/README.md` says a path that starts with `Reading/Database/Rewrites/<model>/` or `Reading/Database/Prompts/fields/` now lives under `_archive/`. That is too wide. `Rewrites/owner-northstar/` stays, and 21 cards stay in `Prompts/fields/` (self_card among them, which the 2026-10-14 v071 backlog note cites). Name the moved paths: the 23 model folders and the 17 cards the table lists.
