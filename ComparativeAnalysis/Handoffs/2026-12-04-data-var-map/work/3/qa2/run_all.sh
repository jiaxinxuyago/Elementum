#!/bin/sh
# Second check. Runs every reader of this folder on the real tree, or on a copy of the repo given as the first argument. Reads only.
cd "$(dirname "$0")"
[ -n "$1" ] && export QA_ROOT="$1" && export GIT_ROOT=/home/user/elementum
for s in check_pages check_axes_vars check_totals_flags check_xlsx check_slim check_rea01 check_rules_left_out check_house; do echo "### $s"; python3 $s.py 2>&1 | cut -c1-400; done
