#!/bin/bash
# G2 planted break. scratchpad/wtG2p is the batch (e78916d7) with one word of CONDITION.defline changed in a scratch
# station copy (CONDITION/underfueled.json: "You use more energy" to "You use more fuel"), the content file rebuilt by
# the tool and the live build made (scratchpad/G2/dist_planted_live). NEVER committed. The batch build and the planted
# build are walked with one small scope (c08, free, the Day Master route) and compared: the compare must fail and name
# the screens. One capture at a time through the slot.
#   setsid nohup bash scratchpad/G2/run_planted.sh > /dev/null 2>&1 &     (resumable)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
B=$S/G2
while [ ! -f $B/proof/proof.finished ]; do sleep 30; done
cd $S/wtG2/Elementum_App || exit 1
mkdir -p $B/planted
cap() { name=$1; dist=$2; port=$3; grep -q "^$name exit 0" $B/planted/$name.log 2>/dev/null && return
  bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $B/$dist --out $B/planted/$name --cases c08 --tiers free --routes app-daymaster --shots none --port $port --par 2 --label "$name" >> $B/planted/$name.log 2>&1; echo "$name exit $?" >> $B/planted/$name.log; }
cap P_batch dist_b_live 5336
cap P_planted dist_planted_live 5337
node tools/qa-words-same.mjs compare $B/planted/P_batch $B/planted/P_planted --vars CONDITION.defline > $B/planted/compare.out.txt 2>&1; echo "compare exit $?" >> $B/planted/compare.out.txt
