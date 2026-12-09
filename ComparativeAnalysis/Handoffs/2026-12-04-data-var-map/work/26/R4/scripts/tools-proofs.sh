#!/bin/bash
# B26 R4: the plants, the lock proof and the tools proofs of both batches on the mended head, one after the other.
cd /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/scripts
./mend-proof.sh ac776212 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/mend-proof.out.txt 2>&1
./lock-proof.sh ac776212 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/lock-proof.out.txt 2>&1
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S8/scripts/tools-proof/prove-tools.sh ac776212 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-tools-S8.out.txt 2>&1
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S7/scripts/tools-proof/prove-tools.sh 35fac327 ac776212 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-tools-S7.out.txt 2>&1
bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/S7/scripts/tools-proof/prove-generators.sh ac776212 > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/prove-generators-S7.out.txt 2>&1
echo done > /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/26/R4/logs/tools-proofs.done
