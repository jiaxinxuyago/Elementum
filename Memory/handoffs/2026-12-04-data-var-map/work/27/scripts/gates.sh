#!/bin/bash
# B32 gates, on the worktree as committed. bash gates.sh <worktree> <main ref>
set -u
W="$1"; MAIN="$2"; S="$(cd "$(dirname "$0")" && pwd)"; L="$S/../logs"; SP=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; M=$SP/wt27main
cd "$W/Elementum_App"
echo "head: $(git -C "$W" log --oneline -1), main: $(git -C /home/user/elementum rev-parse --short=8 "$MAIN"), uncommitted files: $(git -C "$W" status --short | wc -l)"
node tools/build-data-var-map.mjs > "$L/map1.log" 2>&1; echo "1. map: exit $?, $(grep -o 'wrote [0-9]*, unchanged [0-9]*' "$L/map1.log")"
node tools/build-template-twins.mjs > "$L/twins.log" 2>&1; echo "2. twins: exit $?"
node tools/build-data-var-map.mjs > "$L/map3.log" 2>&1; echo "3. map again: exit $?, $(grep -o 'wrote [0-9]*, unchanged [0-9]*' "$L/map3.log")"
node tools/build-data-var-map.mjs --check > "$L/map4.log" 2>&1; echo "4. map --check: exit $?"
echo "   files changed by the four steps: $(git -C "$W" status --short | wc -l)"
node tools/build-reading-content.mjs --check; echo "content --check: exit $?"
node tools/sync-md-to-station.mjs --check | tail -1 | cut -c1-260; echo "md --check: exit ${PIPESTATUS[0]}"
node tools/datamap/lockBase.mjs --check | tail -1 | cut -c1-200; echo "lock --check: exit ${PIPESTATUS[0]}"
node tools/qa-data-var-map.mjs 2>&1 | grep -i "warning" | cut -c1-200
node "$S/list-to-write.mjs" . | tail -1
npx eslint . > "$L/eslint.log" 2>&1; echo "eslint: exit $?, $(tail -3 "$L/eslint.log" | grep -o '[0-9]* problems ([0-9]* errors, [0-9]* warnings)')"
npm run check > "$L/npm-check.log" 2>&1; echo "npm run check: exit $?"
git -C /home/user/elementum worktree remove --force $M 2>/dev/null
git -C /home/user/elementum worktree add --detach $M "$MAIN" >/dev/null 2>&1; ln -s /home/user/elementum/Elementum_App/node_modules $M/Elementum_App/node_modules
(cd "$W/Elementum_App" && rm -rf dist && env -u VITE_DEVTOOLS npm run build > "$L/build.log" 2>&1; echo "build of B32 ($(git -C "$W" rev-parse --short=8 HEAD)): exit $?")
(cd "$M/Elementum_App" && rm -rf dist && env -u VITE_DEVTOOLS npm run build > "$L/build-main.log" 2>&1; echo "build of main ($(git -C "$M" rev-parse --short=8 HEAD)): exit $?")
diff -rq "$W/Elementum_App/dist" "$M/Elementum_App/dist" > "$L/dist-diff.txt" 2>&1; echo "diff -rq exit $?, $(wc -l < "$L/dist-diff.txt") lines in logs/dist-diff.txt"
echo "files in the B32 dist: $(find "$W/Elementum_App/dist" -type f | wc -l), in main's: $(find "$M/Elementum_App/dist" -type f | wc -l)"
for w in DevBar data-devbar dataVarMap; do echo "  '$w' in the B32 dist: $(grep -rl "$w" "$W/Elementum_App/dist" 2>/dev/null | wc -l) files"; done
git -C "$W" diff --stat "$MAIN" HEAD -- Elementum_App/src | tail -3
git -C /home/user/elementum worktree remove --force $M
echo "uncommitted files at the end: $(git -C "$W" status --short | grep -v ' dist/' | wc -l)"
