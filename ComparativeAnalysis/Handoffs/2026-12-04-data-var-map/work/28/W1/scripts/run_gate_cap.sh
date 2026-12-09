#!/bin/bash
# The capped routes of the gate walk with a raised cap (the checker of L0, CHECK2: the cap of 120 leaves about 700 taps untried a build).
# Live, Free and Advisor, the three reading routes, --max-states 400, main then the stack. One capture at a time, each with its own ticket.
# RESUME: setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/run_gate_cap.sh > /dev/null 2>&1 &   Ended when /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/gate/CAP.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
bash $S/W1/run_gate.sh Ac_live L0b/dist_m2_live 5407 "gate A: main live build, c08 free and advisor, the reading routes to 400 screens" --cases c08 --tiers free,advisor --routes reveal,app-reading,app-daymaster --max-states 400
bash $S/W1/run_gate.sh Bc_live W1/dist_w1_live 5408 "gate B: the stack 8cb8ac27 live build, c08 free and advisor, the reading routes to 400 screens" --cases c08 --tiers free,advisor --routes reveal,app-reading,app-daymaster --max-states 400
date -u > $S/W1/gate/CAP.done
