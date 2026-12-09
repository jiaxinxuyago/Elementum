#!/bin/bash
# the live design of the head with the dev only part withheld, against main's normal live renders (from values.sh). Resume: run again.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map; O=$S/M2chk/vp; L=$S/M2chk/withheld.out.txt; H=$S/wtM2chk/Elementum_App
echo "withheld.sh $(date -u)" > $L
( cd $H && NODEV=1 NODE_ENV=production node $S/M2chk/ssr/render-nodev.mjs . live $O/r.head.live.nodev.jsonl > $O/r.nodev.out 2> $O/r.nodev.err ); echo "render nodev exit $?: $(tail -1 $O/r.nodev.out)" >> $L
echo "== G5 render live, head with the dev part withheld, against main" >> $L; node $S/M2chk/ssr/cmp.mjs $O/r.base.live.jsonl $O/r.head.live.nodev.jsonl 2>&1 | tail -30 >> $L
WITHHELD=1 NODE_ENV=production node $W/work/29/G4/scripts/jsxproof.mjs $H live $O/jsx.head.live.nodev.json > $O/jsx.nodev.out 2> $O/jsx.nodev.err; echo "jsxproof nodev exit $?" >> $L
echo "== G4 jsxproof live, head withheld, against main" >> $L; node $W/work/29/G4/scripts/jsxproof.mjs --compare $O/jsx.base.live.json $O/jsx.head.live.nodev.json >> $L 2>&1; echo "exit $?" >> $L
echo "== proof 7 against my build of origin/main" >> $L; node $W/work/28/W1/scripts/live-words-in-main.mjs --tree $H --dist $S/M2chk/dist_live --main $S/M2chk/dist_main_live --explained $W/work/29/M2/scripts/live-words-explained-m2.json > $S/M2chk/proof7.out.txt 2>&1; echo "proof 7 exit $?" >> $L
date -u >> $L
