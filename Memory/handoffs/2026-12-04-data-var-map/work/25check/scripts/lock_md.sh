#!/bin/bash
# one locked word edited in its md twin, the sync run, the tree looked at, then put back
SP=$1; WT=$SP/wtR3cx; MD=$WT/Reading/Database/templates/by_axis/md
cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src 2>/dev/null
try() { # $1 label  $2 md file  $3 words now (exact cell text)
  local f=$MD/$2
  node -e 'const fs=require("fs");const [f,w]=process.argv.slice(1);let t=fs.readFileSync(f,"utf8");const cell="| "+w+" |";const i=t.indexOf("read-only: still shown from");const j=t.indexOf(cell,i);if(j<0){console.log("CELL NOT FOUND");process.exit(2)}t=t.slice(0,j)+"| "+w+" (checker) |"+t.slice(j+cell.length);fs.writeFileSync(f,t)' "$f" "$3" || return
  (cd $WT/Elementum_App && node tools/sync-md-to-station.mjs > $SP/r3c_logs/lock.log 2>&1); local ex=$?
  echo "## $1 ($2): sync exit $ex"
  grep -n "locked\|read-only\|still shown\|refus\|✗" $SP/r3c_logs/lock.log | head -4 | cut -c1-420
  echo "   changed outside the md: $(cd $WT && git status --short | grep -v "/by_axis/md/$2" | wc -l) files | station JSON changed: $(cd $WT && git status --short -- Reading/Database/templates/by_axis/json | wc -l) | content file changed: $(cd $WT && git status --short -- Elementum_App/src | wc -l) | the typed md kept: $(grep -c "(checker)" $f)"
  (cd $WT/Elementum_App && node tools/build-template-twins.mjs > $SP/r3c_logs/lock2.log 2>&1); echo "   twin tool after: exit $? | md still holds the typed word: $(grep -c "(checker)" $f)"
  (cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src 2>/dev/null)
}
try "S4 code. record, void_line" TEMPLATED/tpl_almanac.md "A Void day: what starts today arrives late or light."
try "S4 (B) record, POSITION.term" POSITION/bijian_day_branch.md "The Twin inside the Day Gate"
try "S4 (B) record, tpl_hour_chip" TEMPLATED/tpl_hour_chip.md "Cast without your hour. Close, not exact. Discover it →"
try "S5 tpl_journey, mechTitle.core" TEMPLATED/tpl_journey.md "The energy that is you"
try "S5 tpl_hour_finder, a round answer" TEMPLATED/tpl_hour_finder.md "Steadiness"
try "S6 00_NAMED, LIFT Even" 00_NAMED/LIFT/lifts.md "Even"
try "S6 00_NEW_AXES, day fact drive.void" 00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.md "The day falls in your Void"
