#!/bin/bash
# The checker's runs: charts and dates the builder's sweep did not use. Three at once.
Q=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa5
G=/home/user/elementum/Elementum_App/src/components/dev/dataVarMap.generated.json
cd "$(dirname "$0")"
echo "start $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"
run() { node walk.mjs "$1" "$2" "$3" "$Q/w2/$1-$2-$3$5.jsonl" "$4" "$6" 2>&1 | sed "s/^/[$1 $2 $3] /"; echo "   done $1 $2 $3 at $(date -u +%H:%M:%S) map $(md5sum < $G | cut -c1-12)"; }
export -f run; export Q G
cat <<LIST | xargs -P 3 -L 1 bash -c 'run "$@"' _
A advisor 844 all
A free 844 all
B advisor 844 all -d2027 2027-03-10T09:00:00
A seeker 844 all
B free 844 all -d2026 2026-08-17T09:00:00
A advisor 667 domain,chapters,stars,blueprint,almread
E seeker 667 domain,chapters,stars,blueprint,almread
C free 844 chapters,dmshort,stars,daycond
C advisor 844 chapters,dmshort,stars,daycond
D advisor 844 meet
E advisor 844 all
E free 844 all -d2027b 2027-06-20T15:00:00
B seeker 667 domain,chapters,stars,blueprint,almread
LIST
echo "end $(date -u +%H:%M:%S)"
