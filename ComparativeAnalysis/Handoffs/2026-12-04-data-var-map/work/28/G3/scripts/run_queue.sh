#!/bin/bash
# G3: the whole capture queue, one capture after another through the limiter. It waits for a runner already at work
# and for the two final builds, then goes on. Resumable: run it again (a finished capture is skipped).
#   setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_queue.sh > /dev/null 2>&1 &
# Ended when scratchpad/G3/cap/C_dev.log ends with "C_dev exit 0".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
while pgrep -f "scripts/run_cap.sh" > /dev/null; do sleep 20; done
until grep -q "^exit 0" $S/G3/build_b2_dev.log 2>/dev/null; do sleep 20; done
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh A_live:dist_base_live:5350 A_dev:dist_base_dev:5351 B_live:dist_b2_live:5352 B_dev:dist_b2_dev:5353 C_live:dist_base_live:5354:quick C_dev:dist_base_dev:5355:quick
