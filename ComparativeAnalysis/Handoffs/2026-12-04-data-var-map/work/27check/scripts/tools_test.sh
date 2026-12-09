#!/bin/bash
# every generator mode on the scratch tree in its present state (keys null, or keys filled), the tree put back from a copy after each
SP=$1; LABEL=$2; WT=$SP/wtB32cx; H=$SP/b32/handoffs; rm -rf $H $SP/b32/keep; mkdir -p $H $SP/b32/keep
cp -a $WT/Reading/Database $SP/b32/keep/Database; cp -a $WT/Elementum_App/src/content $SP/b32/keep/content; cp -a $WT/Elementum_App/workers $SP/b32/keep/workers
restore() { rm -rf $WT/Reading/Database $WT/Elementum_App/src/content $WT/Elementum_App/workers; cp -a $SP/b32/keep/Database $WT/Reading/Database; cp -a $SP/b32/keep/content $WT/Elementum_App/src/content; cp -a $SP/b32/keep/workers $WT/Elementum_App/workers; }
node $SP/b32/keys62.mjs save $WT $SP/b32/rows_head.json $SP/b32/keys_$LABEL.json
node $SP/r3c/snap.mjs take $WT $SP/b32/snap_$LABEL.json
mk() { mkdir -p $2; echo "process.exit(0)" > $2/gate.mjs
  node -e 'const fs=require("fs");const st=JSON.parse(fs.readFileSync(process.argv[1]));const ks=Object.keys(st.candidates.units);fs.writeFileSync(process.argv[2],JSON.stringify({units:ks.map((k,i)=>({key:k,kind:"x",text:i<2?st.candidates.units[k]+" (checker)":st.candidates.units[k]}))},null,1))' $WT/Reading/Database/templates/by_axis/json/TEMPLATED/$1.json $2/$3; }
run() { local label=$1; shift; (cd $WT/Elementum_App && "$@" > $SP/b32_logs/tt.log 2>&1); local ex=$?
  node $SP/r3c/snap.mjs take $WT $SP/b32/snap_t.json > /dev/null
  echo "## $label: exit $ex | $(tail -1 $SP/b32_logs/tt.log | cut -c1-110)"
  node $SP/r3c/snap.mjs cmp $SP/b32/snap_$LABEL.json $SP/b32/snap_t.json | grep -v "gone under\|changed under\|added under" | cut -c1-200
  node $SP/b32/keys62.mjs cmp $WT $SP/b32/rows_head.json $SP/b32/keys_$LABEL.json
  restore; }
run "almanac --adopt (the real handoff)" node tools/build-almanac-content.mjs --adopt
run "almanac default" node tools/build-almanac-content.mjs
run "almanac --check" node tools/build-almanac-content.mjs --check
mk tpl_chapters $H/ch approved.json; run "chapters --adopt" node tools/build-chapters-content.mjs --adopt $H/ch
mk tpl_depth $H/dp approved.json; run "depth --adopt" node tools/build-depth-content.mjs --adopt $H/dp
mk tpl_stars $H/st approved.json; run "stars --adopt" node tools/build-stars-content.mjs --adopt $H/st --why "checker test"
run "year --adopt" node tools/build-year-content.mjs --adopt
for t in chapters depth stars domains year; do run "$t default" node tools/build-$t-content.mjs; run "$t --check" node tools/build-$t-content.mjs --check; done
run "dm-pools default" node tools/build-dm-pools.mjs
run "push-copy" node tools/build-push-copy.mjs
run "export check" node tools/export-reading-templates.mjs --check
run "twin tool" node tools/build-template-twins.mjs
run "map tool" node tools/build-data-var-map.mjs
run "content tool" node tools/build-reading-content.mjs
run "md sync, no edit" node tools/sync-md-to-station.mjs
run "lockBase --check" node tools/datamap/lockBase.mjs --check
echo "tree against the copy: $(diff -rq $SP/b32/keep/Database $WT/Reading/Database | wc -l) files differ"
