#!/bin/bash
# --check before any run, on one case: what the person is told first. Usage: checkfirst.sh <case>
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; K=$S/r4/wt
bash -c "$(grep '^reset()' $S/r4/case.sh); reset"
F=$(node $S/r4/mut.mjs $K $1) || exit 1
echo "=== --check first, case $1 ($F)"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs --check 2>&1; echo "EXIT $?") | grep -v "^✓ data\|^✗ data\|files that repeat" | cut -c1-500
bash -c "K=$K; G=$S/wtG; $(grep '^reset()' $S/r4/case.sh); reset"
