#!/bin/bash
# bash run_devfixes.sh <out dir> <suffix> : every fix of the three batches on the dev server already running on 5222.
OUT=$1; SUF=$2; B=http://localhost:5222/; T=$(cd "$(dirname "$0")/../../10" && pwd); mkdir -p $OUT; H=$(cd "$(dirname "$0")/.." && pwd)
cd $T
node capture.mjs $B $OUT/b1 dev $SUF 2>&1 | sed 's/^/[b1] /'
node f15.mjs $B $OUT/b1/F15_$SUF.png 2>&1 | sed 's/^/[F15] /'
node probe8.mjs $B 2>&1 | sed 's/^/[before view] /'
node b2/f17.mjs $B $OUT/f17 $SUF 2>&1 | sed 's/^/[F17] /'
node b2/f17.mjs $B $OUT/f17 ${SUF}_beforeview before 2>&1 | sed 's/^/[F17 before view] /'
node b3/f1_doors.mjs $B $OUT/doors $SUF 2>&1 | sed 's/^/[F1 doors] /'
node b3/f9_f6.mjs $B $OUT/f9f6 $SUF dev 2>&1 | sed 's/^/[F9 F6] /'
node $H/scripts/doors_any.mjs $B $OUT/anydoors $SUF 2>&1 | sed "s/^/[any doors] /"
node $H/scripts/reveal_door.mjs $B $OUT/reveal $SUF 2>&1 | sed "s/^/[reveal] /"
