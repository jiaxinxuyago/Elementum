#!/bin/bash
# The gates on the head 37779ec7, run in the checker's own checkout.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
C=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/W1check
A=$S/chkW1/p7/Elementum_App
O=$C/out2/gates
mkdir -p $O
cd $A
G=$O/gates.txt
: > $G
say(){ echo "$@" | tee -a $G; }
say "head $(git rev-parse HEAD) $(date -u +%H:%M:%S)"
npx eslint . > $O/eslint.log 2>&1; say "eslint exit $? : $(tail -4 $O/eslint.log | tr '\n' ' ')"
npm run check > $O/check.log 2>&1; say "npm run check exit $? $(date -u +%H:%M:%S)"
say "status after check: $(git status --short | wc -l) lines"
node tools/build-data-var-map.mjs > $O/map1.log 2>&1; say "map step 1 exit $? : $(tail -2 $O/map1.log | tr '\n' ' ')"
node tools/build-template-twins.mjs > $O/twin.log 2>&1; say "twin exit $? : $(tail -2 $O/twin.log | tr '\n' ' ')"
node tools/build-data-var-map.mjs > $O/map3.log 2>&1; say "map step 3 exit $? : $(tail -2 $O/map3.log | tr '\n' ' ')"
node tools/build-data-var-map.mjs --check > $O/map4.log 2>&1; say "map --check exit $? : $(tail -2 $O/map4.log | tr '\n' ' ')"
node tools/build-reading-content.mjs --check > $O/content.log 2>&1; say "content --check exit $? : $(tail -2 $O/content.log | tr '\n' ' ')"
node tools/sync-md-to-station.mjs --check > $O/md.log 2>&1; say "md --check exit $? : $(tail -2 $O/md.log | tr '\n' ' ')"
node tools/datamap/lockBase.mjs --check > $O/lock.log 2>&1; say "lock --check exit $? : $(tail -2 $O/lock.log | tr '\n' ' ')"
say "status after map steps: $(git status --short | wc -l) lines"
rm -rf dist
npm run build > $O/build_live.log 2>&1; say "npm run build (live) exit $? $(date -u +%H:%M:%S)"
say "dev markers in live dist: $(grep -rlE 'DevBar|data-devbar|dataVarMap' dist | wc -l) files of $(find dist -type f | wc -l)"
rm -rf $S/chkW1/dist2_live; cp -r dist $S/chkW1/dist2_live
(cd dist && find . -type f | sort | xargs sha1sum) > $O/dist_live.sha1
(cd $S/W1/dist_w2_live && find . -type f | sort | xargs sha1sum) > $O/dist_w2_live.sha1
say "live dist against W1/dist_w2_live: $(diff $O/dist_live.sha1 $O/dist_w2_live.sha1 | wc -l) diff lines, $(wc -l < $O/dist_live.sha1) files"
rm -rf dist
VITE_DEVTOOLS=1 npm run build > $O/build_dev.log 2>&1; say "npm run build (dev) exit $? $(date -u +%H:%M:%S)"
rm -rf $S/chkW1/dist2_dev; cp -r dist $S/chkW1/dist2_dev
(cd dist && find . -type f | sort | xargs sha1sum) > $O/dist_dev.sha1
(cd $S/W1/dist_w2_dev && find . -type f | sort | xargs sha1sum) > $O/dist_w2_dev.sha1
say "dev dist against W1/dist_w2_dev: $(diff $O/dist_dev.sha1 $O/dist_w2_dev.sha1 | wc -l) diff lines, $(wc -l < $O/dist_dev.sha1) files"
rm -rf dist
say "status at the end: $(git status --short | wc -l) lines"
git status --short >> $G
say "done $(date -u +%H:%M:%S)"
