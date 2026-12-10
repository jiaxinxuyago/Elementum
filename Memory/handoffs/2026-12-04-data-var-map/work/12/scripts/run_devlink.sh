#!/bin/bash
# bash run_devlink.sh <app dir> <dist dir> <out dir> <suffix> : serve a VITE_DEVTOOLS=1 build on 5225 (vite preview), walk the dev bar, stop it.
APP=$1; DIST=$2; OUT=$3; SUF=$4; PORT=5225; T=$(cd "$(dirname "$0")/../../10" && pwd)
mkdir -p $OUT
cd $APP && (npx vite preview --outDir $DIST --port $PORT --strictPort > $OUT/serve_$SUF.log 2>&1 &)
node -e "const t=Date.now();(async function w(){try{const r=await fetch('http://localhost:$PORT/');if(r.ok)return;}catch{}if(Date.now()-t>30000){console.log('no server');process.exit(1)}setTimeout(w,500)})()"
node $T/b2/devbar_walk.mjs http://localhost:$PORT/ $OUT $SUF 2>&1
PID=$(lsof -t -iTCP:$PORT -sTCP:LISTEN | head -1); echo "stopping pid $PID on $PORT"; [ -n "$PID" ] && kill $PID
