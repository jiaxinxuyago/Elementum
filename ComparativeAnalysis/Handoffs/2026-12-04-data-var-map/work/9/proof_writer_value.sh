#!/bin/bash
# Work 9, the proof of "who owns what": a writer's value in a template survives the tool, the index counts it,
# and --check fails on a missing template, a missing slot and a slot the map does not hold.
# Runs on a scratch copy of the worktree. The worktree itself is never touched.
#   bash proof_writer_value.sh <worktree> <scratch dir>
set -u
WT="$1"; SC="$2"
rm -rf "$SC"; mkdir -p "$SC/Elementum_App/public/concept-arts"
cp -r "$WT/Reading" "$SC/Reading"
cp -r "$WT/Elementum_App/tools" "$SC/Elementum_App/tools"
cp -r "$WT/Elementum_App/src" "$SC/Elementum_App/src"
cp "$WT/Elementum_App/package.json" "$SC/Elementum_App/package.json"
cp -r "$WT/Elementum_App/public/concept-arts/sections" "$SC/Elementum_App/public/concept-arts/sections"
ln -s "$WT/Elementum_App/node_modules" "$SC/Elementum_App/node_modules"
cd "$SC/Elementum_App"
T="../Reading/Database/templates/by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/MEASURES.day_ask.template.json"
IDX="../Reading/Database/templates/by_axis/json/00_AXES.md"
run() { echo; echo "\$ $*"; "$@" 2>&1 | tail -${TAIL:-4}; echo "exit ${PIPESTATUS[0]}"; }
step() { echo; echo "=== $* ==="; }

step "0. the scratch copy is in step: the tool writes nothing"
run node tools/build-data-var-map.mjs
grep -n '"slot":"drive"' "$T"
grep -n "^Filled:" "$IDX"

step "1. a writer fills one empty slot by hand (the slot drive of MEASURES.day_ask)"
node -e "
const fs=require('fs'); const f=process.argv[1]; let s=fs.readFileSync(f,'utf8');
const a='{\"slot\":\"drive\",\"member\":\"drive\",\"state\":\"empty\",\"value\":\"\"}';
if(!s.includes(a)) { console.error('the slot is not where the proof expects it'); process.exit(1) }
fs.writeFileSync(f, s.replace(a, '{\"slot\":\"drive\",\"member\":\"drive\",\"state\":\"empty\",\"value\":\"A TEST LINE, written by hand for the proof of work 9.\"}'))" "$T"
grep -n '"slot":"drive"' "$T"

step "2. --check before the tool has run: a filled slot never fails"
run node tools/build-data-var-map.mjs --check

step "3. the tool runs: it writes the index again (json and md) and leaves the value"
run node tools/build-data-var-map.mjs
grep -n '"slot":"drive"' "$T"
sed -n '/datamap:filled START/,/datamap:filled END/p' "$IDX"

step "4. the twin tool runs, then the map tool again: the value is still there, and nothing more is written"
TAIL=2 run node tools/build-template-twins.mjs
run node tools/build-data-var-map.mjs
grep -n '"slot":"drive"' "$T"
run node tools/build-data-var-map.mjs --check

step "5. --check fails on a missing slot"
cp "$T" "$SC/keep.json"
node -e "const fs=require('fs'); const f=process.argv[1]; const s=fs.readFileSync(f,'utf8').split('\n').filter((l)=>!l.includes('\"slot\":\"mood\"')); fs.writeFileSync(f, s.join('\n'))" "$T"
TAIL=6 run node tools/build-data-var-map.mjs --check

step "6. --check fails on a slot the map does not hold"
cp "$SC/keep.json" "$T"
node -e "const fs=require('fs'); const f=process.argv[1]; const s=fs.readFileSync(f,'utf8').replace('{\"slot\":\"mood\"', '{\"slot\":\"courage\",\"member\":\"courage\",\"state\":\"empty\",\"value\":\"A line for a member the map does not hold.\"},\n    {\"slot\":\"mood\"'); fs.writeFileSync(f, s)" "$T"
TAIL=6 run node tools/build-data-var-map.mjs --check

step "7. the tool runs on that file: the slot the map does not hold is taken out of the slots, and its value is kept at the end of the file"
run node tools/build-data-var-map.mjs
grep -n 'courage\|"slot":"drive"' "$T"
run node tools/build-data-var-map.mjs --check

step "8. a pointer to a station key changed by hand to a key the station does not hold: since round 3 a failure, and the file is left as it is (a code pointer the same: proof_hand_changes.sh). The person puts the line back"
P="../Reading/Database/templates/by_axis/json/STEM/STEM.manifesto.template.json"
cp "$P" "$SC/keep_p.json"
sed -i 's#"file":"Reading/Database/templates/by_axis/json/STEM/jia.json"#"file":"Reading/Database/templates/by_axis/json/STEM/somewhere_else.json"#' "$P"
TAIL=6 run node tools/build-data-var-map.mjs --check
TAIL=6 run node tools/build-data-var-map.mjs
grep -c 'somewhere_else' "$P"
cp "$SC/keep_p.json" "$P"
run node tools/build-data-var-map.mjs --check

step "9. --check fails on a missing template, and the tool makes it again with nothing lost elsewhere"
rm "$P"
TAIL=6 run node tools/build-data-var-map.mjs --check
run node tools/build-data-var-map.mjs
ls -la "$P" | awk '{print $5, $9}'
run node tools/build-data-var-map.mjs --check

step "10. a template that lies where the map places none: --check fails, the tool takes it away when it holds no value, and keeps it when it holds one"
cp "$P" "../Reading/Database/templates/by_axis/json/GOD/STEM.manifesto.template.json"
cp "$T" "../Reading/Database/templates/by_axis/json/GOD/NO_SUCH_VARIABLE.template.json"
TAIL=7 run node tools/build-data-var-map.mjs --check
TAIL=6 run node tools/build-data-var-map.mjs
ls ../Reading/Database/templates/by_axis/json/GOD/ | grep template
rm "../Reading/Database/templates/by_axis/json/GOD/NO_SUCH_VARIABLE.template.json"
run node tools/build-data-var-map.mjs --check

step "11. the worktree was not touched by this proof"
cd "$WT" && git status --short | wc -l
