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

## The round 4 check's mends (work/26check/CHECK.md, PASS WITH NOTES), 9 December

Should fix 1 to 5, as local commits on top of the stack. The stack was rebased onto origin/main 059eee7f, which adds notes only past 1a7dd45a. Not pushed. Hashes now:

| What | Commit |
|---|---|
| S7 | 35fac327, bf0c5536, 293e6375 |
| S8 | 31d69436, 0e205a2e, d06cae36 |
| Mend 2, the loader checks `engine_keys` | 3396d884 |
| Mend 5, `members_beside_axis` held to the station | 231476cd, f6cec105 |
| Mend 4, the page bindings | e4eecdf3 |
| Mend 1, four places of the pill's button words | 71af7e9c |
| Mend 3, four rarity phrases out of reach | db1c0bf9, ac776212 (head) |

After every commit `scripts/steps.sh` ran: the map tool, the twin tool, the map tool twice (the second writes 0), its `--check`, the content tool and its `--check`, the lock check, the sync check, all exit 0. It compares every unit of every variable of the content file before and after: unchanged each time.

1. **`code.MergedViews.pillOf`.** `journeyData.js:853, 854, 859, 860` are under `source.also` (52 places now). `scripts/mend13-records.mjs` finds them in `characterLine` by the button word with a full stop and stops unless it finds four. "Keep the mix." (lines 855, 857) is on S7's J list, with the article and the " · " of the Blueprint title (depthResolve.js:339) from the check's notes.
2. **`engine_keys` is checked by the loader** (`load.mjs`), as `members_beside_axis` is: a list of `<file under src>:<line> <name> (<why>)` on a record whose source is the station, the file there, the name on that line, no place twice, none under both `engine_keys` and `source.also`.
   - Seven of the 13 entries named no table. Each now takes the key word of its line as its name (`scripts/mend2-keys.mjs`). The 13 places are the same.
3. **One rule for a written word no reader reaches.** `code.almanac.RARITY`: `rarity.repeat.month`, `repeat.year`, `void.month`, `void.year` are under `written_unreachable_cells`, as S7 marked "need". Units 23 in reach, 4 written out of reach. The reason is in `units_reason` with the lines engine/almanac/index.js:43, 183, 207, 221.
   - The words stay in the station and in the content file. `out_of_reach` goes from 229 to 233.
   - S8's proof now ties the mark to the engine: the four phrases the record marks are the four no reading gave in its run.
4. **The page bindings.** `scripts/mend4-pages.mjs` took `NOT_IN_STATION` off 457 bindings of 86 variables on 94 pages, all rounds. 315 fields carry it no more. 0 bindings keep it. Nothing else of `pages.json` changed (the union check makes main's file again with the flag off and compares).
   - The loader fails on a binding that carries the flag while the source of its variable is the station.
   - `Reading/Documents/REA_03_Reading_Generation_Schema.md:358` now reads: "0 variables are text a reader sees (or the Mentor is sent) that lives in code and has no station file, or whose station twin no code reads. They fill 0 fields. 0 units." Its last sentence says the new rule (`docs.mjs`).
5. **`members_beside_axis`** (`templates.mjs`): a beside word that no station line uses fails and is named. For a record that carries the field, the map's count ahead of the station's fails. `stationViews.mjs` now says a record and the station do not agree, where it used to say a station file could not be read.

### Proved by plants (`scripts/mend-proof.sh`, `logs/mend-proof.out.txt`, on ac776212)

13 plants on a scratch worktree, one hand edit each. After each one `build-data-var-map.mjs --check` exits 1 and names it, no other file changes, the content file is unchanged.

- Mend 2: the checker's two (`engine_keys` set to 42, a place in a file that does not exist), and a name not on its line, a line past the end of its file, a place under both lists, a place twice, an entry with no name, an empty list, the field on a record whose source is not the station.
- Mend 4: the flag put back on one binding of `code.yearSign.YEAR_ANIMAL`, with the field's flag and note.
- Mend 5: the checker's T8 (the beside word ghost) and T9 (`energy_row` at 9 units, the station holds 5), and `need_label` counted one above the station.
- For the checker's four and the binding, the map tool, the content check, the sync check and the lock check each exit 1 too.

### Proofs and gates on ac776212

- S8 proof `--stack`: PASS, 182 of 182 (`logs/proof-S8.out.txt`). S7 proof `--stack`: PASS, 125 of 125 (`logs/proof-S7.out.txt`). Union: PASS (`logs/union.out.txt`): main's 8,403 units unchanged, 8,710 units of 282 variables, no word of a unit differs from the batch heads, 3 of the 20 records differ from their batch heads by their mend only, `pages.json` is main's with the flag off.
- Places scans as before: S7 35 expected and 0 not expected, S8 45 read.
- Tools proofs: S8 A 10 of 10, A2 30 of 30, B to F as before. S7's two give the same output as S7's own runs, but for the date and the counts of the content file.
- Lock proof (`logs/lock-proof.out.txt`): md and JSON edits of one word a batch refused and named, as before. Its part 3 moves the places of BOND_KIND with their key words as names, since a place with no name now fails.
- The four map steps: wrote 0, `--check` exit 0. Content check current. Lock check: 1,100 words. Sync check: 284 twins agree. Recount: no warning.
- `npm run check`: exit 0, tree clean. eslint 0 errors, 91 warnings (`logs/npm-check.log`).
- Live build: exit 0, 334 files, byte for byte main's (`logs/dist-diff.txt` empty, sha lists equal). Main's `Elementum_App` has not changed since 1a7dd45a, the commit its two dists were built from.
- Dev build compare (`logs/dev-dist-compare.txt`): 336 of 338 files the same. The dev map data (the 20 records, the totals and the pages) and `sw.js` (the revision of index.html) differ.

### Not done, or weak, after the mends

- When the template tool throws for mend 5, the content tool and `lockBase.mjs` stop with exit 1 and a raw error trace. I did not touch `build-reading-content.mjs` (L0 changes it) or `lockBase.mjs`. The map tool and the sync word it plainly.
- My first wording of the reason in mend 3 cited `index.js:43`, which the recount read as another file and warned. ac776212 cites the full path. The recount gives no warning now.
- A run of my background proofs was stopped by me to restart on the final head. It left a half-made scratch folder that made S7's tools proof fail to start once. Cleared, and run again in full.
- I changed one line of S7's `proof.mjs` (with `--stack`, another batch's out-of-reach cells go to the union) and S8's `proof.mjs` (the count with words out of reach, names under `engine_keys`).
- Two page notes of `pages.json` still say the Codex strings have no station file (lines 20502, 20687). They are prose of the pages, not flags. Not changed.
- `obsolete.json` carries `NOT_IN_STATION` on 8 obsolete rows. They are rows that left the map, not bindings. Not changed.
- The datamap README names `members_beside_axis`. It does not name `engine_keys` yet.
- Should fix 6 (the plan and the three screens of the current) is the coordinator's.
