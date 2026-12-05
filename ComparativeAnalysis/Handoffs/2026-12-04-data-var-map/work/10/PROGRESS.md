# Work 10: the eight small fixes (F1, F2, F6, F7, F8, F9, F14, F15)

Worktree: /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtH (no commit, no push).
Dev server: port 5213. Preview of the build before: 5214. Preview of the build after: 5215.

## State

- [x] before screens from the untouched tree (dev server): shots/*_before.png, F9 payloads shots/F9_*_before.payload.json, F15_before.png
- [x] build before (no dev tools) at scratchpad/h/dist_before, served on 5214, screens in live/*_A.png (two runs on the same build are pixel identical)
- [x] baseline sweeps on the untouched tree (scratchpad/h/base): route all zero, journey 17 of 17, schema short form 22 pass 0 fail
- [x] F1 F2 F6 F7 F8 F9 F14 F15 in code (wtH, uncommitted). Edits keep every existing line on its line number: new code sits on the edited line or at the foot of the file, so the map's line citations stay true
- [x] update_source.py run in wtH, then map tool (exit 0), twins, map tool (wrote 0), --check (exit 0)
- [x] after screens on the dev server: shots/*_after.png, F15_after.png
- [x] build after (scratchpad/h/dist_after, 5215), live B screens, pixel compare: 14 touched screens and 62 route screens identical, both Mentor payloads identical
- [x] gates: npm run check exit 0, journey 17 of 17, route sweep all zero, schema short form 0 failed (3 runs, see SUMMARY item 7), builds exit 0
- [x] SUMMARY.md and QUESTIONS.md written. Servers stopped. Nothing committed.

## Log

- Tools written here: lib.mjs (seed a chart and a mocked account on any build), capture.mjs (all screens and the Mentor payload), cmp.py (pixel compare), f15.mjs (dev bar Flags view).
- Baseline sweeps on the untouched tree run in the background, logs in scratchpad/h/base. NO code edit in wtH until they end (the dev server would hot reload under them).
- Code is in. Next: update_source.py (map source), map tools in order, build after to scratchpad/h/dist_after on 5215, capture live B, cmp.py live A vs B, gates, SUMMARY.md.
- DONE 2026-12-04 about 23:40 UTC. To pick up: read SUMMARY.md. The worktree holds the code (uncommitted). To redo the proof: start the dev server on 5213, previews of scratchpad/h/dist_before (5214) and dist_after (5215), then capture.mjs and cmp.py as in the summary.

## Second round (the director's rulings, 4 December)

- [x] F7: clock window as the title, small line dropped, pinyin.js folded back (depthResolve.js as committed)
- [x] F6: the line names the year
- [x] update_source.py changed for both, source put back to its committed text, script run twice (second run 0 changes), map tool, twins, map tool (wrote 0), --check (exit 0)
- [x] F6 and F7 before screens retaken from a clean copy of the committed tree (identical to the first set), after screens retaken, F15 after retaken
- [x] build after again (scratchpad/h/dist_after2), live compare one build at a time: 14 touched screens and 62 route screens identical, both payloads identical
- [x] gates: npm run check exit 0, journey 17 of 17, route sweep all zero, schema short form 0 failed
- [x] SUMMARY.md, QUESTIONS.md (one new question, Q6: the figures of the clock title), code.diff
- DONE. Servers stopped. Nothing committed. Lesson kept in SUMMARY item 6: take one build at a time.

## Third round (ruling Q6 A, 5 December)

- [x] F7: lining figures on the hour title behind DP2 (ChartResonanceScreen.jsx:147). No map source change (no label changed)
- [x] F7_after.png retaken, F7_after_wu.png and F7_after_titles.png added, 64 answer sets walked: 64 titles with lining figures
- [x] build after again (scratchpad/h/dist_after3), live compare one build at a time on the same day: 20 screens identical (14 touched and 6 of the hour finder), both payloads identical
- [x] npm run check exit 0. The three sweeps were not run again in this round
- [x] SUMMARY.md, QUESTIONS.md (no question open), code.diff
- DONE. Servers stopped. Nothing committed.
