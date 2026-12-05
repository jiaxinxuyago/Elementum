#!/bin/bash
# bash run_live2.sh <app dir> <dist dir> <port> <out dir> <suffix> : run_live.sh and the door walker (doors_any.mjs). Round 2.
APP=$1; DIST=$2; PORT=$3; OUT=$4; SUF=$5; H=$(cd "$(dirname "$0")/.." && pwd); T=$H/../10
mkdir -p $OUT
cd $APP && (npx vite preview --outDir $DIST --port $PORT --strictPort > $OUT/serve_$SUF.log 2>&1 &)
node -e "const t=Date.now();(async function w(){try{const r=await fetch('http://localhost:$PORT/');if(r.ok)return;}catch{}if(Date.now()-t>30000){console.log('no server');process.exit(1)}setTimeout(w,500)})()"
B=http://localhost:$PORT/
cd $H/scripts
node live_all.mjs $B $OUT/routes $SUF 2>&1
node $T/capture.mjs $B $OUT/touched live $SUF F1 F2 F6 F7 F8 F9 F14 2>&1 | sed "s/^/[capture] /"
node $T/livehour.mjs $B $OUT/hour $SUF 2>&1
node $T/b2/f17.mjs $B $OUT/f17 $SUF 2>&1
node $T/b3/f1_doors.mjs $B $OUT/doors $SUF 2>&1
node $T/b3/live_touched.mjs $B $OUT/b3touched $SUF 2>&1
node $T/b3/f9_f6.mjs $B $OUT/f9f6 $SUF live 2>&1
node doors_any.mjs $B $OUT/anydoors $SUF 2>&1
PID=$(lsof -t -iTCP:$PORT -sTCP:LISTEN | head -1); echo "stopping pid $PID on $PORT"; [ -n "$PID" ] && kill $PID
