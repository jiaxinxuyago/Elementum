#!/bin/bash
# One question, asked inside ONE slot (called as: capture-slot.sh bash run_month.sh): is the first screen of the
# Almanac month page as Seeker (case c08) steady from walk to walk? Six short walks of that one route, one after
# another, --par 1: main's live dist and G1's live dist, three times each. Out: scratchpad/G1/proof/month/<name>.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtG1/Elementum_App || exit 1; mkdir -p $S/G1/proof/month
for i in 1 2 3; do
  for b in main:$S/L0b/dist_main_live g1:$S/G1/dist_g1_live; do
    name=${b%%:*}_$i; dist=${b#*:}
    [ -f $S/G1/proof/month/$name/screens.json ] && continue
    node tools/qa-words-same.mjs capture --dist $dist --out $S/G1/proof/month/$name --cases c08 --tiers seeker --routes app-month --port 5318 --par 1 --shots none --label "the month page as Seeker, walk $i of ${b%%:*}" >> $S/G1/proof/month/$name.log 2>&1
  done
done
# In the same slot, right after (one browser at a time, --par 2): the walk of G1's dev build, so it does not queue
# again behind the long walks of the other batches. The chain (run_walks.sh) then finds "B_dev exit 0" and skips it.
if ! grep -q "^B_dev exit 0" $S/G1/proof/B_dev.log 2>/dev/null; then
  node tools/qa-words-same.mjs capture --dist $S/G1/dist_g1_dev --out $S/G1/proof/B_dev --cases c08 --port 5311 --par 2 --label "B26 G1 (wtG1 on 29903c08, eight commits) dev build VITE_DEVTOOLS=1, c08" >> $S/G1/proof/B_dev.log 2>&1
  echo "B_dev exit $?" >> $S/G1/proof/B_dev.log
fi
