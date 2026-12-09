#!/bin/bash
# G2: the batch walks against L0's walks of main, with L0's second walk as the control. Writes the reports into the notes folder.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
P=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G2
VARS=$(node -e 'import(process.argv[1]).then((m) => console.log([...m.ALL, "code.MergedViews.pillOf"].join(",")))' $S/G2/vars.mjs)
cd $S/wtG2/Elementum_App
for b in live dev; do
  [ -f $S/G2/proof/B_$b/screens.json ] && [ -f $S/L0b/proof/main_$b/screens.json ] || { echo "$b: a walk is not whole yet"; continue; }
  ctl=""; [ -f $S/L0b/proof/l0_$b/screens.json ] && ctl="--control $S/L0b/proof/l0_$b"
  node tools/qa-words-same.mjs compare $S/L0b/proof/main_$b $S/G2/proof/B_$b $ctl --vars "$VARS" > $P/logs/screens-$b.out.txt 2>&1; echo "compare exit $?" >> $P/logs/screens-$b.out.txt
  echo "$b: $(tail -1 $P/logs/screens-$b.out.txt)${ctl:+ (with the control)}"
done
