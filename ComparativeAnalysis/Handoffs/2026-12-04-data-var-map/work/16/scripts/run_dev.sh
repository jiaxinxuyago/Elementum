#!/bin/bash
# bash run_dev.sh <app dir> <dist dir> <port> <shots dir> : serve the dev build (VITE_DEVTOOLS=1), take the owner's screenshots, the Schema check and the sheets, stop it.
APP=$1; DIST=$2; PORT=$3; OUT=$4; H=$(cd "$(dirname "$0")" && pwd)
mkdir -p $OUT
cd $APP && (npx vite preview --outDir $DIST --port $PORT --strictPort > $OUT/../serve_dev.log 2>&1 &)
node -e "const t=Date.now();(async function w(){try{const r=await fetch('http://localhost:$PORT/');if(r.ok)return;}catch{}if(Date.now()-t>30000){console.log('no server');process.exit(1)}setTimeout(w,500)})()"
cd $H && node shots.mjs http://localhost:$PORT/ $OUT; echo "shots.mjs exit $?"
node schema_check.mjs http://localhost:$PORT/ > $OUT/../schema_check_devbuild.log 2>&1; echo "schema_check exit $?"
node sheets.mjs $OUT $OUT/sheets; echo "sheets.mjs exit $?"
PID=$(lsof -t -iTCP:$PORT -sTCP:LISTEN | head -1); echo "stopping pid $PID on $PORT"; [ -n "$PID" ] && kill $PID
