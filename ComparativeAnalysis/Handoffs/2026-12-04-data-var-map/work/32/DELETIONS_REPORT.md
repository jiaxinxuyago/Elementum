# B31 step 2: the deletions, builder's report (10 December, after the mends)

Brief: `work/32/DELETIONS.md`, and the director's two mends of 10 December (keep `_archive/templates/TEMPLATED/`, and the prompt harness must not break). Prepared on a local branch, not pushed, no PR.

## Where

- Worktree `scratchpad/wtDel` (scratchpad = `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad`), branch `b31-deletions`, from origin/main `b4be8eb8`. Since then origin/main moved to `213d09ce`, which adds only the first pass of this report, a file the branch does not touch, so the branch applies on it as it is.
- node_modules linked from the main checkout. Builds and gates ran one at a time.
- Proof files and logs: `scratchpad/D32/` (named below). Nothing else was written in `/home/user/elementum`.

## The commits

| # | Commit | What | Files |
|---|---|---|---|
| D1 | `d33c9929` | `Elementum_App/tools/obsolete/` deleted (5 tools), one sentence each in Operations/README.md (REA_03 row) and REA_05 line 88 | 7 |
| D2 | `63b8c4da` | `Reading/Database/_archive/` deleted but `templates/TEMPLATED/` (974 files), `_archive/README.md` rewritten, the harness fallback removed and its 12 retired templates moved out of FIELDS, md_restored repointed, comments and documents corrected | 994 |

D2 was amended in place with both mends (the first D2, `7daf1df7`, is replaced). Both commits carry the trailer of the brief.

The documents name `b4be8eb8` as the last commit that holds each deleted path. It is a pushed commit, so the name stays true if the branch is rebased.

## D1: `tools/obsolete/`

Nothing runs or imports them:
- `git grep` for `tools/obsolete` and each of the five tool names, outside `ComparativeAnalysis/` and the folder itself: no import, no call. Left are two history comments that name a tool without its path (`tools/build-depth-samples.mjs:8,24`, `tools/datamap/codeCopies.mjs:67`), records in `Memory/handoffs/` and `Operations/Project_Management/`, the two documents changed here, and one station note (below).
- `package.json` scripts: none names them.
- `.github/workflows/deploy.yml` and `deploy-dev.yml` run `npm ci`, `npm run check`, `npm run build` only.
- Inside `ComparativeAnalysis/`, the scripts that name them are evaluation records and work scripts of closed handoffs. The live harness (`ComparativeAnalysis/Prompts/*.mjs`) names none.

| Deleted file | What it wrote | Where its words are now |
|---|---|---|
| `build-almanac-content.mjs` | `src/content/almanac.js` (gone in B26 G6), then only `--adopt` into the station | station `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json`, read through the content file (`tools/build-reading-content.mjs`) and the push copy (`tools/build-push-copy.mjs`) |
| `build-chapters-content.mjs` | `src/content/depthChaptersEnergy.js` (gone in B26 G6), then `--adopt`, `--polish`, `--fix` into the station | station `TEMPLATED/tpl_chapters.json`, through the content file |
| `build-depth-content.mjs` | `src/content/depth.js` (gone in B26 G6), then `--adopt` into the station | station `TEMPLATED/tpl_depth.json`, through the content file |
| `build-stars-content.mjs` | `src/content/depthStars.js` (gone in B26 G6), then `--adopt` into the station | station `TEMPLATED/tpl_stars.json`, through the content file |
| `build-field-map-xlsx.mjs` | `Reading/Database/REA_03_generation_schema.xlsx` from the old REA_03 md, retired 2026-12-04 | the workbook is written by `tools/build-data-var-map.mjs` (`tools/datamap/xlsx.mjs`) from `Reading/Database/datamap/` |

The station folder of the four content tools is `Reading/Database/templates/by_axis/json/TEMPLATED/` (md twins in `by_axis/md/TEMPLATED/`).

## D2: `Reading/Database/_archive/`

### What went, what stays

| Path under `_archive/` | Files | Fate | Why | Words |
|---|---|---|---|---|
| `README.md` | 1 | kept, rewritten | It now says only `templates/TEMPLATED/` remains, why, and that the rest was deleted on 10 December 2026, last at `b4be8eb8` | none |
| `templates/TEMPLATED/` | 11 | kept whole | Q18 (B14). Four of its five station files hold retired words in `__ore` (`tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`: `retired_2026-10-17_diagnosis`, 14 units, 245 words, and `tpl_presence_frames`: `retired_2026-11-29_cc5`, 2 units, 12 words). Retired words are never deleted | stay here, as before |
| `REA_03_generation_schema_2026-12-04.xlsx` | 1 | deleted | The workbook before the map, copied once on 2026-12-04. The map's workbook replaced it | a twin of `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md`, which stays |
| `elementum_profile_database.html` | 1 | deleted | Q17 (B13): the profile page of April 2026, version 2.1, not a twin of the code, god names superseded (REA_02 section 2), no code reads it | its tables mirror `STEM_CARD_DATA` and `TG_CARD_DATA` in `Elementum_App/src/content/` |
| `Prompts/fields/ELEMENT_GOD/` | 3 | deleted | Q17 (B13): cards of `ELEMENT_GOD.k2_overview`, `k2_functional`, `k2_domain_readings`, each an obsolete row of the map and no variable | prompt cards, no reading words. The fields' words stay in station folder `ELEMENT_GOD/` |
| `Prompts/fields/GOD/` | 3 | deleted | Q17 (B13): `GOD.definition_line`, `face_kw`, `family_brief`, obsolete rows. No harness template names them | station folder `GOD/` |
| `Prompts/fields/POSITION/` | 9 | deleted | Q17 (B13): `POSITION.defline`, `domain_readings`, `health_line`, `life_chapter`, `reading`, `relations`, `shadow_line`, `teaser`, `turn_catalyst`, obsolete rows | station folder `POSITION/` |
| `Prompts/fields/TG_PATTERN/` | 2 | deleted | Q17 (B13): `TG_PATTERN.line`, `reading`, obsolete rows | station folder `TG_PATTERN/` |
| `Rewrites/<model>/` | 955 | deleted | Q17 (B13): the 23 model rewrite stations of 23 September to 16 October 2026 (`codex-benchmarked`, `codex-blind`, `fable-v07`, `fable-v07-b`, `fable-v07p`, `fable-v07p-b`, `fable-v071`, `fable-v071-b`, `fable-v072`, `fable-v072-b`, `fable-v072-cap45`, `fable-v072-cap45-b`, `fable-v073`, `fable-v074`, `fable-v074-b`, `fable-v075`, `fable-v075-b`, `fable-v075-earth`, `fable-v075-earth-b`, `fable-v075-fire`, `fable-v075-fire-b`, `fable-v075-water`, `fable-v075-water-b`). Candidates, never the truth | every adopted field is in its station with a `$provenance` row. The rest were candidates not adopted |

Deleted: 974 files. Kept: 12. Reading words lost: 0. The only reading words the archive held were the `__ore` words of the kept TEMPLATED files. The cards are prompts, the rewrite stations are model candidates, and the page and the workbook are records whose words stand elsewhere, as the table says.

### No reader of a deleted file

`scratchpad/D32/no-reader-after.txt`: `git grep` over the code of the app, its tools and workers, the prompt harness and `.github` for each deleted path. No code reads a deleted file. `datamap/obsolete.json` is back to main's text: its six rows still give their place in `_archive/templates/TEMPLATED/`, which is true again, and the map treats that `lives_in` as a label (`recount.mjs` parsePlace and `stationViews.mjs` stationKeyOf return null for a path outside the station).

### The prompt harness

The fallback is gone, and nothing reads `_archive` again:
- `lib.mjs`: `cardPath(key)` is `${PROMPTS}fields/<AXIS>/<key>.md`. The 12 templates of retired fields (`ELEMENT_GOD.k2_overview`, `k2_functional`, `k2_domain_readings`, the 7 `POSITION` templates, `TG_PATTERN.line`, `TG_PATTERN.reading`) move from `FIELDS` to `RETIRED_FIELDS`, and the 5 POSITION aliases to `RETIRED_FIELD_ALIASES`. `FIELDS` holds the 16 live templates.
- `assemble.mjs`:
  - `assemble()` refuses a retired field with a plain message ("a retired field ... no prompt is built").
  - `reach()` adds no row for a retired field. Each target still takes its number, so the ids of the live rows are those of the runs filed before B31. The check "pattern already reached" reads every target, retired ones too, so the TG rows are numbered as before.
  - `--run` skips the rows of retired fields in a filed manifest and says how many.
  - `--legacy` skips T4 and T6 and says so. Their originals stay in `out/originals.json` as filed.
  - `--fields` lists the retired templates on a line of their own.
- `validate.mjs`: reads `FIELDS[field] || RETIRED_FIELDS[field]`, so an output filed before B31 for a retired field is still gated. `selftest.mjs` goes through it.
- `adopt.mjs`: reads `Reading/Database/Rewrites/<model>/…` only. `handoff.mjs`: reads cards through `cardPath`, no change.
- No live template or card key is an obsolete row of the map (`scratchpad/D32/live-vs-obsolete.txt`).

Found on the way, before B31 and not from it: `chart.mjs` resolveChart calls `poolDoors` and `buildCarryModel`, which `Elementum_App/src/components/journey/journeyData.js` no longer exports, and `resolveDayMasterReading` takes other arguments now. So on main `b4be8eb8`, `node chart.mjs`, `assemble.mjs --reach <chart>`, `--plan`, `--chart`, `handoff.mjs --chart`, and `--run` of every filed manifest (all their rows carry a chart) stop with "poolDoors is not a function". The removal is older than the clone's history, which starts on 2026-11-29. I did not repair the chart reader. That is a change to how the harness reads the engine, outside this brief, and it needs its own item.

How the proof runs despite that: a test-only loader hook (`scratchpad/D32/scripts/hook/`, never in the repository) hands `resolveChart` a ready resolved chart for the id `invented`. The hook is used only for that id, and every line of the harness runs as written. The invented chart (`scratchpad/D32/invented-chart.json`, from `scripts/invented-chart.mjs`) is a 庚 chart, Overfueled, with all five elements, 10 faces, 8 ledger rows, three seats, a pattern shared by two seats and one fused. It is no real birth. The same hook and the same chart ran on main `b4be8eb8` (a throwaway worktree, now removed) and on the branch.

In memory (`scripts/harness-reach.mjs`, `reach-compare.txt`):
- `reach('invented')` runs to the end on both. Main gives 106 rows, 55 of them of retired fields (k2_overview 10, k2_functional 10, k2_domain_readings 10, the 7 POSITION templates 3 each, TG line 2, TG reading 2). The branch gives 51 rows.
- Main's rows less the retired ones equal the branch's rows (id, field, cell, options): true.
- Every one of the 51 prompts, and its meta with `assembledAt` aside, is byte for byte main's: true.
- LEGACY T1, T2, T3, T5 are the same. T4 and T6 are refused on the branch as retired.

As a person runs them (`scripts/cli-run.sh`, `cli-compare.txt`, each worktree put back after):

| Entry point | main | branch | Same for live fields |
|---|---|---|---|
| `assemble.mjs --fields` | exit 0 | exit 0 | the 16 live lines the same, the retired ones on one line |
| `assemble.mjs --reach invented` | exit 0, 106 rows | exit 0, 51 rows | main less its 55 retired rows equals the branch, note included |
| `assemble.mjs --run runs/invented-all.json` | exit 0 | exit 0 | the 161 files the branch wrote equal main's (`assembledAt` aside). The two others are the manifest and `originals.json` |
| `selftest.mjs runs/invented-all.json` | exit 0 | exit 0 | every live line the same (12 originals of the invented chart fail their own gate on both) |
| `assemble.mjs --legacy` | exit 0 | exit 0 | T1, T2, T3, T5 the same. On the branch T4 and T6 are skipped, their filed originals kept |
| `handoff.mjs --scope <2 cells> --pass blind` | exit 0 | exit 0 | 22 of 23 files byte for byte the same. The other is `prompts/README.md`, the copy of `Reading/Database/Prompts/README.md`, which D2 corrects |
| `selftest.mjs` over all 173 outputs filed in `out/`, 83 of them of retired fields | exit 0 | exit 0 | the whole output identical (`selftest-all-*.log`) |

`selftest.mjs runs/ding-weak-all.json` and `xin-earth-all.json` stop on both sides alike: their outputs were never filed in `out/`.

Card resolution after the mend (`harness-after-mend.log`): the 16 live templates and the 13 cards of the `handoff.mjs` read lists all resolve in `Prompts/fields/`. All 15 rewrite stations in `Rewrites/owner-northstar` pass `adopt.mjs --dry` with exit 0.

### md_restored

`tools/datamap/written.mjs` (keepCopy lines 111 and 112, the comment of line 12, `HELD_WHAT_TO_DO` line 106), `tools/build-template-twins.mjs:33, 283`, `tools/datamap/stationViews.mjs:1212`, and the message of `tools/sync-md-to-station.mjs:395` now name `Reading/Database/md_restored/<day>/`. No line count changed. The folder is made inside keepCopy only. Proof (`keepcopy-proof.log`, against a scratch root): no folder before, first copy `Reading/Database/md_restored/2026-12-10/by_variable/md/X.md`, second `… X (2).md`, no `_archive` made. `Reading/Database/templates/README.md` items 7 and 8 name the new folder.

### Comments and documents

- `src/contract/archetypeSchema.js:30`: "a record, retired (Q17) and deleted (B31), in git history." `tools/export-reading-templates.mjs` is back to main's text: its comments at 411 to 412 and 433 say the TEMPLATED files are kept whole in `_archive/templates/TEMPLATED/`, which is true.
- `lib.mjs` and `adopt.mjs` comments: the cards and stations were deleted from the archive, in git history.
- Each document says the file was in `_archive`, was deleted from it on 10 December 2026 (B31), and is in git history (last in `b4be8eb8`), and where it names `_archive/` as a whole, that only `templates/TEMPLATED/` remains:
  - `Operations/README.md` lines 48 and 120, `Operations/Development/DEV_02_Code_Architecture_and_Migration.md` (the tree, one line added, and line 79 of the table).
  - `Reading/Database/README.md`: the `_archive/` row, the `Prompts/` and `Rewrites/` rows, the intro of "Looks stale", items 2 and 7. Item 3 is main's text again.
  - `Reading/Database/Prompts/README.md`, `Rewrites/README.md`, `templates/README.md` (md_restored).
  - `REA_01` line 189, `REA_02` line 7, `REA_03` line 23 (hand-written), `REA_06` V4 and V6 (the profile page and the old workbook).
- `datamap/obsolete.json`, both TEMPLATED card READMEs, REA_03 Part A, REA_03A, the workbook, `_generated.json`, `_recount.json`, `_written_files.json` and the dev bar's copy are byte for byte main's after the map steps, because the source is main's again.

## Gates on the final tree (`63b8c4da`), one at a time

Log: `scratchpad/D32/gates2/gates.log`, each step's output beside it.

| Step | rc | Result |
|---|---|---|
| `npx eslint .` | 0 | 0 errors, 90 warnings |
| `npm run check` | 0 | every check passes |
| `node tools/build-data-var-map.mjs` | 0 | wrote 0, unchanged 1464 |
| `node tools/build-template-twins.mjs` | 0 | the tree unchanged |
| `node tools/build-data-var-map.mjs` | 0 | wrote 0 |
| `node tools/build-data-var-map.mjs --check` | 0 | 832 generated files agree with the source |
| `node tools/build-reading-content.mjs --check` | 0 | current, 8811 units |
| `node tools/sync-md-to-station.mjs --check` | 0 | the md twins agree with the station |
| `npm run build` | 0 | |
| `VITE_DEVTOOLS=1 npm run build` | 0 | |

`git status` was clean after every step.

## Dist sha1 (`find . -type f | sort | xargs sha1sum | sha1sum`)

| Build | origin/main `b4be8eb8` | this branch `63b8c4da` |
|---|---|---|
| live | `25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e` | `25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e` (equal) |
| dev | `058e10a30c265bd863b549036713e51fad5324fc` | `058e10a30c265bd863b549036713e51fad5324fc` (equal) |

Both bases were built in the same worktree first. They match B31's recorded 25ec03ae and 058e10a3. The dev difference of the first pass is gone with the mend: `obsolete.json` is main's again, so the map's source hash and the dev copy are main's.

## Not done, and notes for the director

- The chart reader of the harness (`chart.mjs`) has been broken on main since before 2026-11-29 (above). `--reach`, `--plan`, `--chart` and `--run` of the filed manifests need it repaired against the current engine. Not done, outside this brief. The proof ran through a test-only hook.
- Left as records, not edited: the `$provenance` pointers in station JSON that name `Reading/Database/Rewrites/<model>/…` (station words are not edited), evaluation records, `Memory/handoffs/`, `Operations/Project_Management/`, closed handoff scripts, and the runs in `ComparativeAnalysis/Prompts/runs/` and `out/`.
- Left, station data: `TEMPLATED/tpl_almanac.json` `candidate_note` and its md twin still say "then transcribe (node tools/build-almanac-content.mjs)". The rule forbids editing station JSON.
- `Reading/Database/README.md` item 8 still says REA_05 names `build-field-map-xlsx.mjs`. It still does, now with the sentence that it was deleted, so the item is true and was left.
- The prose rule was held in every line written. Older text around the edits keeps its own em dashes.
- Nothing pushed. No wrangler, no deploy, `backup-customer-data.mjs` untouched, `--harvest` not run, no real birth used (the harness's `golden` chart is that birth and was not run, and the invented chart is none).
