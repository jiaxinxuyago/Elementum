#!/bin/bash
# B32 step 5: every mode of every generator, dm-pools, push-copy and the export check, each from the committed tree,
# on a scratch worktree of the given commit: none may drop or change a B32 key, a row of __to_write or a B32
# provenance row of the 62 station files B32 touched.
# Usage: prove-generators.sh <commit> > out 2>&1
set -u
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
P=$(cd "$(dirname "$0")" && pwd)
W=$S/wt27gen
J=Reading/Database/templates/by_axis/json
git -C /home/user/elementum worktree remove --force $W 2>/dev/null; git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1; ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules; cd $W/Elementum_App
FILES=$(cd $W/$J && ls ELEMENT_GOD/*.json FUNCTION_METRICS/*.json TEMPLATED/tpl_almanac.json 00_NEW_AXES/1_TO_WRITE/*MEASURE*/*.json | grep -v "\.template\.json$")
echo "station files B32 touched: $(echo "$FILES" | wc -l)"
snap() { rm -rf $S/b32snap-$1; mkdir -p $S/b32snap-$1; (cd $W/$J && echo "$FILES" | xargs -d '\n' cp --parents -t $S/b32snap-$1/); }
reset() { git -C $W checkout -q -- . ; git -C $W clean -fdq -- Reading Elementum_App/src Elementum_App/tools Elementum_App/workers 2>/dev/null; }
snap 0
echo "== Every mode, each from the committed tree ($1)"
for t in "build-almanac-content.mjs" "build-almanac-content.mjs --check" "build-almanac-content.mjs --adopt" \
         "build-chapters-content.mjs" "build-chapters-content.mjs --check" "build-chapters-content.mjs --adopt" "build-chapters-content.mjs --all" "build-chapters-content.mjs --fix" "build-chapters-content.mjs --polish" "build-chapters-content.mjs --retire" "build-chapters-content.mjs --why" \
         "build-depth-content.mjs" "build-depth-content.mjs --check" "build-depth-content.mjs --adopt" \
         "build-domains-content.mjs" "build-domains-content.mjs --check" \
         "build-stars-content.mjs" "build-stars-content.mjs --check" "build-stars-content.mjs --adopt" "build-stars-content.mjs --all" "build-stars-content.mjs --why" \
         "build-year-content.mjs" "build-year-content.mjs --check" "build-year-content.mjs --adopt" "build-year-content.mjs --gate" \
         "build-dm-pools.mjs" "build-dm-pools.mjs --check" "build-push-copy.mjs" \
         "export-reading-templates.mjs" "export-reading-templates.mjs --check" "qa-domains-gate.mjs --au" "datamap/members.mjs" \
         "build-reading-content.mjs" "build-reading-content.mjs --check" "datamap/lockBase.mjs --check" \
         "build-data-var-map.mjs" "build-data-var-map.mjs --check" "build-template-twins.mjs" "build-template-twins.mjs --restore" \
         "sync-md-to-station.mjs --dry" "sync-md-to-station.mjs --check" "sync-md-to-station.mjs"; do
  timeout 600 node tools/$t > $S/b32tool.log 2>&1; rc=$?
  snap 1
  r=$(node $P/keys-kept.mjs $S/b32snap-0 $S/b32snap-1 | tail -1)
  echo "  node tools/$t: exit $rc, $(git -C $W status --short | wc -l) files of the tree changed$(git -C $W status --short | head -3 | awk '{printf " [%s]", $2}'). $r"
  node $P/keys-kept.mjs $S/b32snap-0 $S/b32snap-1 | grep "^  " | head -5
  reset
done
echo "  not run: export-reading-templates.mjs --harvest (the rules forbid it). It rebuilds the station from code and would write over every key the station alone holds, as on main."
git -C /home/user/elementum worktree remove --force $W
rm -rf $S/b32snap-* $S/b32tool.log
