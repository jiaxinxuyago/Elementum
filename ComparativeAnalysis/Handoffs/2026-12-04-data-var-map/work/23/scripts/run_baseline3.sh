#!/bin/bash
# The baseline of main before B26 (for B31), third pass: all 81 cases and tiers of each build with the final tool
# (tools/qa-words-same.mjs sha1 2130e66f, commit 29903c08), run from the worktree scratchpad/wt23cap, which is pinned at
# that commit and never rebased. The dists are scratchpad/L0/dist_main_{live,dev} (built from a4866519, the app code of 65e06e30).
# Resumable: run it again after a restart (finished cases and tiers are read back from jobs/). Only one copy at a time.
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_baseline3.sh [par, default 3] > /dev/null 2>&1 &
# Ended when BOTH logs end with a line "live exit N" / "dev exit N" (0: whole and sound. 1: a job was not kept, run it again).
PAR=${1:-3}
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
OUT=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/23/baseline
cd $S/wt23cap/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/L0/dist_main_" > /dev/null; then echo "a baseline capture is already running" >&2; exit 1; fi
( node tools/qa-words-same.mjs capture --dist $S/L0/dist_main_live --out $OUT/live --port 5284 --par $PAR --label "main 65e06e30 (app code as of origin/main a4866519) live build" >> $S/L0b/baseline3_live.log 2>&1; echo "live exit $?" >> $S/L0b/baseline3_live.log ) &
( node tools/qa-words-same.mjs capture --dist $S/L0/dist_main_dev --out $OUT/dev --port 5285 --par $PAR --label "main 65e06e30 (app code as of origin/main a4866519) dev build VITE_DEVTOOLS=1" >> $S/L0b/baseline3_dev.log 2>&1; echo "dev exit $?" >> $S/L0b/baseline3_dev.log ) &
wait
