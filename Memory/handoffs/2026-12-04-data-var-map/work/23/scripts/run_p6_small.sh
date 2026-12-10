#!/bin/bash
# part 6: one small capture of each build with the new tool (from wt23b), through the slot wrapper, one after the other:
# c08 as Free, the routes app-today and compat-friends, and the three scripted starts. Resumable: run it again.
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_p6_small.sh > /dev/null 2>&1 &
# Ended when scratchpad/L0b/p6/SMALL.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wt23b/Elementum_App || exit 1
R=app-today,compat-friends,compat-reveal,dm-change-note,upgrade-welcome
for b in dev live; do
  bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/dist_f_$b --out $S/L0b/p6/small_$b --cases c08 --tiers free --routes $R --port 53${#b}1 --par 1 --label "part 6 small walk, $b build" > $S/L0b/p6/small_$b.log 2>&1; echo "small_$b exit $?" >> $S/L0b/p6/small_$b.log
done
date -u > $S/L0b/p6/SMALL.done
