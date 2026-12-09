#!/bin/bash
# The baseline of main before B26 (for B31), third pass: all 81 cases and tiers of each build with the final tool
# (tools/qa-words-same.mjs sha1 2ea77e41, commit 3dac6f2f: L0 part 6, capture logic 6), run from the worktree scratchpad/wt23cap, which is pinned at
# that commit and never rebased. The dists are scratchpad/L0/dist_main_{live,dev} (built from a4866519, the app code of 65e06e30).
# The live build, then the dev build, one after the other, each through the machine's slot wrapper (2 browser slots for
# the whole machine, the director, 9 December), with --par 2 at most.
# Resumable: run it again after a restart (finished cases and tiers are read back from jobs/). Only one copy at a time.
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_baseline3.sh [par, 1 or 2, default 2] > /dev/null 2>&1 &
# Ended when scratchpad/L0b/baseline3_dev.log ends with "dev exit N" (and baseline3_live.log with "live exit N").
# Then: node tools/qa-words-same.mjs check <work/23/baseline/live> and <.../dev> from wt23cap/Elementum_App (no browser): exit 0 on both closes the scan.
# 0: whole and sound. 1: a route did not open, a walk stopped or a screen was read too early (named on the last lines): mend, run it again.
# To stop it whole (the wrapper and the capture): pkill -f "L0b/run_baseline3.sh"; pkill -f "capture --dist .*scratchpad/L0/dist_main_"
PAR=${1:-2}; [ "$PAR" -gt 2 ] && PAR=2
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
OUT=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/23/baseline
cd $S/wt23cap/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/L0/dist_main_" > /dev/null; then echo "a baseline capture is already running" >&2; exit 1; fi
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0/dist_main_live --out $OUT/live --port 5284 --par $PAR --label "main 65e06e30 (app code as of origin/main a4866519) live build" >> $S/L0b/baseline3_live.log 2>&1; echo "live exit $?" >> $S/L0b/baseline3_live.log
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0/dist_main_dev --out $OUT/dev --port 5285 --par $PAR --label "main 65e06e30 (app code as of origin/main a4866519) dev build VITE_DEVTOOLS=1" >> $S/L0b/baseline3_dev.log 2>&1; echo "dev exit $?" >> $S/L0b/baseline3_dev.log
