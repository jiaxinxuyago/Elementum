#!/bin/bash
# The compares of G1's walks, once scratchpad/G1/proof/walks.finished exists. Writes work/28/G1/compare-*.out.txt.
# No browser is started. Free and Seeker are held against main with the control. The Advisor tier is in the same runs.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
N=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G1
P=$S/G1/proof; cd $S/wtG1/Elementum_App || exit 1
VARS=$(node -e "console.log(JSON.parse(require('fs').readFileSync('$N/scripts/ids.json','utf8')).join(','))")
for b in live dev; do
  node tools/qa-words-same.mjs compare $P/A_$b $P/B_$b --control $P/C_$b --vars "$VARS" > $N/compare-$b.out.txt 2>&1; echo "compare $b exit $?" >> $N/compare-$b.out.txt
  sed -i "s#$S/##g" $N/compare-$b.out.txt
done
node tools/qa-words-same.mjs compare $P/ref_reveal $P/planted_reveal > $N/compare-planted.out.txt 2>&1; echo "compare planted exit $? (1 is the pass: the break is named)" >> $N/compare-planted.out.txt
sed -i "s#$S/##g" $N/compare-planted.out.txt
tail -n 4 $N/compare-live.out.txt $N/compare-dev.out.txt $N/compare-planted.out.txt
