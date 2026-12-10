#!/bin/bash
# Re-walk of the screens that differed in the gate walk of wave 1. $1 = A (main, dist_m2_live) or B (the stack, dist_w3_live). Shots none.
# RESUME: setsid nohup bash /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/run_rewalk.sh A|B > /dev/null 2>&1 &   Ended when /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/W1/gate/RW_$1.done exists.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
side=$1; if [ "$side" = A ]; then d=L0b/dist_m2_live; p=5460; else d=W1/dist_w3_live; p=5470; fi
bash $S/W1/run_gate.sh R${side}1 $d $((p+1)) "rewalk $side: c08 free step1" --cases c08 --tiers free --routes step1 --shots none
bash $S/W1/run_gate.sh R${side}2 $d $((p+2)) "rewalk $side: c08 seeker month and friends" --cases c08 --tiers seeker --routes app-month,compat-friends --shots none
bash $S/W1/run_gate.sh R${side}3 $d $((p+3)) "rewalk $side: c13 seeker today" --cases c13 --tiers seeker --routes app-today --shots none
bash $S/W1/run_gate.sh R${side}4 $d $((p+4)) "rewalk $side: c08 advisor reading and reveal, cap 400" --cases c08 --tiers advisor --routes app-reading,reveal --max-states 400 --shots none
date -u > $S/W1/gate/RW_$side.done
