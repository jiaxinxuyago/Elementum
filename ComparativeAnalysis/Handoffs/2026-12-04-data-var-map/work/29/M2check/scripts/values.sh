#!/bin/bash
# values.sh: the batches' own value proofs on the merged head (scratchpad/wtM2) against origin/main (scratchpad/wtM2base),
# one after another, as each SUMMARY says: G4 e2values.mjs (400 charts), G4 jsxproof.mjs (313 states, live and dev),
# G5 render.mjs (27 cases x 3 tiers x states, live and dev). Out: scratchpad/M2/vp, summary in work/29/M2/logs/values.out.txt.
# RESUME: run it again (each step is done again whole).
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map
O=$S/M2chk/vp; L=$S/M2chk/values.out.txt; G4=$W/work/29/G4/scripts; G5=$W/work/29/G5/scripts/ssr
H=${H:-$S/wtM2chk}; B=$S/wtM2chkmain; mkdir -p $O
echo "values.sh head $(git -C $H rev-parse --short HEAD) base $(git -C $B rev-parse --short HEAD) $(date -u)" > $L
node $G4/e2values.mjs $B $O/e2.base.json 2> $O/e2.base.err && node $G4/e2values.mjs $H $O/e2.head.json 2> $O/e2.head.err
echo "== G4 e2values (400 charts)" >> $L; node $G4/e2values.mjs --compare $O/e2.base.json $O/e2.head.json >> $L 2>&1; echo "exit $?" >> $L
for d in live dev; do
  if [ $d = live ]; then E="NODE_ENV=production"; else E="NODE_ENV=development VITE_DEVTOOLS=1"; fi
  for t in base head; do T=$H; [ $t = base ] && T=$B
    env $E node $G4/jsxproof.mjs $T/Elementum_App $d $O/jsx.$t.$d.json > $O/jsx.$t.$d.out 2> $O/jsx.$t.$d.err; echo "jsxproof $t $d exit $?" >> $L
  done
  echo "== G4 jsxproof $d" >> $L; node $G4/jsxproof.mjs --compare $O/jsx.base.$d.json $O/jsx.head.$d.json >> $L 2>&1; echo "exit $?" >> $L
done
for d in live dev; do
  if [ $d = live ]; then E="NODE_ENV=production"; else E="NODE_ENV=development VITE_DEVTOOLS=1"; fi
  for t in base head; do T=$H; [ $t = base ] && T=$B
    ( cd $T/Elementum_App && env $E node $G5/render.mjs . $d $O/r.$t.$d.jsonl > $O/r.$t.$d.out 2> $O/r.$t.$d.err ); echo "render $t $d exit $?" >> $L
  done
  echo "== G5 render $d" >> $L; node $G5/cmp.mjs $O/r.base.$d.jsonl $O/r.head.$d.jsonl 2>&1 | tail -40 >> $L; echo "exit ${PIPESTATUS[0]}" >> $L
done
date -u >> $L; echo done > $O/finished
