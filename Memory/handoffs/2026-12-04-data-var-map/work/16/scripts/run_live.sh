#!/bin/bash
# bash run_live.sh <app dir> <dist dir> <port> <out dir> <suffix> : serve one build without dev tools, take the live captures, stop it.
APP=$1; DIST=$2; PORT=$3; OUT=$4; SUF=$5; H=$(cd "$(dirname "$0")" && pwd)
mkdir -p $OUT
cd $APP && (npx vite preview --outDir $DIST --port $PORT --strictPort > $OUT/serve_$SUF.log 2>&1 &)
node -e "const t=Date.now();(async function w(){try{const r=await fetch('http://localhost:$PORT/');if(r.ok)return;}catch{}if(Date.now()-t>30000){console.log('no server');process.exit(1)}setTimeout(w,500)})()"
cd $H && node live.mjs http://localhost:$PORT/ $OUT $SUF; echo "live.mjs exit $?"
PID=$(lsof -t -iTCP:$PORT -sTCP:LISTEN | head -1); echo "stopping pid $PID on $PORT"; [ -n "$PID" ] && kill $PID
