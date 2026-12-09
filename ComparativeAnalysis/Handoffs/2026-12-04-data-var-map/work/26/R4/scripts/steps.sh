#!/bin/bash
# B26 R4: the deterministic steps after a change to a hand-kept file or a tool: the map tool, the twin tool, the map
# tool twice, its check, the content tool and its check, the lock check, the sync check. Stops at the first that fails.
#   steps.sh <worktree root> <log name>
set -u
W="$1"; NAME="$2"; HERE=$(cd "$(dirname "$0")" && pwd); L="$HERE/../logs"
cd "$W/Elementum_App" || exit 1
step() { local n="$1"; shift; "$@" > "$L/$NAME-$n.log" 2>&1; local rc=$?; echo "  $n exit $rc: $(grep -E 'wrote|current|written again|agree|moved|✗' "$L/$NAME-$n.log" | tail -1 | cut -c1-150)"; return $rc; }
H0=$(python3 -c "import json,hashlib,sys;d=json.load(open('src/content/reading-content.json'));print(hashlib.sha256(json.dumps(d['variables'],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:16])")
step map1 node tools/build-data-var-map.mjs || exit 1
step twin node tools/build-template-twins.mjs || exit 1
step map2 node tools/build-data-var-map.mjs || exit 1
step map3 node tools/build-data-var-map.mjs || exit 1
step map-check node tools/build-data-var-map.mjs --check || exit 1
step content node tools/build-reading-content.mjs || exit 1
step content-check node tools/build-reading-content.mjs --check || exit 1
step lock-check node tools/datamap/lockBase.mjs --check || exit 1
step sync-check node tools/sync-md-to-station.mjs --check || exit 1
H1=$(python3 -c "import json,hashlib,sys;d=json.load(open('src/content/reading-content.json'));print(hashlib.sha256(json.dumps(d['variables'],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:16])")
echo "  the words of the content file (every unit of every variable): $( [ "$H0" = "$H1" ] && echo "unchanged ($H1)" || echo "CHANGED $H0 to $H1")"
