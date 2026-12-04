#!/bin/bash
# Check 2: what a session meets when it runs the twin tool and the map's source is missing or broken.
# Every run is in a scratch copy. Prints exit code, the last lines of output, and what is left on disk.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa4
Q=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/4/qa
census () {
  local T=$1/Reading/Database/templates
  echo "   by_axis/json: json $(find $T/by_axis/json -name '*.json' | wc -l), README $(find $T/by_axis/json -name README.md | wc -l), _AXES $(ls $T/by_axis/json/_AXES.md 2>/dev/null | wc -l)"
  echo "   by_axis/md: twins $(find $T/by_axis/md -name '*.md' ! -name README.md ! -name _AXES.md | wc -l), README $(find $T/by_axis/md -name README.md | wc -l), _AXES $(ls $T/by_axis/md/_AXES.md 2>/dev/null | wc -l)"
  echo "   by_variable: json $(ls $T/by_variable/json | wc -l), md $(ls $T/by_variable/md | wc -l), _INDEX $(ls $T/by_variable/_INDEX.md 2>/dev/null | wc -l), pivots with block $(grep -l 'GENERATED:datamap:variable START' $T/by_variable/md/*.md 2>/dev/null | wc -l)"
  echo "   by_axis/json files that differ from the real tree (any kind): $(diff -rq /home/user/elementum/Reading/Database/templates/by_axis/json $T/by_axis/json 2>/dev/null | grep -c .)"
}
run () {
  local name=$1
  cd $S/$name/Elementum_App/tools && node build-template-twins.mjs > $S/$name.out 2>&1
  echo "== $name: exit $?"
  tail -4 $S/$name.out | cut -c1-260 | sed 's/^/   | /'
  census $S/$name
}
$Q/mkcopy.sh F0 >/dev/null; echo "baseline"; census $S/F0
$Q/mkcopy.sh F1 >/dev/null; rm -rf $S/F1/Reading/Database/datamap; run F1
$Q/mkcopy.sh F2 >/dev/null; head -c 5000 /home/user/elementum/Reading/Database/datamap/axes.json > $S/F2/Reading/Database/datamap/axes.json; run F2
$Q/mkcopy.sh F3 >/dev/null; node -e "
const f='$S/F3/Reading/Database/datamap/axes.json';const j=JSON.parse(require('fs').readFileSync(f));j.axes=j.axes.filter(a=>a.id!=='GOD');require('fs').writeFileSync(f,JSON.stringify(j,null,1))"; run F3
$Q/mkcopy.sh F4 >/dev/null; node -e "
const f='$S/F4/Reading/Database/datamap/variables.json';const j=JSON.parse(require('fs').readFileSync(f));j.variables[5].count=999;require('fs').writeFileSync(f,JSON.stringify(j,null,1))"; run F4
$Q/mkcopy.sh F5 >/dev/null; rm $S/F5/Reading/Database/datamap/pages.json; run F5
$Q/mkcopy.sh F6 >/dev/null; rm $S/F6/Elementum_App/tools/datamap/stationViews.mjs; run F6
$Q/mkcopy.sh F7 >/dev/null; rm $S/F7/Elementum_App/tools/datamap/load.mjs; run F7
$Q/mkcopy.sh F8 >/dev/null; node -e "
const f='$S/F8/Reading/Database/datamap/variables.json';const j=JSON.parse(require('fs').readFileSync(f));delete j.variables[5].source;j.variables[9].axis='NOPE';require('fs').writeFileSync(f,JSON.stringify(j,null,1))"; run F8
