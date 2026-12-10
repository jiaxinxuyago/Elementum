#!/bin/bash
# B26 S7: the six generators, dm-pools, push-copy and the export check, every mode, each from the committed tree, on a
# scratch worktree of the S7 commit: none may drop or change a key or a word of the 7 S7 station files.
# Usage: prove-generators.sh <S7 commit> > prove-generators.out.txt 2>&1
set -u
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtS7gen
J=Reading/Database/templates/by_axis/json
FILES="00_NAMED/STRUCTURE/structures.json 00_NAMED/GATE/gates.json 00_NAMED/POLE/poles.json 00_NAMED/DOMAIN/domains.json 00_NAMED/STRUCTURE_STATUS/structure_status.json 00_NAMED/SHOWN/shown.json 00_NAMED/BOND/bonds.json"
git -C /home/user/elementum worktree remove --force $W 2>/dev/null; git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1; ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules; cd $W/Elementum_App
snap() { rm -rf $S/s7gsnap-$1; mkdir -p $S/s7gsnap-$1; (cd $W/$J && cp --parents $FILES $S/s7gsnap-$1/ 2>/dev/null); }
reset() { git -C $W checkout -q -- . ; git -C $W clean -fdq -- Reading Elementum_App/src Elementum_App/tools Elementum_App/workers 2>/dev/null; }
snap 0
echo "== The generators and the export check, every mode, each from the committed tree ($1): the 7 files stay as they are"
for t in "build-almanac-content.mjs" "build-almanac-content.mjs --check" "build-almanac-content.mjs --adopt" \
         "build-chapters-content.mjs" "build-chapters-content.mjs --check" "build-chapters-content.mjs --adopt" "build-chapters-content.mjs --all" "build-chapters-content.mjs --fix" "build-chapters-content.mjs --polish" "build-chapters-content.mjs --retire" "build-chapters-content.mjs --why" \
         "build-depth-content.mjs" "build-depth-content.mjs --check" "build-depth-content.mjs --adopt" \
         "build-domains-content.mjs" "build-domains-content.mjs --check" \
         "build-stars-content.mjs" "build-stars-content.mjs --check" "build-stars-content.mjs --adopt" "build-stars-content.mjs --all" "build-stars-content.mjs --why" \
         "build-year-content.mjs" "build-year-content.mjs --check" "build-year-content.mjs --adopt" "build-year-content.mjs --gate" \
         "build-dm-pools.mjs" "build-dm-pools.mjs --check" "build-push-copy.mjs" \
         "export-reading-templates.mjs" "export-reading-templates.mjs --check" "datamap/members.mjs"; do
  timeout 300 node tools/$t > $S/s7gtool.log 2>&1; rc=$?
  snap 1
  if diff -rq $S/s7gsnap-0 $S/s7gsnap-1 >/dev/null; then r="the 7 files the same"; else r="the 7 files DIFFER"; fi
  echo "  node tools/$t: exit $rc, $(git -C $W status --short | wc -l) files of the tree changed$(git -C $W status --short | head -3 | awk '{printf " [%s]", $2}'), $r"
  reset
done
echo "  not run: export-reading-templates.mjs --harvest (the rules forbid it)"
git -C /home/user/elementum worktree remove --force $W
rm -rf $S/s7gsnap-* $S/s7gtool.log
