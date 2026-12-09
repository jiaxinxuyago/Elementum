#!/bin/bash
SP=$1; L=$SP/r4c_logs; : > $L/builds.txt
for w in wtR4c0 wtR4c; do
  cd $SP/$w/Elementum_App
  env -u VITE_DEVTOOLS npm run build > $L/build_live_$w.log 2>&1; echo "$w live build exit $?" >> $L/builds.txt; mv dist $SP/r4c/dist_live_$w
  VITE_DEVTOOLS=1 npm run build > $L/build_dev_$w.log 2>&1; echo "$w dev build exit $?" >> $L/builds.txt; mv dist $SP/r4c/dist_dev_$w
  echo "$w status after builds: $(cd .. && git status --short | wc -l)" >> $L/builds.txt
done
echo DONE >> $L/builds.txt
