#!/bin/bash
# G3 proof captures of the four Almanac routes, with the tool of the pinned base worktree (wtG3base, 29903c08).
# Every capture goes through the machine-wide limiter (scratchpad/capture-slot.sh, the director's rule of 9 December),
# with --par 2, and the captures of one call run one after another, never side by side.
#   setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh <name>:<dist folder under scratchpad/G3>:<port>[:<cases, default all>] [more of the same ...] > /dev/null 2>&1 &
# Resumable: run the same line again (finished jobs are read back, a capture whose log ends with "exit 0" is skipped).
# Ended when scratchpad/G3/cap/<name>.log of the last capture ends with "<name> exit N".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
mkdir -p $S/G3/cap
cd $S/wtG3base/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/G3/" > /dev/null; then echo "a G3 capture is already running" >&2; exit 1; fi
for spec in "$@"; do
  IFS=: read -r name dist port cases <<< "$spec"; cases=${cases:-all}
  tail -n 1 $S/G3/cap/$name.log 2>/dev/null | grep -q "^$name exit 0" && continue
  bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/G3/$dist --out $S/G3/cap/$name --routes app-today,app-day,app-month,app-year --cases $cases --port $port --par 2 --label "G3 $name" >> $S/G3/cap/$name.log 2>&1
  echo "$name exit $?" >> $S/G3/cap/$name.log
done
