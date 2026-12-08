#!/bin/bash
# B26 S7: every mode of every tool that writes the S7 station files, on a scratch worktree of the S7 commit, and the
# guards of the tool rule (members_beside_axis). Usage: prove-tools.sh <tools commit> <S7 commit>.
# Output: run it with > prove-tools.out.txt 2>&1.
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtS7tools
J=Reading/Database/templates/by_axis/json
M=Reading/Database/templates/by_axis/md
FILES="00_NAMED/STRUCTURE/structures.json 00_NAMED/GATE/gates.json 00_NAMED/POLE/poles.json 00_NAMED/DOMAIN/domains.json 00_NAMED/STRUCTURE_STATUS/structure_status.json 00_NAMED/SHOWN/shown.json 00_NAMED/BOND/bonds.json"
fresh() { git -C /home/user/elementum worktree remove --force $W 2>/dev/null; git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1; ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules; cd $W/Elementum_App; }
snap() { rm -rf $S/s7snap-$1; mkdir -p $S/s7snap-$1; (cd $W/$J && cp --parents $FILES $S/s7snap-$1/); }
same() { if diff -rq $S/s7snap-$1 $S/s7snap-$2 >/dev/null; then echo "  the 7 station files: byte for byte the same"; else echo "  the 7 station files: DIFFER"; node $HERE/leaves.mjs $S/s7snap-$1 $S/s7snap-$2; fi; }
run() { echo "\$ $*"; "$@" > $S/s7tool.log 2>&1; local rc=$?; echo "  exit $rc"; grep -E "✗|refus|read-only|gates|shown|domains|bonds|still shown|clash|Clash|members_beside_axis|no member|wrote [0-9]" $S/s7tool.log | head -${LINES_SHOWN:-6} | cut -c1-280 | sed 's/^/  | /'; return $rc; }
vars() { python3 - "$W/Reading/Database/datamap/variables.json" "$@" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); ops=sys.argv[2:]
for v in d['variables']:
  for op in ops:
    kind,vid=op.split('=',1)
    if v['id']!=vid: continue
    if kind=='unlock': del v['source']['also']; del v['lock_base']
    if kind=='nobeside': del v['members_beside_axis']
    if kind=='badbeside': v['members_beside_axis']={'shown':'a member of the axis'}
    if kind=='emptybeside': v['members_beside_axis']={}
open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
}

echo "== 0. The tool rule alone ($1) on the round 3 stack: the map tool writes nothing"
fresh "$1"
LINES_SHOWN=2 run node tools/build-data-var-map.mjs
LINES_SHOWN=2 run node tools/build-data-var-map.mjs --check
LINES_SHOWN=2 run node tools/build-reading-content.mjs --check
echo "  git status of the worktree after 0: $(git -C $W status --short | wc -l) files changed"

fresh "$2"
snap 0
echo "== A. Modes that must not change a station word ($2)"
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

echo "== B. A locked word edited in the md (a gate name, a rank word beside the axis): refused, the station keeps the word"
H0=$(sha256sum src/content/reading-content.json | cut -c1-16)
sed -i 's/| Year Gate |$/| Year Gate, edited |/' $W/$M/00_NAMED/GATE/gates.md
sed -i 's/| first need |$/| first need, edited |/' $W/$M/00_NAMED/SHOWN/shown.md
grep -c ", edited |" $W/$M/00_NAMED/GATE/gates.md $W/$M/00_NAMED/SHOWN/shown.md | sed 's/^/  edits in the md: /'
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 1; same 0 1
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --check
echo "  content file: $( [ "$(sha256sum src/content/reading-content.json | cut -c1-16)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $M; run node tools/sync-md-to-station.mjs --check

echo "== C. A locked word edited in the JSON by hand (the trio line of a punishment): the content tool refuses, the checks fail"
python3 - "$W/$J/00_NAMED/BOND/bonds.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['label']['punish']['trio']+=' checker'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
LINES_SHOWN=3 run node tools/build-reading-content.mjs
LINES_SHOWN=3 run node tools/build-reading-content.mjs --check
LINES_SHOWN=3 run node tools/sync-md-to-station.mjs --check
echo "  content file: $( [ "$(sha256sum src/content/reading-content.json | cut -c1-16)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $J; run node tools/build-reading-content.mjs --check

echo "== D. The lock taken off two variables (as their screen batch will), then md edits synced: only the edited words change"
vars unlock=code.depthResolve.need_label unlock=code.domainsResolve.OWN
run node tools/build-data-var-map.mjs; run node tools/build-template-twins.mjs; run node tools/build-data-var-map.mjs; run node tools/build-reading-content.mjs
grep -c "read-only: still shown" $W/$M/00_NAMED/SHOWN/shown.md $W/$M/00_NAMED/DOMAIN/domains.md | sed 's/^/  locked rows now: /'
snap 2; same 0 2
sed -i 's/| first need |$/| first need, edited |/' $W/$M/00_NAMED/SHOWN/shown.md
sed -i 's/| not in your chart |$/| not in your chart, edited |/' $W/$M/00_NAMED/SHOWN/shown.md
sed -i 's/| your money |$/| your money, edited |/' $W/$M/00_NAMED/DOMAIN/domains.md
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 3; same 2 3
node -e "
const fs=require('fs');const J='$W/$J/';
const s=JSON.parse(fs.readFileSync(J+'00_NAMED/SHOWN/shown.json'));const d=JSON.parse(fs.readFileSync(J+'00_NAMED/DOMAIN/domains.json'));
const c=JSON.parse(fs.readFileSync('$W/Elementum_App/src/content/reading-content.json'));
const N=c.variables['code.depthResolve.need_label']['-'];
console.log('  station: rank.first =', JSON.stringify(s.candidates.need_label.rank.first), '| absent.chart =', JSON.stringify(s.candidates.need_label.absent.chart), '| own.Wealth =', JSON.stringify(d.candidates.own.Wealth), '| name.Wealth =', JSON.stringify(d.candidates.name.Wealth));
console.log('  content: rank.first =', JSON.stringify(N.rank.first['-']), '| absent.chart =', JSON.stringify(N.absent.chart['-']), '| own.Wealth =', JSON.stringify(c.variables['code.domainsResolve.OWN']['-'].Wealth['-']['-']), '| out of reach:', JSON.stringify(c.out_of_reach['code.depthResolve.need_label']));
console.log('  keys of candidates of shown.json:', Object.keys(s.candidates).join(', '), '| of need_label:', Object.keys(s.candidates.need_label).join(', '), '| retired:', JSON.stringify(s.candidates.__ore).slice(0,160));
console.log('  keys of candidates of domains.json:', Object.keys(d.candidates).join(', '), '| \$provenance rows:', d['\$provenance'].length);
"
run node tools/sync-md-to-station.mjs --check
run node tools/build-data-var-map.mjs --check

echo "== E. A clash (the same word changed in the md and in the JSON), then --keep md and --keep json"
sed -i 's/| your work |$/| your work, md side |/' $W/$M/00_NAMED/DOMAIN/domains.md
python3 - "$W/$J/00_NAMED/DOMAIN/domains.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['own']['Career']='your work, JSON side'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
snap 4
LINES_SHOWN=6 run node tools/sync-md-to-station.mjs; snap 5; same 4 5
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep md 00_NAMED/DOMAIN/domains.md 'own.Career'; snap 6; same 4 6
sed -i 's/| your body |$/| your body, md side |/' $W/$M/00_NAMED/DOMAIN/domains.md
python3 - "$W/$J/00_NAMED/DOMAIN/domains.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['candidates']['own']['Health']='your body, JSON side'; open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
snap 7
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep json 00_NAMED/DOMAIN/domains.md 'own.Health'; snap 8; same 7 8
run node tools/sync-md-to-station.mjs --check
echo "  the other 5 station files after D and E against A:"; snap 9
for f in 00_NAMED/STRUCTURE/structures.json 00_NAMED/GATE/gates.json 00_NAMED/POLE/poles.json 00_NAMED/STRUCTURE_STATUS/structure_status.json 00_NAMED/BOND/bonds.json; do cmp -s $S/s7snap-0/$f $S/s7snap-9/$f && echo "    $f same" || echo "    $f DIFFERS"; done

echo "== F. The recount: the sync's retired sets in the card files are claimed by their obsolete rows"
LINES_SHOWN=0 run node tools/qa-data-var-map.mjs; grep -E "Retired sets|warning of the recount|No warning" $S/s7tool.log | sed 's/^/  | /'
grep -o '"lives_in": "00_NAMED/\(SHOWN\|DOMAIN\)[^"]*"' $W/Reading/Database/datamap/obsolete.json | sort | uniq -c | sed 's/^/  obsolete row: /'

echo "== G. The guards of the tool rule, each on a fresh tree of $2"
fresh "$2"; vars badbeside=code.depthResolve.need_label
LINES_SHOWN=3 run node tools/build-data-var-map.mjs
fresh "$2"; vars emptybeside=code.AlmanacViews.energy_row
LINES_SHOWN=3 run node tools/build-data-var-map.mjs
fresh "$2"; vars nobeside=code.depthResolve.need_label
echo "  (the record no longer names rank, absent and frame: their lines have no member)"
LINES_SHOWN=3 run node tools/build-data-var-map.mjs
LINES_SHOWN=4 run node tools/build-reading-content.mjs --check
git -C /home/user/elementum worktree remove --force $W
rm -rf $S/s7snap-* $S/s7tool.log
