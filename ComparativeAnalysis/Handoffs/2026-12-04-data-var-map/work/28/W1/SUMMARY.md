# W1: the merged stack of wave 1, first pass (L0 part 5, G1, G2)

The merger, 9 December 2026. Worktree `scratchpad/wtW1`, head `c864ae58`, 16 local commits on 9189dd6a (L0 part 5). Not pushed, nothing deployed. G3 and L0 part 6 are not in it yet. No browser was run. Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`, `gates/`.

## The stack

| Commit | From | What |
|---|---|---|
| 9189dd6a | L0 | part 5, the start |
| 1f56d687 | G1 743f7c5d | R1 |
| 624a69e2 | G1 6beb9b19 | R2 |
| 6218c083 | G1 f713a90e | R3 |
| 99a8a605 | G1 052866fd | R4 |
| 3dc407af | G1 1ca008f6 | R5 |
| 997fdafc | G1 d80e7bab | the map records |
| e09033b1 | G1 bf635048 | the cited lines |
| 1e6e3b43 | the merger | generated files after G1 |
| 95fcf7ab | G2 360a8056 | R6 |
| fce08d59 | G2 efd34527 | R7 |
| fba24e1a | G2 0aa8de6e | R9 |
| ab7181cb | G2 fb149859 | R8 |
| ddc1f541 | G2 e3d4c8b7 | the map records, the depth golden's seam |
| 63d31fe9 | G2 e78916d7 | every line at its number |
| 72e23a3f | G2 ae47ed88 | one comment line |
| c864ae58 | the merger | generated files after G2 |

Dropped, both empty once picked: G1 30a299ba and G2 0a89bb14 (the chunk rule). `vite.config.js` of the stack is L0's file byte for byte. The three old copies of L0 parts 1 to 3 were never picked.

Each batch commit keeps its message, author and date. It holds the hand kept files of the batch's commit only. The generated files a commit touched are in the merger's commit after the batch. So only the two merger commits are meant to pass every gate.

## How each conflict was settled

- Generated files (every conflict git reported was in one of these): put back to the stack's side by `scripts/pick.sh`, then written by the tools after the batch. None merged by hand. The set: `dataVarMap.generated.json`, the content file and its early slice, `_generated.json`, `_recount.json`, the xlsx, `_written_files.json`, all of `by_axis/md` and `by_variable`, the cards, `00_AXES.md` and the placeholder templates under `by_axis/json`, REA_03A, REA_01 and REA_03.
- REA_01 and REA_03: the hand part (outside the GENERATED marks) is the same in the base, L0, G1 and G2, 0 lines differ (`scripts/hand-parts.mjs`). So both were rebuilt whole, nothing to merge by hand.
- `tools/build-reading-content.mjs`: git merged it clean. It is main's B32 file with G1's one change (the list EAGER and its comment).
- `variables.json`: git merged it clean three times. Checked by meaning, field by field (`scripts/check-variables.mjs`): 31,100 fields of variables.json and pages.json, 604 changed by one side, 0 changed differently by two sides, 0 not as wanted. G1 and G2 touched no record field in common (G2 did not change `code.k2.K2_FUNCTIONS`).
- `pages.json`, `UpgradeModal.jsx`, `qa-depth-golden.mjs`: clean, the changed lines are the batch commit's.
- `tools/qa-words-same.mjs`: no batch commit touches it. It is L0 part 5's file.

No tool asked for `--drop`, held a file or lost a word.

After G1: map step 1 wrote 37, the twin tool 240, step 3 wrote 0. After G2: 143, 314, 0. The content tool wrote 8,715 units of 282 variables after G1 and the same file after G2.

## The five proofs

1. The content file, unit by unit (`logs/proof1-content-units.out.txt`). The stack holds 8,715 units of 282 variables. G1's head: 8,715 of 8,715 in the stack with the same words, the whole file byte for byte the stack's. G2's head: 8,710 of 8,710 (the 5 it does not hold are G1's tone of the day's relation). L0: 8,710 of 8,710. 0 missing, 0 with other words, 233 out of reach marks on every side. The early slice: 60 units, G1's file byte for byte. The 10 of G2 and L0 are in it.
2. Station JSON and md under `Reading/Database/templates` (`logs/proof2-station-words.out.txt`, `logs/proof2b-explain.out.txt`). 1,985 files a side.
   - JSON leaf by leaf: G1 234,911 leaves, 234,078 in the stack with the same value, 833 that another side changed since the base and whose value the stack holds (main 527, G2 306), 0 not in the stack. G2 234,720 leaves, 234,008 the same, 712 taken from another side (main 527, G1 185), 0 not in the stack.
   - md and html line by line: G1 73,315 distinct lines, 72,071 in the stack's file, 1,244 lines of the base another side rewrote (main 632, G2 612), 0 not in the stack. G2 73,307, 72,497, 810 (main 632, G1 178), 0.
   - Across the whole tree: every distinct value and word a side holds and the stack holds nowhere (G1 222 values, G2 69) was in the base and was taken out by another side. 0 not explained.
   - The 285 station files proper: 218 the same on every side, 62 are main's B32 files, 5 are G1's (`FAMILY/*.json`, the tone). None lost.
   - 277 of the 315 files the stack changes are byte for byte a batch head's file (G1 56, G2 221). The other 38 are files two sides or more changed (`logs/stack-vs-heads.txt`).
3. Each batch's value proof, run again on the stack. All of them could be run.
   - G1 `dump-exports.mjs`, `compare-exports.mjs`: 72 of 72 exports of 15 modules deep-equal to origin/main's, the two dumps byte for byte (908,832 bytes, the sha1 of G1's own dumps).
   - G1 `resolvers.mjs`: 27 cases, the live design 9,760,839 bytes and the dev design 9,740,129 bytes, main and the stack byte for byte, no call threw.
   - G2 `dump-values.mjs`, `compare-values.mjs`: 117 cases, 1,439,844 leaves, 0 differences, the dumps byte for byte.
   - G2 `proof-keys.mjs`: 74,815 checks, 0 differences.
   - G2 `dump-hash.mjs`: 600 births plain and 600 with every unit unwritten, 9,600 parts each, 0 differ. 3,000 births plain, 48,000 parts, 0 differ.
   - Not run: the walks, the pixels and the planted breaks (browser), G1's `no-words-left.mjs` and md round trip (not value proofs of the merge).
4. Gates on c864ae58 (`gates/gates.txt`): eslint 0 errors and 91 warnings. `npm run check` exit 0, 0 files changed after it. Map step 1 wrote 0, twin tool exit 0, step 3 wrote 0, `--check` exit 0. Content check, md check (284 twins, 8,635 editable words), lock check (617 words: 1,100 less G1's 140 less G2's 343) exit 0. The recount: 0 stale, 0 moved. The engine quick run and the push copy check exit 0. `npm run build` exit 0. 0 of 334 files of the live dist hold DevBar, data-devbar or dataVarMap. `sizes` with no flag: green. The worktree is clean after the gates.
5. Start-up load and chunks, live build (`logs/proof5-sizes.out.txt`). Main is `scratchpad/L0b/dist_main_live`.

| | Main | The stack |
|---|---|---|
| Start-up load | 802.71 KB raw, 240.08 KB gzip | 806.23 KB raw, 242.36 KB gzip |
| `index` | 689.56 KB | 750.02 KB |
| `engine` | 58.24 KB | none (rides in `index` since G1) |
| `content` | 1,260.01 KB raw, 356.07 KB gzip | 819.02 KB raw, 228.47 KB gzip |
| second `content` chunk | 30.43 KB | 15.84 KB |
| `reading-content` | none | 1,427.21 KB raw, 404.39 KB gzip |
| `readingCore` | none | 1.30 KB |
| `appCore` | 311.14 KB | 303.52 KB |
| `readingResolve` | 40.17 KB | 29.54 KB |
| all .js | 2,795.43 KB | 3,742.14 KB |
| precache | 52 entries, 3,176.87 KiB | 52 entries, 4,123.58 KiB |

302 of 334 files are the same bytes as main's. The start-up load is G1's own (806.23 KB). The limit is 900 KB. The largest precached file is the content chunk, under 2 MiB. Until T the words ship twice.

The live dist of the stack: `scratchpad/W1/dist_w1_live`, built once by the gates from c864ae58.

## Not done, or weak

- No walk, no pixel, no planted word on the stack: they wait for part 6 and G3.
- The dev build of the stack was not made.
- Proof 2 reads md by the set of lines of a file, not by their order. The order is the twin tool's, and the md check passes.
- The batch commits in the stack do not pass the gates one by one (their generated files are in the merger's commits).
- Two notes in `work/CLEANUP.md`: a stale free text line in the record `code.k2.K2_FUNCTIONS`, and the `engine` chunk that rides in `index` since G1.
