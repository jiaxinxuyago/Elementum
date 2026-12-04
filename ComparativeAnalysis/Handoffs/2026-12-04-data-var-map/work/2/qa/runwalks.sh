#!/bin/bash
# QA walks: each line chart tier tag parts. Four at a time. Raw captures go to the scratchpad (qa-raw).
cd "$(dirname "$0")"
R=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa-raw
cat > $R/jobs.txt <<J
q1 advisor A reading,chart
q1 advisor B guidance,upgrade
q1 advisor C almanac
q2 advisor A reading,chart
q2 advisor B guidance,upgrade
q2 advisor C almanac
q2 advisor D compat,profile,firstrun,tabbar
q2 seeker A reading,chart
q2 seeker B guidance,upgrade
q2 seeker C almanac
q1 free A reading,chart
q1 free B guidance,upgrade
q1 free C almanac
q1 free D compat,profile,firstrun,tabbar
q3 seeker A reading,chart
q3 seeker B guidance,upgrade
q3 seeker C almanac
q4 advisor A reading,chart
q4 advisor B guidance,upgrade
q4 advisor C almanac
q3 free B guidance,upgrade
q3 free C almanac
J
cat $R/jobs.txt | xargs -P 4 -L 1 bash -c 'DOORS=0 timeout 1500 node walk.mjs $0 $1 '$R'/$0-$1-$2.jsonl $3 "" shape,nohour >> '$R'/runner.out 2>&1'
echo ALLDONE >> $R/runner.out
