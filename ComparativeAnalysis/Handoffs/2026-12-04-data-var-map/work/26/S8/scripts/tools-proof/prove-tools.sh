#!/bin/bash
# B26 S8: every mode of every tool that writes station files, on a scratch worktree of the S8 commit: none may drop
# or change a key of the 9 S8 station files or lose a word.
# Usage: prove-tools.sh <S8 commit>. Output: prove-tools.out.txt beside this script (the caller redirects).
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtS8tools
J=Reading/Database/templates/by_axis/json
M=Reading/Database/templates/by_axis/md
FILES="00_NAMED/EVENT_KIND/event_kinds.json 00_NAMED/LEAD_KIND/lead_kinds.json 00_NAMED/PAIR_RELATION/pair_relations.json 00_NAMED/ANIMAL/animals.json 00_NAMED/DOMAIN_STATE/domain_states.json 00_NAMED/YEAR_REACTION/year_reactions.json 00_NAMED/HEXAGRAM/hexagrams.json 00_NAMED/POLARITY/polarities.json 00_NAMED/BRANCH/branches.json"
git -C /home/user/elementum worktree remove --force $W 2>/dev/null
git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1
ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules
cd $W/Elementum_App
echo "scratch worktree of $(git -C $W rev-parse --short HEAD)"
snap() { rm -rf $S/s8snap-$1; mkdir -p $S/s8snap-$1; (cd $W/$J && cp --parents $FILES $S/s8snap-$1/ 2>/dev/null); }
same() { if diff -rq $S/s8snap-$1 $S/s8snap-$2 >/dev/null; then echo "  the 9 station files: byte for byte the same"; else echo "  the 9 station files: DIFFER"; node $HERE/leaves.mjs $S/s8snap-$1 $S/s8snap-$2; fi; }
run() { echo "\$ $*"; "$@" > $S/s8tool.log 2>&1; local rc=$?; echo "  exit $rc"; grep -E "✗|refus|read-only|event_kinds|hexagrams|lead_kinds|pair_relations|still shown|clash|Clash" $S/s8tool.log | head -${LINES_SHOWN:-4} | cut -c1-260 | sed 's/^/  | /'; return $rc; }
reset() { git -C $W checkout -q -- . ; git -C $W clean -fdq -- Reading Elementum_App/src Elementum_App/workers Elementum_App/tools; }
content_hash() { sha256sum src/content/reading-content.json | cut -c1-16; }
snap 0
H0=$(content_hash)

echo "== A. The map tools, the twin tool, the content tool and the sync: no mode changes a station word"
run node tools/build-template-twins.mjs; snap 1; same 0 1
run node tools/build-template-twins.mjs --restore; snap 1; same 0 1
run node tools/build-data-var-map.mjs; snap 1; same 0 1
run node tools/build-data-var-map.mjs --check; snap 1; same 0 1
run node tools/build-reading-content.mjs; run node tools/build-reading-content.mjs --check; snap 1; same 0 1
run node tools/sync-md-to-station.mjs --dry; snap 1; same 0 1
run node tools/sync-md-to-station.mjs --check; snap 1; same 0 1
run node tools/sync-md-to-station.mjs; snap 1; same 0 1
run node tools/sync-md-to-station.mjs --no-code; snap 1; same 0 1
run node tools/datamap/lockBase.mjs --check
run node tools/datamap/members.mjs; run node tools/datamap/members.mjs --write; snap 1; same 0 1
LINES_SHOWN=0 run node tools/qa-data-var-map.mjs; grep -E "warning of the recount|No warning" $S/s8tool.log | sed 's/^/  | /'
echo "  git status of the worktree after A: $(git -C $W status --short | wc -l) files changed"
reset

echo "== A2. The six generators and the export check, every mode, each from the committed tree: the 9 files stay as they are"
for t in "build-almanac-content.mjs" "build-almanac-content.mjs --check" "build-almanac-content.mjs --adopt" \
         "build-chapters-content.mjs" "build-chapters-content.mjs --check" "build-chapters-content.mjs --adopt" "build-chapters-content.mjs --all" "build-chapters-content.mjs --fix" "build-chapters-content.mjs --polish" "build-chapters-content.mjs --retire" "build-chapters-content.mjs --why" \
         "build-depth-content.mjs" "build-depth-content.mjs --check" "build-depth-content.mjs --adopt" \
         "build-domains-content.mjs" "build-domains-content.mjs --check" \
         "build-stars-content.mjs" "build-stars-content.mjs --check" "build-stars-content.mjs --adopt" "build-stars-content.mjs --all" "build-stars-content.mjs --why" \
         "build-year-content.mjs" "build-year-content.mjs --check" "build-year-content.mjs --adopt" "build-year-content.mjs --gate" \
         "build-dm-pools.mjs" "build-dm-pools.mjs --check" "build-push-copy.mjs" \
         "export-reading-templates.mjs" "export-reading-templates.mjs --check"; do
  timeout 300 node tools/$t > $S/s8tool.log 2>&1; rc=$?
  snap 1
  if diff -rq $S/s8snap-0 $S/s8snap-1 >/dev/null; then r="the 9 files the same"; else r="the 9 files DIFFER"; fi
  echo "  node tools/$t: exit $rc, $(git -C $W status --short | wc -l) files of the tree changed$(git -C $W status --short | head -3 | awk '{printf " [%s]", $2}'), $r"
  reset
done
echo "  not run: export-reading-templates.mjs --harvest (the rules forbid it: by its code it deletes the whole by_axis/json tree and builds it again from code)"

echo "== B. A locked word edited in the md: refused, the station keeps the word"
sed -i 's/| Strikes |$/| Strikes hard |/' $W/$M/00_NAMED/EVENT_KIND/event_kinds.md
sed -i 's/| 同人 |$/| 同人卦 |/' $W/$M/00_NAMED/HEXAGRAM/hexagrams.md
sed -i 's/| once in 5 years |$/| once in five years |/' $W/$M/00_NAMED/LEAD_KIND/lead_kinds.md
grep -c "Strikes hard\|同人卦\|once in five years" $W/$M/00_NAMED/EVENT_KIND/event_kinds.md $W/$M/00_NAMED/HEXAGRAM/hexagrams.md $W/$M/00_NAMED/LEAD_KIND/lead_kinds.md | sed 's/^.*by_axis/  edits in the md: by_axis/'
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 1; same 0 1
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --check
LINES_SHOWN=2 run node tools/build-template-twins.mjs; snap 1; same 0 1
echo "  the three edits still in the md (the twin tool did not write over them): $(cat $W/$M/00_NAMED/EVENT_KIND/event_kinds.md $W/$M/00_NAMED/HEXAGRAM/hexagrams.md $W/$M/00_NAMED/LEAD_KIND/lead_kinds.md | grep -c "Strikes hard\|同人卦\|once in five years")"
echo "  content file: $( [ "$(content_hash)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $M; run node tools/sync-md-to-station.mjs --check

echo "== C. A locked word changed, removed or renamed in the JSON by hand: the content tool refuses, the checks fail"
edit() { python3 - "$W/$J/$1" "$2" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); c=d['candidates']
exec(sys.argv[2])
open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
}
echo "  C1. changed: pair_relations.json tie.same.said"
edit 00_NAMED/PAIR_RELATION/pair_relations.json "c['tie']['same']['said']='You match, checker'"
LINES_SHOWN=3 run node tools/build-reading-content.mjs
LINES_SHOWN=2 run node tools/build-reading-content.mjs --check
LINES_SHOWN=2 run node tools/sync-md-to-station.mjs --check
echo "  content file: $( [ "$(content_hash)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $J
echo "  C2. removed: hexagrams.json name_zh.64"
edit 00_NAMED/HEXAGRAM/hexagrams.json "del c['name_zh']['64']"
LINES_SHOWN=3 run node tools/build-data-var-map.mjs --check
LINES_SHOWN=3 run node tools/build-reading-content.mjs --check
echo "  content file: $( [ "$(content_hash)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $J
echo "  C3. renamed: event_kinds.json sign_zh.frame 半合 to 半合局"
edit 00_NAMED/EVENT_KIND/event_kinds.json "c['sign_zh']['frame']={'半合局':'半合','三合':'三合'}"
LINES_SHOWN=3 run node tools/build-data-var-map.mjs --check
LINES_SHOWN=3 run node tools/build-reading-content.mjs --check
echo "  content file: $( [ "$(content_hash)" = "$H0" ] && echo unchanged || echo CHANGED)"
git -C $W checkout -- $J; run node tools/build-reading-content.mjs --check

echo "== D. The lock taken off two variables (as their screen batch will), then md edits synced: only the edited words change"
python3 - "$W/Reading/Database/datamap/variables.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p))
for v in d['variables']:
  if v['id'] in ('code.almanac.BOND_KIND','code.heluo.GRID'):
    del v['source']['also']; del v['lock_base']
open(p,'w').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
PY
run node tools/build-data-var-map.mjs; run node tools/build-template-twins.mjs; run node tools/build-data-var-map.mjs; run node tools/build-reading-content.mjs
grep -c "read-only: still shown" $W/$M/00_NAMED/EVENT_KIND/event_kinds.md $W/$M/00_NAMED/HEXAGRAM/hexagrams.md | sed 's/^.*by_axis/  locked rows now: by_axis/'
snap 2; same 0 2
sed -i 's/| 半合 |$/| 半合局 |/' $W/$M/00_NAMED/EVENT_KIND/event_kinds.md
sed -i 's/| 同人 |$/| 同人卦 |/' $W/$M/00_NAMED/HEXAGRAM/hexagrams.md
LINES_SHOWN=8 run node tools/sync-md-to-station.mjs; snap 3; same 2 3
node -e "
const fs=require('fs');const J='$W/$J/';
const e=JSON.parse(fs.readFileSync(J+'00_NAMED/EVENT_KIND/event_kinds.json'));const h=JSON.parse(fs.readFileSync(J+'00_NAMED/HEXAGRAM/hexagrams.json'));
const c=JSON.parse(fs.readFileSync('$W/Elementum_App/src/content/reading-content.json'));
console.log('  station: sign_zh.frame =', JSON.stringify(e.candidates.sign_zh.frame), '| name_zh.13 =', JSON.stringify(h.candidates.name_zh['13']));
console.log('  content: frame 半合 =', JSON.stringify(c.variables['code.almanac.BOND_KIND']['-'].frame['半合']['-']), '| hexagram 13 =', JSON.stringify(c.variables['code.heluo.GRID']['-']['13']['-']['-']));
console.log('  event_kinds.json keys of candidates:', Object.keys(e.candidates).join(', '), '| land_verb:', Object.values(e.candidates.land_verb).join(', '), '| \$provenance rows:', e['\$provenance'].length);
console.log('  hexagrams.json: names', Object.keys(h.candidates.name_zh).length, '| __ore:', JSON.stringify(h.candidates.__ore || h.__ore || null).slice(0, 200));
console.log('  content file units:', c.counts.units, 'variables:', c.counts.variables);
"
run node tools/sync-md-to-station.mjs --check

echo "== E. A clash (the same word changed in the md and in the JSON), then --keep md and --keep json"
sed -i 's/| 未济 |$/| 未济, md side |/' $W/$M/00_NAMED/HEXAGRAM/hexagrams.md
edit 00_NAMED/HEXAGRAM/hexagrams.json "c['name_zh']['64']='未济, JSON side'"
snap 4
LINES_SHOWN=6 run node tools/sync-md-to-station.mjs; snap 5; same 4 5
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep md 00_NAMED/HEXAGRAM/hexagrams.md 'name_zh["64"]'; snap 6; same 4 6
sed -i 's/| 六冲 |$/| 六冲, md side |/' $W/$M/00_NAMED/EVENT_KIND/event_kinds.md
edit 00_NAMED/EVENT_KIND/event_kinds.json "c['sign_zh']['clash']['六冲']='六冲, JSON side'"
snap 7
LINES_SHOWN=4 run node tools/sync-md-to-station.mjs --keep json 00_NAMED/EVENT_KIND/event_kinds.md 'sign_zh.clash["六冲"]'; snap 8; same 7 8
run node tools/sync-md-to-station.mjs --check
echo "  the other 7 station files after D and E against A:"; snap 9
for f in $FILES; do case $f in *event_kinds*|*hexagrams*) continue;; esac; cmp -s $S/s8snap-0/$f $S/s8snap-9/$f && echo "    $f same" || echo "    $f DIFFERS"; done
echo "  event_kinds.json and hexagrams.json, every leaf after D and E against A:"; node $HERE/leaves.mjs $S/s8snap-0 $S/s8snap-9 | grep -v "00_NAMED/\(LEAD\|PAIR\|ANIMAL\|DOMAIN\|YEAR\|POLARITY\|BRANCH\)" | cut -c1-200

echo "== F. After the sync: the map and its recount"
run node tools/build-data-var-map.mjs --check
LINES_SHOWN=0 run node tools/qa-data-var-map.mjs; grep -E -A2 "Retired sets|warning of the recount|No warning" $S/s8tool.log | cut -c1-240 | sed 's/^/  | /'
grep -o '"lives_in": "00_NAMED/\(EVENT_KIND\|HEXAGRAM\)[^"]*"' $W/Reading/Database/datamap/obsolete.json | sed 's/^/  obsolete row: /'
cd / && git -C /home/user/elementum worktree remove --force $W
rm -rf $S/s8snap-* $S/s8tool.log
