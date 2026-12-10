# R2 merge ledger (round 2: S1, S2, S3 in one stack)

- Worktree scratchpad/wtR2 from origin/main 182b0eec (notes only past fbedeb41). Order: S1 11f5c7fb 28fd4763, S2 ce8dbff7 55a6a8c0, S3 f6c96f19 fe1bfd58.
- Cherry-picked in order. S2 ce8dbff7 and S3 f6c96f19 conflicted only on generated files (the map's docs and xlsx, _generated, _recount, _written_files, 00_AXES, cards, 00_INDEX, dataVarMap.generated.json, reading-content.json). Each time: HEAD's side taken, then twins, map, twins, map (wrote 0), map --check, build-reading-content.mjs and --check, sync --check (scratchpad/regen.sh, which stops on a conflict in a hand-kept file: none came). variables.json, station JSON and tools merged with no conflict.
- Stack on 182b0eec: a57dafac 0cd52864 (S1), 453f08e0 a55eb430 (S2), 243d7c6f 598c2e9e (S3). Not pushed.
- Checks done: hand-kept.out.txt, union.out.txt, proof-S1/S2/S3.out.txt, prove-tools-S2/S3.out.txt, copy-proof.out.txt, map-steps.log, npm-check.log, dist-diff.txt (empty).
- Lock (coordinator): commit 8b9cd52e on the stack. stationMd.mjs: shownFromCode(record), the twin shows those words read-only with the reason, editableIndex gives locked(). Twin tool and sync pass it. The sync and its --check name each locked edit with its code files. Templates README item 11.
- 270 words of 32 variables locked (S1 185, S2 37, S3 48). Editable words 8,089 to 7,819.
- Proofs in lock/: lock-proof.out.txt, lock-proof-alone.out.txt, batch proofs, union, hand-kept, copies-regress, tools proofs. Gates: npm-check.log exit 0, map steps wrote 0, dist-diff.txt empty.
- origin/main moved to 2fdc30a6 (notes only). The stack stays on 182b0eec.
- Check of round 2 (work/24check/CHECK.md): PASS WITH NOTES. Mends asked: lock base from the JSON side, one flag rule, stars header, the J batch list.
- Rebased on origin/main dd8d1bcc (notes only). Stack: d3cc1719 e65eb85e (S1), 9f8c99a9 6b78335e (S2), f2c10adf 92ff744a (S3), ffa86af3 (lock), 24c63495 (mends).
- Mend proofs and gates in mend/. All pass. Content file unchanged by the mends.
- A slip: a shell variable left empty wrote a stray file /ids.txt (the list of the 32 ids, 988 bytes) outside the repo. The safety check refused its removal. It is harmless. Remove by hand.
