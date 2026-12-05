#!/bin/bash
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
cd $S/wtG/Elementum_App
th() { (cd $S/wtG && find Reading/Database/templates -type f -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-16); }
wh() { (cd $S/wtG && git status --porcelain | sha256sum | cut -c1-16; git diff | sha256sum | cut -c1-16) | tr '\n' ' '; }
echo "# Gates, round 3 finished by a second builder, $(date -u +%FT%TZ), wtG on 1ddca01 plus the uncommitted round 3"
echo "worktree before: $(wh)"
run() { echo; echo "\$ $*"; "$@"; local e=$?; echo "exit $e"; return $e; }
run node tools/build-data-var-map.mjs || { echo STOP: map tool failed; exit 1; }
H0=$(th)
run node tools/build-template-twins.mjs
H1=$(th)
echo; echo "(must say wrote 0)"; run node tools/build-data-var-map.mjs
run node tools/build-data-var-map.mjs --check
run node tools/build-template-twins.mjs
H2=$(th)
echo "hash of every file under Reading/Database/templates: before the twin tool $H0, after its first run $H1, after its second run $H2"
[ "$H1" = "$H2" ] && echo "the second run of the twin tool changed nothing" || echo "THE SECOND RUN CHANGED SOMETHING"
run node tools/build-data-var-map.mjs --check
run node tools/export-reading-templates.mjs --check
echo "worktree after: $(wh)"
