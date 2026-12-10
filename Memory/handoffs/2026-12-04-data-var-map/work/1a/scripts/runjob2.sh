#!/bin/bash
# one disclosure-pass job: DOORS chart tier out parts date persons onlyrx
cd "$(dirname "$0")"
d="$6"; [ "$d" = "-" ] && d=""
o="$8"; [ "$o" = "-" ] && o=""
DOORS=$1 ONLYRX="$o" node walk.mjs "$2" "$3" "$4" "$5" "$d" "$7" >> "$(dirname "$4")/runner2.out" 2>&1
