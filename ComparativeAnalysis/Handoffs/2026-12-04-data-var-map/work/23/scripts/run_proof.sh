#!/bin/bash
# L0's own proof, without the baseline: main's build (8f806eee) and the L0 build (wt23b), live and dev, the quick cases,
# with the final tool from the pinned worktree scratchpad/wt23cap. Resumable: run it again after a restart.
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_proof.sh [par, default 2] > /dev/null 2>&1 &
# Ended when each of the four logs scratchpad/L0b/proof/<name>.log ends with "<name> exit N".
PAR=${1:-2}
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wt23cap/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/L0b/dist_" > /dev/null; then echo "a proof capture is already running" >&2; exit 1; fi
cap() { name=$1; dist=$2; port=$3; label=$4; grep -q "^$name exit 0" $S/L0b/proof/$name.log 2>/dev/null && return; ( node tools/qa-words-same.mjs capture --dist $S/L0b/$dist --out $S/L0b/proof/$name --cases quick --port $port --par $PAR --label "$label" >> $S/L0b/proof/$name.log 2>&1; echo "$name exit $?" >> $S/L0b/proof/$name.log ) & }
cap main_live dist_main_live 5293 "main 8f806eee live build, quick cases"
cap l0_live dist_l0_live 5294 "B26 L0 (wt23b, parts 1 to 3 on 8f806eee) live build, quick cases"
cap main_dev dist_main_dev 5295 "main 8f806eee dev build VITE_DEVTOOLS=1, quick cases"
cap l0_dev dist_l0_dev 5296 "B26 L0 (wt23b, parts 1 to 3 on 8f806eee) dev build VITE_DEVTOOLS=1, quick cases"
wait
