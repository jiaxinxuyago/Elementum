#!/bin/bash
# B26 R4: main's two builds (live, then VITE_DEVTOOLS=1), in a scratch worktree of origin/main. The dists are kept in the scratchpad.
cd /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtR4main/Elementum_App || exit 1
env -u VITE_DEVTOOLS npm run build > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/build-main.log 2>&1; echo "exit $?" >> /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/build-main.log
rm -rf /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/R4-dist-main && cp -r dist /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/R4-dist-main
VITE_DEVTOOLS=1 npm run build > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/build-dev-main.log 2>&1; echo "exit $?" >> /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/build-dev-main.log
rm -rf /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/R4-distdev-main && cp -r dist /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/R4-distdev-main
echo done > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/build-main.done
