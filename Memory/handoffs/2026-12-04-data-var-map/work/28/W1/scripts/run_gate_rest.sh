#!/bin/bash
# The stack's side of the gate walk, then the Almanac routes on the quick cases, both sides, live. One capture at a time, each with its own ticket.
# RESUME: setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/run_gate_rest.sh > /dev/null 2>&1 &   (finished jobs are read back). Ended when /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/gate/REST.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
bash $S/W1/run_gate.sh B_live W1/dist_w1_live 5403 "gate B: the stack 8cb8ac27 live build, c08 three tiers" --cases c08
bash $S/W1/run_gate.sh B_dev W1/dist_w1_dev 5404 "gate B: the stack 8cb8ac27 dev build VITE_DEVTOOLS=1, c08 three tiers" --cases c08
bash $S/W1/run_gate.sh Aq_live L0b/dist_m2_live 5405 "gate A: main live build, the Almanac routes, quick cases" --cases quick --routes app-today,app-day,app-month,app-year
bash $S/W1/run_gate.sh Bq_live W1/dist_w1_live 5406 "gate B: the stack 8cb8ac27 live build, the Almanac routes, quick cases" --cases quick --routes app-today,app-day,app-month,app-year
date -u > $S/W1/gate/REST.done
