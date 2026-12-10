# Wave 1: the merged stack (the director, 9 December)

## What is merged
- L0: `scratchpad/wt23b`, five commits on origin/main (head 9189dd6a at 06:50 UTC). Frozen for its check.
- G1 `scratchpad/wtG1`, G2 `scratchpad/wtG2`, G3 `scratchpad/wtG3`: each stands on 8f806eee plus the OLD copies of L0 parts 1 to 3 (78d8056e, 65ee720b, 29903c08). Those three old commits are dropped. Only each batch's own commits move.

## How
1. New worktree `scratchpad/wtW1` at origin/main, then L0's five commits (cherry-pick or the branch itself).
2. Each batch's own commits on top, in the order G1, G2, G3 (`git rebase --onto` or cherry-pick of `29903c08..HEAD`).
3. Trial merge at 06:55 UTC showed the conflicts, the same set for each batch:
   - Generated, never merged by hand, rebuilt by their tools after each batch lands: `dataVarMap.generated.json`, `reading-content.eager.json`, `reading-content.json`, `datamap/_generated.json`, `_recount.json`, `templates/_written_files.json`, `by_axis/md/_sync_base.json`, `by_variable/00_INDEX.md`, `REA_03_generation_schema.xlsx`, `REA_03A_Data_Variable_Map_Pages.md`, the generated blocks of `REA_01` and `REA_03`.
   - Hand kept, merged by meaning: `tools/build-reading-content.mjs`, `tools/qa-words-same.mjs` (L0's part 5 wins whole: no batch changes the proof tool unless its PROGRESS says so), `vite.config.js` (one chunk block, G1's, as L0 part 4 holds it), `templates/by_axis/{json,md}/TEMPLATED/tpl_almanac.*` (G3 against whoever else touched it: every word of both sides stays), the hand parts of `REA_01` and `REA_03`.
4. After each batch lands on the stack: the four map steps, the content tool, the md check, the lock check. No word of the content file may change against the union of the three batches' own content files (compare unit by unit and report the count).
5. Gates on the final stack: eslint 0 errors (91 warnings), `npm run check` exit 0, map steps wrote 0, `npm run build` exit 0, no dev marker in the live dist, `sizes` green WITHOUT `--no-content-yet` (the content file is now read).

## Proof on the merged stack
- Live build and dev build of the stack, walked through `scratchpad/capture-slot.sh`, `--par 2` at most, one capture at a time.
- Scope: c08 at three tiers, every route (the scope of L0's and G1's and G2's proofs), plus the Almanac routes on the quick cases (G3's scope). Main's walks already taken with the part 5 tool are read back, not walked again, when they were taken from the same main bytes.
- A planted word on the stack is caught and named.

## The ruling on pixels (asked by L0)
- Text is the gate: every screen's text and labels the same byte for byte, 0 screens only in one run. A screen that differs is walked again once. If the second walk matches main it is the walk's noise and is logged with both reads. If it differs twice it is a finding.
- Pixels are read, not gated by the tool's exit code. Two walks of the same bytes differ on about 100 of 1,628 screens (at most 0.6% of the frame), so `compare` exits 1 on noise. The rule for the reader of the pixel table:
  - a difference whose box sits on the same element on many screens and is absent from main against main is real (G3 part 6 was this) and is mended or explained;
  - scattered differences in number and size like main against main (the control) are noise;
  - any screen over 1% of the frame is opened and looked at.
- The checker reads the pixel table with this rule and says which it found.

## The check
One checker on the merged stack (not the builders, not the merger). It also reads B32's mend (unchecked) and the chunk rule with the strengthened size guard.

## The gate walk (started 07:43 UTC, 9 December, by the director)
- Tool: `scratchpad/wt23cap`, part 6, sha1 2ea77e41, capture logic 6.
- Main's side: `scratchpad/W1/gate/A_live` and `A_dev`, from `scratchpad/L0b/dist_m2_live` and `dist_m2_dev` (byte for byte origin/main's builds, checked by sha1 of the trees). c08, three tiers, every route. Script: `work/28/W1/scripts/run_gateA.sh live|dev` (copy of `scratchpad/W1/run_gateA.sh`). RESUME after a restart: `setsid nohup bash scratchpad/W1/run_gateA.sh live > /dev/null 2>&1 &` and the same with `dev`. Ended when `gate/A_<b>.log` ends with "A_<b> exit N".
- The stack's side: `gate/B_live`, `gate/B_dev` from `scratchpad/W1/dist_w1_live` and `dist_w1_dev` when the merger has the final head, same scope. Then the Almanac routes on the quick cases, both sides, live.
- Compare A against B with no control first. Each differing screen is walked again on both sides and read by hand.
- The baseline of B31 is NOT this walk. It starts when the gate walk ends. Its live dist is byte for byte the dist walked here, so these c08 jobs can be copied into it (the job record holds the dist digest).
