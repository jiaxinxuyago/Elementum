#!/bin/bash
# Checker gates on wtM2chk (b3de6e95), then main builds in wtM2chkmain. Resume: run again.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; G=$S/M2chk/gates; A=$S/wtM2chk/Elementum_App; mkdir -p $G; rm -f $G/finished
cd $A || exit 1
echo "head $(git rev-parse --short HEAD) $(date -u)" > $G/gates.txt
npx eslint . > $G/eslint.log 2>&1; echo "eslint exit $? : $(tail -2 $G/eslint.log | tr '\n' ' ')" >> $G/gates.txt
node tools/build-data-var-map.mjs > $G/map1.log 2>&1; echo "map step 1 exit $? : $(grep -o 'wrote [0-9]*' $G/map1.log)" >> $G/gates.txt
echo "warn lines in map step 1: $(grep -ci warn $G/map1.log)" >> $G/gates.txt
node tools/build-template-twins.mjs > $G/twin.log 2>&1; echo "twin tool exit $? : $(tail -1 $G/twin.log)" >> $G/gates.txt
node tools/build-data-var-map.mjs > $G/map3.log 2>&1; echo "map step 3 exit $? : $(grep -o 'wrote [0-9]*' $G/map3.log)" >> $G/gates.txt
node tools/build-data-var-map.mjs --check > $G/map4.log 2>&1; echo "map --check exit $?" >> $G/gates.txt
echo "tree after map steps: $(git status --short | wc -l) changed files" >> $G/gates.txt
node tools/build-reading-content.mjs --check > $G/content.log 2>&1; echo "content check exit $?" >> $G/gates.txt
node tools/sync-md-to-station.mjs --check > $G/md.log 2>&1; echo "md check exit $?" >> $G/gates.txt
node tools/datamap/lockBase.mjs --check > $G/lock.log 2>&1; echo "lock check exit $? : $(tail -1 $G/lock.log)" >> $G/gates.txt
npm run check > $G/npmcheck.log 2>&1; echo "npm run check exit $?" >> $G/gates.txt
echo "tree after the checks: $(git status --short | wc -l) changed files" >> $G/gates.txt
rm -rf dist; npm run build > $G/build_live.log 2>&1; echo "npm run build (live) exit $?" >> $G/gates.txt
rm -rf $S/M2chk/dist_live; mv dist $S/M2chk/dist_live
echo "live dist: $(find $S/M2chk/dist_live -type f | wc -l) files, tree sha1 $(cd $S/M2chk/dist_live && find . -type f -print0 | sort -z | xargs -0 sha1sum | sha1sum | cut -c1-40)" >> $G/gates.txt
echo "DevBar, data-devbar, dataVarMap in the live dist: $(grep -rl 'DevBar\|data-devbar\|dataVarMap' $S/M2chk/dist_live | wc -l) files" >> $G/gates.txt
VITE_DEVTOOLS=1 npm run build > $G/build_dev.log 2>&1; echo "dev build exit $?" >> $G/gates.txt
rm -rf $S/M2chk/dist_dev; mv dist $S/M2chk/dist_dev
echo "dev dist: $(find $S/M2chk/dist_dev -type f | wc -l) files, tree sha1 $(cd $S/M2chk/dist_dev && find . -type f -print0 | sort -z | xargs -0 sha1sum | sha1sum | cut -c1-40)" >> $G/gates.txt
echo "tree after the builds: $(git status --short | wc -l) changed files" >> $G/gates.txt
B=$S/wtM2chkmain/Elementum_App; cd $B || exit 1
rm -rf dist; npm run build > $G/main_build_live.log 2>&1; echo "main live build exit $?" >> $G/gates.txt; rm -rf $S/M2chk/dist_main_live; mv dist $S/M2chk/dist_main_live
VITE_DEVTOOLS=1 npm run build > $G/main_build_dev.log 2>&1; echo "main dev build exit $?" >> $G/gates.txt; rm -rf $S/M2chk/dist_main_dev; mv dist $S/M2chk/dist_main_dev
df -h / | tail -1 >> $G/gates.txt
date -u >> $G/gates.txt; echo done > $G/finished
