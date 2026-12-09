#!/bin/bash
# G1's walk of its own build (B), live and dev, with the proof tool of 29903c08 from wtG1. Resumable: run it again
# after a restart (a job kept in <out>/jobs is read back, not walked again).
#   setsid nohup bash <scratchpad>/G1/run_capture.sh [cases, default c08] [par, default 3] > /dev/null 2>&1 &
# Ended when each log <scratchpad>/G1/proof/<name>.log ends with "<name> exit N" (0: whole and sound).
CASES=${1:-c08}; PAR=${2:-3}
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtG1/Elementum_App || exit 1
mkdir -p $S/G1/proof
if pgrep -f "qa-words-same.mjs capture --dist $S/G1/dist_g1_" > /dev/null; then echo "a G1 capture is already running" >&2; exit 1; fi
cap() { name=$1; dist=$2; port=$3; label=$4; ( node tools/qa-words-same.mjs capture --dist $S/G1/$dist --out $S/G1/proof/$name --cases $CASES --port $port --par $PAR --label "$label" >> $S/G1/proof/$name.log 2>&1; echo "$name exit $?" >> $S/G1/proof/$name.log ) & }
cap g1_live dist_g1_live 5310 "B26 G1 (wtG1 on 29903c08) live build, cases $CASES"
cap g1_dev dist_g1_dev 5311 "B26 G1 (wtG1 on 29903c08) dev build VITE_DEVTOOLS=1, cases $CASES"
wait
