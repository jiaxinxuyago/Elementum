#!/bin/bash
# B26 R4: the lock on the merged head, one locked word of each batch, from the md side and from the JSON side, and
# the two new record fields on one map. On a scratch worktree, removed at the end.
# Usage: lock-proof.sh <merged head> > ../logs/lock-proof.out.txt 2>&1
set -u
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtR4lock
J=Reading/Database/templates/by_axis/json
M=Reading/Database/templates/by_axis/md
git -C /home/user/elementum worktree remove --force $W 2>/dev/null
git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1
ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules
cd $W/Elementum_App
echo "scratch worktree of $(git -C $W rev-parse --short HEAD)"
run() { echo "\$ $*"; "$@" > $S/r4tool.log 2>&1; local rc=$?; echo "  exit $rc"; grep -E "✗|refus|read-only|still shown|not as moved|the station word|no lock|lock base|beside|member" $S/r4tool.log | head -${LINES_SHOWN:-6} | cut -c1-300 | sed 's/^/  | /'; return $rc; }
hash() { sha256sum src/content/reading-content.json | cut -c1-16; }
station() { echo "  station JSON changed: $(git -C $W status --short -- $J | grep -v '\.template\.json\|README.md\|00_AXES' | wc -l) files. Content file: $( [ "$(hash)" = "$H0" ] && echo unchanged || echo CHANGED)"; }
edit() { python3 - "$W/$1" "$2" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); c=d.get('candidates'); V={v['id']:v for v in d.get('variables',[])}
exec(sys.argv[2])
open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
}
H0=$(hash)

echo "== 1. An md edit of one locked word of each batch: refused and named"
sed -i 's/| Year Gate |$/| Year Gate, checker |/' $W/$M/00_NAMED/GATE/gates.md
sed -i 's/| Rat |$/| Rat, checker |/' $W/$M/00_NAMED/ANIMAL/animals.md
echo "  edits in the md: gates.md $(grep -c 'Year Gate, checker' $W/$M/00_NAMED/GATE/gates.md) (S7, gate.year.name), animals.md $(grep -c 'Rat, checker' $W/$M/00_NAMED/ANIMAL/animals.md) (S8, name.Rat)"
LINES_SHOWN=9 run node tools/sync-md-to-station.mjs; station
LINES_SHOWN=5 run node tools/sync-md-to-station.mjs --check
LINES_SHOWN=3 run node tools/build-template-twins.mjs
echo "  the two typed words still in the md: $(cat $W/$M/00_NAMED/GATE/gates.md $W/$M/00_NAMED/ANIMAL/animals.md | grep -c 'Year Gate, checker\|Rat, checker')"; station
git -C $W checkout -q -- . ; run node tools/sync-md-to-station.mjs --check

echo "== 2. A JSON hand edit of one locked word of each batch: refused and named"
edit $J/00_NAMED/POLE/poles.json "c['pill']['grow']['button']='Grow it, checker'"
edit $J/00_NAMED/LEAD_KIND/lead_kinds.json "c['rarity']['punish']['exact']['year']='once in 61 years'"
echo "  edits in the JSON: poles.json pill.grow.button (S7), lead_kinds.json rarity.punish.exact.year (S8)"
LINES_SHOWN=4 run node tools/build-reading-content.mjs
LINES_SHOWN=4 run node tools/build-reading-content.mjs --check
LINES_SHOWN=4 run node tools/datamap/lockBase.mjs --check
LINES_SHOWN=3 run node tools/sync-md-to-station.mjs --check
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs
echo "  the two edited words still in the JSON: $(cat $W/$J/00_NAMED/POLE/poles.json $W/$J/00_NAMED/LEAD_KIND/lead_kinds.json | grep -c 'Grow it, checker\|once in 61 years')"; echo "  Content file: $( [ "$(hash)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -q -- . ; run node tools/build-reading-content.mjs --check; run node tools/datamap/lockBase.mjs --check

echo "== 3. The two new fields on one map"
echo "  3a. engine_keys added to a record that holds members_beside_axis (code.depthResolve.need_label): the tools take it"
edit Reading/Database/datamap/variables.json "V['code.depthResolve.need_label']['engine_keys']=['components/reading/depthResolve.js:55 BOND_KEY (a test entry of the proof)']"
run node tools/build-data-var-map.mjs; grep -E "wrote" $S/r4tool.log | sed 's/^/  | /'
run node tools/build-template-twins.mjs; run node tools/build-data-var-map.mjs --check
run node tools/build-reading-content.mjs --check; run node tools/datamap/lockBase.mjs --check
echo "  files changed by 3a: $(git -C $W status --short | awk '{print $2}' | sed 's#.*/##' | tr '\n' ' ' | cut -c1-400)"; station
git -C $W checkout -q -- . ; git -C $W clean -fdq -- Reading Elementum_App/src
echo "  3b. every place of code.almanac.BOND_KIND moved from source.also to engine_keys (each given its key word as its name), lock_base left: the map fails, so engine_keys holds no lock"
edit Reading/Database/datamap/variables.json "import re; v=V['code.almanac.BOND_KIND']; v['engine_keys']=v['engine_keys']+[re.sub(r'^(\S+) \(([^, ]+), ', r'\1 \2 (', a) for a in v['source']['also']]; v['source']['also']=[]"
LINES_SHOWN=2 run node tools/build-data-var-map.mjs --check
git -C $W checkout -q -- .
echo "  3c. the same, and lock_base taken out too: the lock is off, and the words of sign_zh are editable in the md"
edit Reading/Database/datamap/variables.json "import re; v=V['code.almanac.BOND_KIND']; v['engine_keys']=v['engine_keys']+[re.sub(r'^(\S+) \(([^, ]+), ', r'\1 \2 (', a) for a in v['source']['also']]; del v['source']['also']; del v['lock_base']"
run node tools/build-data-var-map.mjs; run node tools/build-template-twins.mjs; run node tools/build-data-var-map.mjs --check
echo "  read-only rows in event_kinds.md: $(grep -c 'read-only: still shown' $W/$M/00_NAMED/EVENT_KIND/event_kinds.md) (the six of land_verb, which keep their lock)"
git -C $W checkout -q -- . ; git -C $W clean -fdq -- Reading Elementum_App/src
echo "  3d. S7's guard with engine_keys on the same record: a member beside the axis that is a member of the axis fails the map"
edit Reading/Database/datamap/variables.json "v=V['code.depthResolve.need_label']; v['engine_keys']=['components/reading/depthResolve.js:55 BOND_KEY (a test entry of the proof)']; v['members_beside_axis']['shown']='a member of SHOWN, not beside it'"
LINES_SHOWN=2 run node tools/build-data-var-map.mjs --check
git -C $W checkout -q -- .
run node tools/build-data-var-map.mjs --check
cd / && git -C /home/user/elementum worktree remove --force $W; rm -f $S/r4tool.log
