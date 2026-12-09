# G5 PROGRESS (J1 Reading screens, J2 Guidance screens)

Second builder of G5 (the first stopped at a usage limit after reading). Worktree scratchpad/wtG5 from 6416a8e6.
Base worktree for value proofs: scratchpad/wtG5base at 6416a8e6 (never edited). Scratch: scratchpad/G5/.
My 13 JSX files are byte for byte main's on 6416a8e6 (wave 1 touched none of them), so the base is main for them.

## Plan (9 December)

Files I edit (J1): journey/MergedViews.jsx, WheelMotion.jsx, JourneyStage.jsx, RunSequence.jsx, EnergyJourney.jsx,
LadderViews.jsx, FunctionReading.jsx, V5Views.jsx. (J2): journey/DepthViews.jsx, DomainsViews.jsx, ChaptersViews.jsx,
GuidanceHub.jsx, BlueprintFigures.jsx. New: journey/journeyWords.js (helpers that read the loader, hold no words, like
almanacWords.js of G3). Resolver copies (G2's files, printed words, per the brief): reading/depthResolve.js:32 STEM_EL,
reading/chaptersResolve.js:54 and :60 (element printed), :62 and :64 ('Body').
Map: variables.json records of my variables only, pages.json fields of new variables, station keys for the J words
(by script from the code of the base, never retyped), the generated files by the tools.

Variables switched (22 with places in my files): tpl_relation_row · pattern, code.journeyData.words_sheet,
code.positions.GATES, code.k2.K2_FUNCTIONS, code.MergedViews.pillOf, code.journeyData.EL_HZ,
code.RunSequence.body_mind_line, code.DomainsViews.claim, code.EnergyJourney.RelationMark, code.V5Views.AcrossChart,
code.archetypeSchema.ELEMENTS, code.positions.DOMAIN_TAXONOMY, code.depthResolve.need_label,
code.BlueprintFigures.TIE_ZH, code.ChaptersViews.year_head, code.ChaptersViews.years_lock, code.DepthViews.seatHead,
code.DepthViews.domain_frames, code.JourneyStage.v5Next, code.DepthViews.stars_years_lock,
code.AlmanacViews.CODEX_NOTE (door.label at DepthViews.jsx:59), code.AlmanacViews.CUE (DepthViews.jsx:218).
Parts: every unit of them is in the live part today but code.DomainsViews.claim one>even (dev part, read through
readingContentDev.js in DomainsViews.jsx, a file main's live build drops) and the two dev units of CODEX_NOTE and CUE,
which my files do not read. New J units go to the part proof 7 says (absent from main's live dist = dev_only).

Locks that cannot go (places in files no batch owns, not touched): ReadingDayMasterCard.jsx (relation_row, pillOf,
body_mind_line, K2_FUNCTIONS), FnMark.jsx (K2_FUNCTIONS); G4's files: chartDepth.js (GATES), CompatB1.jsx (CODEX_NOTE).
Lock that can go if the whole of src holds no other printed copy: ELEMENTS, and the 15 whose places are all mine.

J words (each a new station key by script, a variable or a form, the screen reads it):
R2: EnergyJourney RelationMark `said` (El feeds/shapes El2) and the core aria-label; DomainsViews parts sentences;
DepthViews stars Seeker lock (404, 457) and "Its full reading opens with Seeker." (367).
S4: aria tails ". Open its page" (RunSequence:93), ". Read what it means in you" (EnergyJourney:247).
S5: the decade clause " · {a|an} {persona} decade" (V5Views:173, DepthViews:135); AcrossChart labels (259, 262, 265, 273).
S6: aria-labels "level {n} of 5" (JourneyStage 1375, 1417), "Weight: level {n} of 5" (DepthViews:223);
TIE_WORD (BlueprintFigures:26); door label DepthViews:59 (already a unit).
S7: KEY (DomainsViews 24, 61), CAP (BlueprintFigures:24), "in plain view"/"inside" (BlueprintFigures 102, 104),
"Your chart asks" (EnergyJourney:325).
S8: "This year: {cue}, weight {n} of 3" (DepthViews:224).
G2 list: "Keep the mix." (journeyData.js), "your" of the landing label (chaptersResolve.js:203), the Blueprint
title's article and dot (depthResolve.js:339): taken if they fit. GATE_ZH (read by no file) and the draft lines
(shown only with a unit missing): left in CLEANUP with the reason.
Not touched: vite.config.js, the loader files, qa-words-same.mjs, build-reading-content.mjs, any other batch's file,
ReadingDayMasterCard.jsx and FnMark.jsx (no batch owns them), number word tables NUMW/NUM (fills, noted for CLEANUP).

Order: (1) journeyWords.js and J1 switch, value proof; (2) J2 switch; (3) resolver copies; (4) J words to the
station and screens; (5) map records, locks, generated files; then gates, proofs 1, 4, 6, 7, 8, both builds kept.

Value proof for JSX: (a) frames: each helper of journeyWords.js over its whole input space against main's typed
expression (file and line beside each); (b) a static render (react-dom/server renderToStaticMarkup through a vite
SSR server, scratchpad/G5/ssr) of each changed exported component with fixed props built from the real models
(journeyData, depthResolve) on the 27 cases of the proof tool, live and dev design, base against head.

## Log
- 16:40 read everything, plan written. vite ssrLoadModule works for JSX (scratchpad/G5/t/ssr-try.mjs).
RESUME: nothing long running.
- 16:55 J1 edits applied (not committed yet): journeyWords.js new, 8 J1 files (scripts scratchpad/G5/edits/j1_*.py,
  each keeps every line at its number, one import line added at the end). eslint 0 errors, journey warnings unchanged (22).
- Static render harness: scratchpad/G5/ssr/render.mjs (vite SSR, JourneyStage with its first state set from outside:
  68 states x 3 tiers, both designs), cmp.mjs, run4.sh <tag> (base wtG5base and head, live and dev). c08: 204 of 204 the
  same on both designs. A planted Z in roleWord made 204 of 204 differ. Disk is nearly full (2.7 GB free): the harness
  writes hashes only (FULL=<regex> for markup).
RESUME: if the j1 run is cut, run `bash scratchpad/G5/ssr/run4.sh j1` again (writes scratchpad/G5/ssr/j1/).
- 17:00 J1 committed. Static render j1: 5,508 of 5,508 the same, live and dev (scratchpad/G5/ssr/j1.out.txt).
- 17:35 J2 committed. The harness now uses renderToString (text node separators seen) and a hash that forgives a
  split only inside the live seat head. j2 (J1+J2): dev 8,019 of 8,019 the same, live 6,801 the same, 1,218 split
  otherwise only inside DepthViews.jsx:307 (scratchpad/G5/ssr/j2.out.txt and the live rerun). J1's own run used
  renderToStaticMarkup (text only); the j2 run covers J1 with the stricter render.
- Next: phase 3, the resolver copies (depthResolve.js:32, chaptersResolve.js element prints and 'Body'), value proof
  with G2's dump-values/compare-values against wtW1l0.
- 17:50 resolver copies committed. G2 values 1,439,844 leaves 0 differences (work/29/G5/values-r3.out.txt). Next: J words.
- 18:30 J words: work/29/G5/scripts/jwords.mjs (40 words read from wtG5base by pattern into 9 station files,
  jwords.out.txt), jrecords.py (12 new variables, 3 extended, 25 page bindings), screens read them
  (scratchpad/G5/edits/jw_screens.py). switch-records.py: 122 code places out of source.also, 16 locks off;
  copies-left.mjs (search of the whole src) kept 2 locks back on: ELEMENTS (CodexScreen.jsx:26, ElementalDrawScreen.jsx:25)
  and EL_HZ (ElementalDrawScreen.jsx:24), locks-kept.py. Two more printed copies of RelationMark body found and switched
  (EnergyJourney.jsx:189, MergedViews.jsx:395). Map steps: 1 ok, twins ok, 3 wrote 0, --check 0. Content: 8,773 units
  (7,438 live, 1,335 dev). Content, md, lock checks 0, qa-reading-content 42 checks. Locked words 466 -> 385.
  NOT committed yet. Static render j3 running (scratchpad/G5/ssr/j3.out.txt). RESUME: rerun run4.sh j3 if cut.
- 18:55 J words committed d69845fb, cites mended (recount no warning). Next: gates and builds.
RESUME: gates running: bash scratchpad/G5/gates/gates.sh (writes G5/gates/gates.txt, then dists G5/dist_g5_live and dist_g5_dev)
- 17:40 UTC (the clock times above were rough) JourneyStage no longer imports content/domains.js (commit). Rebased onto
  origin/main 533dbb9c (wave 1 landed as 13384e5e, the app tree of 6416a8e6): head 6236c8ff, six commits.
  Gates restarted on the rebased head. RESUME: bash scratchpad/G5/gates/gates.sh
- 17:55 UTC npm run check said OWED tpl_relation_row (export-reading-templates.mjs reads the JSX): tool taught journeyWords.js, commit 907a37d6. Gates restarted.
- 17:45 UTC gates all green on 907a37d6, dists kept (G5/dist_g5_live, dist_g5_dev), proof 7 exit 0 (work/29/G5/proof7.out.txt). Proof 8 running: bash work/28/W1/scripts/proof3-on.sh scratchpad/wtG5 work/29/G5/proof3 scratchpad/G5/proof3 (RESUME: run it again).
- 18:30 UTC everything but the screens is done on 907a37d6: gates, proofs 1, 4, 5 (static), 6, 7, 8, render j4 (same
  result as j3). SUMMARY.md written. Reported to the director. Waiting for the screen plan (no browser run yet).
  Routes to walk: reveal, app-reading, app-daymaster, app-guidance, app-decade (c08, three tiers, live and dev, against
  scratchpad/W1/gate/B_live and B_dev), and the planted break on app-reading.
RESUME: wait for the director's screen plan.
- 18:45 UTC mend: DepthViews.jsx:307 same text nodes (seatHeadParts). Commit 9cd19836. RESUME: full render j5 (bash scratchpad/G5/ssr/run4.sh j5), then gates.sh (new dists), proof 7, then the walks per the director's message.
- 18:07 UTC head 9cd19836: render j5 markup the same 8,019 of 8,019 live and dev (render-j5.out.txt). Gates green, new dists
  G5/dist_g5_live (334 files, tree sha1 21cada89048d7be9cacfa69de4363f97cc6e99f5), G5/dist_g5_dev (339, ca4a4fb1bdb3e91de45b74a0fe14d4a8841a4460).
  Proof 7 exit 0. Sizes live: start-up 808.14 KB, cold open 826.11 KB gzip, app core 583.04, old content 376.27 KB raw.
- Walk started: scratchpad/G5/walk/run_both.sh (B_live then B_dev, ports 5441 5442, through capture-slot.sh).
RESUME: if the walk is cut: setsid nohup bash scratchpad/G5/walk/run_both.sh > /dev/null 2>&1 &  (jobs read back). Done when G5/walk/both.done exists. Never rebuild the dists while it runs.
- 18:12 UTC disk at 466 MB free: removed scratchpad/wtG5base (proofs done, the base is origin/main's app tree) and G5/proof3 scratch (logs are in work/29/G5/proof3).
- 18:15 UTC planted dist built (G5/dist_planted_live, AcrossChart comes 'When it arrives', station reverted, content check current). run_planted.sh waits for both.done then walks P_head and P_planted (c08 free app-reading). RESUME: setsid nohup bash scratchpad/G5/walk/run_planted.sh &
- 18:50 UTC B_live walked (1,632 screens, check sound). compare W1/gate/B_live against it: text 1,632 of 1,632 the same,
  0 differ, 0 only in one run (compare_live.out.txt). Pixels 157 differ; read against wave 1's A_live and B_live
  (ctl_w1_live.out.txt, 88): the same boxes in both, no one-word box repeated; two looked at (next.png, dm.png):
  raster noise over unchanged lines. Disk at 200 MB: B_live/shots deleted after the read (the outputs kept).
- 18:57 UTC disk: deleted dist_g5_live (rebuild from 9cd19836 later, check tree sha1 21cada89...) and dist_planted_live; run_planted.sh stopped. After the dev walk: delete B_dev shots after reading, rebuild the two dists, then run_planted.sh.
- 19:55 UTC B_dev walked: text 2,616 of 2,616 the same. Dists rebuilt (live tree sha1 21cada89, the walked bytes) and planted. run_rest.sh: planted pair, rewalk of app-draw dev (the upgrade modal heading box). RESUME: setsid nohup bash scratchpad/G5/walk/run_rest.sh &
- 20:10 UTC walks done. Live 1,632 of 1,632, dev 2,616 of 2,616 the same text, 0 only in one run. Planted named 1 screen.
  Pixels read: noise, one dev box on the upgrade modal heading moved on rewalk. SUMMARY.md updated. Reported.
RESUME: nothing running. Waiting for the director.
