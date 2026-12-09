#!/bin/bash
SP=$1; L=$SP/b32_logs; : > $L/builds.txt
for w in wtB32c0 wtB32c; do cd $SP/$w/Elementum_App
  env -u VITE_DEVTOOLS npm run build > $L/build_live_$w.log 2>&1; echo "$w live build exit $?" >> $L/builds.txt; mv dist $SP/b32/dist_live_$w
  VITE_DEVTOOLS=1 npm run build > $L/build_dev_$w.log 2>&1; echo "$w dev build exit $?" >> $L/builds.txt; mv dist $SP/b32/dist_dev_$w
  echo "$w status after builds: $(cd .. && git status --short | wc -l)" >> $L/builds.txt; done
$SP/r3c/gates.sh $SP/wtB32c $L > /dev/null 2>&1
(cd $SP/wtB32c/Elementum_App && node tools/datamap/lockBase.mjs --check > $L/lockbase.log 2>&1; echo "lockBase --check exit $? | $(tail -1 $L/lockbase.log)" >> $L/gates.txt)
echo DONE >> $L/builds.txt
