#!/bin/bash
# G2 text and pixel proof. The batch is walked with the scope of L0's own proof walks of main, which run on this
# machine with the same tool file (sha1 2130e66f) on builds that are byte for byte G2's main builds
# (diff -rq scratchpad/G2/dist_main_{live,dev} scratchpad/L0b/dist_main_{live,dev}: 0 files differ, and L0's own
# builds dist_l0_* are the same bytes again): case c08, three tiers, every route, the deeper walk, screenshots.
# So A = scratchpad/L0b/proof/main_live and main_dev, the control C = scratchpad/L0b/proof/l0_live and l0_dev, and
# G2 walks B alone: two captures in place of six (the director's rule of 9 December: few browsers, one capture at
# a time, each through scratchpad/capture-slot.sh, --par 2).
# Resumable: a capture whose log ends with "<name> exit 0" is skipped, a rerun reads back the jobs kept.
#   setsid nohup bash scratchpad/G2/run_proof.sh > /dev/null 2>&1 &
# Ended when scratchpad/G2/proof/proof.finished exists. Then scratchpad/G2/run_compare.sh.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtG2/Elementum_App || exit 1
mkdir -p $S/G2/proof
if pgrep -f "capture --dist $S/G2/dist_b_" > /dev/null; then echo "a G2 capture is already running" >&2; exit 1; fi
cap() { name=$1; dist=$2; port=$3; label=$4; grep -q "^$name exit 0" $S/G2/proof/$name.log 2>/dev/null && return
  bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/G2/$dist --out $S/G2/proof/$name --cases c08 --port $port --par 2 --label "$label" >> $S/G2/proof/$name.log 2>&1; echo "$name exit $?" >> $S/G2/proof/$name.log; }
cap B_live dist_b_live 5331 "B26 G2 (e78916d7) live build, c08 at three tiers"
cap B_dev dist_b_dev 5334 "B26 G2 (e78916d7) dev build VITE_DEVTOOLS=1, c08 at three tiers"
date -u > $S/G2/proof/proof.finished
