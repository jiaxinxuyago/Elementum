# B30 progress ledger (builder, 7 December)

- Worktree: scratchpad/wt22 at origin/main a4866519. node_modules linked.
- Read RULES_FOR_BUILDERS.md, BACKLOG.md from "The owner's focus" (Q33, Q37).
- Baseline on main: the four map steps write 0, the content check is current (7,610 units).
- Survey of the station: 259 station JSON files (248 indented 2 spaces, 11 STEM files indented 1 space, all end in a newline). JSON.stringify(parse(file), null, indent) + "\n" gives every one of the 259 back byte for byte.
- Words under candidates (not __ore): 10,167 strings, 993 nulls, 5 booleans. No word holds a newline, a backslash, a backtick or "<br>" today. 225 hold a pipe. Many keys hold spaces, dots and "·" (the units of TEMPLATED), so a dotted path is not an address: the md uses the content tool's spelling (`.key`, `[n]`, `["key with dots"]`).
- The retired-word convention: candidates.__ore.<set named retired_<date>_<why>> holds the old word under its key, a $provenance row says what moved where, and an obsolete.json row of status retired_ore names the set (B28: ore.TEMPLATED.retired_2026-12-07_live_words.in_candidates). An __ore set no obsolete row names is a recount warning, never a failure.
- DESIGN.md written.
- Built tools/datamap/stationMd.mjs (writes a twin, reads it back, the sync base, compareTwin), changed tools/build-template-twins.mjs (banner, words table a word a row, hold before writing, --restore, the base, read-only banner and "Edit in" links on the pivots), one sentence of tools/datamap/stationViews.mjs (the station rows of a TEMPLATED record link to their twin), new tools/sync-md-to-station.mjs (sync, --dry, --check, --keep), its --check in npm run check after the content check.
- Choice: by_variable pages stay read-only (DESIGN.md section 1). A hold on them was tried in the design and dropped: the map tool writes the records and the pivot blocks too, so a hash kept by the twin tool alone would hold the four map steps falsely.
- Proofs (scripts/proofs.sh, log proofs.log): 50 passed, 0 failed, each in a fresh scratch copy. scripts/roundtrip.mjs: 259 station files, 10,167 words read back from the md and written in, every file byte for byte the same.
- Found on the way: after an owner edit of a word that the app still copies into code (STEM manifesto, dm pools), npm run check fails on export-reading-templates --check and build-dm-pools --check, which name the generator. That is the station-to-code chain B26 retires, not this item. The sync prints a line saying so.
- Gates on the worktree: the four map steps write 0, the content check and the md check pass, eslint 0 errors (91 warnings, the baseline), npm run check exit 0, npm run build exit 0, the live dist byte for byte main's (334 files, no dev bar or map). No station JSON, no content file, no src file changed.
- Main moved to 6ca6e307 (notes only). Rebased, gates rerun: same results. Frozen as two local commits 985a01c5 and 6a57ea3d. Not pushed.
