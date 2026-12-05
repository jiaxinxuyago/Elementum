#!/bin/bash
# round 5: the checker's case4.sh, with the reset by copying from wtG (never touched) into r4/wt
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; K=$S/r4/wt; C=$1; O=$S/r5/m5/$C.log; export R3DIR=$S/r5/r3
reset(){ rm -rf /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Reading /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/src /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/tools; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Reading /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Reading; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Elementum_App/src /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/src; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Elementum_App/tools /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/tools; }
words(){ grep -rhoE 'RK [^"\\]*' $K/Reading/Database/templates/by_axis/json --include=*.template.json 2>/dev/null | sort | uniq -c | sed 's/^ *//' | tr '\n' ';'; }
{
echo "=== CASE $C"
reset
F=$(node $S/r5/mut.mjs $K $C) || { echo "mutation failed"; exit 1; }
echo "file: $F"; echo "sha before: $(sha256sum $K/$F | cut -c1-16)"; W0=$(words); echo "words before: $W0"
echo "--- check first"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs --check 2>&1; echo "EXIT $?") | grep -v '502 files' | cut -c1-500
echo "--- map tool"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs 2>&1; echo "EXIT $?") | grep -v '^  documents' | cut -c1-500
echo "sha after map: $(sha256sum $K/$F 2>/dev/null | cut -c1-16)"; W1=$(words); [ "$W0" = "$W1" ] && echo "WORDS SAME after map" || echo "WORDS CHANGED after map: $W1"
echo "--- check"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs --check 2>&1; echo "EXIT $?") | grep -v '502 files' | cut -c1-500
if [ -n "$SRC" ]; then
  M=$(cd $K/Elementum_App && node tools/build-data-var-map.mjs >/dev/null 2>&1; echo $?); echo "map again EXIT $M"
  if [ "$M" = 0 ]; then (cd $K/Elementum_App && node tools/build-template-twins.mjs 2>&1 | grep -v '^✓'; echo "twin EXIT ${PIPESTATUS[0]}"); fi
else
  echo "--- twin variant: reset, map (exit 0), mutate, twin"
  reset; (cd $K/Elementum_App && node tools/build-data-var-map.mjs >/dev/null 2>&1; echo "map EXIT $?")
  F=$(node $S/r5/mut.mjs $K $C); W0=$(words)
  (cd $K/Elementum_App && node tools/build-template-twins.mjs 2>&1; echo "EXIT $?") | grep -v '^✓ \(91\|corpus\|109\|311\|258\|359\)' | cut -c1-500
fi
W2=$(words); [ "$W0" = "$W2" ] && echo "WORDS SAME at end" || echo "WORDS CHANGED at end: $W2"
} > $O 2>&1
reset
