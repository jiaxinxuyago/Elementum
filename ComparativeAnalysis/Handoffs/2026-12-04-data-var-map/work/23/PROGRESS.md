# B26 L0 progress ledger

Builder of B26 batch L0. Worktree scratchpad/wt23 from origin/main a4866519. Ports 5280 to 5289.

- Read the rules, the backlog from "The owner's focus", work/21/PLAN.md (L0, sections 3 to 5), work/19/DESIGN.md, work/20/SUMMARY.md.
- Worktree made, node_modules linked.
- Main live and dev builds of a4866519 (app code identical to 65e06e30: `git diff --stat 65e06e30 a4866519 -- Elementum_App` is empty) in scratchpad/L0/dist_main_{live,dev}.
- Picked 22 invented charts by a fixed walk over invented dates (every day stem at least twice, five strengths) with the engine (scratchpad/L0/x/pick.mjs). Never the real birth.
- Built tools/qa-words-same.mjs. Tuned for repeatable walks: a new document for each path of taps, storage reseeded on every load, Math.random seeded, the clock from 10:00 on a fixed day, DOM clicks with no scroll (a scroll moved the wheel pickers), a still screen (no change for 350 ms, no animation, every picture in, the dev bar's own changes ignored), taps looked for again up to three times. Two runs of one build: 302 of 302 screens the same text, 0 only in one (scratchpad/L0/t4, t5).
- Scope, measured: a full walk at two taps everywhere ran past 45 minutes for one case and tier on the dev build. So: one tap from each route's start for all 27 cases, one more level for the 4 quick cases, from a screen in a place not met before. Roughly 1.3 s a screen.
- App: readingContentCore.js (createReadingContent and fill, moved unchanged), the loader re-exports them; readingContentEager.js over reading-content.eager.json; build-reading-content.mjs writes the slice, checks it, guards the size; vite chunk rule; eslint guard for the first-paint files; export-reading-templates counts a loader-reading twin screen as in step.
- Proofs so far: scripts/planted-break.out.txt (slice and guard), scripts/early-names.out.txt (10 of 10 names on both first screens), scripts/twin-in-step.out.txt, scripts/probe-chunk.out.txt and scripts/probe-guard.out.txt (scratch builds, never committed), sizes.out.txt (live and dev builds byte for byte main's), map-steps.log, npm-check.log (exit 0), eslint.log (0 errors, 91 warnings).
- Commits in wt23: f8100ead (part 1, rails), 6a2f667a (part 2, the proof tool). Not pushed.
- Baseline (owner's B31 sweep, coordinator's addition): capture of main's live and dev builds into work/23/baseline/{live,dev}, running.
- 01:15 UTC 8 December: the container restarted mid-baseline. The partial capture held only screenshots (screens.json is written at the end), so it was cleared and the baseline is being taken again. The tool now keeps each case and tier in jobs/ as soon as it is walked, and a rerun of the same command reads them back (tested: scratchpad/L0/r1, r1b, r1c, the resumed run equal to a whole run on text). Runner: scratchpad/L0/run_baseline.sh (rerun it after a restart).
- Rebased on origin/main 8fcc29a8 (notes only since a4866519; app code still that of 65e06e30). Commits 39d05a78 (part 1), 4849e7f0 (part 2). Gates: gates.log (map steps write 0, content check, eslint 0 errors and 91 warnings, npm run check exit 0, both builds byte for byte main's, no DevBar, data-devbar, dataVarMap or reading-content in the live build).
- 02:01 UTC 8 December: second restart. Baseline jobs kept: live 16 of 81, dev 17 of 81. Resumed with scratchpad/L0/run_baseline.sh (to resume again after a restart: run that script; the dists it walks are scratchpad/L0/dist_main_{live,dev}, built from a4866519).
- 02:2x UTC: rebased on df0f7ed6 (B30 landed, no app code changed): 069f184c part 1, 54eef867 part 2. gates.log all pass, both builds byte for byte main's. early-names rerun: 10 of 10.
- 02:35 UTC: baseline jobs live 25/81 dev 23/81
- 02:55 UTC: baseline jobs live 36/81 dev 34/81
- 03:15 UTC: baseline jobs live 41/81 dev 36/81
- 03:35 UTC: baseline jobs live 52/81 dev 43/81
- 03:54 UTC: baseline jobs live 61/81 dev 54/81
- 04:11 UTC: baseline jobs live 66/81 dev 60/81 (resumed detached after the 2 h limit of a background task)
- 04:31 UTC: baseline jobs live 71/81 dev 66/81
- 04:51 UTC: baseline jobs live 78/81 dev 70/81
- 05:01 UTC: live baseline done (22,671 screens, 3534 s for the last part, log.txt: 36 route walks stopped at the cap of 120 screens, 36 waits ran out). Live control (L0 build, quick cases) running: scratchpad/L0/run_l0.sh live 5286, out scratchpad/L0/l0_live.
- 05:34 UTC: dev baseline done (27,153 screens). Dev control running: scratchpad/L0/run_l0.sh dev 5287, out scratchpad/L0/l0_dev.
- 05:44 UTC: baseline stored (screens.json.gz, shots out of git). Controls: live 6/12, dev 0/12. Resume: scratchpad/L0/run_l0.sh live 5286 and run_l0.sh dev 5287.
- 06:14 UTC: controls live 10/12, dev 3/12
- 06:23 UTC: the first pass of the baseline held 71 live and 107 dev screens caught while a lazy screen was still loading ("A MOMENT…"), which cut those routes' walks short (41 live and 55 dev cases and tiers). The control run met the same fault. Fix: a still screen also needs no request to the app's server in flight (tool sha1 ba8fbf56, commit ba04d259). The baseline is being taken again in full with it (first pass kept in baseline/old/ for the record). Resume after a restart: scratchpad/L0/run_baseline.sh.
- 06:34 UTC: baseline second pass live 3/81 dev 3/81
