# B31: the full QA sweep (the director, 10 December)

Starts when wave 3 (G6) is on origin/main and its deploys are green. Owner rules: Q39, Q40, Q45 (BACKLOG.md).

## 1. The sweep
- Side A: the baseline `work/23/baseline/{live,dev}` (main before B26, app code of a4866519, tool sha1 2ea77e41, capture logic 6, all 81 cases and tiers).
- Side B: origin/main after wave 3, built in a clean worktree, live and dev, each dist checked byte for byte against the served build (live) and the deploy's build (dev, by its own build). Captured with the same tool from `scratchpad/wt23cap`, the same cases and tiers, through `scratchpad/capture-slot.sh`, `--par 2`, out `scratchpad/B31/{live,dev}` (screens are large: not in git).
- Compare A against B per build, `--lines all`, no control. Text is the gate.
- Every differing screen is named with its cause: (a) timing, shown by a rewalk of both sides, (b) a change landed on purpose between a4866519 and the head (the commit named, and that it is not a B26 commit), or (c) a fault, mended before anything is deleted.
- Pixels read by the rule in `work/28/MERGE.md`.
- Beside the screens: `npm run check`, the route sweep (`tools/qa-route-sweep.mjs`), the journey and schema sweeps the B31 row names, the content check, the md check.

## 2. The deletions (only when 1 passes, each its own commit, each file listed with the station that holds its words)
- Code copies proved redundant (left by B26), the tools in `tools/obsolete/` once nothing reads them, `Reading/Database/_archive/` (Q40), the stray `__ore` stays.
- Gates and both builds after each deletion commit: the live dist must stay byte for byte the swept one, or each changed file explained.

## 3. B33 (Q44, Q45) after 2
- A script sorts every file under `00_NAMED`, `00_NEW_AXES`, `00_NO_AXIS` into: feeds the content file (moved), holds a word or a slot to write (moved), temp (no word, read by no tool, screen or map record: listed with the reason, then deleted).
- Moves by tool, the map and the content file rebuilt, then the content check and a screen compare against the swept build.

## 4. B9 last.
