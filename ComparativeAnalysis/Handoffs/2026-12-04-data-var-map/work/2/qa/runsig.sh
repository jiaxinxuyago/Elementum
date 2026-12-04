#!/bin/bash
# QA check 7: the walks again, now with the working signals of preds.js tested on every snapshot. Raw captures go to the scratchpad (sig-raw).
cd "$(dirname "$0")"
R=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/sig-raw
until grep -q ALLDONE /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa-raw/runner.out; do sleep 5; done
printf '%s\n' "q1 advisor A reading,chart" "q1 advisor B guidance,upgrade" "q1 advisor C almanac" "q1 advisor D compat,profile,firstrun,tabbar" "q1 free A reading,chart" "q1 free B guidance,upgrade" "q1 free C almanac" "q1 free D compat,profile,firstrun,tabbar" "q2 seeker B guidance,upgrade" "q2 seeker C almanac" "q4 advisor B guidance,upgrade" "q4 advisor C almanac" "q3 seeker A reading,chart" > $R/jobs.txt
cat $R/jobs.txt | xargs -P 4 -L 1 bash -c 'DOORS=0 timeout 1500 node walk.mjs $0 $1 '$R'/$0-$1-$2.jsonl $3 "" shape,nohour >> '$R'/runner.out 2>&1'
echo ALLDONE >> $R/runner.out
