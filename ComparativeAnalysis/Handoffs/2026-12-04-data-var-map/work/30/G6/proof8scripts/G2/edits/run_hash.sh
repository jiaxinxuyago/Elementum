#!/bin/bash
# G2 wide values proof: 600 invented births, plain and all-unwritten, main and the batch. Rerun to redo (a few minutes).
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
P=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G2
cd $S
for mode in "" "--unwritten"; do
  tag=${mode:+-unwritten}
  nice node $P/scripts/dump-hash.mjs wtG2m/Elementum_App G2/hash600-main$tag.json --cases 600 $mode
  nice node $P/scripts/dump-hash.mjs wtG2/Elementum_App G2/hash600-b$tag.json --cases 600 $mode
  node $P/scripts/compare-hash.mjs G2/hash600-main$tag.json G2/hash600-b$tag.json
done > $P/logs/values-wide.out.txt 2>&1
echo "exit $?" >> $P/logs/values-wide.out.txt
