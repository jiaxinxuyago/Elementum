#!/bin/bash
# mapsteps.sh <worktree>: the four map steps of the rules, then the content tool and its check. Prints one line each.
cd "$1/Elementum_App" || exit 1
r() { local n="$1"; shift; local out; out=$("$@" 2>&1); local e=$?; echo "$n exit $e: $(echo "$out" | grep -E 'wrote|agree|✗|warn|WARN|held|stop' | head -3 | tr '\n' ' ' | cut -c1-400)"; [ $e -ne 0 ] && echo "$out" | tail -20; return $e; }
r "map step 1" node tools/build-data-var-map.mjs || exit 1
r "twins" node tools/build-template-twins.mjs || exit 1
r "map step 3" node tools/build-data-var-map.mjs || exit 1
r "map check" node tools/build-data-var-map.mjs --check || exit 1
r "content" node tools/build-reading-content.mjs || exit 1
r "content check" node tools/build-reading-content.mjs --check || exit 1
r "md check" node tools/sync-md-to-station.mjs --check || exit 1
r "lock check" node tools/datamap/lockBase.mjs --check || exit 1
