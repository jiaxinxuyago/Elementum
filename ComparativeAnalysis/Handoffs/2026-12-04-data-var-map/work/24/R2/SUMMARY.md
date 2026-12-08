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

## The lock: words the app still shows from code are read-only in the md (coordinator, 8 December)

Commit 8b9cd52e on top of the stack (598c2e9e), on 182b0eec. Not pushed. origin/main is now 2fdc30a6, which adds notes only.

- The rule, in `tools/datamap/stationMd.mjs` (`shownFromCode`), is one for all three batches. It covers a variable B26 moved from code to the station: its id starts with `code.`, its source is the station, and its `source.also` names code files the app reads.
  - In the station md, each of its words shows read-only, with the reason in the key cell: "read-only: still shown from <file>, editable once its screen reads the content file".
  - The sync refuses an edit to such a word, writes nothing of that twin, and names the word and its code files. `npm run check` names them too.
  - The lock comes off by itself when a later batch takes the code places out of `source.also`.
- 270 words of 32 variables are locked (S1 185, S2 37, S3 48). The editable words in the twins go from 8,089 to 7,819. The exact-place copy check stays as a second guard.
- The templates README has a new item 11 with the rule. The twin tool and the sync pass the lock to the twin.

Proof (`lock/`):
- `lock-proof.out.txt` (`scripts/lock-proof.sh`, run on a scratch worktree): edits to FAMILY/root.md `fn_word` (S1), tpl_depth.md `stars_claim.single` (S2) and tpl_domains.md `frames.read` (S3) are all refused.
  - Each is named with its file: chaptersResolve.js, depthResolve.js, and DepthViews.jsx with JourneyStage.jsx.
  - The station keeps the three old words.
  - In the same run, an edit to GOD/bijian.md `decade_lines` (no lock) is written.
- `lock-proof-alone.out.txt`: that unlocked edit alone syncs with exit 0. `npm run check` then stays red only on its generated module, as B30 does.
- `proof-S1/S2/S3.out.txt`: the units are unchanged against the code (S1 185 of 185, S2 37 with 0 differences, S3 48 of 48).
- `union.out.txt` PASS: 270 units added, main's 7,610 unchanged.
- `hand-kept.out.txt`: 38 of 39 files equal their batch's head. The 39th, `sync-md-to-station.mjs`, differs only by this commit.
- `copies-regress.out.txt`: 0 judgements lost, 0 false differs.
- `prove-tools-S2.out.txt`: 45 of 45 pass.
- `prove-tools-S3.out.txt`: the same as before, except that its sync step now finds no editable `frames.read` row and writes nothing. That is the lock working.
- Gates on 8b9cd52e:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0.
  - The four map steps: wrote 0.
  - The content check: current.
  - The sync check: 259 twins agree.
  - The build: exit 0.
  - The live dist: byte for byte main's. No DevBar, data-devbar or dataVarMap.

Weak:
- When one twin holds both a locked edit and an unlocked edit, B30 refuses that whole twin, so neither edit syncs until the locked line is put back.
- After a mixed run (the 3 refusals and the free edit), the twin tool stops after the sync, as B30 does for any read-only edit.
- The four older station variables with code copies (STEM.archetype_name, STEM.dm_claims, STEM.dm_mechanism, tpl_type · circle) keep B30's behaviour: editable, and red until the director writes the copy.
