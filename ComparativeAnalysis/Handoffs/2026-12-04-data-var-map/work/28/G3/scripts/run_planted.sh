#!/bin/bash
# G3: the planted break's capture (quick cases), after the queue. Resumable: run it again.
#   setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_planted.sh > /dev/null 2>&1 &
# Ended when scratchpad/G3/cap/P_live.log ends with "P_live exit 0".
while pgrep -f "scripts/run_queue.sh|scripts/run_cap.sh" > /dev/null; do sleep 20; done
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh P_live:dist_planted_live:5356:quick
