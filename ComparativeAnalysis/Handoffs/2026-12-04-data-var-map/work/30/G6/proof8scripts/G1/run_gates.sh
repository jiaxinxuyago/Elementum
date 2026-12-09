#!/bin/bash
# G1's slow gates on wtG1, one after the other. Each step leaves <scratchpad>/G1/gates/<step>.done with its exit code.
# Resumable: a step with a .done file is skipped (delete the file to run it again).
#   setsid nohup bash <scratchpad>/G1/run_gates.sh > /dev/null 2>&1 &
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
G=$S/G1/gates; mkdir -p $G; cd $S/wtG1/Elementum_App || exit 1
step() { name=$1; shift; [ -f $G/$name.done ] && return; "$@" > $G/$name.log 2>&1; echo $? > $G/$name.done; }
step eslint nice npx eslint .
step npmcheck nice npm run check
step map1 nice node tools/build-data-var-map.mjs
step twins nice node tools/build-template-twins.mjs
step map3 nice node tools/build-data-var-map.mjs
step map4 nice node tools/build-data-var-map.mjs --check
step content nice node tools/build-reading-content.mjs --check
step md nice node tools/sync-md-to-station.mjs --check
step lock nice node tools/datamap/lockBase.mjs --check
step engine nice npm run datamap:engine -- --quick
step npmbuild nice npm run build
git -C $S/wtG1 status --short > $G/status-after.txt
date -u > $G/finished
