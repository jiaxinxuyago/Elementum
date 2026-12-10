#!/bin/bash
# one case of the re-check on the scratch copy r4/wt, reset from wtG (never touched) before and after.
# Usage: case.sh <case>   (SRC=1 for a case that changes the map's source: the ordered run is tried after)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; G=$S/wtG; K=$S/r4/wt; C=$1; O=$S/r4/m2/$C.log
reset(){ rm -rf /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Reading /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/src /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/tools; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Reading /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Reading; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Elementum_App/src /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/src; cp -a /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG/Elementum_App/tools /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/r4/wt/Elementum_App/tools; }
census(){ grep -rhoE "RK [a-zA-Z0-9 ]+" $K/Reading/Database/templates/by_axis/json --include=*.template.json 2>/dev/null | sort | uniq -c | tr -s " " | tr "\n" ";"; }
lost(){ [ "$1" = "$(census)" ] && echo "every typed phrase is on disk as often as before" || echo "WORDS CHANGED: before [$1] now [$(census)]"; }
words(){ grep -rlE "RK [a-z]" $K/Reading/Database/templates/by_axis/json 2>/dev/null | sed "s|$K/Reading/Database/templates/by_axis/json/||" | tr "\n" " "; }
{
echo "=== CASE $C"
reset
F=$(node $S/r4/mut.mjs $K $C) || { echo "mutation failed"; exit 1; }
echo "file: $F"; echo "sha before: $(sha256sum $K/$F 2>/dev/null | cut -c1-16)"; echo "words on disk before: $(words)"; C0=$(census); echo "phrases before: $C0"
echo "--- map tool"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs 2>&1; echo "EXIT $?") | grep -v '^  documents' | cut -c1-400
echo "sha after map: $(sha256sum $K/$F 2>/dev/null | cut -c1-16)"; echo "words after map: $(words)"; echo "after the map tool: $(lost "$C0")"
echo "--- check"; (cd $K/Elementum_App && node tools/build-data-var-map.mjs --check 2>&1; echo "EXIT $?") | cut -c1-400
echo "--- recount"; (cd $K/Elementum_App && node tools/qa-data-var-map.mjs 2>&1; echo "EXIT $?") | grep -i -A3 'template\|EXIT\|value' | cut -c1-300 | head -14
if [ -n "$SRC" ]; then
echo "--- ordered: twin only if the map tool ends with exit 0, then the map tool, then --check"
M=$(cd $K/Elementum_App && node tools/build-data-var-map.mjs >/dev/null 2>&1; echo $?); echo "map again EXIT $M"
if [ "$M" = 0 ]; then (cd $K/Elementum_App && node tools/build-template-twins.mjs 2>&1; echo "EXIT $?") | grep -v '^✓ \(91\|corpus\|109\|311\|258\)' | cut -c1-400; (cd $K/Elementum_App && node tools/build-data-var-map.mjs 2>&1 | tail -3; node tools/build-data-var-map.mjs --check 2>&1 | tail -4); fi
echo "words at the end: $(words)"
else
echo "--- twin variant: reset, map (exit 0), mutate, twin"
reset; (cd $K/Elementum_App && node tools/build-data-var-map.mjs >/dev/null 2>&1; echo "map EXIT $?")
F=$(node $S/r4/mut.mjs $K $C); C1=$(census); H1=$(sha256sum $K/$F | cut -c1-16)
(cd $K/Elementum_App && node tools/build-template-twins.mjs 2>&1; echo "EXIT $?") | grep -v '^✓ \(91\|corpus\|109\|311\|258\)' | cut -c1-400
echo "twin: sha $H1 -> $(sha256sum $K/$F 2>/dev/null | cut -c1-16)"; echo "words after twin: $(words)"; echo "after the twin tool: $(lost "$C1")"
fi
} > $O 2>&1
reset
