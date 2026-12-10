#!/bin/bash
# The stack's side of the gate walk, from the mended builds (wtP7 6416a8e6: dist_w3_live, dist_w3_dev). One capture at a time, each with its own ticket.
# RESUME: setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/run_gate_B.sh $1 > /dev/null 2>&1 &   ($1 = one or two: two chains so both slots are used). Finished jobs are read back.
# Chain one: B_live, Bq_live. Chain two: B_dev, Bc_live. Ended when /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/gate/B_$1.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
if [ "$1" = one ]; then
bash $S/W1/run_gate.sh B_live W1/dist_w3_live 5403 "gate B: the stack 6416a8e6 live build, c08 three tiers" --cases c08
bash $S/W1/run_gate.sh Bq_live W1/dist_w3_live 5406 "gate B: the stack 6416a8e6 live build, the Almanac routes, quick cases" --cases quick --routes app-today,app-day,app-month,app-year
else
bash $S/W1/run_gate.sh B_dev W1/dist_w3_dev 5404 "gate B: the stack 6416a8e6 dev build VITE_DEVTOOLS=1, c08 three tiers" --cases c08
bash $S/W1/run_gate.sh Bc_live W1/dist_w3_live 5408 "gate B: the stack 6416a8e6 live build, c08 free and advisor, the reading routes to 400 screens" --cases c08 --tiers free,advisor --routes reveal,app-reading,app-daymaster --max-states 400
fi
date -u > $S/W1/gate/B_$1.done
