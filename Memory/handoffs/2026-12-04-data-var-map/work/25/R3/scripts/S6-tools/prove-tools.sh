#!/bin/bash
# B26 S6: every mode of every tool that writes the S6 station files, on a scratch worktree of the S6 commit.
# Usage: prove-tools.sh <S6 commit>. Output: prove-tools.out.txt beside this script.
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtS6tools
J=Reading/Database/templates/by_axis/json
M=Reading/Database/templates/by_axis/md
git -C /home/user/elementum worktree remove --force $W 2>/dev/null
git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1
ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules
cd $W/Elementum_App
snap() { rm -rf $S/s6snap-$1; mkdir -p $S/s6snap-$1; (cd $W/$J && cp --parents 00_NAMED/CODEX_ENTRY/codex.json 00_NAMED/STAR/stars.json 00_NAMED/LIFE_STAGE/life_stages.json 00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json 00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json 00_NAMED/THREAD_STAND/thread_stands.json 00_NAMED/LIFT/lifts.json 00_NAMED/TIE/ties.json 00_NAMED/LEVEL/levels.json $S/s6snap-$1/); }
same() { if diff -rq $S/s6snap-$1 $S/s6snap-$2 >/dev/null; then echo "  the 9 station files: byte for byte the same"; else echo "  the 9 station files: DIFFER"; node $HERE/leaves.mjs $S/s6snap-$1 $S/s6snap-$2; fi; }
run() { echo "\$ $*"; "$@" > $S/s6tool.log 2>&1; local rc=$?; echo "  exit $rc"; grep -E "✗|refus|read-only|lifts|day_measures|codex|still shown|clash|Clash" $S/s6tool.log | head -${LINES_SHOWN:-6} | cut -c1-260 | sed 's/^/  | /'; return $rc; }
snap 0
echo "== A. Modes that must not change a station word"
run node tools/build-template-twins.mjs; snap 1; same 0 1
run node tools/build-template-twins.mjs --restore; snap 1; same 0 1
run node tools/build-data-var-map.mjs; snap 1; same 0 1
run node tools/build-data-var-map.mjs --check; snap 1; same 0 1
run node tools/build-reading-content.mjs; run node tools/build-reading-content.mjs --check; snap 1; same 0 1
run node tools/sync-md-to-station.mjs --dry; snap 1; same 0 1
run node tools/sync-md-to-station.mjs --check; snap 1; same 0 1
run node tools/sync-md-to-station.mjs; snap 1; same 0 1
run node tools/datamap/lockBase.mjs --check
echo "  git status of the worktree after A: $(git -C $W status --short | wc -l) files changed"

echo "== B. A locked word edited in the md: refused, the station keeps the word"
H0=$(sha256sum src/content/reading-content.json | cut -c1-16)
sed -i 's/| Lifts you |$/| Lifts you up |/' $W/$M/00_NAMED/LIFT/lifts.md
sed -i 's/| A Noble star arrives |$/| A Noble star arrives today |/' $W/$M/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.md
grep -c "Lifts you up\|arrives today" $W/$M/00_NAMED/LIFT/lifts.md $W/$M/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.md | sed 's/^/  edits in the md: /'
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 1; same 0 1
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --check
echo "  content file: $( [ "$(sha256sum src/content/reading-content.json | cut -c1-16)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $M; run node tools/sync-md-to-station.mjs --check

echo "== C. A locked word edited in the JSON by hand: the content tool refuses, the checks fail"
python3 - "$W/$J/00_NAMED/CODEX_ENTRY/codex.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['entries']['Day Master']['title']='Day Master, checker'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
LINES_SHOWN=3 run node tools/build-reading-content.mjs
LINES_SHOWN=3 run node tools/build-reading-content.mjs --check
LINES_SHOWN=3 run node tools/sync-md-to-station.mjs --check
echo "  content file: $( [ "$(sha256sum src/content/reading-content.json | cut -c1-16)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $J; run node tools/build-reading-content.mjs --check

echo "== D. The lock taken off two variables (as their screen batch will), then md edits synced: only the edited words change"
python3 - "$W/Reading/Database/datamap/variables.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p))
for v in d['variables']:
  if v['id'] in ('code.dayMetrics.facts','code.almanacResolve.LIFT_WORD'):
    del v['source']['also']; del v['lock_base']
open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
run node tools/build-data-var-map.mjs; run node tools/build-template-twins.mjs; run node tools/build-data-var-map.mjs; run node tools/build-reading-content.mjs
grep -c "read-only: still shown" $W/$M/00_NAMED/LIFT/lifts.md $W/$M/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.md | sed 's/^/  locked rows now: /'
snap 2; same 0 2
sed -i 's/| Lifts you |$/| Lifts you up |/' $W/$M/00_NAMED/LIFT/lifts.md
sed -i 's/| A Noble star arrives |$/| A Noble star arrives today |/' $W/$M/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.md
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 3; same 2 3
node -e "
const fs=require('fs');const J='$W/$J/';
const d=JSON.parse(fs.readFileSync(J+'00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json'));const l=JSON.parse(fs.readFileSync(J+'00_NAMED/LIFT/lifts.json'));
const c=JSON.parse(fs.readFileSync('$W/Elementum_App/src/content/reading-content.json'));
console.log('  station: day noble =', JSON.stringify(d.candidates.facts.mood.noble), '| lifts Lifts you =', JSON.stringify(l.candidates.word['Lifts you']));
console.log('  content: day noble =', JSON.stringify(c.variables['code.dayMetrics.facts']['-'].mood.noble['-']), '| lift =', JSON.stringify(c.variables['code.almanacResolve.LIFT_WORD']['-']['Lifts you']['-']['-']));
console.log('  __to_write rows of day_measures:', d.__to_write.slots.length, '| keys of candidates:', Object.keys(d.candidates).join(', '), '| \$provenance rows:', d['\$provenance'].length);
"
run node tools/sync-md-to-station.mjs --check

echo "== E. A clash (the same word changed in the md and in the JSON), then --keep md and --keep json"
sed -i 's/| Even |$/| Even, md side |/' $W/$M/00_NAMED/LIFT/lifts.md
python3 - "$W/$J/00_NAMED/LIFT/lifts.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['word']['Even']='Even, JSON side'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
snap 4
LINES_SHOWN=6 run node tools/sync-md-to-station.mjs; snap 5; same 4 5
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep md 00_NAMED/LIFT/lifts.md 'word.Even'; snap 6; same 4 6
sed -i 's/| Weighs on you |$/| Weighs on you, md side |/' $W/$M/00_NAMED/LIFT/lifts.md
python3 - "$W/$J/00_NAMED/LIFT/lifts.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['word']['Weighs on you']='Weighs on you, JSON side'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
snap 7
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep json 00_NAMED/LIFT/lifts.md 'word["Weighs on you"]'; snap 8; same 7 8
run node tools/sync-md-to-station.mjs --check
echo "  every leaf of the other 7 station files after D and E against A:"; snap 9
for f in 00_NAMED/CODEX_ENTRY/codex.json 00_NAMED/STAR/stars.json 00_NAMED/LIFE_STAGE/life_stages.json 00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json 00_NAMED/THREAD_STAND/thread_stands.json 00_NAMED/TIE/ties.json 00_NAMED/LEVEL/levels.json; do cmp -s $S/s6snap-0/$f $S/s6snap-9/$f && echo "    $f same" || echo "    $f DIFFERS"; done
echo "== F. The recount reads the retired sets of a card file: the sync's set is claimed by its obsolete row, a planted set is warned"
LINES_SHOWN=0 run node tools/qa-data-var-map.mjs; grep -E "Retired sets|warning of the recount|No warning" $S/s6tool.log | sed 's/^/  | /'
grep -o '"lives_in": "00_NAMED/LIFT[^"]*"' $W/Reading/Database/datamap/obsolete.json | sed 's/^/  obsolete row: /'
python3 - "$W/$J/00_NAMED/TIE/ties.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['__ore']={'planted_by_the_proof':{'x':'a retired word'}}; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
LINES_SHOWN=0 run node tools/qa-data-var-map.mjs; grep -E -A1 "Retired sets|warning of the recount|No warning" $S/s6tool.log | sed 's/^/  | /'
git -C /home/user/elementum worktree remove --force $W
