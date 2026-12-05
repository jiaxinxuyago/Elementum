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
