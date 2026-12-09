#!/bin/bash
# gates.sh <worktree> <out dir>: the gates of the rules on the head, one after another, and both builds kept with the sha1 of each tree.
W=$1; O=$2; mkdir -p $O; cd $W/Elementum_App || exit 1
D=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/29/G4/scripts
echo "head $(git rev-parse --short HEAD) $(date -u)"
bash $D/mapsteps.sh $W; echo "mapsteps exit $?"
npx eslint . > $O/eslint.txt 2>&1; echo "eslint exit $?: $(tail -2 $O/eslint.txt | tr '\n' ' ')"
npm run check > $O/check.txt 2>&1; echo "npm run check exit $?"; echo "tree after check: $(git status --short | wc -l) files changed"
rm -rf dist; npm run build > $O/build-live.txt 2>&1; echo "build live exit $?"; grep -E "start-up|cold open|app core|✓|✗|warn" $O/build-live.txt | tail -12
rm -rf $O/dist_g4_live; cp -r dist $O/dist_g4_live
echo "live markers: DevBar $(grep -rl 'DevBar' dist | wc -l), data-devbar $(grep -rl 'data-devbar' dist | wc -l), dataVarMap $(grep -rl 'dataVarMap' dist | wc -l) files"
echo "dist_g4_live: $(find $O/dist_g4_live -type f | wc -l) files, sha1 $(cd $O/dist_g4_live && find . -type f | sort | xargs sha1sum | sha1sum | cut -c1-40)"
rm -rf dist; VITE_DEVTOOLS=1 npm run build > $O/build-dev.txt 2>&1; echo "build dev exit $?"; grep -E "start-up|cold open|app core|✓|✗|warn" $O/build-dev.txt | tail -12
rm -rf $O/dist_g4_dev; cp -r dist $O/dist_g4_dev
echo "dist_g4_dev: $(find $O/dist_g4_dev -type f | wc -l) files, sha1 $(cd $O/dist_g4_dev && find . -type f | sort | xargs sha1sum | sha1sum | cut -c1-40)"
rm -rf dist; echo "tree after builds: $(git status --short | wc -l) files changed"; date -u
