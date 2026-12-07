# B30 progress ledger (builder, 7 December)

- Worktree: scratchpad/wt22 at origin/main a4866519. node_modules linked.
- Read RULES_FOR_BUILDERS.md, BACKLOG.md from "The owner's focus" (Q33, Q37).
- Baseline on main: the four map steps write 0, the content check is current (7,610 units).
- Survey of the station: 259 station JSON files (248 indented 2 spaces, 11 STEM files indented 1 space, all end in a newline). JSON.stringify(parse(file), null, indent) + "\n" gives every one of the 259 back byte for byte.
- Words under candidates (not __ore): 10,167 strings, 993 nulls, 5 booleans. No word holds a newline, a backslash, a backtick or "<br>" today. 225 hold a pipe. Many keys hold spaces, dots and "·" (the units of TEMPLATED), so a dotted path is not an address: the md uses the content tool's spelling (`.key`, `[n]`, `["key with dots"]`).
- The retired-word convention: candidates.__ore.<set named retired_<date>_<why>> holds the old word under its key, a $provenance row says what moved where, and an obsolete.json row of status retired_ore names the set (B28: ore.TEMPLATED.retired_2026-12-07_live_words.in_candidates). An __ore set no obsolete row names is a recount warning, never a failure.
- DESIGN.md written.
