#!/bin/bash
# the second check: builds one at a time, then the gates on c5ebc96f
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
C=$S/chkL0; L=$C/logs2
b() { (cd $C/$1/Elementum_App && env $3 npm run build > $L/$2-build.log 2>&1; echo "rc=$?" >> $L/$2-build.log; rm -rf $C/d2-$2; cp -r dist $C/d2-$2); }
b l0b l0-live ""; b main2 main-live ""
echo done > $L/live.done
b l0b l0-dev "VITE_DEVTOOLS=1"; b main2 main-dev "VITE_DEVTOOLS=1"
echo done > $L/dev.done
cd $C/l0b/Elementum_App
npx eslint . > $L/eslint.log 2>&1; echo "rc=$?" >> $L/eslint.log
node tools/build-data-var-map.mjs > $L/map1.log 2>&1; echo "rc=$?" >> $L/map1.log
node tools/build-template-twins.mjs > $L/twins.log 2>&1; echo "rc=$?" >> $L/twins.log
node tools/build-data-var-map.mjs > $L/map3.log 2>&1; echo "rc=$?" >> $L/map3.log
node tools/build-data-var-map.mjs --check > $L/mapcheck.log 2>&1; echo "rc=$?" >> $L/mapcheck.log
node tools/build-reading-content.mjs --check > $L/content-check.log 2>&1; echo "rc=$?" >> $L/content-check.log
node tools/sync-md-to-station.mjs --check > $L/md-check.log 2>&1; echo "rc=$?" >> $L/md-check.log
git -C $C/l0b status --short > $L/status-after-map.log 2>&1
npm run check > $L/npm-check.log 2>&1; echo "rc=$?" >> $L/npm-check.log
git -C $C/l0b status --short > $L/status-after-check.log 2>&1
echo done > $L/gates.done
