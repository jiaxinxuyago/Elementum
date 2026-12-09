#!/bin/bash
# One capture of the gate walk of wave 1 (the director, 9 December). Tool: wt23cap (part 6, sha1 2ea77e41, capture logic 6).
# Usage: run_gate.sh <name> <dist dir under scratchpad> <port> <label> [more capture options]
# Resumable: run again with the same line, finished jobs are read back. Ended when gate/<name>.log ends with "<name> exit N".
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
name=$1; dist=$2; port=$3; label=$4; shift 4
cd $S/wt23cap/Elementum_App || exit 1
bash $S/capture-slot.sh node tools/qa-words-same.mjs capture --dist $S/$dist --out $S/W1/gate/$name --par 2 --port $port --label "$label" "$@" >> $S/W1/gate/$name.log 2>&1
echo "$name exit $?" >> $S/W1/gate/$name.log
