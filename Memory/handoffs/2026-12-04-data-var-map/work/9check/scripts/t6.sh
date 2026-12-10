#!/bin/bash
# usage: t6.sh  -- helper functions for the ownership tests, run inside wtK/Elementum_App
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtK/Elementum_App
T=../Reading/Database/templates/by_axis/json; D=../Reading/Database/datamap
reset(){ git -C $S/wtK checkout -q -- . ; git -C $S/wtK clean -fdq; }
run(){ node tools/build-data-var-map.mjs > $S/k9/run.out 2>&1; echo "  map exit $?: $(grep -v '^✓ data\|documents:' $S/k9/run.out | tr '\n' ' ' | cut -c1-600)"; }
twins(){ node tools/build-template-twins.mjs > $S/k9/tw.out 2>&1; echo "  twins exit $?: $(grep -i 'value\|!\|took away\|✗' $S/k9/tw.out | tr '\n' ' ' | cut -c1-500)"; }
chk(){ node tools/build-data-var-map.mjs --check > $S/k9/chk.out 2>&1; echo "  check exit $?: $(grep -v '^✓ data\|files that repeat\|generated files agree' $S/k9/chk.out | tr '\n' ' ' | cut -c1-900)"; }
where(){ grep -rl "$1" $T ../Reading/Database/templates --include=*.json --include=*.md 2>/dev/null | sort -u | sed "s|.*/templates/||" | tr '\n' ' '; echo; grep -rho "{[^{}]*$1[^{}]*}" $T --include=*.template.json | cut -c1-300; }
