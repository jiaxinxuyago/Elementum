#!/bin/bash
# G6 proofs on the head, no browser, one after another: G5's render (27 cases x 3 tiers x states, live and dev) base
# b3de6e95 (scratchpad/G6/wtBase) against the head (scratchpad/wtG6), proof 7 (the live words test), proof 8 (the withheld
# part run, G6's copy of proof3-on.sh). Out: scratchpad/G6/vp and work/30/G6/logs. RESUME: run it again (each step whole).
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map
O=$S/G6/vp; L=$W/work/30/G6/logs; G5=$W/work/30/G6/proof8scripts/G5ssr; H=$S/wtG6; B=$S/G6/wtBase; mkdir -p $O $L; rm -f $O/finished
V=$L/values.out.txt; echo "head $(git -C $H rev-parse --short HEAD) base $(git -C $B rev-parse --short HEAD) $(date -u)" > $V
for d in live dev; do
  if [ $d = live ]; then E="NODE_ENV=production"; else E="NODE_ENV=development VITE_DEVTOOLS=1"; fi
  for t in base head; do T=$H; [ $t = base ] && T=$B
    ( cd $T/Elementum_App && env $E node $G5/render.mjs . $d $O/r.$t.$d.jsonl > $O/r.$t.$d.out 2> $O/r.$t.$d.err ); echo "render $t $d exit $?" >> $V
  done
  echo "== G5 render $d" >> $V; node $G5/cmp.mjs $O/r.base.$d.jsonl $O/r.head.$d.jsonl 2>&1 | tail -40 >> $V; echo "exit ${PIPESTATUS[0]}" >> $V
done
node $W/work/28/W1/scripts/live-words-in-main.mjs --tree $H/Elementum_App --dist $S/G6/dist_g6_live --main $S/L0b/dist_m2_live --explained $W/work/29/M2/scripts/live-words-explained-m2.json > $L/proof7.out.txt 2>&1; echo "proof 7 exit $?" >> $L/proof7.out.txt
bash $W/work/30/G6/scripts/proof8-g6.sh $H $L/proof8 $S/G6/proof3 > $L/proof8.run.txt 2>&1; echo "proof 8 run exit $?" >> $L/proof8.run.txt
date -u >> $V; echo done > $O/finished
