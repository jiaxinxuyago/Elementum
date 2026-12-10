# B9 report: the three handoff folders moved to Memory/handoffs (builder, 10 December 2026, saved by the director)

Brief: work/32/B9.md. Branch `b9-move` in scratchpad/wtB9 on 21269b6e.

## Commits
- 1d398536: `git mv` of the three folders (2,226 tracked files: pre-beta 7, content-coverage 14, data-var-map 2,205), the path rewrites and the regenerated files. 2,314 files changed, 307 lines in and 307 out.
- c715d11a: `Memory/handoffs/README.md` gets the three rows of "What is here now" and says four folders are left in `ComparativeAnalysis/Handoffs/` (it said seven). `ComparativeAnalysis/Handoffs/README.md` says four remain and lists the three under "Moved on 2026-12-10".
- The git-ignored capture data of the data-var-map folder is not in git: the director moves it on disk after landing.

## Path forms rewritten
- `ComparativeAnalysis/Handoffs/<name>`: pre-beta 22 files (45 lines), content-coverage 6 (9), data-var-map 94 (129).
- `/home/user/elementum/ComparativeAnalysis/Handoffs/<name>`: data-var-map 47 files (70 lines). `./ComparativeAnalysis/...`: 1 file (3 lines).
- Bare folder names with no path before them (README list items, PM_02:270, DESIGN_PASS_PLAN.md:1416, work/4/SUMMARY.md:73): not changed, the names are the same.
- Relative links out of the moved folders: both places are two folders below the root, so every `../../..` link still resolves (checked by script).
- `scratchpad/B9/rewrite.py`: 218 replacements in 132 files. The md twins and the REA_03 flags block were written by their tools (build-template-twins, build-data-var-map), not by hand.

## Left as written (not owner quotes)
No owner quote holds one of the paths. 18 lines name the old place as the old place, so a rewrite would make the record false:
- `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`, 16 lines: the dated report of the 4 December cleanup ("Stays for now" table lines 75 to 77, "Stale citations" table lines 95 to 179).
- `work/32/B9.md` lines 5 and 15: the brief names the old places before the new.
The director keeps them as written: they are records.

## Proofs
- Renames: of the 2,226 moved files, 2,148 are byte for byte the same, 78 differ only in lines where the path is the only change (scratchpad/B9/pathonly-commit1.txt).
- 81 other changed files differ in path lines only: 29 station json (only `sources`, 56 values), 29 md twins (1 line each), 4 tool files, 19 documents. Two hash records: `_written_files.json` (29 twin hashes) and `_sync_base.json` (the skeleton hash of the same 29 rows, every word hash the same).
- Content files `reading-content.json` 688c3f63, `.dev.json` 88daa721, `.eager.json` 07a82675: same before and after. Map hash b88f3e2cf76d before and after.
- The one tool that reads a file in the folders at run time: `tools/datamap/codeCopies.mjs` (`AUDIT` = `work/18/audit.json`, imported by sync-md-to-station.mjs). Before: 293 variables, 98 code places. After `git mv` without the rewrite: file not found, 0 code places (a silent failure no gate catches). After the rewrite: 293 and 98.

## Gates (c715d11a, scratchpad/B9/logs/)
eslint 0 errors, `npm run check` 0, map step 0 (wrote 0), twins 0, map step 0 (wrote 0), map `--check` 0 (828 agree), content `--check` 0, md `--check` 0, both builds 0. Tree clean. Live dist 25ec03ae (as required), dev 9d77e766 (equal to origin/main, all 340 files byte for byte).

## For the director
- `PM_02_Pending_Tasks.md` line 270 (row m, the three folders with the design pass session) is done but reads as pending: not a path, not changed.
- The dated scripts in the data-var-map folder name the new absolute path, so they find their files once the folder is moved on disk.
- `Memory/handoffs/2026-12-04-qa-and-code-review/` has no row in that README's table (so before B9).
