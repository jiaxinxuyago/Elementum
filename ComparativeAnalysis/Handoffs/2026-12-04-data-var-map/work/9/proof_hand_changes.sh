#!/bin/bash
# Work 9, round 3 (M2, S5, S6): the tool never erases what a person typed into a template, in any place.
# For each case: --check fails and names the file, the place and the first words. The tool then runs: it leaves
# that file untouched (same sha256), writes the other files, exits 1, and the words are still on disk. Then the
# person does what the message says and the tool takes the file up again.
# Cases 1 to 4 are the checker's (work/9check/CHECK.md, M2). Cases 5 to 9 are the builder's.
# Runs on a scratch copy. The worktree is never touched.
#   bash proof_hand_changes.sh <worktree> <scratch dir>
set -u
WT="$1"; SC="$2"
rm -rf "$SC"; mkdir -p "$SC/Elementum_App"
cp -r "$WT/Reading" "$SC/Reading"
cp -r "$WT/Elementum_App/tools" "$SC/Elementum_App/tools"
cp -r "$WT/Elementum_App/src" "$SC/Elementum_App/src"
cp "$WT/Elementum_App/package.json" "$SC/Elementum_App/package.json"
ln -s "$WT/Elementum_App/node_modules" "$SC/Elementum_App/node_modules"
ln -s "$WT/Elementum_App/public" "$SC/Elementum_App/public"     # read only
cd "$SC/Elementum_App"
J="../Reading/Database/templates/by_axis/json"
M="$J/00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/MEASURES.domain_ask.template.json"     # three empty slots: weight, year, effort
P="$J/STEM/STEM.manifesto.template.json"                                           # ten station pointers
C="$J/POSITION/POSITION.slot_zh.template.json"                                     # seven code pointers
out() { sed "s#$SC/##g" | cut -c1-420; }
step() { echo; echo "=== $* ==="; }
sha() { sha256sum "$1" | cut -c1-16; }
status() { (cd "$WT" && git status --short | sha256sum | cut -c1-16); }
BEFORE=$(status)
# one case: $1 the file, $2 the words to find afterwards. The edit was made by the caller.
case_run() {
  local f="$1" words="$2" h; h=$(sha "$f")
  echo "\$ node tools/build-data-var-map.mjs --check"; node tools/build-data-var-map.mjs --check 2>&1 | grep -v "^✗ data\|files that repeat" | out; echo "exit ${PIPESTATUS[0]}"
  echo "\$ node tools/build-data-var-map.mjs"; node tools/build-data-var-map.mjs 2>&1 | grep -v "^✓ data\|documents:" | out; echo "exit ${PIPESTATUS[0]}"
  [ "$h" = "$(sha "$f")" ] && echo "the file is byte for byte as the person left it (sha256 $h)" || echo "THE FILE CHANGED"
  echo "the words on disk: $(grep -rl -- "$words" ../Reading/Database/templates | sed "s#.*/by_axis/json/##" | tr '\n' ' ')"
  echo "\$ node tools/build-template-twins.mjs"; node tools/build-template-twins.mjs 2>&1 | grep "✗\|template.json\|      \|What to do" | grep -v "^✓" | out; echo "exit ${PIPESTATUS[0]}"
  [ "$h" = "$(sha "$f")" ] && echo "after the twin tool too: the file is as the person left it" || echo "THE FILE CHANGED"
}
edit() { node -e "const fs=require('fs'); const f=process.argv[1]; const s=fs.readFileSync(f,'utf8'); const a=process.argv[2], b=process.argv[3]; if(!s.includes(a)){console.error('the proof did not find what it meant to change in '+f); process.exit(1)} fs.writeFileSync(f, s.replace(a,b))" "$@"; }
restore() { cp "$SC/keep.json" "$1"; node tools/build-data-var-map.mjs > /dev/null 2>&1; node tools/build-data-var-map.mjs --check > /dev/null 2>&1 || echo "NOT RESTORED"; }

step "0. the scratch copy is in step"
node tools/build-data-var-map.mjs --check | sed -n 2p; echo "exit $?"

step "1. (checker, S16) a line typed under another key of an empty slot"
cp "$M" "$SC/keep.json"
edit "$M" '{"slot":"year","member":"year","state":"empty","value":""}' '{"slot":"year","member":"year","state":"empty","value":"","text":"CHECKER S16 line typed under the wrong key"}'
case_run "$M" "CHECKER S16 line"
echo "--- the person does what the message says: moves the words into \"value\" and deletes the extra key"
edit "$M" '"value":"","text":"CHECKER S16 line typed under the wrong key"}' '"value":"CHECKER S16 line typed under the wrong key"}'
node tools/build-data-var-map.mjs 2>&1 | sed -n 2p | out; echo "exit ${PIPESTATUS[0]}"; node tools/build-data-var-map.mjs --check | sed -n 2p; grep -c 'CHECKER S16 line' "$M"
restore "$M"

step "2. (checker, S16b) \"state\":\"written\" and \"line\" in place of \"value\""
cp "$M" "$SC/keep.json"
edit "$M" '{"slot":"year","member":"year","state":"empty","value":""}' '{"slot":"year","member":"year","state":"written","line":"CHECKER S16b line in a key of its own"}'
case_run "$M" "CHECKER S16b line"
restore "$M"

step "3. (checker, S15) a slot line copied, and both copies filled"
cp "$M" "$SC/keep.json"
edit "$M" '    {"slot":"year","member":"year","state":"empty","value":""},' '    {"slot":"year","member":"year","state":"empty","value":"CHECKER S15 first copy"},
    {"slot":"year","member":"year","state":"empty","value":"CHECKER S15 second copy"},'
case_run "$M" "CHECKER S15 first copy"
echo "the second copy on disk: $(grep -c 'CHECKER S15 second copy' "$M")"
restore "$M"

step "4. (checker, case 12) words typed into a station pointer"
cp "$P" "$SC/keep.json"
edit "$P" '"key":"candidates.manifesto"}}' '"key":"candidates.manifesto","copy":"CHECKER 12 a whole reader line typed inside a pointer"}}'
case_run "$P" "CHECKER 12 a whole"
restore "$P"

step "5. (builder) a key of the person's own at the top of the file, and words typed over a line of the header"
cp "$M" "$SC/keep.json"
edit "$M" '  "placeholder": true,' '  "placeholder": true,
  "my_note": "BUILDER 5 a note to myself at the top of the file",'
edit "$M" '"made": "2026-12-04"' '"made": "BUILDER 5b words typed over the date"'
case_run "$M" "BUILDER 5 a note"
echo "the second on disk: $(grep -c 'BUILDER 5b words' "$M")"
restore "$M"

step "6. (builder) words typed over the reason of a row the tool wrote, and the same key twice in one slot"
T6=$(find "$J" -name "tpl_codex_tests.root.template.json")
cp "$T6" "$SC/keep.json"
grep -c '"state":"unreachable"' "$T6"
node -e "const fs=require('fs'); const f=process.argv[1]; let s=fs.readFileSync(f,'utf8'); s=s.replace(/(\"state\":\"unreachable\",\"cells\":\d+,\"why\":\")[^\"]*\"/, '\$1BUILDER 6 my own words typed over the reason\"'); fs.writeFileSync(f,s)" "$T6"
case_run "$T6" "BUILDER 6 my own words"
restore "$T6"
cp "$M" "$SC/keep.json"
edit "$M" '{"slot":"year","member":"year","state":"empty","value":""}' '{"slot":"year","member":"year","state":"empty","value":"BUILDER 6b the first value","value":"BUILDER 6b the second value"}'
case_run "$M" "BUILDER 6b the first value"
restore "$M"

step "7. (builder, S5) a station pointer changed by hand to a key the station does not hold: a failure, not the warning"
cp "$P" "$SC/keep.json"
edit "$P" '"file":"Reading/Database/templates/by_axis/json/STEM/jia.json","key":"candidates.manifesto"' '"file":"Reading/Database/templates/by_axis/json/STEM/jia.json","key":"candidates.BUILDER_7_words_typed_as_a_key"'
case_run "$P" "BUILDER_7_words"
restore "$P"

step "8. (builder) a code pointer changed by hand, and a picture pointer changed by hand"
cp "$C" "$SC/keep.json"
edit "$C" '"file":"Elementum_App/src/content/positions.js"' '"file":"Elementum_App/src/content/BUILDER_8_somewhere_else.js"'
case_run "$C" "BUILDER_8_somewhere"
restore "$C"

step "9. (builder) a row typed into values_with_no_slot in another shape"
cp "$M" "$SC/keep.json"
edit "$M" '  ]
}' '  ],
  "values_with_no_slot": [
    {"note":"BUILDER 9 words in a row of another shape"}
  ]
}'
case_run "$M" "BUILDER 9 words"
restore "$M"

step "10. what is NOT held, because nothing typed is lost: a slot line deleted by hand (the tool writes it again), a value typed into a pointer slot (kept, and said), an editor that laid the file out anew"
cp "$M" "$SC/keep.json"
node -e "const fs=require('fs'); const f=process.argv[1]; fs.writeFileSync(f, fs.readFileSync(f,'utf8').split('\n').filter((l)=>!l.includes('\"slot\":\"year\"')).join('\n'))" "$M"
node tools/build-data-var-map.mjs --check 2>&1 | grep -v "^✗ data\|files that repeat" | out; echo "exit ${PIPESTATUS[0]}"
node tools/build-data-var-map.mjs 2>&1 | sed -n 2p | out; echo "exit ${PIPESTATUS[0]}"; grep -c '"slot":"year"' "$M"
cmp -s "$M" "$SC/keep.json" && echo "the file is again as the tool writes it"
cp "$P" "$SC/keep.json"
edit "$P" '{"slot":"jia · manifesto","member":"甲","state":"pointer",' '{"slot":"jia · manifesto","member":"甲","state":"pointer","value":"BUILDER 10 a value typed into a pointer slot",'
node tools/build-data-var-map.mjs --check 2>&1 | grep -v "^✗ data\|files that repeat" | out; echo "exit ${PIPESTATUS[0]}"
node tools/build-data-var-map.mjs 2>&1 | grep -v "^✓ data\|documents:" | out; echo "exit ${PIPESTATUS[0]}"
grep -n 'BUILDER 10' "$P" | out
echo "\$ node tools/build-data-var-map.mjs --check   (S6: the check warns while a template holds a value with no slot)"; node tools/build-data-var-map.mjs --check 2>&1 | grep "value with no slot" | out; echo "exit ${PIPESTATUS[0]}"
echo "\$ node tools/qa-data-var-map.mjs   (S6: and the recount)"; node tools/qa-data-var-map.mjs 2>&1 | grep -A3 "hold a value with no slot" | out
restore "$P"
cp "$M" "$SC/keep.json"
node -e "const fs=require('fs'); const f=process.argv[1]; fs.writeFileSync(f, JSON.stringify(JSON.parse(fs.readFileSync(f,'utf8')), null, 4))" "$M"
node tools/build-data-var-map.mjs --check 2>&1 | grep -v "^✗ data\|files that repeat" | out; echo "exit ${PIPESTATUS[0]}"
node tools/build-data-var-map.mjs 2>&1 | sed -n 2p | out; echo "exit ${PIPESTATUS[0]}"; cmp -s "$M" "$SC/keep.json" && echo "the file is again as the tool writes it"

step "11. (S6) a template that lies where the map places none and holds a value: never taken away, and the message says what to do with the words"
cp "$M" "$J/GOD/NO_SUCH_VARIABLE.template.json"
edit "$J/GOD/NO_SUCH_VARIABLE.template.json" '{"slot":"year","member":"year","state":"empty","value":""}' '{"slot":"year","member":"year","state":"empty","value":"BUILDER 11 a value in a template the map places nowhere"}'
node tools/build-data-var-map.mjs --check 2>&1 | grep -v "^✗ data\|files that repeat" | out; echo "exit ${PIPESTATUS[0]}"
node tools/build-data-var-map.mjs 2>&1 | grep -v "^✓ data\|documents:" | out; echo "exit ${PIPESTATUS[0]}"
grep -c 'BUILDER 11' "$J/GOD/NO_SUCH_VARIABLE.template.json"
echo "\$ node tools/build-template-twins.mjs   (round 3, second builder: the twin tool holds it too and ends with exit 1)"; node tools/build-template-twins.mjs 2>&1 | grep -v "^✓" | out; echo "exit ${PIPESTATUS[0]}"
grep -c 'BUILDER 11' "$J/GOD/NO_SUCH_VARIABLE.template.json"
rm "$J/GOD/NO_SUCH_VARIABLE.template.json"

step "12. (S4) a line the map counts is deleted from the station, and the cure is run: the template says the line is missing"
T12="$J/TEMPLATED/tpl_depth.TEMPLATED.seen.template.json"
grep -o '"what_this_is": "[^"]*' "$T12" | cut -c1-150
node -e "
const fs=require('fs'); const f=process.argv[1]; const d=JSON.parse(fs.readFileSync(f,'utf8')); const k=Object.keys(d.candidates.units).filter((x)=>/ · seen(\.|$)/.test(x) && /^TEMPLATED /.test(x)); console.log('deleted from TEMPLATED/tpl_depth.json:', k.join(', ')); for (const x of k) delete d.candidates.units[x]; fs.writeFileSync(f, JSON.stringify(d,null,2)+'\n')" "$J/TEMPLATED/tpl_depth.json"
node tools/build-depth-content.mjs 2>&1 | tail -1 | out
node tools/build-data-var-map.mjs --check 2>&1 | grep "behind\|To bring" | out
node tools/build-data-var-map.mjs 2>&1 | sed -n 2p; node tools/build-template-twins.mjs > /dev/null 2>&1; node tools/build-data-var-map.mjs 2>&1 | sed -n 2p; node tools/build-data-var-map.mjs --check 2>&1 | sed -n 2p; echo "exit ${PIPESTATUS[0]}"
grep -o '"what_this_is": "[^"]*' "$T12" | cut -c1-260
grep '"slot":' "$T12" | out
node tools/qa-data-var-map.mjs 2>&1 | grep "seen\|ahead" | out
cp "$WT/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_depth.json" "$J/TEMPLATED/tpl_depth.json"; cp "$WT/Elementum_App/src/content/depth.js" "$SC/Elementum_App/src/content/depth.js"
node tools/build-data-var-map.mjs > /dev/null 2>&1; node tools/build-template-twins.mjs > /dev/null 2>&1

step "13. all put back: --check passes with no warning, and the scratch copy is the worktree's again"
node tools/build-data-var-map.mjs 2>&1 | sed -n 2p; node tools/build-data-var-map.mjs --check | sed -n 2,4p; echo "exit ${PIPESTATUS[0]}"
diff -rq "$WT/Reading/Database/templates/by_axis/json" "$J" && echo "every file under by_axis/json is the same as in the worktree"
[ "$BEFORE" = "$(status)" ] && echo "git status of the worktree is the same before and after"
