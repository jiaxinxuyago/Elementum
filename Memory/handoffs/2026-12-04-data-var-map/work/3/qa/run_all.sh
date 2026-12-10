#!/bin/sh
# Runs every reader of this folder. With no argument: the real tree. With a path: a copy of the repo (QA_ROOT). Reads only.
cd "$(dirname "$0")"
[ -n "$1" ] && export QA_ROOT="$1" && export GIT_ROOT=/home/user/elementum
for s in check_pages check_axes_vars check_totals_flags check_flags_vs_phase2 check_xlsx check_slim check_rea01 check_old_vars check_rules_left_out check_house; do echo "### $s"; python3 $s.py 2>&1 | cut -c1-400; done
