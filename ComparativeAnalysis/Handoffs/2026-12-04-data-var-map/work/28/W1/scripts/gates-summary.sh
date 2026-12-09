#!/bin/bash
# gates-summary.sh <out folder>: copies the logs of scratchpad/W1/gates and writes gates.txt, the summary.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
G=$S/W1/gates; O=$1; mkdir -p $O; cp $G/*.log $G/head.txt $G/finished $O/ 2>/dev/null
{ echo "The gates on scratchpad/wtW1 at $(cat $G/head.txt), one step after another (scripts/run_gates.sh). Exit codes:"
  for f in eslint npmcheck map1 twins map3 map4 content md lock engine pushcopy npmbuild distcopy sizes npmbuilddev distcopydev sizesdev; do echo "  $f $(cat $G/$f.done 2>/dev/null || echo 'not run')"; done
  echo "finished $(cat $G/finished)"
  echo "git status after npm run check: $(wc -l < $G/status-after-check.txt) changed files. After all the gates: $(wc -l < $G/status-after.txt) changed files"
  echo "eslint: $(grep '✖' $G/eslint.log)"
  echo "npm run check, last line: $(tail -n 1 $G/npmcheck.log)"
  echo "map step 1: $(grep wrote $G/map1.log)"; echo "map step 3: $(grep wrote $G/map3.log)"
  echo "content: $(tail -n 1 $G/content.log)"; echo "md: $(tail -n 1 $G/md.log)"; echo "lock: $(tail -n 1 $G/lock.log)"
  echo "npm run build (live), the postbuild's last line: $(tail -n 1 $G/npmbuild.log)"
  echo "npm run build (VITE_DEVTOOLS=1), the postbuild's last line: $(tail -n 1 $G/npmbuilddev.log)"
  echo "live markers (DevBar, data-devbar, dataVarMap) in scratchpad/W1/dist_w1_live: $(grep -rlE 'DevBar|data-devbar|dataVarMap' $S/W1/dist_w1_live | wc -l) files of $(find $S/W1/dist_w1_live -type f | wc -l). In dist_w1_dev (the dev build holds them): $(grep -rlE 'DevBar|data-devbar|dataVarMap' $S/W1/dist_w1_dev | wc -l) of $(find $S/W1/dist_w1_dev -type f | wc -l)"
  echo "sizes live: $(grep 'start-up load (' $G/sizes.log)"; echo "  $(grep 'cold open' $G/sizes.log)"; echo "  $(tail -n 1 $G/sizes.log)"
  echo "sizes dev: $(grep 'start-up load (' $G/sizesdev.log)"; echo "  $(grep 'cold open' $G/sizesdev.log)"; echo "  $(tail -n 1 $G/sizesdev.log)"
} > $O/gates.txt
