#!/bin/bash
# the gates on the frozen L0 (wt23b: six parts on origin/main) and main's own builds (wt23m at origin/main) for the dist compare.
# No browser in it. Resumable by done-files (remove scratchpad/L0b/f_*.done to run all again). Ends with f_gates.finished.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; B=$S/L0b
step() { n=$1; shift; [ -f $B/f_$n.done ] && return; ( "$@" ) > $B/f_$n.log 2>&1; echo "exit $?" > $B/f_$n.done; }
cd $S/wt23b/Elementum_App
step map1 node tools/build-data-var-map.mjs
step twins node tools/build-template-twins.mjs
step map2 node tools/build-data-var-map.mjs
step mapcheck node tools/build-data-var-map.mjs --check
step content node tools/build-reading-content.mjs
step contentcheck node tools/build-reading-content.mjs --check
step mdcheck node tools/sync-md-to-station.mjs --check
git status --short > $B/f_gitstatus_after_tools.txt
step eslint npx eslint .
step build_live npx vite build --outDir $B/dist_f_live --emptyOutDir
step build_dev env VITE_DEVTOOLS=1 npx vite build --outDir $B/dist_f_dev --emptyOutDir
cd $S/wt23m/Elementum_App
step main_live npx vite build --outDir $B/dist_m2_live --emptyOutDir
step main_dev env VITE_DEVTOOLS=1 npx vite build --outDir $B/dist_m2_dev --emptyOutDir
cd $S/wt23b/Elementum_App
step npmcheck npm run check
step npmbuild npm run build
git status --short > $B/f_gitstatus.txt
echo done > $B/f_gates.finished
