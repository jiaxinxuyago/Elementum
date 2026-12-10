#!/bin/bash
# one locked word edited in its md twin, the sync run, the tree looked at, then put back
SP=$1; WT=$2; MD=$WT/Reading/Database/templates/by_axis/md
cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src 2>/dev/null
try() { local f=$MD/$2
  node -e 'const fs=require("fs");const [f,w]=process.argv.slice(1);let t=fs.readFileSync(f,"utf8");const cell="| "+w+" |";const i=t.indexOf("read-only: still shown from");const j=t.indexOf(cell,i);if(j<0){console.log("CELL NOT FOUND "+w);process.exit(2)}t=t.slice(0,j)+"| "+w+" (checker) |"+t.slice(j+cell.length);fs.writeFileSync(f,t)' "$f" "$3" || return
  (cd $WT/Elementum_App && node tools/sync-md-to-station.mjs > $SP/r4c_logs/lock.log 2>&1); local ex=$?
  echo "## $1 ($2): sync exit $ex"
  grep -n "line [0-9]*:" $SP/r4c_logs/lock.log | head -1 | cut -c1-300
  echo "   station JSON changed: $(cd $WT && git status --short -- Reading/Database/templates/by_axis/json | wc -l) | src changed: $(cd $WT && git status --short -- Elementum_App/src | wc -l) | other files changed: $(cd $WT && git status --short | grep -v "/by_axis/md/$2" | wc -l) | the typed md kept: $(grep -c "(checker)" $f)"
  (cd $WT/Elementum_App && node tools/build-template-twins.mjs > $SP/r4c_logs/lock2.log 2>&1); echo "   twin tool after: exit $? | md still holds the typed word: $(grep -c "(checker)" $f)"
  (cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src 2>/dev/null)
}
try "S7 GATE chapter" 00_NAMED/GATE/gates.md "The Home Chapter"
try "S7 need_label, a word beside the axis (rank.first)" 00_NAMED/SHOWN/shown.md "first need"
try "S7 need_label, the word out of reach (rank.need)" 00_NAMED/SHOWN/shown.md "need"
try "S7 energy_row, a word beside the axis (row.under)" 00_NAMED/POLE/poles.md "{gel} underneath"
try "S8 ANIMAL" 00_NAMED/ANIMAL/animals.md "Horse"
try "S8 EVENT_KIND sign (an engine_keys record)" 00_NAMED/EVENT_KIND/event_kinds.md "六合"
try "S8 YEAR_REACTION (an engine_keys record)" 00_NAMED/YEAR_REACTION/year_reactions.md "食神制杀"
try "S8 POLARITY current" 00_NAMED/POLARITY/polarities.md "Forward / Yang"
echo "tree after: $(cd $WT && git status --short | wc -l)"
