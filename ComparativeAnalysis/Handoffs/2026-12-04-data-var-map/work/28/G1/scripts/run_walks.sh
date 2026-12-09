#!/bin/bash
# G1's walks, ONE AFTER ANOTHER, each through the machine-wide limiter (the director's rule of 9 December:
# scratchpad/capture-slot.sh, --par 2 at most, never two of mine side by side). Tool: tools/qa-words-same.mjs of wtG1
# (the tool of 29903c08, unchanged). Resumable: a walk whose log ends "exit 0" is skipped, a kept job is read back.
#   setsid nohup bash <scratchpad>/G1/run_walks.sh > /dev/null 2>&1 &
# Ended when <scratchpad>/G1/proof/walks.finished exists.
# A (main) and C (the control, a second walk of main's bytes) start from L0's own finished jobs of c08 free and seeker
# (copied by scratchpad/G1/seed.mjs from scratchpad/L0b/proof, which is only read): the tool reads them back and walks
# only the Advisor tier, unless L0 has walked it by then (the seed runs again before each of these walks). B is G1's build, walked whole. Case c08, the three tiers, every route.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
SLOT=$S/capture-slot.sh; P=$S/G1/proof
cd $S/wtG1/Elementum_App || exit 1; mkdir -p $P
if pgrep -f "qa-words-same.mjs capture .*--out $P/" > /dev/null; then echo "a G1 walk is already running" >&2; exit 1; fi
seed() { node $S/G1/seed.mjs $S/L0b/proof/$1 $P/$2 >> $P/seed.log 2>&1; }   # L0's finished jobs of c08, the Advisor tier too once L0 has it
cap() { name=$1; dist=$2; port=$3; label=$4; shift 4; grep -q "^$name exit 0" $P/$name.log 2>/dev/null && return; bash $SLOT node tools/qa-words-same.mjs capture --dist $dist --out $P/$name --cases c08 --port $port --par 2 --label "$label" "$@" >> $P/$name.log 2>&1; echo "$name exit $?" >> $P/$name.log; }
cap ref_reveal $S/G1/dist_g1_live 5312 "B26 G1 live build, c08 free, the revelation only (the reference of the planted break)" --tiers free --routes reveal
cap planted_reveal $S/G1/dist_planted_live 5313 "B26 G1 with one planted word (tpl_ladder model_heading), live build, c08 free, the revelation only" --tiers free --routes reveal
cap B_live $S/G1/dist_g1_live 5310 "B26 G1 (wtG1 on 29903c08, eight commits) live build, c08"
seed main_live A_live; cap A_live $S/L0b/dist_main_live 5314 "main 8f806eee live build, c08 (L0's own jobs read back)"
seed l0_live C_live; cap C_live $S/L0b/dist_l0_live 5316 "the control: L0's build (byte for byte main's) live, c08 (L0's own jobs read back)"
# the month page as Seeker, six short walks in one slot (run_month.sh)
[ -f $P/month.done ] || { bash $SLOT bash $S/G1/run_month.sh; echo $? > $P/month.done; }
cap B_dev $S/G1/dist_g1_dev 5311 "B26 G1 (wtG1 on 29903c08, eight commits) dev build VITE_DEVTOOLS=1, c08"
seed main_dev A_dev; cap A_dev $S/L0b/dist_main_dev 5315 "main 8f806eee dev build VITE_DEVTOOLS=1, c08 (free and seeker are L0's own jobs read back, advisor walked by G1 unless L0 has it)"
seed l0_dev C_dev; cap C_dev $S/L0b/dist_l0_dev 5317 "the control: L0's build (byte for byte main's) dev, c08 (free and seeker are L0's own jobs read back, advisor walked by G1 unless L0 has it)"
date -u > $P/walks.finished
