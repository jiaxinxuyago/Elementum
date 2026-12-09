#!/bin/bash
# L0's own proof, without the baseline: main's build (8f806eee) and the L0 build, live and dev, with the final tool from
# the pinned worktree scratchpad/wt23cap. Scope cut on 9 December (2 browser slots for the whole machine): the case c08
# at the three tiers, every route, the deep walk, screenshots. One capture after another, each through the slot wrapper.
# Resumable: run it again after a restart (finished jobs are read back, finished captures skipped).
#   setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/L0b/run_proof.sh > /dev/null 2>&1 &
# Ended when scratchpad/L0b/proof/ALL.done exists. Each log proof/<name>.log ends with "<name> exit N".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
SLOT=$S/capture-slot.sh
cd $S/wt23cap/Elementum_App || exit 1
if pgrep -f "qa-words-same.mjs capture --dist $S/L0b/dist_" > /dev/null; then echo "a proof capture is already running" >&2; exit 1; fi
cap() { name=$1; dist=$2; port=$3; label=$4; [ -f $S/L0b/proof/$name/screens.json ] && [ "$(tail -1 $S/L0b/proof/$name.log)" = "$name exit 0" ] && return; bash $SLOT node tools/qa-words-same.mjs capture --dist $S/L0b/$dist --out $S/L0b/proof/$name --cases c08 --port $port --par 2 --label "$label" >> $S/L0b/proof/$name.log 2>&1; echo "$name exit $?" >> $S/L0b/proof/$name.log; }
cap main_live dist_main_live 5293 "main 8f806eee live build, c08 at three tiers"
cap l0_live dist_l0_live 5294 "B26 L0 live build (byte for byte the dist of 9b204d0c), c08 at three tiers"
cap main_dev dist_main_dev 5295 "main 8f806eee dev build VITE_DEVTOOLS=1, c08 at three tiers"
cap l0_dev dist_l0_dev 5296 "B26 L0 dev build VITE_DEVTOOLS=1 (byte for byte the dist of 9b204d0c), c08 at three tiers"
date -u > $S/L0b/proof/ALL.done
