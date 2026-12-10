#!/bin/bash
# The gate walk of wave 1, main's side (the director, 9 December). Tool: wt23cap (part 6, sha1 2ea77e41, capture logic 6).
# $1 = live or dev. Resumable: run again, finished jobs are read back by their record. Ended when gate/A_$1.log ends with "A_$1 exit N".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
b=$1; port=5401; [ "$b" = dev ] && port=5402
cd $S/wt23cap/Elementum_App || exit 1
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/dist_m2_$b --out $S/W1/gate/A_$b --cases c08 --par 2 --port $port --label "gate A: main (dist_m2_$b, byte for byte origin/main) $b build, c08 three tiers" >> $S/W1/gate/A_$b.log 2>&1
echo "A_$b exit $?" >> $S/W1/gate/A_$b.log
