#!/bin/bash
# Main's side of the rest of the gate walk (these stay valid whatever the stack becomes). One at a time, each with its own ticket.
# RESUME: setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/run_gate_A2.sh > /dev/null 2>&1 &   Ended when /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/gate/A2.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
bash $S/W1/run_gate.sh Aq_live L0b/dist_m2_live 5405 "gate A: main live build, the Almanac routes, quick cases" --cases quick --routes app-today,app-day,app-month,app-year
bash $S/W1/run_gate.sh Ac_live L0b/dist_m2_live 5407 "gate A: main live build, c08 free and advisor, the reading routes to 400 screens" --cases c08 --tiers free,advisor --routes reveal,app-reading,app-daymaster --max-states 400
date -u > $S/W1/gate/A2.done
