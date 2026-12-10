#!/bin/bash
# B26 S7: from the tools commit to the built batch. Run once on a tree that holds the tool rule and none of the S7 words.
#   bash build.sh <worktree root>
set -u
W="$1"; S="$(cd "$(dirname "$0")" && pwd)"; L="$S/../logs"; mkdir -p "$L"
IDS="code.chartDepth.STRUCTURE_NAME code.positions.GATES code.MergedViews.pillOf code.AlmanacViews.energy_row code.positions.DOMAIN_TAXONOMY code.domainsResolve.OWN code.depthResolve.statusLabel code.depthResolve.need_label code.depthResolve.bond_label code.BlueprintFigures.TIE_ZH"
step() { local name="$1"; shift; "$@" > "$L/$name.log" 2>&1; local rc=$?; echo "$name exit $rc: $(grep -E 'wrote|current|written|agree' "$L/$name.log" | tail -1 | cut -c1-160)"; return $rc; }
node "$S/spec.mjs" "$W" > "$S/spec.out.json" || exit 1
node "$S/write-station.mjs" "$W" | head -1 || exit 1
node "$S/switch-records.mjs" "$W" || exit 1
cd "$W/Elementum_App" || exit 1
step map0 node tools/build-data-var-map.mjs || exit 1
step lockbase node tools/datamap/lockBase.mjs --write $IDS || exit 1
bash "$S/steps.sh" "$W"
