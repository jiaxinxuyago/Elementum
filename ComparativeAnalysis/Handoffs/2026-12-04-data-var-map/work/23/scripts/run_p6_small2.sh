#!/bin/bash
# part 6, second small walk through the slot: (1) the first small dev capture asked again, to show its job read back,
# (2) c08 as Free on app-reading of the dev build: the cap and the taps never made. Resumable.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wt23b/Elementum_App || exit 1
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/dist_f_dev --out $S/L0b/p6/small_dev --cases c08 --tiers free --routes app-today,compat-friends,compat-reveal,dm-change-note,upgrade-welcome --port 5331 --par 1 --label "part 6 small walk, dev build" > $S/L0b/p6/small_dev_again.log 2>&1; echo "again exit $?" >> $S/L0b/p6/small_dev_again.log
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/dist_f_dev --out $S/L0b/p6/reading_dev --cases c08 --tiers free --routes app-reading --port 5332 --par 1 --label "part 6, app-reading, dev build" > $S/L0b/p6/reading_dev.log 2>&1; echo "reading_dev exit $?" >> $S/L0b/p6/reading_dev.log
date -u > $S/L0b/p6/SMALL2.done
