#!/bin/bash
# B21 cases on a throwaway copy (fx). Usage: cases.sh <label>. Each case starts from the copy's last commit.
FX=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/w14/fx
APP=$FX/Elementum_App
J=$FX/Reading/Database/templates/by_axis/json
D=$FX/Reading/Database/datamap
reset() { git -C $FX checkout -q -- . ; git -C $FX clean -qfd ; }
run() { echo "\$ $*"; (cd $APP && "$@"); echo "exit $?"; }
echo "######## $1"
echo; echo "== a1. a station file put in the card folder of the new axis JIAZI"
reset; printf '{\n  "candidates": { "feeds": "A line." }\n}\n' > "$J/00_NEW_AXES/1_TO_WRITE/JIAZI/丙午.json"
run node tools/qa-data-var-map.mjs 2>&1 | grep -E "NEW_AXIS|card folder|warning|^exit"
echo; echo "== a2. JIAZI given station_folder YEAR_SIGN, a folder of its own under another name, with one station file"
reset; node -e "const f='$D/axes.json';const j=JSON.parse(require('fs').readFileSync(f));j.axes.find(a=>a.id==='JIAZI').station_folder='YEAR_SIGN';require('fs').writeFileSync(f,JSON.stringify(j,null,2)+'\n')"
mkdir -p $J/YEAR_SIGN; printf '{\n  "candidates": { "feeds": "A line." }\n}\n' > $J/YEAR_SIGN/bing_wu.json
run node tools/qa-data-var-map.mjs 2>&1 | grep -E "NEW_AXIS|YEAR_SIGN|warning|^exit"
echo; echo "== b. set-count GOD 11: the loader still fails on the result"
reset; run node tools/datamap/set-count.mjs GOD 11 2>&1 | grep -E "loader|Wrote|Exit 1|^exit"
echo; echo "== c. the workbook's sheet Flags against the totals (no break)"
reset; (cd $APP && node --input-type=module -e "
import { loadMap } from './tools/datamap/load.mjs'; import { sheets } from './tools/datamap/xlsx.mjs'
const map = loadMap({}); const s = sheets(map); const fl = s.find(x=>x.name==='Flags'); const to = s.find(x=>x.name==='Totals')
console.log('Flags column head:', fl.cols[3].h)
for (const r of fl.rows.filter(r=>r[2]==='total' && r[0]==='NEW_AXIS')) console.log('Flags total row NEW_AXIS:', r[10])
for (const r of fl.rows.filter(r=>r[2]==='field' && r[0]==='NEW_AXIS' && /lived.closing|tpl_year · feel$/.test(r[8]))) console.log('  row:', r[4], '|', r[8], '|', r[9] || '(empty)')
console.log('Flags NEW_AXIS field rows:', fl.rows.filter(r=>r[0]==='NEW_AXIS'&&r[2]==='field').length)
for (const r of to.rows.filter(r=>r[0]==='Flag NEW_AXIS')) console.log('Totals:', r.join(' | '))
")
echo; echo "== d1. a cited line moved inside its file: two lines put at the top of domainsResolve.js and journeyData.js"
reset; for f in $APP/src/components/reading/domainsResolve.js $APP/src/components/journey/journeyData.js; do sed -i '1i // moved\n// moved' $f; done
run node tools/qa-data-var-map.mjs 2>&1 | grep -E "Code lines|moved|GATE_SPAN|EL_NAME|now at|^exit" | head -12
echo; echo "== d2. a note cites the line just past the end of chaptersResolve.js"
reset; N=$(wc -l < $APP/src/components/reading/chaptersResolve.js); sed -i "0,/chaptersResolve.js:154/s//chaptersResolve.js:$((N+1))/" $D/variables.json; echo "wc -l gives $N, the note now cites line $((N+1))"
run node tools/qa-data-var-map.mjs 2>&1 | grep -E "Code lines|chaptersResolve|^exit" | head -5
echo; echo "== e. a station file that is not JSON (one character added to STEM/jia.json)"
reset; printf 'x' >> $J/STEM/jia.json
run node tools/qa-data-var-map.mjs 2>&1 | grep -E -i "recount|json|^exit" | head -5
echo; echo "== f1. _recount.json as committed: is it true, and does --check see it?"
reset; (cd $APP && node --input-type=module -e "
import fs from 'node:fs'; import { loadMap } from './tools/datamap/load.mjs'; import { recount } from './tools/datamap/recount.mjs'
const m = loadMap({}); const r = recount(m); const d = JSON.parse(fs.readFileSync('../Reading/Database/datamap/_recount.json','utf8'))
console.log('on disk: source_hash', d.source_hash.slice(0,12), 'cited_lines', d.totals.cited_lines, '| today: source hash', m.hash.slice(0,12), 'cited_lines', r.cited_lines.cited)")
run node tools/build-data-var-map.mjs --check 2>&1 | grep -E "recount|^✓|^✗|^exit"
echo; echo "== f2. _recount.json changed by hand (a number the map says)"
reset; sed -i '0,/"written": 3,/s//"written": 4,/' $D/_recount.json
run node tools/build-data-var-map.mjs --check 2>&1 | grep -E "recount|^✓|^✗|^exit"
echo; echo "== f3. a line added to the station and the tools not run again (STEM/jia.json candidates.gifts gains a line)"
reset; node -e "const f='$J/STEM/jia.json';const j=JSON.parse(require('fs').readFileSync(f));j.candidates.manifesto_extra_probe='A line.';require('fs').writeFileSync(f,JSON.stringify(j,null,2)+'\n')"
run node tools/build-data-var-map.mjs --check 2>&1 | grep -E "recount|^✓|^✗|^exit"
reset
