#!/bin/bash
# The gates on the stack scratchpad/wtW1, one step after another. Each step leaves <scratchpad>/W1/gates/<step>.done
# with its exit code and <step>.log. Resumable: a step with a .done file is skipped (delete the file to run it again,
# delete the folder to run all again, which is the rule after any new commit on the stack).
#   setsid nohup bash <this file> > /dev/null 2>&1 &
# npm run build runs the size guard itself (package.json postbuild, strict on the stack). The two builds are moved to
# scratchpad/W1/dist_w1_live and dist_w1_dev, and sizes is run again on each there for its log.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
G=$S/W1/gates; mkdir -p $G; cd $S/wtW1/Elementum_App || exit 1
git -C $S/wtW1 rev-parse HEAD > $G/head.txt
step() { name=$1; shift; [ -f $G/$name.done ] && return; "$@" > $G/$name.log 2>&1; echo $? > $G/$name.done; }
step eslint nice npx eslint .
step npmcheck nice npm run check
git -C $S/wtW1 status --short > $G/status-after-check.txt
step map1 nice node tools/build-data-var-map.mjs
step twins nice node tools/build-template-twins.mjs
step map3 nice node tools/build-data-var-map.mjs
step map4 nice node tools/build-data-var-map.mjs --check
step content nice node tools/build-reading-content.mjs --check
step md nice node tools/sync-md-to-station.mjs --check
step lock nice node tools/datamap/lockBase.mjs --check
step engine nice npm run datamap:engine -- --quick
step pushcopy nice node tools/build-push-copy.mjs --check
step npmbuild nice npm run build
if [ ! -f $G/distcopy.done ]; then rm -rf $S/W1/dist_w1_live; cp -r dist $S/W1/dist_w1_live && rm -rf dist; echo $? > $G/distcopy.done; fi
step sizes nice node tools/qa-words-same.mjs sizes $S/W1/dist_w1_live
step npmbuilddev nice env VITE_DEVTOOLS=1 npm run build
if [ ! -f $G/distcopydev.done ]; then rm -rf $S/W1/dist_w1_dev; cp -r dist $S/W1/dist_w1_dev && rm -rf dist; echo $? > $G/distcopydev.done; fi
step sizesdev nice node tools/qa-words-same.mjs sizes $S/W1/dist_w1_dev
git -C $S/wtW1 status --short > $G/status-after.txt
date -u > $G/finished
