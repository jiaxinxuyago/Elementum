#!/bin/bash
# L0's dev proof with the final tool (part 5, sha1 1767df47, from the pinned worktree scratchpad/wt23cap) on the final
# dists: main's own dev build (scratchpad/L0b/dist_m2_dev) and L0's (dist_f_dev), the case c08 as Free, every route,
# the deep walk, screenshots. One capture after the other, each through the slot wrapper. Resumable: run it again.
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_proof_dev5.sh > /dev/null 2>&1 &
# Ended when scratchpad/L0b/proof/DEV5.done exists. Each log proof/<name>.log ends with "<name> exit N".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
until [ -f $S/L0b/f_gates.finished ]; do sleep 10; done
cd $S/wt23cap/Elementum_App || exit 1
cap() { name=$1; dist=$2; port=$3; label=$4; [ -f $S/L0b/proof/$name/screens.json ] && [ "$(tail -1 $S/L0b/proof/$name.log)" = "$name exit 0" ] && return; bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/$dist --out $S/L0b/proof/$name --cases c08 --tiers free --port $port --par 1 --label "$label" >> $S/L0b/proof/$name.log 2>&1; echo "$name exit $?" >> $S/L0b/proof/$name.log; }
cap main_dev5 dist_m2_dev 5295 "main 89a9b502 dev build VITE_DEVTOOLS=1, c08 free, tool of L0 part 5"
cap l0_dev5 dist_f_dev 5296 "B26 L0 3c5bd04d dev build VITE_DEVTOOLS=1, c08 free, tool of L0 part 5"
date -u > $S/L0b/proof/DEV5.done
