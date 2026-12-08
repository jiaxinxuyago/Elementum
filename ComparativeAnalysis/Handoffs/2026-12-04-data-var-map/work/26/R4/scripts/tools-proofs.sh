#!/bin/bash
# B26 R4: the tools proofs of both batches on the merged head, one after the other.
# (S8's ran first, out logs/prove-tools-S8.out.txt) /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S8/scripts/tools-proof/prove-tools.sh 27885547 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-tools-S8.out.txt 2>&1
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S7/scripts/tools-proof/prove-tools.sh 7619f2bf 27885547 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-tools-S7.out.txt 2>&1
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S7/scripts/tools-proof/prove-generators.sh 27885547 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-generators-S7.out.txt 2>&1
echo done > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/tools-proofs.done
