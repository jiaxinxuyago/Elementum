#!/bin/bash
SP=$1; WT=$SP/wtR4c; J=$WT/Reading/Database/templates/by_axis/json; OUT=$2; : > $OUT
cd $WT && git checkout -q -- .
one() { node -e 'const fs=require("fs");const [f,a,b]=process.argv.slice(1);const t=fs.readFileSync(f,"utf8");if(t.split(JSON.stringify(a)).length!==2){console.log("not exactly one",a);process.exit(2)}fs.writeFileSync(f,t.replace(JSON.stringify(a),JSON.stringify(b)))' "$J/$2" "$3" "$4" || { echo "## $1: could not edit" >> $OUT; return; }
  local h0=$(sha256sum $WT/Elementum_App/src/content/reading-content.json | cut -c1-16)
  (cd $WT/Elementum_App && npm run check > $SP/r4c_logs/npmcheck_red.log 2>&1); local ex=$?
  local h1=$(sha256sum $WT/Elementum_App/src/content/reading-content.json | cut -c1-16)
  echo "## $1: npm run check exit $ex | content file $([ $h0 = $h1 ] && echo unchanged || echo CHANGED) | tree: $(cd $WT && git status --short | tr '\n' ' ' | cut -c1-200)" >> $OUT
  grep -n "locked word\|not the word that was moved" $SP/r4c_logs/npmcheck_red.log | head -2 | cut -c1-420 >> $OUT
  (cd $WT && git checkout -q -- .)
}
one "S7 gate life (your first home)" 00_NAMED/GATE/gates.json "your first home" "your first house"
one "S8 rarity (once in 60 years)" 00_NAMED/LEAD_KIND/lead_kinds.json "once in 60 years" "once in sixty years"
echo DONE >> $OUT
