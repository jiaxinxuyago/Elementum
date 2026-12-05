#!/bin/bash
R=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r5
for c in value beside textkey written inpointer pointerkey header newkey nestedkey dupslot looserow escaped bom trailing sorted pretty objvalue valueonpointer seal renameslot moved movedwords copied loosestring whynote pyjson pyjsonnote linevalue twicekey twicehead strayrowwhy r3seal r3sealhead r3sealrow duprow mf1all pyjsonwords unsealed unsealedsame noseal straypairwhy strayvalue strayroweq strayclean; do bash $R/case5.sh $c; done
for c in dropvar renamevar renamevarwords member memberwords forms nextsign stationgains behindvalue dropvarwords renamevarall renamevarslots; do SRC=1 bash $R/case5.sh $c; done
echo ALLDONE > $R/m5/_done
