#!/bin/bash
# G2, the walks left, ONE AT A TIME, each its own ticket in the queue (scratchpad/capture-slot.sh), --par 2:
# 1. R_batch: the batch's live build walked again as seeker on app-month and compat-friends (the two screens of the
#    seeker walk that differ from L0's walks of main: is it the batch or the moment of the walk?).
# 2. A_dev: the advisor job of main's dev build (free and seeker are L0's kept jobs, copied into proof/A_dev).
# 3. P_batch and P_planted: the planted break (c08, free, app-daymaster), then their compare.
#   setsid nohup bash scratchpad/G2/run_rest.sh > /dev/null 2>&1 &     (resumable: a walk whose log ends with "<name> exit 0" is skipped)
# Ended when scratchpad/G2/rest.finished exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
B=$S/G2
cd $S/wtG2/Elementum_App || exit 1
mkdir -p $B/recheck $B/planted
walk() { log=$1; name=$2; shift 2; grep -q "^$name exit 0" $log 2>/dev/null && return
  bash $S/capture-slot.sh node tools/qa-words-same.mjs capture "$@" --par 2 --label "$name" >> $log 2>&1; echo "$name exit $?" >> $log; }
walk $B/recheck/R_batch.log R_batch --dist $B/dist_b_live --out $B/recheck/R_batch --cases c08 --tiers seeker --routes app-month,compat-friends --shots none --port 5339
walk $B/proof/A_dev.log A_dev --dist $B/dist_main_dev --out $B/proof/A_dev --cases c08 --port 5333
walk $B/planted/P_batch.log P_batch --dist $B/dist_b_live --out $B/planted/P_batch --cases c08 --tiers free --routes app-daymaster --shots none --port 5336
walk $B/planted/P_planted.log P_planted --dist $B/dist_planted_live --out $B/planted/P_planted --cases c08 --tiers free --routes app-daymaster --shots none --port 5337
node tools/qa-words-same.mjs compare $B/planted/P_batch $B/planted/P_planted --vars CONDITION.defline > $B/planted/compare.out.txt 2>&1; echo "compare exit $?" >> $B/planted/compare.out.txt
date -u > $B/rest.finished
