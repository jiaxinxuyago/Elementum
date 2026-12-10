# Q49 tools and documents batch (rulings 5, 6, 7): builder's report, saved by the director

Branch `q49-tools` in scratchpad/wtQ49B on 97e07a65. Commits 4c9f6cc5 (5), 72674e52 (6), db4793ce (7). Not pushed. Proofs and logs in scratchpad/Q49B.

The builder started with 334 MB free on the disk and made its worktree with Design/, ComparativeAnalysis/Evaluations/ and Memory/ left out (skip-worktree, untouched by the commits, `work/18/audit.json` checked out for the map). The director then freed the disk (35 GB).

## 5: voice-audit.mjs reads the card folders
- The station sweep reads the 13 station folders (axes.json `station_folder` / `held_in`, `stationFolderNames`) and then every card folder (any other folder not starting with `_`, as `readStation` reads them), `*.json` but `.template.json`. The 29 station files beside cards are read.
- The 22 lines of the old output unchanged and in order. 43 new UNREGISTERED lines ("authored field has no REA_16 §2c row (register it before authoring)"). Blocking findings 15 to 58, exit code 1 as before (not a gate).
- Not done, for the owner: the REA_16 §2c rows for the 43 fields (each needs a register, budget and status).
- The 43 (file :: field): ANIMAL/animals :: name. BOND/bonds :: label, sign_zh, tie_word. BRANCH/branches :: hour. CODEX_ENTRY/codex :: entries, ref, almanac_note. DAY_MEASURE/day_measures :: facts, labels, ask. DAY_MEASURE_BAND :: line. DOMAIN/domains :: name, own. DOMAIN_MEASURE :: ask. DOMAIN_MEASURE_BAND :: line. DOMAIN_STATE :: cue. EVENT_KIND :: land_verb, sign_zh. GATE/gates :: gate, life_key, cap. HEXAGRAM :: name_zh. LEAD_KIND :: rarity. LEVEL :: stand. LIFE_STAGE :: name_en. LIFT :: word. PAIR_MEASURE :: facts, labels, ask. PAIR_MEASURE_BAND :: line. PAIR_RELATION :: tie. POLARITY :: energy_current. POLE :: pill, energy_row. SHOWN :: need_label. STAR/stars :: gloss, name. STRUCTURE :: name. STRUCTURE_STATUS :: label. THREAD_STAND :: where. TIE :: tie. YEAR_REACTION :: name_zh.

## 6: `Reading/Database/_archive/` deleted whole
- 12 files: `_archive/README.md`, `templates/TEMPLATED/README.md`, the five station files `tpl_carry_row`, `tpl_pattern_conclusion`, `tpl_pool_bridge`, `tpl_pool_note`, `tpl_presence_frames` (.json and .md). Last in git at 97e07a65. No code reads a file there. `md_restored` untouched.
- `datamap/obsolete.json` six rows: `lives_in` "git history, last at 97e07a65: <old path>", `why` says deleted on 10 December 2026 (ruling Q49). The map steps rewrote both TEMPLATED card READMEs, REA_03, the hash lines of REA_01 and REA_03A, the workbook, `_generated.json`, `_recount.json`, `_written_files.json`, the dev copy's hash.
- `tools/export-reading-templates.mjs` comments, `Operations/README.md:120`, `Reading/Database/README.md` (the `_archive/` row, the intro, item 3).
- Left as true already (B31's deletions), as names without a place, or as records (PM_03 day log, Memory/handoffs, two Evaluations files).

## 7: the prompt tools
- `selftest.mjs` skips retired rows as `--run` does and counts them (`isRetired` moved to lib.mjs, re-exported by assemble.mjs).
- `lib.mjs`: the live band template is `STEM_BAND.yourNature_desc` and asks only for `{"yourNature_desc"}`. The old `+self_card` template is in RETIRED_FIELDS (validate.mjs still gates outputs filed with it). The old key is an alias of the live template, so filed manifests keep their row ids. The self_card card deleted (git at 97e07a65). handoff.mjs's dead `if (band.self_card)` block removed. Documents: the card's harness key, Prompts/README (21 cards to 20), Reading/Database/README.
- `audit/pages.mjs` reads the five deleted modules' units through the app's readers (`stationWords`, `almanacWords`, the push copy address). Against the deleted modules (git 6ddcde18^) every word and the key order are equal, but 19 `tpl_depth · season_job` units no app reader reads (no surface used them).
- `chart.mjs`: the ding-weak label from the reader's own output ("contrast 丁 The Candle, weak, Underfueled, heavy Water, gifts through Mind and Body, shadows through Order, Action and Expression"). `describeChart` prints ledger rows as word/god/angle. handoff.mjs facts line counts the pool items.
- Entry points in a scratch tree, all rc 0: `chart.mjs ding-weak xin-earth`, `--plan ding-weak xin-earth`, `--run runs/ding-weak-all.json` (70 rows, 15 retired skipped, 55 prompts), `selftest.mjs runs/ding-weak-all.json` (to the end: 15 skipped, 37 PASS, 18 FAIL as the gate's verdicts), `--reach ding-weak` (55 rows), `handoff.mjs --chart ding-weak --pass blind` (49 fields, 12 cards, "the other 9 pool items", no self_card), `audit/pages.mjs --list` and `--surface` on function, domains, blueprint, chapters, almanac, stars (on origin/main domains and stars stop on "Cannot find module").
- Not run: `audit/pages.mjs --surface daymaster`, whose REVIEW list (pages.mjs:450) holds the golden birth. Not run either: the golden chart, chart.mjs or --plan without ids, `runs/2026-09-21-comparison.json`, `--legacy`.
- Still naming self_card as rules and records: REA_17 §3, Prompts/README rule 4, 02_RULES_REGISTER E3 and H7, 06_CAPS_BY_PAGE, backlog notes.

## Gates (db4793ce)
eslint 0 errors, `npm run check` 0, map step wrote 0, twins clean, map step wrote 0, `--check` 828 agree, content `--check` 8811 units, md `--check` 284 twins, both builds 0. Tree clean.

## Dist
- Live 25ec03ae (equal to origin/main).
- Dev 29fca272 (origin/main 9d77e766, reproduced). 60 differing paths, one cause: the dev map copy's source hash (obsolete.json changed), its asset name, and 28 chunks that are byte for byte equal once names are mapped. index.html equal once names are mapped. sw.js the same 52 entries in another order.
