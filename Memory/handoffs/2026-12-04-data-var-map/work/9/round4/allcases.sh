#!/bin/bash
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; R=$S/r4
SRCC="behindvalue dropvar forms member memberwords nextsign renamevar renamevarwords stationgains dropvarwords renamevarall"
PLAIN="value beside textkey written inpointer pointerkey header newkey nestedkey dupslot looserow escaped bom trailing sorted pretty objvalue valueonpointer seal renameslot moved movedwords copied whynote duprow mf1all linevalue pyjson pyjsonwords twicekey unsealed unsealedsame noseal"
for c in $PLAIN; do bash $R/case.sh $c; done
for c in $SRCC; do SRC=1 bash $R/case.sh $c; done
