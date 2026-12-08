#!/bin/bash
# B26 S7: the deterministic steps after any change or rebase: the four map steps, the content tool and the checks.
#   bash steps.sh <worktree root>
set -u
W="$1"; S="$(cd "$(dirname "$0")" && pwd)"; L="$S/../logs"; mkdir -p "$L"
step() { local name="$1"; shift; "$@" > "$L/$name.log" 2>&1; local rc=$?; echo "$name exit $rc: $(grep -E 'wrote|current|written|agree|moved' "$L/$name.log" | tail -1 | cut -c1-160)"; return $rc; }
cd "$W/Elementum_App" || exit 1
step map1 node tools/build-data-var-map.mjs
step twin node tools/build-template-twins.mjs
step map2 node tools/build-data-var-map.mjs
step map3 node tools/build-data-var-map.mjs
step map-check node tools/build-data-var-map.mjs --check
step content node tools/build-reading-content.mjs
step content-check node tools/build-reading-content.mjs --check
step lock-check node tools/datamap/lockBase.mjs --check
step sync-check node tools/sync-md-to-station.mjs --check
