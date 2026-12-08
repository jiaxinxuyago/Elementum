#!/bin/bash
# B26 S7: the live build (no VITE_DEVTOOLS) of the S7 tree against the live build of main, file by file.
#   bash dist-compare.sh <worktree root> <main ref>
set -u
W="$1"; MAIN="$2"; S="$(cd "$(dirname "$0")" && pwd)"; L="$S/../logs"; SP=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; M=$SP/wtS7main
git -C /home/user/elementum worktree remove --force $M 2>/dev/null
git -C /home/user/elementum worktree add --detach $M "$MAIN" >/dev/null 2>&1; ln -s /home/user/elementum/Elementum_App/node_modules $M/Elementum_App/node_modules
(cd "$W/Elementum_App" && rm -rf dist && env -u VITE_DEVTOOLS npm run build > "$L/build.log" 2>&1; echo "build of S7 ($(git -C "$W" rev-parse --short=8 HEAD)): exit $?")
(cd "$M/Elementum_App" && rm -rf dist && env -u VITE_DEVTOOLS npm run build > "$L/build-main.log" 2>&1; echo "build of main ($(git -C "$M" rev-parse --short=8 HEAD)): exit $?")
diff -rq "$W/Elementum_App/dist" "$M/Elementum_App/dist" > "$L/dist-diff.txt" 2>&1; echo "diff -rq exit $?, $(wc -l < "$L/dist-diff.txt") lines in logs/dist-diff.txt"
echo "files in the S7 dist: $(find "$W/Elementum_App/dist" -type f | wc -l), in main's: $(find "$M/Elementum_App/dist" -type f | wc -l)"
for w in DevBar data-devbar dataVarMap reading-content; do echo "  '$w' in the S7 dist: $(grep -rl "$w" "$W/Elementum_App/dist" 2>/dev/null | wc -l) files"; done
git -C /home/user/elementum worktree remove --force $M
