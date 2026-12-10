#!/bin/bash
# B26 S5: every mode of every tool that writes (or could write) TEMPLATED/tpl_journey.json or tpl_hour_finder.json,
# run on a scratch worktree of the S5 commit. None may drop or change a key or lose a word.
# bash prove-tools.sh <S5 commit>
set -u
C=$1
SP=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$SP/wtS5tools
H=$(cd "$(dirname "$0")" && pwd)
git -C /home/user/elementum worktree remove --force $W 2>/dev/null
git -C /home/user/elementum worktree add --detach $W $C >/dev/null 2>&1 || { echo "no worktree"; exit 2; }
ln -sfn /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules
cd $W/Elementum_App
ST=$W/Reading/Database/templates/by_axis/json/TEMPLATED
MD=$W/Reading/Database/templates/by_axis/md/TEMPLATED
node $H/keys.mjs $W --words > $SP/S5-keys-ref.txt
REF=$(node $H/keys.mjs $W)
echo "reference: $REF" | tr '\n' ' '; echo
PASS=0; FAIL=0
same() { # $1 label
  local now; now=$(node $H/keys.mjs $W --words)
  if [ "$now" == "$(cat $SP/S5-keys-ref.txt)" ]; then echo "PASS $1: both station files byte for byte the same, every key and word"; PASS=$((PASS+1)); else echo "FAIL $1: a station file changed"; diff <(echo "$now") $SP/S5-keys-ref.txt | head; FAIL=$((FAIL+1)); fi
}
clean() { git -C $W checkout -q -- . ; git -C $W clean -qfd -- Reading Elementum_App/src >/dev/null; }
expect() { # $1 label $2 want-exit $3 got-exit
  if [ "$2" == "$3" ]; then echo "PASS $1: exit $3 as it should"; PASS=$((PASS+1)); else echo "FAIL $1: exit $3, want $2"; FAIL=$((FAIL+1)); fi
}
run() { "$@" > $SP/S5-tool.log 2>&1; echo $?; }

echo "== the twin tool"
e=$(run node tools/build-template-twins.mjs); expect "twins default" 0 $e; same "twins default"
e=$(run node tools/build-template-twins.mjs --restore); expect "twins --restore" 0 $e; same "twins --restore"
echo "== the map tool"
e=$(run node tools/build-data-var-map.mjs); expect "map default" 0 $e; same "map default"
e=$(run node tools/build-data-var-map.mjs --check); expect "map --check" 0 $e; same "map --check"
echo "== the content tool"
e=$(run node tools/build-reading-content.mjs); expect "content default" 0 $e; same "content default"
e=$(run node tools/build-reading-content.mjs --check); expect "content --check" 0 $e; same "content --check"
echo "== the lock base"
e=$(run node tools/datamap/lockBase.mjs --check); expect "lockBase --check" 0 $e; same "lockBase --check"; grep -o "([0-9]* words)" $SP/S5-tool.log
git -C $W diff --quiet || { echo "FAIL a tool changed a tracked file"; git -C $W status --short | head; FAIL=$((FAIL+1)); }
e=$(run node tools/datamap/lockBase.mjs --write code.journeyData.words_sheet code.RunSequence.body_mind_line code.journeyData.mechTitle code.V5Views.AcrossChart code.JourneyStage.v5Next code.ChartResonanceScreen.ROUNDS code.ChartResonanceScreen.confNote code.ChartResonanceScreen.result_templates); expect "lockBase --write again" 0 $e
if git -C $W diff --quiet -- Reading/Database/datamap/variables.json; then echo "PASS lockBase --write again: variables.json unchanged"; PASS=$((PASS+1)); else echo "FAIL lockBase --write changed variables.json"; FAIL=$((FAIL+1)); fi
echo "== the sync, no edit"
e=$(run node tools/sync-md-to-station.mjs --check); expect "sync --check" 0 $e; same "sync --check"
e=$(run node tools/sync-md-to-station.mjs --dry); expect "sync --dry" 0 $e; same "sync --dry"
e=$(run node tools/sync-md-to-station.mjs); expect "sync default" 0 $e; same "sync default"
e=$(run node tools/sync-md-to-station.mjs --no-code --check); expect "sync --no-code --check" 0 $e; same "sync --no-code --check"
clean
echo "== the sync, an md edit of a locked word (one in each file)"
node $H/edit.mjs $MD/tpl_hour_finder.md "| I move in boldly |" "| I move in boldly, checker |"
node $H/edit.mjs $MD/tpl_journey.md "| The energy that is you |" "| The energy that is you, checker |"
e=$(run node tools/sync-md-to-station.mjs --dry); [ "$e" != 0 ] && echo "PASS sync --dry refuses the locked edits (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL sync --dry took a locked edit"; FAIL=$((FAIL+1)); }; same "sync --dry, locked edits"
e=$(run node tools/sync-md-to-station.mjs); [ "$e" != 0 ] && echo "PASS sync refuses the locked edits (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL sync took a locked edit"; FAIL=$((FAIL+1)); }; same "sync, locked edits"
grep -c "ChartResonanceScreen.jsx\|journeyData.js" $SP/S5-tool.log | sed 's/^/  lines of the message that name the code file: /'
grep -m2 "read-only\|still shown\|locked" $SP/S5-tool.log | cut -c1-240
cp $SP/S5-tool.log $H/sync-locked.out.txt
e=$(run node tools/sync-md-to-station.mjs --keep md TEMPLATED/tpl_hour_finder.md "rounds[1].answers[1]"); [ "$e" != 0 ] && echo "PASS sync --keep md refuses a locked word (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL --keep md wrote a locked word"; FAIL=$((FAIL+1)); }; same "sync --keep md, locked"
e=$(run node tools/sync-md-to-station.mjs --keep json TEMPLATED/tpl_hour_finder.md "rounds[1].answers[1]"); same "sync --keep json, locked (exit $e)"
e=$(run node tools/sync-md-to-station.mjs --check); [ "$e" != 0 ] && echo "PASS sync --check fails on the locked md edits (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL sync --check is green"; FAIL=$((FAIL+1)); }
e=$(run node tools/build-template-twins.mjs); [ "$e" != 0 ] && echo "PASS twins stop on the unsynced md edit (exit $e), the md keeps it" && PASS=$((PASS+1)) || { echo "FAIL twins ran over an md edit"; FAIL=$((FAIL+1)); }
grep -q "I move in boldly, checker" $MD/tpl_hour_finder.md && echo "PASS the typed md word is still in the md" && PASS=$((PASS+1)) || { echo "FAIL the md lost the typed word"; FAIL=$((FAIL+1)); }
same "twins, unsynced md edit"
clean
echo "== the JSON side of the lock: a hand edit of a locked word in the station JSON"
node $H/edit.mjs $ST/tpl_hour_finder.json '"Vision"' '"Vision, checker"'
H0=$(sha256sum src/content/reading-content.json | cut -c1-16)
e=$(run node tools/build-reading-content.mjs); [ "$e" != 0 ] && echo "PASS content refuses to build (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL content built a drifted word"; FAIL=$((FAIL+1)); }
grep -m1 "Vision, checker" $SP/S5-tool.log | cut -c1-260
H1=$(sha256sum src/content/reading-content.json | cut -c1-16)
[ "$H0" == "$H1" ] && echo "PASS content file unchanged ($H1)" && PASS=$((PASS+1)) || { echo "FAIL content file changed"; FAIL=$((FAIL+1)); }
e=$(run node tools/build-reading-content.mjs --check); [ "$e" != 0 ] && echo "PASS content --check fails (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL content --check green"; FAIL=$((FAIL+1)); }
e=$(run node tools/datamap/lockBase.mjs --check); [ "$e" != 0 ] && echo "PASS lockBase --check fails (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL lockBase --check green"; FAIL=$((FAIL+1)); }
e=$(run node tools/sync-md-to-station.mjs --check); [ "$e" != 0 ] && echo "PASS sync --check fails (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL sync --check green"; FAIL=$((FAIL+1)); }
clean
echo "== a key renamed by hand in the station JSON"
node $H/edit.mjs $ST/tpl_journey.json '"next_chapters":' '"next_chapter":'
e=$(run node tools/datamap/lockBase.mjs --check); [ "$e" != 0 ] && echo "PASS lockBase --check names the lost key (exit $e)" && PASS=$((PASS+1)) || { echo "FAIL lockBase --check green on a renamed key"; FAIL=$((FAIL+1)); }
grep -m1 "next_chapters" $SP/S5-tool.log | cut -c1-200
clean
echo "== the screen batch takes the lock off: an md edit then syncs, and loses nothing"
python3 $H/unlock.py $W code.ChartResonanceScreen.ROUNDS code.ChartResonanceScreen.result_templates code.V5Views.AcrossChart
node tools/build-data-var-map.mjs > /dev/null 2>&1; node tools/build-template-twins.mjs > /dev/null 2>&1; node tools/build-data-var-map.mjs > /dev/null 2>&1; node tools/build-reading-content.mjs > /dev/null 2>&1
node $H/keys.mjs $W --words > $SP/S5-keys-unlocked.txt
diff -q $SP/S5-keys-unlocked.txt $SP/S5-keys-ref.txt > /dev/null && echo "PASS unlocking rewrites no station word" && PASS=$((PASS+1)) || { echo "FAIL unlocking changed the station"; FAIL=$((FAIL+1)); }
node $H/edit.mjs $MD/tpl_hour_finder.md "| I move in boldly |" "| I move in boldly, checker |"
node $H/edit.mjs $MD/tpl_hour_finder.md "| Add this hour to my chart {mark} → |" "| Add this hour to my chart, checker {mark} → |"
node $H/edit.mjs $MD/tpl_journey.md "| This month |" "| This month, checker |"
e=$(run node tools/sync-md-to-station.mjs); expect "sync of three unlocked edits" 0 $e
cp $SP/S5-tool.log $H/sync-unlocked.out.txt
node $H/keys.mjs $W --words > $SP/S5-keys-after.txt
diff $SP/S5-keys-ref.txt $SP/S5-keys-after.txt > $SP/S5-keys-diff.txt
echo "  the station leaves that differ from before (< before, > after):"; sed 's/^/    /' $SP/S5-keys-diff.txt
N=$(grep '^[<>]' $SP/S5-keys-diff.txt | grep -v ' sha256 \| __ore\.' | wc -l)
[ "$N" == 6 ] && grep -q "rounds\[1\]\.answers\[1\] = I move in boldly, checker" $SP/S5-keys-after.txt && echo "PASS only the three edited words changed (6 lines less the file hashes and the new __ore rows), every other key and word kept" && PASS=$((PASS+1)) || { echo "FAIL other leaves changed ($N lines)"; FAIL=$((FAIL+1)); }
node -e "
const d=require('$ST/tpl_hour_finder.json'), j=require('$ST/tpl_journey.json');
const ore=(x)=>JSON.stringify(x.candidates.__ore||{});
const ok = ore(d).includes('I move in boldly') && ore(d).includes('Add this hour to my chart {mark} →') && ore(j).includes('This month');
const shape = Array.isArray(d.candidates.rounds) && d.candidates.rounds.length===3 && d.candidates.rounds.every(r=>typeof r.question==='string'&&Array.isArray(r.answers)&&r.answers.length===4);
console.log((ok?'PASS':'FAIL')+' the three old words are kept under __ore'); console.log((shape?'PASS':'FAIL')+' rounds keeps its shape: 3 items, a question and 4 answers each');
const order=Object.keys(d.candidates).join(), order2=Object.keys(j.candidates).join();
console.log('  candidates keys now: '+order+' | '+order2);
process.exit(ok&&shape?0:1)" && PASS=$((PASS+2)) || FAIL=$((FAIL+1))
node --input-type=module -e "
import fs from 'node:fs';
const {createReadingContent}=await import('$W/Elementum_App/src/content/readingContentLoader.js');
const rc=createReadingContent(JSON.parse(fs.readFileSync('$W/Elementum_App/src/content/reading-content.json','utf8')));
const a=rc.unit('code.ChartResonanceScreen.ROUNDS','one','2.answers.2'), b=rc.unit('code.ChartResonanceScreen.result_templates','one','add'), c=rc.unit('code.V5Views.AcrossChart','one','period_month');
console.log('  content file now: '+JSON.stringify([a,b,c]));
process.exit(a==='I move in boldly, checker'&&b==='Add this hour to my chart, checker {mark} →'&&c==='This month, checker'?0:1)" && echo "PASS the content file carries the three synced words" && PASS=$((PASS+1)) || { echo "FAIL content file"; FAIL=$((FAIL+1)); }
clean
echo "== the other tools that write station files (each writes only its own file)"
for t in build-almanac-content build-chapters-content build-depth-content build-stars-content build-domains-content build-year-content build-dm-pools; do
  e=$(run node tools/$t.mjs); same "$t default (exit $e)"
  e=$(run node tools/$t.mjs --check); same "$t --check (exit $e)"
done
e=$(run node tools/build-year-content.mjs --gate); same "build-year-content --gate (exit $e)"
e=$(run node tools/export-reading-templates.mjs); same "export-reading-templates check (exit $e)"
grep -m1 "in sync across" $SP/S5-tool.log
clean
echo
echo "passed $PASS, failed $FAIL"
cd /; git -C /home/user/elementum worktree remove --force $W
exit $FAIL
