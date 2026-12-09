#!/bin/bash
# The planted break of G1: one word changed in a scratch station copy (scratchpad/wtG1plant, never committed:
# TEMPLATED/tpl_ladder.json model_heading "Everyone" to "Everybody"), the content file rebuilt there by
# build-reading-content.mjs, a live dist built (scratchpad/G1/dist_planted_live). This walks the revelation for c08 as
# Free on G1's own live dist (the reference) and on the planted dist. Resumable: run it again.
#   setsid nohup bash <scratchpad>/G1/run_planted.sh > /dev/null 2>&1 &
# Then: node tools/qa-words-same.mjs compare <scratchpad>/G1/proof/ref_reveal <scratchpad>/G1/proof/planted_reveal   (must exit 1 and name the screens)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtG1/Elementum_App || exit 1; mkdir -p $S/G1/proof
cap() { name=$1; dist=$2; port=$3; label=$4; grep -q "^$name exit 0" $S/G1/proof/$name.log 2>/dev/null && return; ( node tools/qa-words-same.mjs capture --dist $S/G1/$dist --out $S/G1/proof/$name --cases c08 --tiers free --routes reveal --port $port --par 1 --label "$label" >> $S/G1/proof/$name.log 2>&1; echo "$name exit $?" >> $S/G1/proof/$name.log ) & }
cap ref_reveal dist_g1_live 5312 "B26 G1 live build, c08 free, the revelation only (the reference of the planted break)"
cap planted_reveal dist_planted_live 5313 "B26 G1 with one planted word (tpl_ladder model_heading), live build, c08 free, the revelation only"
wait
