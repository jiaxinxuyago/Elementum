#!/bin/bash
# G2 gates on wtG2, each step skipped when its done-file exists (delete G2/gate_<step>.done to run it again).
#   setsid nohup bash scratchpad/G2/run_gates.sh > /dev/null 2>&1 &
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
B=$S/G2
step() { n=$1; shift; [ -f $B/gate_$n.done ] && return; ( "$@" ) > $B/gate_$n.log 2>&1; echo "exit $?" > $B/gate_$n.done; }
cd $S/wtG2/Elementum_App
step eslint nice npx eslint .
step npmcheck nice npm run check
step status git -C $S/wtG2 status --short
step engine nice npm run datamap:engine -- --quick
step npmbuild nice npm run build
echo all done > $B/gates.finished
