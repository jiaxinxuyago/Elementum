# Work 10 b2: F17 and B23 (taken over 2026-12-05)

Worktree: scratchpad/wtH (HEAD ab3f148, left alone, changes uncommitted). Before tree: scratchpad/wtH0 (ab3f148, clean).
Servers: dev 5219, previews 5220 and 5221. Proof files: this folder (b2). Builds: scratchpad/b23/.

## State

- [x] read designPass.js, devtools.js, liveFlags.js, vite.config.js, App.jsx gating, every import of components/dev/
- [x] run time switch for the dev bar on a live build: none (IS_DEV_TOOLS reads import.meta.env only, set at build time)
- [x] the request under DP2: chart context and the messages, nothing else personal (consultantPayload.js read)
- [x] code: F17 tidy (two lines, the same line count, so the map citations AIConsultantScreen.jsx:174 and :313 stay true), B23 constant on its own lines
- [x] wtH0 made, builds all exit 0 (live before, live after, map one character, dev before, dev after, unminified pair)
- [x] (b) file lists: live_files_before_after.txt, dev_files_before_after.txt, live_strings_before_after.txt, precache_before_after.txt
- [x] (c) map one character: live_map_one_character.txt (after: 0 of 334 files change, before: 25 of 335). Map put back in wtH and wtH0
- [x] (a) live screens one build at a time: live/live_screens_A_vs_B2.txt, 54 of 54 identical, notice words the same. First F17 try (three text pieces) moved 522 pixels: rewritten as one string, after builds made again, (b) and (c) redone on them
- [x] dev build walk (devbar/devbar_walk_results.txt: 17 of 17 keys the same, 25 of 25 jumps, 7 pages named), precache (precache_before_after.txt), F17 on dev and in the before view (f17/F17_results.txt)
- [x] gates: eslint exit 0 (90 warnings, as ab3f148), npm run check exit 0, journey 17 of 17, schema short form 22 pass 0 fail, builds exit 0
- [x] servers stopped, wtH0 removed. Nothing committed.
- [ ] SUMMARY.md: the tool refused to write it (subagents return the summary as text). The full summary went to the caller in the final report.
