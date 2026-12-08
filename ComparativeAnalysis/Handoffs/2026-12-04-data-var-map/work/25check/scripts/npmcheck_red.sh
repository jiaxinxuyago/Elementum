#!/bin/bash
# one locked station word of each batch changed by hand in the JSON, then the whole `npm run check`
SP=$1; WT=$SP/wtR3cx; J=$WT/Reading/Database/templates/by_axis/json; OUT=$SP/r3c_logs/npmcheck_red.txt; : > $OUT
cd $WT && git checkout -q -- .
one() { # label file old new
  node -e 'const fs=require("fs");const [f,a,b]=process.argv.slice(1);const t=fs.readFileSync(f,"utf8");if(t.split(JSON.stringify(a)).length!==2){console.log("not exactly one",a);process.exit(2)}fs.writeFileSync(f,t.replace(JSON.stringify(a),JSON.stringify(b)))' "$J/$2" "$3" "$4" || { echo "## $1: could not edit" >> $OUT; return; }
  local h0=$(sha256sum $WT/Elementum_App/src/content/reading-content.json | cut -c1-16)
  (cd $WT/Elementum_App && npm run check > $SP/r3c_logs/npmcheck_red.log 2>&1); local ex=$?
  local h1=$(sha256sum $WT/Elementum_App/src/content/reading-content.json | cut -c1-16)
  echo "## $1: npm run check exit $ex | content file $([ $h0 = $h1 ] && echo unchanged || echo CHANGED) | tree: $(cd $WT && git status --short | tr '\n' ' ' | cut -c1-200)" >> $OUT
  grep -n "✗\|locked\|as moved\|differs" $SP/r3c_logs/npmcheck_red.log | head -4 | cut -c1-380 >> $OUT
  (cd $WT && git checkout -q -- .)
}
one "S4 lock_whole_year" TEMPLATED/tpl_almanac.json "The whole of {year}, with its turning points and its two signs, opens with Advisor." "The whole of {year}, with its turning points, opens with Advisor."
one "S5 result.add" TEMPLATED/tpl_hour_finder.json "Add this hour to my chart {mark} →" "Add this hour {mark} →"
one "S6 stars name" 00_NAMED/STAR/stars.json "the Rice Planter" "the Rice Farmer"
echo DONE >> $OUT
