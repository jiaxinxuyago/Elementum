#!/bin/bash
# G2, one heavy process at a time: the batch builds, then the gates, then the wide values run. Beside it, when the
# batch builds are done and no capture of G2 runs, the capture chain (run_proof.sh: one capture at a time through the slot).
#   setsid nohup bash scratchpad/G2/run_chain.sh > /dev/null 2>&1 &      (resumable: each step leaves its done-file)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
bash $S/G2/run_builds.sh batch
( while pgrep -f "capture --dist $S/G2/dist_" > /dev/null; do sleep 20; done; bash $S/G2/run_proof.sh ) &
bash $S/G2/run_gates.sh
bash $S/G2/run_hash.sh
wait
