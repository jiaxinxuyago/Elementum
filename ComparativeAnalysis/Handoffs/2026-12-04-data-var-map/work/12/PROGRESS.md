# Work 12: batches 1 to 3 onto today's main (wtM)

## Step 1 (done)
- wtM at origin/main b59139d (scratchpad/wtM), node_modules linked.

## Step 2 (done)
- `git diff 2f3b115 6b447d4 -- Elementum_App/src ':!...dataVarMap.generated.json' | git apply --3way`: all 14 files applied cleanly, 0 textual conflicts.
- Files main also changed: App.jsx, SelfReportScreen.jsx, UpgradeModal.jsx. In each, wtM differs from wtH's 6b447d4 by exactly main's change (diff line counts equal).
- Semantic cases (both intents kept), see SUMMARY.md.

## Step 3 (done)
- update_source.py on wtM: run 1 "4 changes", run 2 "0 changes". No mend needed: every target found by id on today's source.
- The change it made to the four source files is line for line the change it made in wtH (sorted +/- lines equal).
- map tool exit 0 (wrote 69), twin tool exit 0, map tool exit 0 "wrote 0, unchanged 1416", --check exit 0 "914 generated files agree". No exit 1 for typed words.
- totals.flags in the generated map equal wtH's.

## Step 4 (done)
- wtM0 at b59139d (origin/main had moved to d181522 with handoff files only; no app file differs). Builds without dev tools: dist0 (wtM0) exit 0, distM (wtM) exit 0.
- Four capture runs, one build served at a time: A (main), B (wtM), A2 (main), B2 (wtM). 142 screens each, Free, Seeker, Advisor.
- Result: every screen has a capture of main pixel identical to a capture of wtM. 5 screens came out two ways inside one build (noise): `live/screens_allpairs.txt`, `live/compare_live.txt`.
- Texts identical but one noise line (A2's advisor app-daymaster hidden card text). Mentor context owner and plain byte identical in all four runs. F17 request and the notice identical.
- Files: 336 -> 334 (DevBar chunk and the pricing chunk gone, pricing now inside index): `live/files_M0_vs_M.txt`.

## Rebase onto B11 (main 4a9d39d), on the coordinator's word
- App patch saved (`scratchpad/w12/app_on_b59139d.patch`), wtM checked out at 4a9d39d, patch applied with --3way: 14 files clean.
- Map source taken from main as is; update_source.py run 1 "4 changes", run 2 "0 changes". variables, obsolete, axes: the same change as in wtH. pages: the same but for the removed F7 field "Found hour: name", which on main has lost its NEW_AXIS flag and note (B11). No mend needed.
- map tool exit 0 (wrote 69), twins exit 0, map tool "wrote 0, unchanged 1418", --check exit 0 "916 generated files agree".
- wtM0 checked out at 4a9d39d. All four builds again exit 0.
- New wtM live build is byte identical to the wtM live build on b59139d (334 of 334 files: `live/files_wtM_old_vs_new_base.txt`).
- Dev server captures of the fixes ("after") were taken on wtM at b59139d; the app code is the same on 4a9d39d (only the map JSON differs).

## Final live compare on 4a9d39d (done)
- A3 and A4 (main 4a9d39d) against B3 (wtM on 4a9d39d). A4 vs B3: 81 of 81 routes identical; 3 touched screens differ, each a one-off of a single run (F6c and F7 in A4, F8c in B3). Seven runs tabulated: `live/screens_allpairs.txt`. Texts, Mentor contexts, F17 request, notice identical.

## Step 5 (done)
- Dev bar walk on both dev-link builds at 4a9d39d (5225): same in everything but the Flags folds (F15) and the Schema foot (136 pages, 1050 fields: F6 page, F7 field). `devlink/devbar_compare.txt`.
- Every fix on the dev server (5222), before = main 4a9d39d, after = wtM: 40 sheets in `devfix/`, logs `devfix/devfix_before.log`, `devfix_after.log`.

## Step 6 (done)
- eslint 0 errors (91 warnings, the same 91 as main). npm run check exit 0. Journey 17/17. Route sweep all nine counts 0 on wtM and on main. Schema short form: 22 pass, 0 fail, exit 1 as always. Four builds exit 0.
- wtM0 removed. Servers 5222 to 5225 stopped.
