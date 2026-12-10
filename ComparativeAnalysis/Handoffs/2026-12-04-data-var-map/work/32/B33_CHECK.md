# B33 check: retire the 00_ holding folders

Checker: a separate agent that built none of B33. Read only on the builder's worktree. The only file written in the repo is this one.

Branch `b33-move` in `scratchpad/wtB33`, three commits on 9de79426: 9483d6d1 (moves and tools), 5a76d3c2 (four index READMEs deleted), 60c52758 (documents). Not pushed.

## Verdict: PASS WITH NOTES

No must-fix item. No word is lost, no `__ore` area changed, the content files are byte for byte the base's, the live dist is 25ec03ae, and every gate is green. The notes below are small. The director can take them now or leave them for CLEANUP.

My own scripts and outputs are in `scratchpad/chk33/` (`scripts/words.mjs`, `md2.mjs`, `bytes.mjs`, `folders.mjs`, `links.mjs`, `distcmp.mjs`, and the `g_*.txt` gate logs). I made the base and head trees with `git archive` into `chk33/base` and `chk33/head`.

## 1. No word lost

Every file under `Reading/Database/templates`: 2,030 on base and 2,026 on head. Each old path maps to a new one, and 2,026 of them land on a head file. The 4 with no new file are the deleted index READMEs (section 2). No head file is missing a base file.

JSON (`scripts/words.mjs`): 1,078 json files and 223,702 string values, each with its key path.
- 222,050 are equal as they are.
- 920 differ only by the path. Each one holds `00_NAMED`, `00_NEW_AXES` or `00_NO_AXIS` on base and maps exactly. They are `slots[].at.file` (594), `axis.folder` (194), `content_lives_today.words` and `.source.path` (43 each), and `map.source.path` or `map.notes` in the by_variable records.
- 732 differ in another way, and every one is a hash: `seal` and `seal_parts` of the 194 moved templates (the seal hashes the header, which holds the path), the `_written_files.json` hash values (315), and the first hash of 29 `_sync_base.json` rows (the path line of the twin).
- The 29 moved station data files (for example `GATE/gates.json` and `STAR/stars.json`) are byte for byte the same. The 267 station json files that did not move are byte for byte the same.
- `__ore`: equal in every file.

MD (`scripts/md2.mjs`): after the paths are mapped and relative `../` depths are normalised, the 29 moved twins and every by_variable md are equal. Only 186 cards and the two `00_AXES.md` differ, and only in generated tool sentences:
- the "Where this card goes next" sentence (156 cards and 28 cards)
- the TEMPLATED card's line on where the new axes keep their cards (2)
- the 00_AXES.md paragraph on where cards live (2)

All of them are written by `stationViews.mjs`. None of them is reading text.

Map files: `variables.json`, `obsolete.json`, `_recount.json` and `dataVarMap.generated.json` are equal to base once the paths are mapped and the map hash is masked. `axes.json` and `pages.json` did not change. In the xlsx, only `sharedStrings.xml` differs, in two hash strings. `_generated.json` changes its hashes, and its station writer count goes from 825 to 821 (the 4 index READMEs).

## 2. The four deleted files

The four files are `by_axis/{json,md}/00_NAMED/README.md` and `by_axis/{json,md}/00_NEW_AXES/README.md`. Each md copy is byte for byte its json copy.
- **No word and no slot.** Each file is a generated index with the banner: a table of axis, count, kind and card link, and the tier folders with their meaning. They hold no station key and no template slot.
- **Read by nothing.** On base, the only references to them are the files themselves (`00_NEW_AXES/README.md:12` links to `00_NAMED/README.md`) and four rows of `_written_files.json`. No code under `src/`, no tool, no map record and no `dataVarMap.generated.json` names them. Before B33, `stationViews.mjs` wrote them (`newAxesReadme` and `namedReadme`). Commit 1 removed both functions.
- **Their facts are said elsewhere on head:**
  - every row of the 72-class table (axis, name, count, kind, card) is in `00_AXES.md` section 2, together with the other 4 classes
  - the owner's naming on 2026-12-05 (Q8, Q26) is in the REA_03 map block (`docs.mjs:245`) and in `00_AXES.md` section 2
  - the two tiers and their meaning are in `00_AXES.md` sections 1 and 3, in the state table, in each card's "New axis tier" row, and in `new_axis_tier` in `datamap/axes.json`
  - "not a station folder" is in `Reading/Database/README.md:14-15,39`
- **No broken links.** A link check over every md under Reading, Operations and the tools (8,700 links on base, 8,550 on head) finds 839 broken links on both. None is new.
- **Commit 1 stands alone.** I checked this at 9483d6d1: `build-data-var-map.mjs --check` and `sync-md-to-station.mjs --check` are green, and the twin tool writes nothing.

## 3. The station folder rule

Old rule: a folder whose name does not start with `_` or `00_`. New rule: a folder that some axis names as `station_folder` or `held_in` (`recount.mjs:99` `stationFolderNames`, and `stationViews.mjs:131-133`).

`scripts/folders.mjs`:

| Tree and rule | Folders | Station folders |
|---|---|---|
| base, old rule | 16 | 13: CONDITION ELEMENT ELEMENT_GOD ELEMENT_PAIR FAMILY FUNCTION_METRICS GOD POSITION STEM STEM_BAND STEM_BAND_PATTERN TEMPLATED TG_PATTERN |
| base, new rule | 16 | the same 13 |
| head, new rule | 110 | the same 13 |
| head, old rule (for contrast) | 110 | 110, which would be wrong: this is why the rule had to change |

Results on head:
- 96 card folders plus DERIVED.
- No card folder has a subfolder, so the new walk, which goes one level deep, finds the files the old recursive walk found.
- The station data json in the card folders are the same 29 files as on base, in their new paths.
- Every `station_folder` and `held_in` value names a folder that exists.
- No folder is classed differently from base.

Other readers:
- `voice-audit.mjs` gives the same output on base and head (22 lines, compared byte for byte, exit 1 on both, which was already so on base).
- `qa-schema-static.mjs:732` walks every json and is not affected.
- `sync-md-to-station.mjs:136` now sees the card READMEs at depth 1. Its check is green.

The generated files were not edited by hand. On the final tree, `build-data-var-map.mjs` wrote 0 (unchanged 1,460), the twin tool left git clean, the second run wrote 0, and `--check` is green.

## 4. The tier of the old 1_TO_WRITE and 3_PART_ONLY axes

`datamap/axes.json` (unchanged by B33) holds the tiers:
- the 10 old `1_TO_WRITE` axes are `new_axis_tier: to_write`, each with the NEW_AXIS flag
- the 14 old `3_PART_ONLY` axes are `part_only`

The tools read the tier through `NEW_AXIS_TIERS` (`load.mjs:55`) and `hasTier` (`templates.mjs`). It shows on each card (for example `TRIGRAM/README.md:21`, "New axis tier | part_only") and in `00_AXES.md` sections 1 and 3. No tool reads the tier from a folder name.

## 5. Content files

`reading-content.json` (864d2f69), `reading-content.dev.json` (fb01a451) and `reading-content.eager.json` (acd4fcaf) are byte for byte the same as on base.

## 6. MD round trip

In a throwaway `git worktree add` of 60c52758:
1. I changed `| \`word.Even\` | Even |` to `Level` in `by_axis/md/LIFT/lifts.md`, which was moved from 00_NAMED.
2. `node tools/sync-md-to-station.mjs` reported "1 word written ... in 1 station file".
3. `by_axis/json/LIFT/lifts.json` now has `"Even": "Level"`, the old word under `__ore.retired_2026-12-10_md_edit`, and a provenance row. `reading-content.json` was built again.

I then removed that worktree, and the base dev-build worktree too.

## 7. Documents

The new prose in commit 3, and the new generated sentences of commit 1, have no em dash, no semicolon, no hedge and no italic. The only "might" in an added line is the reading word "You might notice", moved as it was. The statements are true on the branch: 13 station folders, 96 card folders (72 plus 24), 29 station files beside cards, 12 templates in DERIVED, and the tier on the card and in sections 1 and 3. Two small inexactnesses are notes N1 and N2.

## Notes (none must be fixed)

**N1.** `Reading/Database/datamap/JUDGEMENT_CALLS.md:58` says "B33 moved every file of `00_NAMED/`, `00_NEW_AXES/` and `00_NO_AXIS/` to `by_axis/json/<AXIS>/` and `by_axis/json/DERIVED/`". Four files were deleted, not moved (commit 5a76d3c2).
- Failure scenario: a reader who looks for the 00_NAMED index table in a moved file does not find it, and may think it was lost. Its rows are in `00_AXES.md` section 2.
- Fix: add "but its two index READMEs, deleted as temp files (Q45)".

**N2.** `Reading/Database/datamap/JUDGEMENT_CALLS.md:58` ("never by a name") and `Reading/Database/README.md:39` ("never by its name") overstate the rule. A tool still skips a folder whose name starts with `_` by its name, and `stationViews.mjs:1141` (`cardFolders`) takes a card folder only when its name matches `^[A-Z][A-Z0-9_]*$`, while `readStation` (`recount.mjs`) takes every folder that does not start with `_`.
- Failure scenario: a hand-made folder named in lower case under `by_axis/json` (say `gate_old/`) is read by `readStation` as a card folder, and its json are counted as card files, but `strayCards` never sweeps it. The two tools disagree on what a card folder is.
- Fix: one shared predicate, or "by station_folder and held_in, apart from names that start with `_`".

**N3.** `Elementum_App/tools/voice-audit.mjs:113-119` keeps to the 13 station folders, so the reading words in the 29 station files beside cards (for example `GATE/gates.json` and `STAR/stars.json`) are still not voice-audited. This was already so on base, where they sat under `00_`. The builder says so in the comment at line 115 ("Whether the audit should read them is open").
- Failure scenario: a word added to `STAR/stars.json` that breaks a locked register row passes `voice-audit.mjs`.
- This is for CLEANUP, not B33.

**N4.** The rule now depends on `axes.json` alone (`recount.mjs:99`). A new station folder made on disk before its axis gets `station_folder` is read as a card folder: its files are parsed as card files, `{ shape: 'card' }`, one file a class, not as registry keys. Under the old rule it would have been read as a station folder at once.
- Failure scenario: a writer makes `by_axis/json/TRIGRAM/trigrams.json` with registry keys and runs the map. The keys are counted as card templates until `axes.json` names the folder.
- The order in `datamap/README.md` (set `station_folder` in the same edit) covers it. This is noted only so the next folder batch knows.

**N5.** The commit 5a76d3c2 message says the four rows leave `_written_files.json` "as a run of the twin tool would remove them". At 9483d6d1 a twin tool run leaves the rows and the files in place, because `strayCards` does not sweep `00_` folders. This is a commit message only, and the deletion itself is correct.

## Gates (run by the checker, one at a time, in `scratchpad/wtB33` at 60c52758)

| Gate | Result |
|---|---|
| `npx eslint .` | 0 errors, 90 warnings |
| `npm run check` | exit 0 (ends with "qa-words-same selftest: 47 tests pass") |
| `node tools/build-data-var-map.mjs` | exit 0, wrote 0, unchanged 1,460, hash b88f3e2cf76d |
| `node tools/build-template-twins.mjs` | exit 0, git status clean after |
| `node tools/build-data-var-map.mjs` (again) | wrote 0 |
| `node tools/build-data-var-map.mjs --check` | exit 0, 828 generated files agree |
| `node tools/build-reading-content.mjs --check` | exit 0, current (8,811 units) |
| `node tools/sync-md-to-station.mjs --check` | exit 0, 284 twins, 9,283 editable words agree |
| `npm run build`, live dist sha1 | 25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e (matches the base) |
| `VITE_DEVTOOLS=1 npm run build`, dev dist sha1 | 8bd53abb7daa2fe6e2fdcd13ea0892ba66fe98d7 (the builder's figure, confirmed) |
| Dev dist against a dev build of 9de79426 (058e10a3) | 340 files on each side. 308 identical. The other 32 (29 chunks, `index.html`, `sw.js`, the dev map copy) are equal once chunk names, sw revisions and the dev map's paths and hash are masked. The two `content-*` chunks pair up equal. `sw.js` holds the same 56 entries in an order that follows the chunk names (`scripts/distcmp.mjs`) |

I rebuilt the live dist at the end, so `dist/` holds 25ec03ae again. The worktree is clean at 60c52758. I removed the throwaway worktrees (`chk33/wtBase`, `chk33/wtRT`). I ran no wrangler or deploy, did not touch `backup-customer-data.mjs`, did not use `--harvest`, did not use the real birth, and did not use the capture slot or ports 5500 to 5600.
