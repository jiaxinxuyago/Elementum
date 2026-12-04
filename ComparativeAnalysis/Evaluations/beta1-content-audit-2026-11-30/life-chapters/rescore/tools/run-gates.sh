#!/bin/sh
# Re-score corrective batch (2026-12-04): rebuilds rescore/batch.json and batch-new-keys.json from tools/src_*.py (old read
# from the live station now), then runs both gates, the law check, the per-page check before and after, and the measures.
# It touches nothing outside rescore/. Usage: sh rescore/tools/run-gates.sh
export PYTHONDONTWRITEBYTECODE=1
H="$(cd "$(dirname "$0")" && pwd)"; RS="$H/.."; R="$(cd "$H/../../../../../.." && pwd)"
G="$R/ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/gate.mjs"
python3 "$H/build.py" || exit 1
echo "== section gate, the landing set over the live station"; node "$G" "$H/base.json" "$H/overlay.json" | tail -3
echo "== section gate, the landing set and the new keys"; node "$G" "$H/base.json" "$H/overlay.json" "$H/overlay-new.json" | tail -3
echo "== section gate, the same with --all (the polish rules on every unit)"; node "$G" "$H/base.json" "$H/overlay.json" "$H/overlay-new.json" --all | tail -3
echo "== Almanac gate, every year landing as it stands after the batch"; node "$R/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/batch/gate.mjs" "$H/almanac-land.json" | tail -3
echo "== law check"; node "$H/law-check.mjs"
echo "== per-page check, the 120 re-score pages, BEFORE (live)"; node "$H/page-check.mjs" "$RS/pages.json" --list
echo "== per-page check, AFTER (batch laid over each section)"; node "$H/page-check.mjs" "$RS/pages.json" "$RS/batch.json" --list
echo "== measures (rules 1 and 6)"; node "$H/measure.mjs" --json "$H/measures.json"
