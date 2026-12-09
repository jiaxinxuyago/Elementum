#!/bin/bash
# G3 proof captures of the four Almanac routes, with the tool of the pinned base worktree (wtG3base, 29903c08).
#   setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh <name> <dist folder under scratchpad/G3> <port> [cases, default all] [par, default 2] > /dev/null 2>&1 &
# Resumable: run the same line again (finished jobs are read back). Ended when scratchpad/G3/cap/<name>.log ends with "<name> exit N".
name=$1; dist=$2; port=$3; cases=${4:-all}; par=${5:-2}
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
mkdir -p $S/G3/cap
cd $S/wtG3base/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/G3/$dist --out $S/G3/cap/$name " > /dev/null; then echo "already running" >&2; exit 1; fi
nice node tools/qa-words-same.mjs capture --dist $S/G3/$dist --out $S/G3/cap/$name --routes app-today,app-day,app-month,app-year --cases $cases --port $port --par $par --label "G3 $name" >> $S/G3/cap/$name.log 2>&1
echo "$name exit $?" >> $S/G3/cap/$name.log
