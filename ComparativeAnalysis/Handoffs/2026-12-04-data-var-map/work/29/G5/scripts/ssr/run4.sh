#!/bin/bash
# run4.sh <tag> [cases]: the static renders of base (wtG5base) and head (wtG5), live and dev, then the compares.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; T=$1; C=$2; O=$S/G5/ssr/$T; mkdir -p $O
for tree in base head; do
  W=$S/wtG5; [ $tree = base ] && W=$S/wtG5base
  ( cd $W/Elementum_App && NODE_ENV=production node $S/G5/ssr/render.mjs . live $O/${tree}_live.jsonl $C && NODE_ENV=development VITE_DEVTOOLS=1 node $S/G5/ssr/render.mjs . dev $O/${tree}_dev.jsonl $C ) || exit 1
done
for d in live dev; do echo "== $d"; node $S/G5/ssr/cmp.mjs $O/base_$d.jsonl $O/head_$d.jsonl | tail -40; done
