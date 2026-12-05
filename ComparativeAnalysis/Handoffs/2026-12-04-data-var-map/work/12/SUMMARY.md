# Work 12: batches 1 to 3 brought onto today's main, and proved

5 December 2026. Nothing committed, pushed or deployed. The result is the worktree `scratchpad/wtM`, detached at main `4a9d39d` (B11), with the three batches uncommitted on top. (origin/main is now `fd14765`, which adds handoff files only: no file under `Elementum_App` or `Reading/Database/datamap` differs from `4a9d39d`.)

- App code: `code.diff` (14 files, the same 14 as the batches). Note: `git apply --3way` left these 14 files staged in wtM's index. The other 73 changed files (map source, generated map files) are unstaged.
- Map source: `source.diff`. Whole tree: `wtM_diffstat.txt` (87 files).
- Notes in order: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## Not done, or weak

1. F9 batch 3 (the Self-Report purchase step without the Mentor): **no reader can see it today**. Main's `7e59561` turned the sale off (`SELF_REPORT_FOR_SALE = false`), so a reader without a Self-Report gets main's "Self-Report is not offered right now" card, before and after. The batch's two lines are kept for when the sale returns, and were not shown on screen in this round. (The batch-3 builder proved them on wtH before main's change.)
2. The dev server's fix captures were first taken on wtM at `b59139d` and then all taken again at `4a9d39d`. Only the second set is in `devfix/`.
3. `work/10/f15.mjs` prints a "totals.flags words" line read from `scratchpad/wtH`, not from the tree under test. That line in `devfix/devfix_*.log` is stale. The folds on screen are the real values.
4. Pixel noise: across 7 capture runs, 36 screens came out two ways inside one build. Each time it was one run alone. For example, in run A3 every Free screen drew its letters another way. See the live proof below.

## Conflicts and how each was resolved

There were no textual conflicts. `git apply --3way` applied all 14 files cleanly on `b59139d`, and again on `4a9d39d`. Main had also changed three of these files: `App.jsx`, `SelfReportScreen.jsx` and `UpgradeModal.jsx`. In each, wtM differs from wtH's `6b447d4` by exactly main's change. Cases where main changes what a batch means:

- **SelfReportScreen.jsx** (main `7e59561`, the sale off; batch 3 F9): both kept. Main's `NotOffered` branch comes first, so a reader without a Self-Report sees main's card. The batch's DP2 words stay inside `PurchaseGate`, which is not reached while the sale is off. Main's card does not name the Mentor, so on the dev link no screen of the Self-Report names the Mentor. No words were changed to fit. Main's behaviour wins (see Not done 1).
- **AIConsultantScreen.jsx** (batches 1 and 2, F8, F9, F17) with main's `guideName.js`, where `selfReportHint` and `selfReportOff` are empty while the sale is off: both kept, nothing to fit. The batch changed only the DP2 branch. Live keeps `${GUIDE.selfReportHint}`, which main has now made empty. The live Mentor request and notice are byte identical to main's.
- **UpgradeModal.jsx** (main made `ARCHETYPE_NAMES` an export for its new `DayMasterChangeNote`; batch 1 F8): independent lines, both kept.
- **App.jsx** (main added `DayMasterChangeNote`; batches 2 and 3 B23 and F1): independent lines, both kept. B23's `DEVTOOLS_BUILD` guard does not touch the new note.
- **The map source after B11** (`4a9d39d`): `update_source.py` ran clean on main's files with no mend ("4 changes", then "0 changes"). For `variables`, `obsolete` and `axes`, its change is line for line the one it made in wtH. In `pages` it differs in one place: the F7 field it removes, "Found hour: name", no longer carries `NEW_AXIS` or its note on main, because B11 removed them.
- **The live build's file set**: the `pricing-*.js` chunk is gone as well as `DevBar-*.js`, because on main the dev bar was one of the chunk's importers. That is part of B23 (`live/files_M0_vs_M.txt`). wtM's live build at `4a9d39d` is byte identical to wtM's live build at `b59139d`: 334 of 334 files (`live/files_wtM_old_vs_new_base.txt`).

## Proofs

**Map tools on wtM at 4a9d39d** (`logs/`): `update_source.py` gave 4 changes, then 0. The map tool exited 0 (wrote 69). The twin tool exited 0. The map tool then reported "wrote 0, unchanged 1418". `--check` exited 0 ("916 generated files agree"). No tool refused to write over typed words.

**elementum.life unchanged** (`live/`): builds without dev tools, served one at a time with vite preview (5223 main, 5224 wtM), at 390 × 844 and scale 2. The in-page clock was 5 Dec 2026 10:00 for every run. Each run covered:
- all 27 still routes as Free, Seeker, and Advisor with a Self-Report
- the screens of F1, F2, F6, F7, F8, F9, F14 and F17
- the hour finder
- every Codex door and Back
- the batch-3 touched screens
- the F6 and F9 cases

That is 142 screens per run, in 7 runs: A and A2 (main `b59139d`), A3 and A4 (main `4a9d39d`), B and B2 (wtM `b59139d`), B3 (wtM `4a9d39d`).
- Every one of the 142 screens has a capture of main that is pixel identical to a capture of wtM (`live/screens_allpairs.txt`).
- Each difference between the builds (`live/compare_live.txt`) also shows between two runs of the same build, so it is noise. Samples are in `live/noise/`.
- Texts: identical, except one noise line in A2.
- The Mentor request body is byte identical in all 7 runs: owner of a Self-Report sha256 `858d30d1c3995be7` (10,110 bytes), reader without one `29b8d039436058c9` (9,430 bytes). The F17 request and the notice are identical too.
- Files (`live/files_M0_vs_M.txt`): 336 to 334, with `DevBar` and `pricing` gone. No dev bar name is in any live file, against one each on main.

**Dev link test** (`devlink/devbar_compare.txt`): `VITE_DEVTOOLS=1` builds of main and wtM, served by vite preview on 5225. In the walk, Jump to Screen worked on 25 of 25, the journey doors and the device frame worked, the map was requested only on the Schema tab, the 7 named pages were the same, Axes was the same, the "before" view worked both ways, and there were 0 page errors on both. The only differences are the ruled ones: the Flags folds (F15: 67 axes · 221 fields, "4 fields", 88 variables) and the Schema foot (136 pages, 1050 fields, from F6's new page and F7's removed field).

**Each fix on the dev server, before (main) and after (wtM)** (`devfix/*.jpg`, 40 sheets):
- F1: the pillar line opens the Codex at fourpillars. The Codex's Back goes back to pillars, day, month, year, compat and reading, and to the right Guidance section.
- F2: "Not set".
- F6: stays on the year picked, with "The reading for the Fire Horse year is being written.". A failed model or reading shows the Back row alone, the same as main.
- F7: the clock window is the title, with no animal.
- F8: no Energy Manual or Draw on the sheet, the welcome-back screen or the Mentor.
- F9: the Mentor context has no `selfReport` or `composedReport` (9,280 characters for owner and plain alike).
- F14: Grow and Release.
- F15: the flag totals.
- F17: "your messages".
- The "before" view keeps the old words and still sends the Self-Report.

**Gates on wtM at 4a9d39d** (`logs/`):
- eslint: 0 errors. It gave 91 warnings, the same 91 as main.
- `npm run check`: exit 0.
- Journey sweep: 17 of 17.
- Route sweep: all nine counts 0, the same as on main.
- Schema sweep, short form: 22 pass, 0 fail (exit 1, as always).
- Builds: all four exit 0 (live and dev link, for main and wtM).

Clean-up: wtM0 removed. Servers on 5222 to 5225 stopped. Vite caches were kept in `scratchpad/w12/vc` so the shared `node_modules/.vite` was not written. PNG captures are in `scratchpad/w12/` (live, devlink, devfix).
