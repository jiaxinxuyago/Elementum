# R2 merge ledger (round 2: S1, S2, S3 in one stack)

- Worktree scratchpad/wtR2 from origin/main 182b0eec (notes only past fbedeb41). Order: S1 11f5c7fb 28fd4763, S2 ce8dbff7 55a6a8c0, S3 f6c96f19 fe1bfd58.
- Cherry-picked in order. S2 ce8dbff7 and S3 f6c96f19 conflicted only on generated files (the map's docs and xlsx, _generated, _recount, _written_files, 00_AXES, cards, 00_INDEX, dataVarMap.generated.json, reading-content.json). Each time: HEAD's side taken, then twins, map, twins, map (wrote 0), map --check, build-reading-content.mjs and --check, sync --check (scratchpad/regen.sh, which stops on a conflict in a hand-kept file: none came). variables.json, station JSON and tools merged with no conflict.
- Stack on 182b0eec: a57dafac 0cd52864 (S1), 453f08e0 a55eb430 (S2), 243d7c6f 598c2e9e (S3). Not pushed.
- Checks done: hand-kept.out.txt, union.out.txt, proof-S1/S2/S3.out.txt, prove-tools-S2/S3.out.txt, copy-proof.out.txt, map-steps.log, npm-check.log, dist-diff.txt (empty).
