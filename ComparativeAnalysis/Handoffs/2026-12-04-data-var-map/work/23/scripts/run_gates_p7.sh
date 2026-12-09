#!/bin/bash
# the gates on part 7 (scratchpad/wtP7: the stack of wave 1 at 8cb8ac27, then one commit, tool only). No browser. One build at a time.
# Resumable by done-files scratchpad/L0b/g7_*.done. Ends with g7.finished.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; B=$S/L0b
step() { n=$1; shift; [ -f $B/g7_$n.done ] && return; ( "$@" ) > $B/g7_$n.log 2>&1; echo "exit $?" > $B/g7_$n.done; }
cd $S/wtP7/Elementum_App
step map1 node tools/build-data-var-map.mjs
step twins node tools/build-template-twins.mjs
step map2 node tools/build-data-var-map.mjs
step mapcheck node tools/build-data-var-map.mjs --check
step contentcheck node tools/build-reading-content.mjs --check
step mdcheck node tools/sync-md-to-station.mjs --check
git status --short > $B/g7_gitstatus_after_tools.txt
step eslint npx eslint .
step npmcheck npm run check
step build_live npx vite build --outDir $B/dist_p7_live --emptyOutDir
step sizes_live node tools/qa-words-same.mjs sizes $B/dist_p7_live
step build_dev env VITE_DEVTOOLS=1 npx vite build --outDir $B/dist_p7_dev --emptyOutDir
step sizes_dev node tools/qa-words-same.mjs sizes $B/dist_p7_dev
step npmbuild npm run build
git status --short > $B/g7_gitstatus.txt
echo done > $B/g7.finished
