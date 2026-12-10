#!/bin/bash
# one walker job: DOORS chart tier out parts date persons
cd "$(dirname "$0")"
d="$6"; [ "$d" = "-" ] && d=""
DOORS=$1 node walk.mjs "$2" "$3" "$4" "$5" "$d" "$7" >> "$(dirname "$4")/runner.out" 2>&1
