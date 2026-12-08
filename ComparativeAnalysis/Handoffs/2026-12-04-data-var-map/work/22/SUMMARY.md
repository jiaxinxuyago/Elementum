# B30 summary: edit the md, sync to the station JSON (owner Q37)

Worktree `scratchpad/wt22`, two local commits on `6ca6e307`: `985a01c5` (tools, READMEs, the check) and `6a57ea3d` (the md views written again). Not pushed.

## Done

- The 259 md twins under `templates/by_axis/md/` are the edit surface. Their table "Reading words (editable)" holds one word a row, the key column the word's address in the JSON (`manifesto`, `gifts[0].phrase`, `units["GOD bijian · favours.day.Family.heavy"]`). A row that is not a word (no words yet, a setting) is marked read-only. The banner of each twin says what is editable and how to sync. The 402 pages of `by_variable/md/` stay read-only views: their banner says so and each archetype row (or each block of station rows) links to its twin.
- `Elementum_App/tools/sync-md-to-station.mjs`: writes an md edit into the station JSON in the file's own layout, keeps the old word in `candidates.__ore.retired_<date>_md_edit`, a `$provenance` row and an `obsolete.json` row of status `retired_ore`. A word changed in the md and in the JSON stops with both shown, nothing written for it, settled by `--keep md|json <twin> <key>`. A read-only part changed by hand is refused, with the lines named. Then it runs the four map steps and the content tool. `--dry` and `--check`.
- The twin tool stops, writing nothing, when a twin holds a word not synced or a read-only part changed by hand. `--restore` keeps a copy in `Reading/Database/_archive/md_restored/<date>/` and writes the twin again.
- `npm run check` runs `sync-md-to-station.mjs --check`: it fails when an md word is not its JSON word (fix named: run the sync), a twin is not what the twin tool writes, or the sync base is behind.
- How-to for the owner: `Reading/Database/templates/README.md`, linked from every twin and every view. `Reading/Database/README.md` updated.

## Evidence

- `proofs.log` (from `scripts/proofs.sh`): 50 of 50 pass. An md edit reaches the JSON, the content file, the by_variable views, `__ore`, `$provenance` and `obsolete.json`. Chinese, a line break, a backslash, a list item, table pipes, backticks and a twin saved with CRLF survive. Clash stops, `--keep md` and `--keep json` settle it. The twin with an unsynced edit stops and writes nothing. Six kinds of read-only edits are refused and held, `--restore` keeps copies. An md edit and a JSON edit of two other words of one twin both stand. A sync with no edits changes no byte. `scripts/roundtrip.mjs`: every word of all 259 files read back and written in gives each file byte for byte.
- Gates: the four map steps write 0, content check current, md check passes, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, live dist byte for byte main's.

## Weak or not done

- An empty slot (`null` in candidates, a `__to_write` row) cannot be filled through the md: read-only for now.
- An owner edit of a word the app still copies into code makes `npm run check` fail on `export-reading-templates --check` or a `build-*-content --check` until B26: the sync says so. Writing those copies changes the live site.
- A hand edit of a by_variable page is written over by the next run, as before. Its banner says so.
- `__ore` kept at the top level of 109 files is not shown in their twins (as before). A synced old word always goes to `candidates.__ore`, which the twin shows.

## Part 3 (the coordinator's two points), commit `36afe2e0`

Rebased onto `59773b90`. Commits now `13461e7c`, `0940d9d3`, `36afe2e0`. Not pushed.

- Rows marked to write (Q32) can be filled from the md. Each of the 537 rows of `__to_write` is in its twin's editable table. 209 rows (the 18 year families of `tpl_year`, signs 戊申 and lived 丙午, the years 2028 and 2026) have a place: the key a written line of the same kind has, with the sign or member changed (`units["closing.戊申.grow"]` beside `units["closing.丁未.grow"]`). They show empty, marked `· to write`. The other 328 (the six MEASURES files, `MEASURES.function_line`, `ELEMENT_GOD.edge_latent`, the three `tpl_almanac` families) show read-only with the reason: the station holds no line of their kind to take a key from, so their place waits for a ruling.
- A line typed into a row and synced: goes into the station at its key, the row leaves `__to_write`, a `$provenance` row records it (`written_by: "the owner, in the md twin"`, the date, the slot and variable), and the map counts it in `variables.json` (`per_next_sign_written` for a sign due next, `written` and `member_due_next_written` for a year-keyed member). The sync checks each line against the placeholder templates before it keeps it, and puts every file back if one would not be read. Then the four map steps and the content tool.
- The map's count: `dueLeftOf` and a new `notDueOf` in `tools/datamap/load.mjs`, used by the index, the documents, the workbook and the recount. No output changes today (the map tool writes 0).
- A by_variable page changed by hand: each page now ends in a view seal. The twin tool and the map tool leave a changed page as it is, name the line and the twins where its words are edited, and end with exit 1. `--restore` keeps a copy in `_archive/md_restored/` and writes the page again. The md check fails on such a page.

Evidence: `proofs.log`, 71 of 71 (P7: one row filled, the map's to-write total, the templates' empty slots and the station's marked rows each 596/596/537 to 595/595/536, recount agrees, every check green. P8: all 209 rows at once, each total down by 209. P9: two hand-edited views held by the twin tool and the map tool, named with their twins, restored). Gates: the four map steps write 0, content check and md check pass, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, live dist byte for byte main's.

Still weak: 328 marked rows have no place in the station and stay read-only until a ruling names their keys. A word cannot be emptied through the md.

## Part 4: the check's rulings (work/22check/CHECK.md), commit `9a5e3c3e`

On `cd2c9919`. Commits now `8a9b2e38`, `8da59c5c`, `17638959`, `9a5e3c3e`. Not pushed.

- M1. The sync owns its base: each word it writes or settles (`--keep` too) has its hash put into `by_axis/md/_sync_base.json` at once, whatever the twin tool holds. The reproduced case passes: jia `gifts[0].phrase` typed back after a held run is listed by `--dry` and kept after `--keep md` settles the other clash.
- M2, M3. `templates/_written_files.json` keeps the hash of every file the twin tool and the map's views write under templates/ (twins, cards, `00_AXES.md`, `00_ORE_FILES.md`, `00_INDEX.md`, by_variable json and md, `corpus_review.html`). A file that differs at all stops the twin tool and the map tool, named with its lines and the twin to edit. The twin tool no longer deletes its folders: it removes only its own files as last written. An owner's draft is never touched and is named as a note. `--restore` keeps a copy of every held file first. The seal line is gone.
- S1. `--keep md` puts back a key the JSON removed. `--keep json` keeps the md word in `__ore` with a `$provenance` row (also N1).
- S2. The sync names each word with a copy in code and its files (from the B25 audit). The md check now runs first in `npm run check` and lists every md and JSON difference, every generated file changed by hand, and every copy in code that does not hold a word written from an md twin. `--no-code` leaves the copies out.
- S3. The README says what the tools do now, including the cases above.
- S4. Only words the map's text variables read are editable: 7,819 (the 7,610 units of the content file and 209 rows to write). door, face, echo_of and trigger_gods show read-only.
- N2. A table that an editor re-spaces (`| --- |`) reads the same.

Evidence: `mustfix-36afe2e0.log` (15 of 16 reproductions fail on 36afe2e0, the one that passes only checks that the md check is green) and `mustfix-mend.log` (16 of 16 pass). `proofs.log`: 71 of 71. Gates: the four map steps write 0, the content check and the md check pass, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, the live dist is byte for byte main's.

Still open: N4 (a line break shows as a space in a by_variable view) and N5 (the em dash in the twin title comes from main's generator). The list of copies in code comes from the B25 audit file in work/18, so a copy the audit does not name is not checked.
