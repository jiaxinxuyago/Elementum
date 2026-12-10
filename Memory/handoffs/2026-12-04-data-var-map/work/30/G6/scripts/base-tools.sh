#!/bin/bash
# baseline outputs of every tool G6 changes, run in a tree: base-tools.sh <Elementum_App> <outdir>
cd "$1" || exit 1; O="$2"; mkdir -p "$O"
for t in "qa-data-var-map.mjs --all" "qa-depth-golden.mjs" "qa-year-coverage.mjs" "qa-domains-coverage.mjs" "qa-domains-shape.mjs" "qa-reading-coverage.mjs" "qa-measures-spread.mjs" "qa-almanac-golden.mjs"; do
  n=$(echo $t | cut -d' ' -f1 | sed 's/\.mjs//'); s=$(date +%s)
  node tools/$t > "$O/$n.out.txt" 2>&1; echo "$n exit $? $(( $(date +%s)-s ))s" >> "$O/exits.txt"
done
sha1sum workers/push/almanacCopy.js >> "$O/exits.txt"
echo done >> "$O/exits.txt"
