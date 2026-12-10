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

---

# Round 2, on main b0828a3

The worktree is `scratchpad/wtR`, detached at `b0828a3`, with the batches uncommitted on top: 87 files, all staged by `git apply --3way` and `git add` of the resolved `App.jsx`. Nothing was committed or pushed, and wtM (`8c5df2f`) was not touched. `origin/main` has since moved to `f4fd2d0`, which adds handoff files only: nothing under `Elementum_App` or `Reading/Database/datamap` differs. Files: `r2/code.diff`. The change from the round 1 code: `r2/code_round1_vs_round2.txt`.

## Not done, or weak

1. F9 batch 3 (the Self-Report purchase step): no reader can see it while the sale is off. This is unchanged from round 1.
2. On elementum.life, no Codex door sits on the day, month, year, compat or pillars pages. The door walker found only the Guidance tile, plus the word sheet on Your reading and the reveal. All of those behave as on main.
3. The kept section return was proved for Life Chapters, Stars and the Blueprint, and for the stale case. The Domains (the word sheet inside a Guidance section) is covered by the same code but was not walked.

## The overlap with 280ce28, as ruled

`git apply --3way`: 13 files applied clean. `App.jsx` had one conflict, the Codex's `onBack`. Main's `backFrom` stays for both sites.

**Taken out (main's `backFrom` already does the job):**
- the `codexFrom` ref and its line in `setScreen` (the screen the Codex was opened from)
- batch 3's own `codexBack`
- the section passing on Your reading. `app-reading` is back to main's `onOpenCodex={goto('app-codex')}`.

The dev server shows the same Back as main for day, month, year, compat, the Guidance hub card, the word sheet and the Codex opened by its address: the sheets are pixel identical before and after.

**Kept, behind DP2, built on `backFrom` (main lacks both):**
1. **The Guidance section.** A Codex opened from Life Chapters, Stars or the Blueprint (or the Domains) inside Guidance returns to that section. With `backFrom` alone it returns to the Guidance hub, as the main dev server shows.
   - `openCodexAt(key, section)` records the section in the `codexSection` ref, only under DP2 and only when the Codex is opened from `app-guidance`.
   - A `useEffect` clears the ref as soon as the screen is not the Codex, so the section cannot outlive the visit. `r2/devfix/data/stale_section_after.json` proves it: leave by the tab bar, reopen from the hub card, and Back lands on the hub.
   - `codexBack` calls `backFrom('app-codex', 'app-guidance')()` and then, if the Codex came from `app-guidance`, sets the section.
2. **The reveal.** A Codex opened from the reveal (the word sheet's "Deeper in the Codex") returns to Your reading, the screen the reveal hands over to. `backFrom` rejects `reveal` (it is not an `app-` screen), so main falls back to Guidance.

Without DP2, `codexBack` is `backFrom('app-codex', 'app-guidance')` itself, so the live site has main's exact Back.

Also kept (not back code): the batch-1 F1 door on the birth chart, `onOpenCodex={DP2 ? () => openCodexAt('fourpillars') : undefined}`, and the JourneyStage lines that pass the section name. Those lines are DP2 only, and on the word sheet the extra argument is ignored by main's `goto`.

The renamed exports (`2000145`) and the lint boundaries (`ad29c14`) needed nothing: eslint gives 0 errors and the same 91 warnings as main, and all builds pass.

## Proofs (`r2/`)

**Map:** `update_source.py` made 4 changes, then 0. Main's map source has not changed since 4a9d39d, and the four source files end byte identical to wtM's. The tool sequence ran in order: the map tool exited 0 (wrote 69), the twin tool exited 0, the map tool again wrote 0, and `--check` exited 0 (916 files agree). Every generated file is byte identical to wtM's except `REA_03_generation_schema.xlsx`, whose zip members are identical (only the zip's own times differ).

**Live site** (`r2/live/compare_live.txt`, `r2/live/screens_allpairs.txt`):
- Builds without dev tools, one served at a time: A and A2 are main, B and B2 are wtR. The runs went 07:46 to 08:24 UTC. The clock in the page was 5 Dec 2026 10:00.
- Each run took 142 screens: all 27 still routes as Free, Seeker, and Advisor with a Self-Report, plus every touched screen and the Mentor with its notice.
- All 142 screens are pixel identical in all four runs. There was no noise this time.
- Texts are identical.
- The Mentor request body is byte identical in every run: for the owner of a Self-Report, sha256 `858d30d1c3995be7` (10,110 bytes); for a reader without one, `29b8d039436058c9` (9,430 bytes). The F17 request and the notice are identical too.
- Every Codex Back on live is the same as main:
  - the Guidance tile and the address both go to Guidance
  - the word sheet goes to Your reading
  - the reveal goes to Guidance
  - the hour finder goes back to the profile or to the birth chart

  Sources: `anydoors_*`, `doors_*`, `reveal_A/B.json`.
- Files: 335 to 334. Only the `DevBar-*.js` chunk is gone. There is no `DevBar`, `data-devbar` or `dataVarMap` in any live file of wtR (main has one each). See `r2/live/files_main_vs_R.txt` and `devbar_names.txt`.

**Dev link** (`r2/devlink/devbar_compare.txt`): `VITE_DEVTOOLS=1` builds on 5225. The walk is the same as main except for the ruled F15 flag folds and the Schema foot (136 pages, 1050 fields). Jump to Screen gave 25 of 25, the before view worked both ways, and there were 0 page errors.

**Every fix on the dev server** (`r2/devfix/*.jpg`, 41 sheets, before = main, after = wtR):
- F1:
  - the birth chart's line opens the Codex, and Back returns to the birth chart
  - Life Chapters, Stars and the Blueprint return to their section
  - the reveal returns to Your reading
  - the other doors behave as on main
- F2: "Not set".
- F6: the year with no reading is drawn as asked. On a failure the page shows the Back row alone, as main does.
- F7: the clock window is the title.
- F8: no Energy Manual or Draw on the sheet, the welcome-back screen or the Mentor.
- F9: no Self-Report in the Mentor context (9,280 characters).
- F14: Grow and Release.
- F15: the flag totals.
- F17: "your messages".
- The before view keeps the old words.

**Gates on wtR:**
- eslint: 0 errors.
- `npm run check`: exit 0.
- Journey sweep: 17 of 17.
- Route sweep: all nine counts 0, the same as on main.
- Schema sweep, short form: 22 pass, 0 fail, exit 1 as always.
- Builds: all four exit 0.

wtR0 is removed. The servers on ports 5222 to 5225 are stopped.
