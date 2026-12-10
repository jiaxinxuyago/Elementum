#!/bin/bash
# B29: the template tool keeps a word typed in a not_due slot and in an empty slot, counts the first as not due
# (00_AXES.md section 10), and --check stays green. Restores the template after.  bash typed-words.sh <worktree>
set -e
cd "$1"; T=Reading/Database/templates/by_axis/json/00_NEW_AXES/1_TO_WRITE/JIAZI/tpl_year.tease.template.json; cp $T /tmp/tease.b29.bak
sed -i 's|{"slot":"甲子 · advisor","member":"甲子","state":"not_due","value":""|{"slot":"甲子 · advisor","member":"甲子","state":"not_due","value":"A test line typed ahead"|; s|{"slot":"戊申 · advisor","member":"戊申","state":"empty","value":""|{"slot":"戊申 · advisor","member":"戊申","state":"empty","value":"A test line for the sign due"|' $T
cd Elementum_App; node tools/build-data-var-map.mjs --check >/dev/null 2>&1 && echo "check with typed words: 0"
node tools/build-data-var-map.mjs >/dev/null 2>&1; grep -o '"value":"A test[^"]*"' ../$T; grep "^Filled:" ../Reading/Database/templates/by_axis/json/00_AXES.md
node tools/build-data-var-map.mjs --check >/dev/null 2>&1 && echo "check after the run: 0"
cp /tmp/tease.b29.bak ../$T; node tools/build-data-var-map.mjs >/dev/null 2>&1; echo restored
