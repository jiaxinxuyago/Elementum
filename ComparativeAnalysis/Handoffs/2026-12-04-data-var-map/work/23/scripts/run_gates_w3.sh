#!/bin/bash
# The gates and the value proofs on the head after T2 (the second check of the mend): scratchpad/wtP7. Made from run_gates_w2.sh.
# stack). No browser. One build at a time. Resumable by done-files scratchpad/L0b/g9_*.done. Ends with g9.finished.
# The two builds are kept at scratchpad/W1/dist_w3_live and dist_w3_dev (made as the merger made dist_w1_*: npm run
# build with its postbuild sizes, the dist copied out), their tree sha1 in scratchpad/W1/gate/dist_w3_*.sha1.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; B=$S/L0b
W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work
step() { n=$1; shift; [ -f $B/g9_$n.done ] && return; ( "$@" ) > $B/g9_$n.log 2>&1; echo "exit $?" > $B/g9_$n.done; }
cd $S/wtP7/Elementum_App || exit 1
git rev-parse HEAD > $B/g9_head.txt
step map1 node tools/build-data-var-map.mjs
step twins node tools/build-template-twins.mjs
step map2 node tools/build-data-var-map.mjs
step mapcheck node tools/build-data-var-map.mjs --check
step contentcheck node tools/build-reading-content.mjs --check
step mdcheck node tools/sync-md-to-station.mjs --check
step lockcheck node tools/datamap/lockBase.mjs --check
git status --short > $B/g9_gitstatus_after_tools.txt
step eslint npx eslint .
step npmcheck npm run check
step build_live npm run build
if [ ! -f $B/g9_copy_live.done ]; then rm -rf $S/W1/dist_w3_live; cp -r dist $S/W1/dist_w3_live && rm -rf dist; echo "exit $?" > $B/g9_copy_live.done; fi
step sizes_live node tools/qa-words-same.mjs sizes $S/W1/dist_w3_live
step build_dev env VITE_DEVTOOLS=1 npm run build
if [ ! -f $B/g9_copy_dev.done ]; then rm -rf $S/W1/dist_w3_dev; cp -r dist $S/W1/dist_w3_dev && rm -rf dist; echo "exit $?" > $B/g9_copy_dev.done; fi
step sizes_dev node tools/qa-words-same.mjs sizes $S/W1/dist_w3_dev
for d in live dev; do (cd $S/W1/dist_w3_$d && find . -type f | sort | xargs sha1sum | sha1sum) > $S/W1/gate/dist_w3_$d.sha1; done
git status --short > $B/g9_gitstatus.txt
# the wider proof of the kit: every reading word of the live dist is in main's live dist, or on the explained list
step livewords node $W/28/W1/scripts/live-words-in-main.mjs --tree $S/wtP7/Elementum_App --dist $S/W1/dist_w3_live --main $S/L0b/dist_m2_live --explained $W/28/W1/scripts/live-words-explained.json
# the content file unit by unit against the stack before this mend and against L0 (main's file with the early slice)
step proof1 bash -c "cd $S/wtP7 && node $W/28/W1/scripts/proof1-content-units.mjs HEAD stackbefore=8cb8ac27 L0=c5ebc96f"
# every value proof of the kit, against main's modules
step proof3 bash $W/28/W1/scripts/proof3-on.sh $S/wtP7 $W/23/proofs-w3 $B/proof3_w3
# the station files against the head before T2 and against the stack before the mend: no word may differ
step station bash -c "node $W/23/scripts/station-words-same.mjs $S/wtP7 37779ec7 HEAD; echo \"exit \$?\"; node $W/23/scripts/station-words-same.mjs $S/wtP7 8cb8ac27 HEAD"
# the live dist against the one before T2, file by file
step distdiff bash -c "cd $S/W1 && diff <(cd dist_w2_live && find . -type f | sort | xargs sha1sum) <(cd dist_w3_live && find . -type f | sort | xargs sha1sum); echo \"diff exit \$? (1: files differ, listed above)\"; echo dev:; diff <(cd dist_w2_dev && find . -type f | sort | xargs sha1sum) <(cd dist_w3_dev && find . -type f | sort | xargs sha1sum) | grep -c '^[<>]'"
echo done > $B/g9.finished
