#!/bin/bash
# G3: the whole capture queue, one capture after another through the limiter (--par 2). Order since 06:06 UTC, because
# the two slots are shared with three other agents: first the quick cases of the final head and the control (text and
# pixels of the four quick cases), the dev build on all cases, the planted break, and last the live build on all cases.
# Resumable: run it again (a finished capture is skipped, finished jobs are read back).
#   setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_queue.sh > /dev/null 2>&1 &
# Ended when scratchpad/G3/cap/B_live.log ends with "B_live exit 0" after the line "second pass: all cases".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
while pgrep -f "scripts/run_cap.sh" > /dev/null; do sleep 20; done
until grep -q "^exit 0" $S/G3/build_b2_dev.log 2>/dev/null; do sleep 20; done
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh B_live:dist_b2_live:5352:quick C_live:dist_base_live:5354:quick B_dev:dist_b2_dev:5353 C_dev:dist_base_dev:5355:quick P_live:dist_planted_live:5356:quick
grep -q "second pass: all cases" $S/G3/cap/B_live.log || echo "second pass: all cases" >> $S/G3/cap/B_live.log
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh B_live:dist_b2_live:5352
