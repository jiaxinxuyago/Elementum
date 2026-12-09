#!/bin/bash
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
L=$S/chkL0/logs
cd $S/chkL0/l0/Elementum_App
VITE_DEVTOOLS=1 npm run build > $L/l0-dev-build.log 2>&1; echo "rc=$?" >> $L/l0-dev-build.log; rm -rf $S/chkL0/dist-l0-dev; cp -r dist $S/chkL0/dist-l0-dev
cd $S/chkL0/main/Elementum_App
VITE_DEVTOOLS=1 npm run build > $L/main-dev-build.log 2>&1; echo "rc=$?" >> $L/main-dev-build.log; rm -rf $S/chkL0/dist-main-dev; cp -r dist $S/chkL0/dist-main-dev
echo done > $L/dev-builds.done
cd $S/chkL0/l0/Elementum_App
npx eslint . > $L/eslint.log 2>&1; echo "rc=$?" >> $L/eslint.log
node tools/build-data-var-map.mjs > $L/map1.log 2>&1; echo "rc=$?" >> $L/map1.log
node tools/build-template-twins.mjs > $L/twins.log 2>&1; echo "rc=$?" >> $L/twins.log
node tools/build-data-var-map.mjs > $L/map3.log 2>&1; echo "rc=$?" >> $L/map3.log
node tools/build-data-var-map.mjs --check > $L/mapcheck.log 2>&1; echo "rc=$?" >> $L/mapcheck.log
node tools/build-reading-content.mjs --check > $L/content-check.log 2>&1; echo "rc=$?" >> $L/content-check.log
node tools/sync-md-to-station.mjs --check > $L/md-check.log 2>&1; echo "rc=$?" >> $L/md-check.log
git -C $S/chkL0/l0 status --short > $L/status-after-map.log 2>&1
npm run check > $L/npm-check.log 2>&1; echo "rc=$?" >> $L/npm-check.log
git -C $S/chkL0/l0 status --short > $L/status-after-check.log 2>&1
echo done > $L/gates.done
