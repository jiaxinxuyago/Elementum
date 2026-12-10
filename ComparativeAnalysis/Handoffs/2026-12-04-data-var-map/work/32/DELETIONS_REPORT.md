# B31 step 2: the deletions, builder's report (10 December)

Brief: `work/32/DELETIONS.md`. Prepared on a local branch, not pushed, no PR.

## Where

- Worktree `scratchpad/wtDel` (scratchpad = `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad`), branch `b31-deletions`, from origin/main `b4be8eb8` (still the head of origin/main at the end of the work).
- node_modules linked from the main checkout. Builds and gates run one at a time.
- Proof files and logs: `scratchpad/D32/` (named below). Nothing else was written in `/home/user/elementum`.

## The commits

| # | Commit | What | Files |
|---|---|---|---|
| D1 | `d33c9929` | `Elementum_App/tools/obsolete/` deleted (5 tools), one sentence each in Operations/README.md (REA_03 row) and REA_05 line 88 | 7 |
| D2 | `7daf1df7` | `Reading/Database/_archive/` deleted (986 files, 11 MB), the harness fallback removed, md_restored repointed, comments and documents corrected, map regenerated | 1013 |

Both commits carry the trailer of the brief. `git diff --stat b4be8eb8 7daf1df7`: 1019 files, 89 insertions, 96,225 deletions.

The documents name `b4be8eb8` as the last commit that holds each deleted path. It is the pushed commit the branch starts from. The D1 commit also holds `_archive/`, and its sha changes if the commits are rebased, so the pushed `b4be8eb8` is the name that stays true.

## D1: `tools/obsolete/`

Nothing runs or imports them:
- `git grep` for `tools/obsolete`, each of the five tool names, outside `ComparativeAnalysis/` and the folder itself: no import, no call. Left are two history comments that name a tool without its path (`tools/build-depth-samples.mjs:8,24`, `tools/datamap/codeCopies.mjs:67`), records in `Memory/handoffs/` and `Operations/Project_Management/`, the two documents changed here, and one station note (below).
- `package.json` scripts: none names them. `npm run check` names `build-reading-content.mjs`, `build-push-copy.mjs`, `build-year-content.mjs` and the others, not these five.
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

The two sentences:
- `Operations/README.md`, REA_03 row: "The older xlsx tool, `Elementum_App/tools/obsolete/build-field-map-xlsx.mjs`, was retired and then deleted on 10 December 2026 (B31), and git history holds it (last in `b4be8eb8`)".
- `REA_05_Generation_Architecture.md` line 88: "It replaced `build-field-map-xlsx.mjs` on 2026-12-04, which was retired to `tools/obsolete/` and then deleted on 10 December 2026 (B31), and git history holds it (last in `b4be8eb8`)."

## D2: `Reading/Database/_archive/`

### Every deleted path, why it is outdated, and where its words are

| Path under `_archive/` | Files | Why outdated | Words |
|---|---|---|---|
| `README.md` | 1 | The archive's own index | none |
| `REA_03_generation_schema_2026-12-04.xlsx` | 1 | The workbook before the data variable map, copied once on 2026-12-04. The map's workbook replaced it | a twin of `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md`, which stays |
| `elementum_profile_database.html` | 1 | Q17 (B13): the profile page of April 2026, version 2.1, not a twin of the code, god names superseded (REA_02 section 2), no code reads it | its tables mirror `STEM_CARD_DATA` and `TG_CARD_DATA` in `Elementum_App/src/content/`, mostly obsolete rows of the map |
| `Prompts/fields/ELEMENT_GOD/` | 3 | Q17 (B13): cards of `ELEMENT_GOD.k2_overview`, `k2_functional`, `k2_domain_readings`, each an obsolete row of the map and no variable | prompt cards, no reading words. The fields' words stay in the station folder `ELEMENT_GOD/` |
| `Prompts/fields/GOD/` | 3 | Q17 (B13): `GOD.definition_line`, `face_kw`, `family_brief`, obsolete rows. No harness template names them | station folder `GOD/` |
| `Prompts/fields/POSITION/` | 9 | Q17 (B13): `POSITION.defline`, `domain_readings`, `health_line`, `life_chapter`, `reading`, `relations`, `shadow_line`, `teaser`, `turn_catalyst`, obsolete rows | station folder `POSITION/` |
| `Prompts/fields/TG_PATTERN/` | 2 | Q17 (B13): `TG_PATTERN.line`, `reading`, obsolete rows | station folder `TG_PATTERN/` |
| `Rewrites/<model>/` | 955 | Q17 (B13): the 23 model rewrite stations of 23 September to 16 October 2026 (`codex-benchmarked`, `codex-blind`, `fable-v07`, `fable-v07-b`, `fable-v07p`, `fable-v07p-b`, `fable-v071`, `fable-v071-b`, `fable-v072`, `fable-v072-b`, `fable-v072-cap45`, `fable-v072-cap45-b`, `fable-v073`, `fable-v074`, `fable-v074-b`, `fable-v075`, `fable-v075-b`, `fable-v075-earth`, `fable-v075-earth-b`, `fable-v075-fire`, `fable-v075-fire-b`, `fable-v075-water`, `fable-v075-water-b`). Candidates, never the truth | every adopted field is in its station with a `$provenance` row. The rest were candidates not adopted |
| `templates/TEMPLATED/` | 11 | Q18 (B14): `tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note` (retired content only), `tpl_pattern_conclusion`, `tpl_presence_frames` (held empty), each with its md twin, and the folder README | the only words were `__ore` sets: 14 units, 245 words (`retired_2026-10-17_diagnosis`, the P4 v3 carry rows) and 2 units, 12 words (`retired_2026-11-29_cc5`). No page or station reads them. They now live in git history only, as Q40 rules. `datamap/obsolete.json` keeps their rows |

Total 986, all under `Reading/Database/_archive/` (no other path is deleted in D2).

### No reader after the change

`scratchpad/D32/no-reader-after.txt`: `git grep` over the code of the app, its tools and workers, the prompt harness and `.github`, for `_archive` and every path that was in it. After D2: no code names `_archive`. Left are comments, `stationViews.mjs:89` (a frozen list of names the old map held, read from the archived REA_03 md, not from a file), and `adopt.mjs` writing a `rewrite_station` label. The map treats each `lives_in` that starts with a path outside the station as a label (`recount.mjs` parsePlace returns null for it, `stationViews.mjs` stationKeyOf too), so no map record reads the archive before or after.

### The prompt harness

- `ComparativeAnalysis/Prompts/lib.mjs`: `PROMPTS_ARCHIVE` removed, `cardPath(key)` is `${PROMPTS}fields/<AXIS>/<key>.md`. Lines kept at four, so `card()` stays on line 44.
- `adopt.mjs`: reads `Reading/Database/Rewrites/<model>/…` only. Lines kept at four.
- `handoff.mjs`: reads cards through `cardPath`, no change needed.

Proof (`scratchpad/D32/scripts/harness-proof.mjs`, logs `harness-before.log`, `harness-after.log`): every card key the harness names, from each `FIELDS` template (its `cards` and both branches of `cardsFor`) and from the read lists of `handoff.mjs`, 29 keys:
- 16 `FIELDS` templates are live: every card each uses is in `Reading/Database/Prompts/fields/`, before and after. The 13 cards of the `handoff.mjs` read lists are all there too.
- 12 `FIELDS` templates (`ELEMENT_GOD.k2_overview`, `k2_functional`, `k2_domain_readings`, the 7 `POSITION` templates, `TG_PATTERN.line`, `TG_PATTERN.reading`) reach only cards of the 17 archived ones. Each of those cards is an obsolete row of `datamap/obsolete.json` and no variable of `variables.json` (BAD 0). Before: resolved through the archive. After: `card()` throws "no prompt file for card".
- Every rewrite station under `Reading/Database/Rewrites/` (15 files of `owner-northstar`): `node adopt.mjs owner-northstar <AXIS>/<cell> <field> --dry` exit 0 on 15 of 15, before and after.
- `node assemble.mjs <field> <cell> --print` (prints, writes nothing) after the change (`harness-assemble.log`): `STEM.manifesto 庚`, `STEM_BAND.yourNature_desc 庚 --band concentrated` (both cards), `ELEMENT_PAIR.mechanism.base 金_土`, `ELEMENT_GOD.adj_chips 金_正财`, `TG_PATTERN.fused_line xiao_shen_duo_shi` exit 0. `POSITION.defline zhengcai_day_branch` exit 1, no prompt file. `adopt.mjs fable-v07 …` exit 1, no rewrite station file.

### md_restored

`tools/datamap/written.mjs` (keepCopy lines 111 and 112, the comment of line 12, `HELD_WHAT_TO_DO` line 106), `tools/build-template-twins.mjs:33, 283`, `tools/datamap/stationViews.mjs:1212`, and the message of `tools/sync-md-to-station.mjs:395` now name `Reading/Database/md_restored/<day>/`. No line count changed. The folder is made by `mkdirSync` inside keepCopy only, as before. Proof (`scratchpad/D32/keepcopy-proof.log`, keepCopy against a scratch root): no folder before, first copy `Reading/Database/md_restored/2026-12-10/by_variable/md/X.md`, second `… X (2).md`, no `_archive` made. `Reading/Database/templates/README.md` items 7 and 8 name the new folder.

### Comments

- `src/contract/archetypeSchema.js:30`: "elementum_profile_database.html = a record, retired (Q17) and deleted (B31), in git history."
- `tools/export-reading-templates.mjs:411-412` and `433`: the files left the station on 2026-12-07 for the archive, deleted on 10 December 2026 (B31), git history holds them. Line counts kept.
- The live dist is byte for byte origin/main's (below), so the comment in src changed nothing the minifier keeps.

### Documents

Each says the thing was in `_archive`, deleted on 10 December 2026 (B31), in git history (last in `b4be8eb8`):
- `Operations/README.md` lines 48 and 120, `Operations/Development/DEV_02_Code_Architecture_and_Migration.md` (the tree, one line added, and line 79 of the table).
- `Reading/Database/README.md`: the `_archive/` row, the `Prompts/` and `Rewrites/` rows, the intro of "Looks stale", items 2, 3 and 7 (each said a tool still finds the files there).
- `Reading/Database/Prompts/README.md`, `Rewrites/README.md`, `templates/README.md` (md_restored).
- `REA_01` line 189, `REA_02` line 7, `REA_03` line 23 (hand-written), `REA_06` V4 and V6.
- `datamap/obsolete.json` is the source of REA_03's obsolete block and of the `TEMPLATED` card README (json and md). Its six rows that named the archive: `lives_in` now `git b4be8eb8:Reading/Database/_archive/templates/TEMPLATED/… · …`, and `why` says the file went to the archive, which was deleted on 10 December 2026 (B31, ruling Q40), and git history holds it. The 2026-10-17 ore row said "Kept whole, never deleted": now "Kept whole, never deleted, until B31". Then the map steps regenerated REA_03, REA_03A, the workbook, `_generated.json`, `_recount.json`, `templates/_written_files.json`, both `TEMPLATED/README.md` and the dev bar's copy.

## Gates on the final tree (`7daf1df7`), one at a time

Log: `scratchpad/D32/gates/gates.log`, each step's output beside it.

| Step | rc | Result |
|---|---|---|
| `npx eslint .` | 0 | 0 errors, 90 warnings |
| `npm run check` | 0 | every check passes, the tree unchanged |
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

| Build | origin/main `b4be8eb8` | this branch `7daf1df7` |
|---|---|---|
| live | `25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e` | `25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e` (equal) |
| dev | `058e10a30c265bd863b549036713e51fad5324fc` | `6744316989d955137d4988fff264548b67dd19ba` |

Both bases built in the same worktree first (they match B31's recorded 25ec03ae and 058e10a3).

The dev difference has one cause: `datamap/obsolete.json` changed, so the map's source hash changed, and the dev-only `dataVarMap.generated.json` holds it (`a5af2f4f…` to `658a3877…`, same length, the only change in the file). Its asset name changes, and every chunk that imports it, or imports one that does, gets a new name. Proof (`scratchpad/D32/scripts/dist-diff.mjs`, `dist-dev-diff.txt`, `sw-dev-diff.txt`): of 340 files, 309 byte for byte, 30 equal once asset hash names and the source hash are put aside (the renamed chunks and `index.html`), and `sw.js`: the same 55 precache entries once asset hashes are put aside, with the `index.html` revision new, the list in a new order (it is sorted by hashed name), and one local name of the loader minified as `u` in place of `t` (two places). The live dist holds no dataVarMap and is byte for byte main's.

## Not done, and notes for the director

- Left as records, not edited: the `$provenance` pointers in station JSON that name `Reading/Database/Rewrites/<model>/…` (station words are not edited), evaluation records, `Memory/handoffs/`, `Operations/Project_Management/`, closed handoff scripts.
- Left, station data: `TEMPLATED/tpl_almanac.json` `candidate_note` and its md twin still say "then transcribe (node tools/build-almanac-content.mjs)". The rule forbids editing station JSON, so it stays.
- `Reading/Database/README.md` item 8 still says REA_05 names `build-field-map-xlsx.mjs`. It still does, now with the sentence that it was deleted, so the item is true and was left.
- The harness: the 12 `FIELDS` templates of obsolete fields stay in `lib.mjs` and now stop at `card()`. `assemble.mjs` reach (`--reach`) still adds rows for `ELEMENT_GOD.k2_overview`, `k2_functional`, `k2_domain_readings` and the `POSITION` templates, so a run manifest built that way stops at the first such row. Pruning those templates is outside the brief and was not done.
- The prose rule was held in every line written. Older text around the edits keeps its own em dashes.
- Nothing pushed. No wrangler, no deploy, `backup-customer-data.mjs` untouched, `--harvest` not run, no real birth used.
