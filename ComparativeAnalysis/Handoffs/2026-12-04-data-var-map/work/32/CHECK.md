# B31 deletions (D1, D2): the independent check

Checked: branch `b31-deletions` in `scratchpad/wtDel` (scratchpad = `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad`), D1 `d33c9929` and D2 `63b8c4da` on `b4be8eb8`. Brief `work/32/DELETIONS.md`, the director's two mends (keep `_archive/templates/TEMPLATED/` whole, the harness must not break for retired fields and must not read `_archive`), rulings Q17, Q39, Q40, B13, B14 in `BACKLOG.md`. The builder's report was not used as evidence. Every claim below comes from the diff, git grep on `63b8c4da`, or a run.

## Verdict: PASS WITH NOTES

No must-fix item. Every gate is green and both dist sha1 match. Notes N1 to N4 are small document or comment corrections the director can take or leave. N5 to N8 are for the record.

## What was checked

### 1. Nothing deleted is read

- Deleted: 979 files. 5 under `Elementum_App/tools/obsolete/`, 974 under `Reading/Database/_archive/` (17 cards in `Prompts/fields/`, 955 files of the 23 rewrite stations in `Rewrites/`, the workbook `REA_03_generation_schema_2026-12-04.xlsx`, `elementum_profile_database.html`). Nothing outside those two folders is deleted (`git diff --diff-filter=D --name-only`).
- `_archive/` at `63b8c4da` holds `README.md` (rewritten) and the 11 files of `templates/TEMPLATED/`, byte for byte those of `b4be8eb8` (`git diff --stat b4be8eb8 63b8c4da -- Reading/Database/_archive/templates` is empty).
- git grep on `63b8c4da` over every `*.mjs *.js *.jsx *.cjs *.json *.yml`, `.github/`, `Elementum_App/`, `ComparativeAnalysis/Prompts/` for `tools/obsolete`, the five tool names, `_archive/Prompts`, `_archive/Rewrites`, `PROMPTS_ARCHIVE`, `elementum_profile_database`, `REA_03_generation_schema_2026-12-04`, the 23 model names: no import, no call, no path read. What is left is comments (N2), provenance strings in station JSON (N5), and evaluation records under `ComparativeAnalysis/Evaluations/` and `Prompts/out/`.
- Dynamic paths: the only builders of an `_archive` path at base were `lib.mjs:41-43` (`PROMPTS_ARCHIVE`, `cardPath`), `adopt.mjs:16-18` and `datamap/written.mjs:111-112` (md_restored). All three are gone. `synth-picks.mjs` and `deck.mjs` name `codex-blind` and `fable-v07` as folders under `Prompts/out/handoff/`, not under `_archive`. `handoff.mjs:150` copies cards through `cardPath`, and every card it names exists in `fields/`.
- CI: `.github/workflows/deploy.yml` and `deploy-dev.yml` run `npm ci`, `npm run check`, `npm run build` only. `package.json` scripts name none of the deleted files.

### 2. No reading word lost

- `__ore` in the deleted files: git grep for `__ore` over both deleted folders at `b4be8eb8` finds 12 files. 8 are in `_archive/templates/TEMPLATED/` (kept). The other 4 are the tools in `tools/obsolete/`, where `__ore` is code that writes to the station, not words. The 17 cards, the 23 rewrite stations, the html and the workbook hold no `__ore`. So no `__ore` area is lost.
- Of the five kept TEMPLATED station files, four hold `__ore` (`tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`, `tpl_presence_frames`). `tpl_pattern_conclusion` holds none. The `_archive/README.md` says four, which is right (see N1 for a sentence that says five).
- Outdated per the rulings: Q17 archived the profile page, 17 of the 18 cards (`STEM_BAND.self_card` stays live, B13) and the 23 rewrite stations. B14 moved the five TEMPLATED files. Q40 deletes `_archive/` and names Prompts, `Rewrites/owner-northstar/`, `datamap/`, `templates/` as kept. The deleted set is exactly Q40's list minus the TEMPLATED folder the director kept. Q39's line "Retired words in `__ore` and `_archive` stay" is superseded for `_archive` by Q40, and the director's mend keeps the only `__ore` in it.
- No file under `Reading/Database/templates/` (by_axis or other), `Rewrites/owner-northstar/`, `Reading/Database/Prompts/` or `datamap/` is deleted. `Reading/Database/Rewrites/` holds `README.md` and `owner-northstar/`.

### 3. The prompt harness

- `lib.mjs:43` `cardPath` reads `Reading/Database/Prompts/fields/` only. `adopt.mjs:17` reads `Reading/Database/Rewrites/` only. No `_archive` read is left in `ComparativeAnalysis/Prompts/*.mjs`.
- The 12 fields moved to `RETIRED_FIELDS` (`lib.mjs:109`) are exactly the base fields whose cards resolved to `_archive` (I ran `cardPath` over every card of every field in a `git archive` of `b4be8eb8`: 14 cards of 12 fields went to `_archive`, every other card to `fields/`). The 5 aliases moved to `RETIRED_FIELD_ALIASES` are exactly the aliases of those fields.
- Each of the 28 base field templates is in `FIELDS` or `RETIRED_FIELDS` at head, byte for byte (functions compared by source). The order of the 16 live fields is kept. Every card of every live field and every `cardsFor` card exists in `fields/` (21 cards, as the Prompts README says).
- `node assemble.mjs --fields` on the branch: the 16 live fields, the 13 live aliases, then the 12 retired ones on their own line. Against base the only change is the 12 rows and 5 aliases leaving the live list.
- Refusal: `assemble.mjs` with `POSITION.defline`, `POSITION.turn_friction`, `POSITION.reading`, `TG_PATTERN.line`, `ELEMENT_GOD.k2_overview` stops with "is a retired field ... its card was deleted in B31, so no prompt is built", exit 1, before any file is written. An unknown field still says "unknown field".
- Live assembly unchanged: `assemble.mjs ELEMENT_PAIR.cta_verdict 金_木` and `ELEMENT_GOD.adj_chips 土_偏印` in snapshots of base and head give the same word counts and an identical prompt (md5 `fe4c0295...` both).
- `validate.mjs:12` falls back to `RETIRED_FIELDS`, so filed outputs of retired fields are still gated. `selftest.mjs runs/golden-all.json` (133 rows, 77 of them retired fields) and `runs/2026-09-21-comparison.json`: output identical on base and head (49 and 17 originals failing their own gate on both, the same ones).
- `--reach` keeps the ids of the live rows: the counter still steps on retired rows (`assemble.mjs:100`), and the pattern test reads `all`, as base read `rows` when it held every row. I could not run `--reach` itself (N8).
- `--legacy` (snapshots only, it writes tracked files under `out/`): head builds T1 to T5 as base did and skips T6 (`ELEMENT_GOD.k2_domain_readings`), keeping its filed original. See N6.
- `--run` skips retired rows with a count line, then reaches the same chart failure as base (N8).

### 4. md_restored

- The one writer is `keepCopy` in `tools/datamap/written.mjs:108-116`, now `Reading/Database/md_restored/<day>/`, `mkdirSync` on use. Every message and comment says the same path: `written.mjs:12` and `:106`, `build-template-twins.mjs:33` and `:283`, `datamap/stationViews.mjs:1212`, `sync-md-to-station.mjs:395`, `Reading/Database/templates/README.md` steps 7 and 8. No `_archive/md_restored` is left anywhere.
- No walker picks up the new folder: `filesUnder` (`written.mjs:82`) walks only `OWN_TREES` under `templates/`, and no other tool walks `Reading/Database/` itself. `.gitignore` names neither the old nor the new folder, so a copy shows as untracked as before. Behaviour is otherwise unchanged.

### 5. Documents

Every changed sentence was read against the branch. Each path it names exists, or the sentence says it was deleted and names `b4be8eb8`, which holds it. The comments in `export-reading-templates.mjs:412,433`, `datamap/obsolete.json` and the two `TEMPLATED/README.md` still name `_archive/templates/TEMPLATED/`, which is kept, so they are true unchanged. New prose: no em dash, no semicolon, no hedge, no italic. The em dashes in `Operations/README.md:120` and `REA_02:7` are in old text the change did not touch.

## Findings

N1 (minor, document). `Operations/README.md:120`: "keeps only `templates/TEMPLATED/` (the five retired station files of ruling Q18, which hold retired words in `__ore`)". `tpl_pattern_conclusion.json` holds no `__ore`. Failure: a reader takes it that every file in the folder is kept for its ore, and then deletes `tpl_pattern_conclusion` when it turns out to have none, or wonders why the claim is false. Fix: "four of which hold retired words in `__ore`", as `_archive/README.md` says.

N2 (minor, comment). `Elementum_App/tools/build-depth-samples.mjs:8` ("its corpus is in the station, built by tools/build-chapters-content.mjs") and `:24` (`tools/build-stars-content.mjs`), and `tools/datamap/codeCopies.mjs:67` (`build-almanac-content.mjs`) name deleted tools as if they existed. Failure: someone who follows the comment to rebuild a corpus finds no file. Nothing runs them. Fix: "(deleted in B31, in git history at `b4be8eb8`)". The brief did not list these lines.

N3 (minor, document). `Reading/Database/README.md:79`, item 8 of "Looks stale", says REA_05 section 3 "still names `build-field-map-xlsx.mjs` as the tool of the workbook". `REA_05:88` names it as replaced and now as deleted. The item was already stale at base, but this batch edited the list's lead sentence (`:70`) and could say item 8 is done. Failure: the director re-opens a fixed item.

N4 (minor, document, archive). `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md:15` still says "regenerate via `node Elementum_App/tools/build-field-map-xlsx.mjs`". The file is kept untouched by design, and `Operations/README.md:48` now says the xlsx was deleted. Leave it, unless the director wants one bracketed note.

N5 (record). 75 station files (`templates/by_axis/json/ELEMENT_GOD/` 50, `ELEMENT_PAIR/` 25) carry `$provenance[].rewrite_station` paths such as `Reading/Database/Rewrites/fable-v075-earth/by_axis/json/ELEMENT_PAIR/土_土.fable-v075-earth.json`. Those paths were gone from the tree since the move of 2026-12-07 and are now gone from `_archive` too. Only `adopt.mjs:27` writes the key, and no code reads it. Station JSON is out of bounds for this batch, and that is right. To trace one, use `git show b4be8eb8:Reading/Database/_archive/Rewrites/<model>/...`. `Rewrites/README.md:14` could say this in one sentence.

N6 (record). `assemble.mjs --legacy` used to rebuild `out/originals.json` from scratch. It now loads the filed file, rebuilds the live entries and keeps T6 as filed. In the snapshot run, T6's `Family`/`Love`/`reading`/`teaser` stay the filed words, where base would have rewritten them from the current station. The log line says so. This is the intended behaviour for a field with no card.

N7 (record). The retired-field refusal is an uncaught `throw` (stack trace, exit 1), the same form as the "unknown field" error at base. It is clean enough for a CLI. Nothing is written before it.

N8 (record, before this batch). `assemble.mjs --reach <chart>` and `--run` over a chart manifest stop with `TypeError: poolDoors is not a function` (`chart.mjs:72`) on base and branch alike. It is the engine, not this batch. `--run runs/batch-1-metal-core.json` fails on both because that file is not a run manifest (`rows is not iterable` at base, `all.filter is not a function` at head).

## Gates (on `63b8c4da` in the worktree, one at a time)

| Gate | Result |
|---|---|
| `git status` before | clean, HEAD `63b8c4da` |
| `npx eslint .` | exit 0, 0 errors, 90 warnings |
| `npm run check` | exit 0 (3 min 25 s), `qa-words-same selftest: 47 tests pass` last |
| `node tools/build-data-var-map.mjs` | exit 0, wrote 0, unchanged 1464 |
| `node tools/build-template-twins.mjs` | exit 0, tree still clean |
| `node tools/build-data-var-map.mjs --check` | exit 0, 832 generated files agree |
| `node tools/build-reading-content.mjs --check` | exit 0, current (8811 units) |
| `node tools/sync-md-to-station.mjs --check` | exit 0, 284 twins agree |
| `npm run build`, dist sha1 | exit 0, `25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e` (expected, equal) |
| `VITE_DEVTOOLS=1 npm run build`, dist sha1 | exit 0, `058e10a30c265bd863b549036713e51fad5324fc` (expected, equal) |
| `git status` after | clean (`dist/` and the `node_modules` link are ignored, and `dist/` now holds the dev build) |

Harness runs that write under `out/` or `runs/` (`--reach`, `--legacy`, `--run`, `selftest`, single assemblies) ran in `git archive` snapshots of `b4be8eb8` and `63b8c4da` under `scratchpad/chk/`, not in the worktree, so no tracked file changed. `--fields` and the refusals ran in the worktree. Nothing was pushed. wrangler, `backup-customer-data.mjs` and `--harvest` were not touched.
