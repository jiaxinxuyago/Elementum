#!/bin/bash
# Second buddy check: a second batch of walks, so the count of paths that resolve stands on the charts and tiers of the first check.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
Q=$S/qa5r2
G=/home/user/elementum/Elementum_App/src/components/dev/dataVarMap.generated.json
cd "$(dirname "$0")"
echo "start $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"
run() { QA_BASE=http://localhost:5200/ node --import $S/pwpatch.mjs walk.mjs "$1" "$2" "$3" "$Q/w/$1-$2-$3$5.jsonl" "$4" "$6" 2>&1 | sed "s/^/[$1 $2 $3] /"; echo "   done $1 $2 $3 at $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"; }
export -f run; export Q G S
cat <<LIST | xargs -P 2 -L 1 bash -c 'run "$@"' _
A advisor 844 all
A seeker 844 all
C advisor 844 chapters,dmshort,stars,daycond
C free 844 chapters,dmshort,stars,daycond
D advisor 844 meet
E advisor 844 all
A free 844 all
LIST
echo "end $(date -u +%H:%M:%S)"
