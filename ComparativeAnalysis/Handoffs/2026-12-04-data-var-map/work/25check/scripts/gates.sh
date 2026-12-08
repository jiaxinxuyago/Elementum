#!/bin/bash
# gates on the clean head, in order, with the tree status after each
WT=$1; L=$2; cd $WT/Elementum_App
st() { (cd $WT && git status --short | wc -l); }
echo "status before: $(st)" > $L/gates.txt
npx eslint . > $L/eslint.log 2>&1; echo "eslint exit $? | $(tail -3 $L/eslint.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/build-data-var-map.mjs > $L/map1.log 2>&1; echo "map step 1 exit $? | $(tail -2 $L/map1.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/build-template-twins.mjs > $L/twins.log 2>&1; echo "twins exit $? | $(tail -2 $L/twins.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/build-data-var-map.mjs > $L/map3.log 2>&1; echo "map step 3 exit $? | $(tail -2 $L/map3.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/build-data-var-map.mjs --check > $L/map4.log 2>&1; echo "map --check exit $? | $(tail -2 $L/map4.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/build-reading-content.mjs --check > $L/content.log 2>&1; echo "content --check exit $? | $(tail -2 $L/content.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
node tools/sync-md-to-station.mjs --check > $L/sync.log 2>&1; echo "sync --check exit $? | $(tail -2 $L/sync.log | tr '\n' ' ') | status $(st)" >> $L/gates.txt
npm run check > $L/check.log 2>&1; echo "npm run check exit $? | status $(st)" >> $L/gates.txt
(cd $WT && git status --short) >> $L/gates.txt
echo DONE >> $L/gates.txt
