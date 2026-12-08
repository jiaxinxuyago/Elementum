# R4 summary: round 4 of B26 (S7, S8) in one stack

Merged 8 December 2026 by the builder of S8, in `scratchpad/wtR4`, from origin/main 1a7dd45a (round 3 landed, ending at 84d3016f). Six local commits, not pushed:

| Batch | Commit in the stack | From |
|---|---|---|
| S7, the tool rule `members_beside_axis` | 7619f2bf | caa32a16 |
| S7, the words and the records | a2b12119 | 29473758 |
| S7, the README line | 8708b1ff | 1ab5853a |
| S8, the words and the records | e1d7ebee | 2b415d32 |
| S8, the labels of the current | f50f61ac | de63bfd5 |
| S8, `engine_keys` | 27885547 | 3a444ec0 |

Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## The merge

- `scripts/pick.sh` picks one commit. A hand-kept file comes from the commit. A generated file is put back to HEAD's and written again by the tools: the map tool, the twin tool, the map tool twice, its `--check`, the content tool and its `--check`, the lock check, the sync check. Each pick ends with all nine at exit 0, the second map run writing 0. No generated file was merged by hand.
- Conflicts: 39 paths over four picks (8, 13, 9, 9), every one a generated file. No station JSON, no tool and no README was in conflict.
- `variables.json` is merged record by record (`scripts/merge-records.mjs`): a record the commit changed is taken from the commit and must be untouched in HEAD. No record was changed on two sides. Main's nine added places of round 3's mend sit on five other records and are kept.
- The picks' output: `logs/pick-1.out.txt`, `pick-s7.out.txt`, `pick-s8.out.txt`.

## The two new record fields work together

`scripts/union.mjs` part 4 and `scripts/lock-proof.sh` part 3 (out `logs/union.out.txt`, `logs/lock-proof.out.txt`):

- The map loads with both. `members_beside_axis` (S7): `code.depthResolve.need_label` (rank, absent, frame) and `code.AlmanacViews.energy_row` (row). `engine_keys` (S8): `code.almanac.BOND_KIND` 12 places, `code.yearReactions.REACTION_ID` 1.
- 20 of 20 records: the station is the source, `NOT_IN_STATION` off, the lock waits on the files of `source.also` and on no other, no place under both lists, every unit on a member of its axis or on a member named beside it, the lock base one entry a unit (307).
- `engine_keys` put on a record that holds `members_beside_axis`: every tool takes it, the station and the content file are unchanged.
- Every place of BOND_KIND moved to `engine_keys` with `lock_base` left: the map fails (a lock base with no lock). With `lock_base` out too the lock is off and the md rows of sign_zh are editable. So `engine_keys` holds no lock.
- S7's guard still fires on a record that also holds `engine_keys`: a word beside the axis that is a member of the axis fails the map.
- S7's tool rule needed nothing from S8 and S8's field needed no tool change.

## Proof

- S8 `logs/proof-S8.out.txt` (`work/26/S8/scripts/proof.mjs --stack`, base origin/main): PASS. 182 of 182 units equal the code, 179 table comparisons and 130,738 words given by the engine on 208 invented charts. Its 15 lines marked (stack) are S7's records and tool files.
- S8 again with the stack after S7 (8708b1ff) as its base and no `--stack` (`logs/proof-S8-on-S7.out.txt`): PASS, every rule of the batch alone holds.
- S7 `logs/proof-S7.out.txt` (`work/26/S7/scripts/proof.mjs --stack`): PASS. 125 of 125 units, 129 table checks and 76,064 checks on lines the code built.
- The union (`logs/union.out.txt`): PASS.
  - Content file: main's 8,403 units of 262 variables unchanged. 20 variables added, 125 units of S7 and 182 of S8, each variable word for word as in its batch's head. Now 8,710 units of 282 variables. `out_of_reach` 229, main's 228 and the one S7 names.
  - `variables.json`: 20 records differ from main, each equal to the record in its batch's head. The other 339 and the keys outside the records are main's.
  - 141 files differ from main: 16 new station files (7 and 9), byte for byte their batch heads'. `load.mjs`, `templates.mjs` and the datamap README as in S7's head. 121 files a tool writes.
  - Under `Elementum_App`: the content file, the dev map copy and S7's two tool files. No app source file.
- Both places scans on the merged tree give what they gave on their own heads: S8 45 lines read (`logs/places-S8.out.txt`), S7 35 expected and 0 not expected (`logs/scan-places-S7.out.txt`).

## Tools proofs on 27885547

- S8 `logs/prove-tools-S8.out.txt`: A 10 of 10 modes leave the 9 files byte for byte, A2 30 of 30 generator runs the same, B to F as on S8's own head.
- S7 `logs/prove-tools-S7.out.txt` (tools commit 7619f2bf, head 27885547): the same output as S7's own run, line for line, but for the counts of the content file (8,710 units of 282 variables). Part 0: the tool rule alone on main writes 0. Part G: its three guards fire.
- S7 `logs/prove-generators-S7.out.txt`: the same output as S7's own run. 31 runs, the 7 files the same after each.
- The last line of each S7 output is a shell message: the script removes its scratch worktree while standing in it. Nothing is lost by it.

## The lock (`scripts/lock-proof.sh`, `logs/lock-proof.out.txt`)

One locked word of each batch, on a scratch worktree of 27885547:

- md side: `gate.year.name` in gates.md (S7) and `name.Rat` in animals.md (S8) edited. The sync exits 1 and names both rows with their code files. `--check` exits 1. The twin tool stops and keeps the typed words. 0 station files changed, the content file unchanged.
- JSON side: `pill.grow.button` in poles.json (S7) and `rarity.punish.exact.year` in lead_kinds.json (S8) edited by hand. The content tool refuses and names each word, its variable and its code file. Its `--check`, `lockBase.mjs --check` and the sync `--check` exit 1. The content file is unchanged.
- `lockBase.mjs --check` on the clean head: 1,100 words (793 of rounds 2 and 3, 125, 182).

## Gates (27885547)

- The four map steps: wrote 0 on the second run, `--check` exit 0 (`logs/p6-s8-keys-*.log`).
- `build-reading-content.mjs --check`: current. The sync check: 284 twins agree. No recount warning.
- `npm run check`: exit 0, the tree clean after it. eslint 0 errors and 91 warnings (`logs/npm-check.log`).
- Live build: exit 0 (`logs/build.log`). Byte for byte main's, built by me from 1a7dd45a (`logs/build-main.log`): 334 files, `diff -rq` empty (`logs/dist-diff.txt`), the two sha lists equal. No DevBar, data-devbar, dataVarMap or reading-content in it.
- Dev build (VITE_DEVTOOLS=1) against main's dev build (`scripts/dev-dist-compare.mjs`, `logs/dev-dist-compare.txt`): 338 files each. 336 are the same once each hashed chunk name is read without its hash. 2 differ: the dev map data (20 of 359 records and the totals) and `sw.js` (the revision of index.html, the rest the same by its syntax tree).

## Not done, or weak

- The stack is not pushed and not checked by an agent that built none of it.
- I merged and I built S8. My reading of S7 rests on S7's own scripts and notes, run again here, not on a second look at its words.
- `work/26/S8/scripts/proof.mjs` gained a `--stack` mode for this merge (S7's had one). Without the flag it runs as before.
- S7's two tools-proof scripts are not executable files. I ran them with `bash`. The first try of my runner stopped on that and wrote nothing.
- The by-hand lists for the J batches stay in `work/26/S7/SUMMARY.md` and `work/26/S8/SUMMARY.md`. They were not merged into one list.
- Dists kept in the scratchpad: R4-dist, R4-dist-main, R4-distdev, R4-distdev-main.
