# Resume here: the reading database restructuring (B26 and after)

Paused 8 December 2026, about 06:40 UTC, on the owner's word at 90% of the weekly limit: "Save work, pause (Recommended)", then "Save the memory and track it please, we will resume the session tomorrow".

## Where things are

- **On main (live, checked):** B16, B10, B22, B11, B19, B12, B21, B14, B13, F12, F18, B28 (the content file), B29 (the address), B30 (md editing synced to JSON), B26 round 2 (S1, S2, S3: 32 variables, 270 words, locked). Last app or database commit: `572a3c2d`.
- **Built, not checked, saved on branches (not main):**
  - `claude/wip-b26-R3` at `1482a04d`: round 3 merged into one stack (S4, S5, S6: 36 variables, 523 words). Its merge proofs were mid-run (hand-kept PASS, union PASS, tools-proofs not finished). Next: finish the tools-proofs and lock proofs on the stack, then one checker for the round, then push to main.
  - `claude/wip-b26-S4`, `claude/wip-b26-S5`, `claude/wip-b26-S6`: the three batches before the merge.
  - `claude/wip-b26-L0` at `30f4d9a1`: L0, the loading rails (own chunk for the content file, the early file of the ten archetype names, the size guard) and the proof tool `tools/qa-words-same.mjs`. Not checked.
- **The QA baseline (for B31):** the first pass (taken at the app of `65e06e30`) held screens caught while a lazy screen was still loading, which cut some route walks short. L0 had started a second pass (3 of 81 jobs each) when it was stopped. The baseline files are in `work/23/baseline/` (screenshots and job files out of git, `screens.json.gz` and the README in git). Resume the second pass with `scratchpad/L0/run_l0.sh` as in `work/23/PROGRESS.md`, or rebuild it from `65e06e30`.

## The order when work resumes

1. Round 3: finish the merge proofs on `claude/wip-b26-R3`, check it (one checker), push to main.
2. L0: finish the baseline second pass and the controls, check L0, push to main.
3. Round 4: S7, S8 (00_ station files parts 2 and 3) and R1. Then rounds 5 to 12 as in `work/21/PLAN.md`: content tables, resolvers, engine words, screen labels, then T retires the six old generators.
4. B32: a station key for the 328 rows marked to write that have none.
5. B31: the full QA sweep against the baseline, then delete the code copies, generated modules, old tools and `Reading/Database/_archive/` (owner Q39, Q40). `__ore` stays unless the owner says otherwise.
6. B9 (move handoff folders) last. Small fix left from B30 (a message blames a retired-word row on the owner when the sync base is missing).

## How to work (unchanged)

- Rules for every agent: `work/RULES_FOR_BUILDERS.md`; S batches also `work/BRIEF_S.md` with its round 2 lessons.
- Owner's words and every ruling, verbatim: `BACKLOG.md` (Q1 to Q41). Quality first (Q41): every batch proved, then checked by an agent that did not build it, before main.
- Saving tokens (owner's budget question): one checker a round, proofs on the routes a batch touches, resume a builder for a like batch, Fable for new agents when its limit is back. Estimate for the rest: about 14 to 15M tokens.
- After any container restart, agents must be resumed by id or started again from their ledger (`work/<n>/PROGRESS.md`).
- Words found only in code that the map never counted are listed under "For the J batches" in `work/24/R2/SUMMARY.md` and `work/25/S4,S5,S6/SUMMARY.md`.
- A stray scratch file `/ids.txt` outside the repo was left by a builder: a safety check stops deleting at the root.
