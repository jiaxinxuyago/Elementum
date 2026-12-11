# Q49 app batch: the independent check of fd9ae406 (work/35/APP_CHECK.md)

Saved by the director, 11 December 2026. Checker's verdict: **pass with mends.**

- Nothing drawn changes on any chart tested. Page models hash the same on main and the branch in four runs (N=3000 and N=30000, each with and without the dev setting ELM_DOM7): e6a58e98, 707edce0, 7a9ebe43, 73c0c9c4. 0 drafts in models, 0 throws, 0 bad strings. SANITY=all on the branch: 0 throws, 0 bad strings.
- Capture compare reproduced: live 15 timing screens (all rewalked by the builder), dev 0 text differences.
- Gates on the branch: eslint 0 errors, the three --check tools ok, the npm run check tools that do not compute the real birth all pass.
- Both stops confirmed: ruling 1 (fold_verdict "keep the mix." is printed mid-sentence, "Nothing to force; keep the mix.", 9 live and 9 dev screens) and ruling 4 (chart.pattern reaches no screen and not the Mentor, but is stored unread in localStorage `elementum_chart_v1` and printed by the prompt harness chart sheet).

## Findings
- **F1 (medium):** the coverage tools (`tools/qa-domains-coverage.mjs:47-54`, `tools/qa-reading-coverage.mjs:53`, part of npm run check) can no longer see missing units, because missing list rows are filtered out and optional blocks become null before they look. With every unit forced missing, 63,106 draft units reach the model on main against 36,111 on the branch.
- **F2 (low, unreachable today):** with a unit missing, some places draw a heading or frame with no body: DepthViews "In plain view." / "Inside." labels (618-622, 578-586), the "1 · Your structure" and "4 · Pairings and clashes" cards (599-605, 623-628), chaptersResolve `out.manual` not through said() so "Working with it" draws with only the Seek pills (ChaptersViews 168-169, 250-252), StarCard (DepthViews 360-368) and arriving and year rows (453), YearCard and decade rows (ChaptersViews 112-118, 177), "Days to plan around" with an empty list and the "loud days" count (AlmanacViews 410-411, 455-456, 488, AlmanacDayB1 282-285), and the false "No year left in this decade touches your {domain} directly." (DepthViews 282).
- **F3 (low):** stale line numbers inside map proof sentences (variables.json 11303, 11521, 12176, 11978, and already stale on main 11366, 12364, 12426). The GLOSS and STAR_GLOSS notes still open with "read by the draft lines". The four `life_draft` forms of `code.positions.GATES` are unread and the map does not say so.
- **F4 (low):** the saved proof files do not hold the hash the report cites (models_digested 0). The checker's rerun reproduces e6a58e98.
- **Info:** `depthResolve.js:241` keeps a typed fallback 'your own strength'.

The checker's files are in the scratchpad folder S/Q49C.
