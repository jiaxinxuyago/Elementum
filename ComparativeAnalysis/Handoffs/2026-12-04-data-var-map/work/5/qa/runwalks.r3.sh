#!/bin/bash
# Second buddy check: the walks. The three runs at 667 of the first check (its 17 wrong stops), and two runs at 844
# with charts the builder's sweep does not use. Three at once. Records in the scratch folder qa5r3/w.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
Q=$S/qa5r3
G=/home/user/elementum/Elementum_App/src/components/dev/dataVarMap.generated.json
cd "$(dirname "$0")"
echo "start $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"
run() { QA_BASE=http://localhost:5200/ node --import $S/pwpatch.mjs walk.mjs "$1" "$2" "$3" "$Q/w/$1-$2-$3$5.jsonl" "$4" "$6" 2>&1 | sed "s/^/[$1 $2 $3] /"; echo "   done $1 $2 $3 at $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"; }
export -f run; export Q G S
cat <<LIST | xargs -P 3 -L 1 bash -c 'run "$@"' _
A advisor 667 domain,chapters,stars,blueprint,almread
B seeker 667 domain,chapters,stars,blueprint,almread
E seeker 667 domain,chapters,stars,blueprint,almread
B advisor 844 all
E free 844 all -d2026 2026-08-17T09:00:00
LIST
echo "end $(date -u +%H:%M:%S)"
