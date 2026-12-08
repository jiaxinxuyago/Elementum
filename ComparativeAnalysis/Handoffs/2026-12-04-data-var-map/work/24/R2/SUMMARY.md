# R2 summary: round 2 of B26 (S1, S2, S3) in one stack

Merged 8 December 2026 in `scratchpad/wtR2` from origin/main 182b0eec (notes only past fbedeb41, the app the same). Six local commits, not pushed:

| Batch | Commits in the stack | From |
|---|---|---|
| S1 | a57dafac, 0cd52864 | 11f5c7fb, 28fd4763 |
| S2 | 453f08e0, a55eb430 | ce8dbff7, 55a6a8c0 |
| S3 | 243d7c6f, 598c2e9e | f6c96f19, fe1bfd58 |

## The merge

- Conflicts came only in generated files. For each one, HEAD's side was taken and then the tools ran: the twin tool, the four map steps (the third writes 0), `build-reading-content.mjs` and `--check`, then the sync's `--check`. No file was merged by hand. `variables.json`, the station JSON and the tools merged with no conflict.
- `hand-kept.out.txt` (`scripts/hand-kept.py`): 33 records of `variables.json` changed (S1 12, S2 10, S3 11, the last being S3's note on lock_whole_year). Each one equals the record in its batch's head, and the other 326 equal main's. All 39 station JSON and tool files the batches changed equal their batch's head.

## Proof

- `union.out.txt` (`scripts/union.py`): the content file adds 32 variables and 270 units, exactly the batches' own (S1 185, S2 37, S3 48). Each batch's variables equal its own head's. Main's 194 variables (7,610 units) are unchanged. Now 7,880 units of 226 variables.
- The batches' own proofs on the stack:
  - S1 `proof-S1.out.txt`: 185 of 185 equal the code words, 8 of 8 fill-ins, main unchanged.
  - S2 `proof-S2.out.txt`: 37 units, 815 comparisons, 0 differences, main unchanged.
  - S3 `proof-S3.out.txt`: 48 of 48 read back and rendered equal, main unchanged.
  - Each of the three exits 1, and only on its own rule that the file holds no new units but its batch's. That rule cannot hold on a merged stack. `union.out.txt` replaces it.
- The tools proofs:
  - S2 `prove-tools-S2.out.txt`: 45 of 45 pass.
  - S3 `prove-tools-S3.out.txt`: every mode byte for byte the same, the same output as S3's own. The one new line: the sync now names the code copies of `frames.read` (the S1 round 2 copy check reading S3's `source.also`).
- The copy check (`copy-proof.out.txt`): four md edits, two from S1, one from S2 (`stars_claim.single`) and one from S3 (`frames.read`), then the sync.
  - `npm run check` exits 1 and names `chaptersResolve.js FN_WORD` and `dailyGuidance.js RELATIONS`, each with the word it still holds.
  - The S2 and S3 copies are named as "cannot verify". Their `source.also` cites a function or a line (resolveStars, DepthViews.jsx:282), not a table, so no exact place can be read. B30 lists "cannot verify" copies without failing the check.
  - Run in a scratch worktree, since removed.
- Gates on 598c2e9e:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0.
  - The four map steps: wrote 0, `--check` exit 0.
  - The content check: current.
  - The build: exit 0.
  - The live dist: byte for byte main's (`dist-diff.txt` empty). No DevBar, data-devbar or dataVarMap.

## Not done, or weak

- L0 has not landed. The stack rebases onto it with the same rule: take main's side of every generated file, rerun the tools.
- An edit to an S2 or S3 word is named but does not turn the check red, because its code copy is built by an expression. Turning it red would need a table in code, or a field path in `source.also` that leads to a plain string.
