# W1: the merged stack of wave 1 (L0 part 6, G1, G2, G3)

The merger, 9 December 2026. Worktree `scratchpad/wtW1`, head `8cb8ac27`, 26 local commits on c5ebc96f (L0 part 6, on origin/main f93882a9). Not pushed, nothing deployed. No browser was run: the gate walk is the director's. Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`, `gates/gates.txt`. Local tags: `w1-pass1` (first pass on part 5), `w1-pass2` (on part 6, before G3), `w1-pass3` (the head).

## The stack, oldest first

| Commit | From | What |
|---|---|---|
| 0372d2a2, 6ea4a3b6, 30faea6b, 90bdd24a, b4144f98 | G1 743f7c5d, 6beb9b19, f713a90e, 052866fd, 1ca008f6 | R1 to R5 |
| 1bfed348, 4a5f5e0c | G1 d80e7bab, bf635048 | the map records, the cited lines |
| f2ee31b8 | the merger | generated files after G1 |
| 632d8c53, 18805970, ce019da0, 2da3026b | G2 360a8056, efd34527, 0aa8de6e, fb149859 | R6, R7, R9, R8 |
| de7b1b6a, b0cabbc2, 905c18f1 | G2 e3d4c8b7, e78916d7, ae47ed88 | the map records, every line at its number, one comment |
| e8c9b86f | the merger | generated files after G2 |
| 2578c560 | the merger | sizes runs strict now that the content file is read (package.json postbuild) |
| f539fbf9, b13e6fff, 2f4aede1, 3d1c8bfd, dd524acb, e55308e0 | G3 95171242, 4ea73a3a, f0af7dc8, b16c6a7e, 86bd90f6, ad3d16be | parts 1 to 6 |
| cb50ae6d | the merger | four locks go with their last code place |
| 2b4708a7 | the merger | one cited line follows its name (almanacWords.js:68) |
| 8cb8ac27 | the merger | generated files after G3 |

Dropped, empty once picked: G1 30a299ba and G2 0a89bb14 (the chunk rule). G3's part 1 left nothing for `vite.config.js`. The file is L0's byte for byte. Each batch commit keeps its message, author and date and holds its hand kept files only: its generated files are in the merger's commit after the batch. So the batch commits do not pass the gates one by one. The head does.

## Conflicts and how each was settled

- Generated files: every one a batch commit touched was put back to the stack's side (`scripts/pick.sh`), then written by the tools after the batch. None merged by hand. No tool asked for `--drop`, held a file or lost a word.
- The rebase onto part 6: 16 of 16 commits, no conflict. The difference to the first pass is part 6's seven files and nothing else.
- REA_01 and REA_03: the hand part outside the GENERATED marks is the same on every side (0 lines differ), so both were rebuilt whole.
- `tools/build-reading-content.mjs`: main's B32 file with G1's one change (the list EAGER). Git merged it.
- `variables.json`, G1 and G2: git merged it clean.
- `variables.json`, G3 parts 1 and 4: conflict. Settled field by field by `scripts/merge-records.mjs`, nothing typed: 7 lists two sides changed (6 `source.also`, 1 `engine_keys`: each side's removals taken, each side's additions kept), 5 notes both sides added a sentence to (both kept, the stack's first), 1 note by rule (`code.k2.K2_FUNCTIONS`: G1's text, then G3's sentence).
- `TEMPLATED/tpl_almanac.json`, G3 part 2 against main's B32: conflict. Settled by `scripts/merge-station.mjs`: `candidates` holds B32's three keys and G3's `landing_period`, `$provenance` holds B32's 3 rows then G3's 4. By leaves: 2,320 of 2,320 of the stack's side and 2,092 of 2,092 of G3's are in the merged file, 0 leaves that no side holds, 2,236 string leaves = 2,190 + 2,090 less the base's 2,044. `tpl_almanac.md` is the twin tool's.
- `pages.json`, `axes.json`, the three other station files of G3, `members.mjs`, `qa-data-var-map.mjs`, `UpgradeModal.jsx`, `qa-depth-golden.mjs`: clean, the changed lines are the batch commit's.
- The whole merge of the map's hand kept files, checked again against all four sides (`scripts/check-variables.mjs`, `logs/check-variables.out.txt`): 33,962 fields of variables.json, pages.json and axes.json, 882 changed by one side, 7 lists and 6 texts changed by two sides, 26 the merger's own (below), 0 not as wanted.

## The merger's own changes (four commits beside the rebuilds)

1. 2578c560: `postbuild` runs `sizes dist` with no flag. `npm run build` ends green with the strict guard on both builds.
2. cb50ae6d: `lock_base` out of four records, 21 words, and one sentence in their notes. See Locks.
3. 2b4708a7: the proof of `code.AlmanacViews.CODEX_NOTE` cited `almanacWords.js:58`. G3's part 6 moved the table to line 68 and the map was not run after it, so the recount warned (also true of G3's own head). One number changed. Mended before the walk because a later change of the map changes the dev build's bytes.
4. The three rebuilds of the generated files.

## Locks

- The lock check on the head: 456 words as moved from code, 40 records. Main 1,100, less G1's 140, G2's 343, G3's 140, and the merger's 21.
- Four locks were held by no remaining code place once all three batches stood together: `code.almanacResolve.LIFT_WORD` (5 words), `code.k2.K2_FUNCTIONS` (5), `code.archetypeSchema.ELEMENTS` (5), `code.chaptersResolve.LAND_VERB` (6). Each batch had left the lock for the other's file. The map tool refused the records ("a lock base with no lock: take lock_base out of the record"), so this was not a note: the tools would not run. The base went, by the rule of every G batch (`scripts/locks-go.mjs`, found by the map's own rule).
- No lock is left that could go: none of the 40 records has a place in a file wave 1 changed (`logs/locks-left.out.txt`). `code.positions.GATES` (10 places left) and `code.positions.DOMAIN_TAXONOMY` (1) keep theirs for other batches' files.

## Proofs on the head 8cb8ac27

1. The content file, unit by unit (`logs/proof1-content-units.out.txt`). The stack: 8,733 units of 283 variables (main 8,710, G1's 5, G3's 18), 233 out of reach marks. G1 8,715 of 8,715 in the stack with the same words. G2 8,710 of 8,710. G3 8,728 of 8,728. L0 8,710 of 8,710. 0 missing, 0 with other words, 0 units of the stack outside the union. The early slice: 60 units, G1's file byte for byte.
2. Station JSON and md under templates (`logs/proof2-station-words.out.txt`, `proof2c-named.out.txt`, `proof2b-explain.out.txt`). 1,988 files in the stack.
   - Leaf by leaf and line by line, G1: 234,911 leaves and 73,315 lines. G2: 234,720 and 73,307. G3: 235,040 and 73,362. All in the stack as they stand, or changed since the base by another side whose value the stack holds, but 44 of G1, 113 of G2 and 130 of G3 (31 of L0).
   - Those are read one by one by `proof2c-named.mjs`: rows of md twins with the same key and word where only the lock note differs (G1 5, G2 64, G3 69), code places of the base another side took out, seals of templates, count lines, notes joined, and pages the map tool writes from the six records two sides changed. 0 not explained. No row of a station file is among them.
   - The 285 station files proper: 215 the same on every side, 61 main's B32 files, 5 G1's, 3 G3's, 1 merged by meaning (`tpl_almanac.json`: 2,366 leaves, every leaf of every side in it, 0 that no side holds). None lost.
   - Across the whole tree: every value and word a side holds and the stack holds nowhere was in the base and taken out by another side, or is a seal, a count, or a sentence of a joined note. 0 not explained.
   - 335 of the 415 files the stack changes are byte for byte one batch head's file (G1 49, G2 189, G3 97). The other 80 are files two sides or more changed (`logs/stack-vs-heads.txt`).
3. Each batch's value proof, run on the head (`scripts/proof3.sh`, `logs/proof3-*.out.txt`). All ran.
   - G1 exports: 72 of 72 of 15 modules deep-equal to main's, the dumps byte for byte.
   - G1 resolvers: 27 cases, live design 9,760,839 bytes and dev design 9,740,129 bytes, byte for byte, no call threw.
   - G2 values: 117 cases, 1,439,844 leaves, 0 differences. Keys: 74,815 checks, 0 differences. Wide: 600 plain, 600 unwritten (9,600 parts each), 3,000 plain (48,000 parts), 0 differ.
   - G3 `values.mjs`: 6,709 keys asked, 0 differ. 62 exports of 7 modules deep-equal (5 new named). 12,114 outputs on 27 charts and 53 days, 0 differ. PASS.
   - G3 `jproof.mjs` against the stack before G3: the 18 J words back through `unit()`, the content file changed 0, removed 0, added 18, `workers/push/almanacCopy.js` byte for byte main's (sha1 7edf06b0). PASS. Against main's content file it says FAIL by its own rule, as it must: added 23, the 5 not of the J list are G1's tone units.
4. Gates (`gates/gates.txt`): eslint 0 errors and 91 warnings. `npm run check` exit 0 with the two new tests (`qa-reading-content.mjs` 29 checks, the selftest 22), 0 files changed after it. Map step 1 wrote 0, twin tool exit 0, step 3 wrote 0, `--check` exit 0. Content check, md check (284 twins, 8,814 editable words), lock check exit 0. The recount: 1,183 cited lines, 0 stale, 0 moved, no warning. Engine quick run and push copy check exit 0. `npm run build` live and dev exit 0, each with the strict postbuild green. 0 of 334 files of the live dist hold DevBar, data-devbar or dataVarMap. The worktree is clean after the gates.
   - `qa-reading-content.mjs` holds no typed count: every number follows the file (8,733 units on the head). Nothing changed in it.
5. Sizes (`logs/proof5-sizes.out.txt`). Dists: `scratchpad/W1/dist_w1_live` (334 files) and `dist_w1_dev` (338), built by the gates from the head.

| gzip unless said | Main live | Stack live | Main dev | Stack dev |
|---|---|---|---|---|
| Cold open, the app core's part | 556.89 KB | 749.20 KB | 709.05 KB | 778.96 KB |
| Cold open, whole | 796.97 KB | 991.72 KB | 949.38 KB | 1,021.68 KB |
| Start-up load, raw | 802.71 KB | 806.58 KB | 803.38 KB | 807.25 KB |
| Start-up load | 240.08 KB | 242.52 KB | 240.32 KB | 242.72 KB |
| `content` chunk, raw | 1,260.01 KB | 537.45 KB | 1,260.01 KB | 537.45 KB |
| `reading-content` chunk, raw | none | 1,428.19 KB (404.83 gzip) | none | 1,428.19 KB |

`sizes` strict is green on both. It warns on both that the app core's part passes the 730 KB the watchdog of App.jsx is sized for (not a failure). Before G3 the stack stood at 817.85 and 1,060.36 KB live, 969.98 and 1,212.72 KB dev: G3 takes the Almanac's old modules out of the cold open.

## Found, not mended

- A dev build of the stack is loud. With the doors made loud by a node hook (no browser): 306 distinct "no unit at" addresses when G1's modules load, 580 over the value cases of G1 and G2, by variable `ELEMENT_PAIR.carry_yin` 277, `POSITION.domain_climb` 180, `POSITION.domains` 50, `ELEMENT_PAIR.mechanism_yin` 29 and seven smaller (`logs/proof3-misses.out.txt`). The batches were built before `onMiss` and do not pass `{ optional: true }`. The values are main's. G3's own proof asks every key that can be built, so its 4,393 is not a measure of the screens. The gate walk of the dev build will see these lines in the console.
- Free text in five records holds G2's and G3's sentences joined, two of them no longer true on three records. In `work/CLEANUP.md`.
- `depthResolve.js:32` STEM_EL still types the five element names while the lock of the element name is off. In `work/CLEANUP.md`.
- The header of `qa-words-same.mjs` still says the postbuild passes `--no-content-yet`. L0's file, left. In `work/CLEANUP.md`.

## Not done, or weak

- No walk, no pixel, no planted word on the stack.
- Proof 2 reads md by the set of lines of a file, not their order. The order is the twin tool's, and the md check passes.
- The merger wrote three things of its own into `variables.json`: the lock bases out, one sentence in four notes, one line number. Each is in its own commit and counted by `check-variables.mjs`.
