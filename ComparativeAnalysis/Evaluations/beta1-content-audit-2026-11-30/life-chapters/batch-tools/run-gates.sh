#!/bin/sh
# Builds the batch files and runs the three gates and the per-page check. Usage: sh batch-tools/run-gates.sh <pages.json>
H="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$H/../../../../.." && pwd)"
node "$H/build.mjs" || exit 1
G="$R/ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/gate.mjs"
echo "== section gate, the landing set over the live station"; node "$G" "$H/base.json" "$H/overlay.json" | tail -${TAILN:-40}
echo "== section gate, the landing set and the new keys"; node "$G" "$H/base.json" "$H/overlay.json" "$H/overlay-new.json" | tail -${TAILN:-40}
echo "== Almanac gate, every year landing"; node "$R/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/batch/gate.mjs" "$H/almanac-land.json" | tail -${TAILN:-40}
if [ -n "$1" ]; then echo "== per-page check"; node "$H/page-check.mjs" "$1" "$H/../batch.json" $2; fi
