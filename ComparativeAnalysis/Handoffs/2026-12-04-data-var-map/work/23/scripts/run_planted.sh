#!/bin/bash
# the planted break: a scratch live build with ONE word changed (src/content/archetypeSource.js line 46, the archetype name
# of 甲: "The Oak" to "The Elm", never committed), walked for c08 (a 甲 chart) as Free, through the slot wrapper. Resumable.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wt23cap/Elementum_App || exit 1
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/L0b/dist_planted_live --out $S/L0b/proof/planted_live --cases c08 --tiers free --port 5297 --par 1 --label "planted break: The Oak to The Elm in archetypeSource.js, live build, c08 free" >> $S/L0b/proof/planted_live.log 2>&1; echo "planted_live exit $?" >> $S/L0b/proof/planted_live.log
