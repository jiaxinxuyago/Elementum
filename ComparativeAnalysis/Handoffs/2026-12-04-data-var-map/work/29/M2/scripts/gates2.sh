#!/bin/bash
# M2 gates, second run after the mends (builds in dist_m2w2_*), one after another. Logs in scratchpad/M2/gates/. Resume: run it again.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; G=$S/M2/gates2; A=$S/wtM2/Elementum_App; mkdir -p $G; rm -f $G/finished
cd $A || exit 1
echo "head $(git rev-parse --short HEAD) $(date -u)" > $G/gates.txt
npx eslint . > $G/eslint.log 2>&1; echo "eslint exit $? : $(tail -2 $G/eslint.log | tr '\n' ' ')" >> $G/gates.txt
node tools/build-data-var-map.mjs > $G/map1.log 2>&1; echo "map step 1 exit $? : $(grep -o 'wrote [0-9]*' $G/map1.log)" >> $G/gates.txt
echo "recount warnings in map step 1: $(grep -ci warn $G/map1.log)" >> $G/gates.txt
node tools/build-template-twins.mjs > $G/twin.log 2>&1; echo "twin tool exit $?" >> $G/gates.txt
node tools/build-data-var-map.mjs > $G/map3.log 2>&1; echo "map step 3 exit $? : $(grep -o 'wrote [0-9]*' $G/map3.log)" >> $G/gates.txt
node tools/build-data-var-map.mjs --check > $G/map4.log 2>&1; echo "map --check exit $?" >> $G/gates.txt
node tools/build-reading-content.mjs --check > $G/content.log 2>&1; echo "content check exit $?" >> $G/gates.txt
node tools/sync-md-to-station.mjs --check > $G/md.log 2>&1; echo "md check exit $?" >> $G/gates.txt
node tools/datamap/lockBase.mjs --check > $G/lock.log 2>&1; echo "lock check exit $? : $(tail -1 $G/lock.log)" >> $G/gates.txt
npm run check > $G/npmcheck.log 2>&1; echo "npm run check exit $?" >> $G/gates.txt
echo "tree after the checks: $(git status --short | wc -l) changed files" >> $G/gates.txt
npm run datamap:engine -- --quick > $G/engine.log 2>&1; echo "datamap:engine --quick exit $?" >> $G/gates.txt
node tools/build-push-copy.mjs --check > $G/push.log 2>&1; echo "build-push-copy --check exit $?, almanacCopy.js sha1 $(sha1sum < workers/push/almanacCopy.js | cut -c1-40), base $(sha1sum < $S/wtM2base/Elementum_App/workers/push/almanacCopy.js | cut -c1-40)" >> $G/gates.txt
rm -rf dist; npm run build > $G/build_live.log 2>&1; echo "npm run build (live) exit $?" >> $G/gates.txt
rm -rf $S/M2/dist_m2w2_live; mv dist $S/M2/dist_m2w2_live
echo "live dist: $(find $S/M2/dist_m2w2_live -type f | wc -l) files, tree sha1 $(cd $S/M2/dist_m2w2_live && find . -type f -print0 | sort -z | xargs -0 sha1sum | sha1sum | cut -c1-40)" >> $G/gates.txt
echo "DevBar, data-devbar, dataVarMap in the live dist: $(grep -rl 'DevBar\|data-devbar\|dataVarMap' $S/M2/dist_m2w2_live | wc -l) files" >> $G/gates.txt
VITE_DEVTOOLS=1 npm run build > $G/build_dev.log 2>&1; echo "VITE_DEVTOOLS=1 npm run build exit $?" >> $G/gates.txt
rm -rf $S/M2/dist_m2w2_dev; mv dist $S/M2/dist_m2w2_dev
echo "dev dist: $(find $S/M2/dist_m2w2_dev -type f | wc -l) files, tree sha1 $(cd $S/M2/dist_m2w2_dev && find . -type f -print0 | sort -z | xargs -0 sha1sum | sha1sum | cut -c1-40)" >> $G/gates.txt
echo "tree after the builds: $(git status --short | wc -l) changed files" >> $G/gates.txt
date -u >> $G/gates.txt; echo done > $G/finished
