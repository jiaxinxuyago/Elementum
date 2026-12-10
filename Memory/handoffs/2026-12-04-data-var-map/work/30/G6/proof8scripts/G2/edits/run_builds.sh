#!/bin/bash
# G2 builds, each skipped when its done-file exists: main (wtG2m, 29903c08) and the batch (wtG2), live and dev.
#   setsid nohup bash scratchpad/G2/run_builds.sh [main|batch|all] > /dev/null 2>&1 &
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
B=$S/G2
step() { n=$1; shift; [ -f $B/$n.done ] && return; ( "$@" ) > $B/$n.log 2>&1; echo "exit $?" > $B/$n.done; }
W=${1:-all}
if [ $W = main ] || [ $W = all ]; then
cd $S/wtG2m/Elementum_App
step build_main_live nice npx vite build --outDir $B/dist_main_live --emptyOutDir
step build_main_dev env VITE_DEVTOOLS=1 nice npx vite build --outDir $B/dist_main_dev --emptyOutDir
fi
if [ $W = batch ] || [ $W = all ]; then
cd $S/wtG2/Elementum_App
step build_b_live nice npx vite build --outDir $B/dist_b_live --emptyOutDir
step build_b_dev env VITE_DEVTOOLS=1 nice npx vite build --outDir $B/dist_b_dev --emptyOutDir
fi
