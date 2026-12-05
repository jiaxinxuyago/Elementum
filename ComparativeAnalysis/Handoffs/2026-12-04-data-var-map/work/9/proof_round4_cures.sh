#!/bin/bash
# Work 9, round 4: the cures the messages give, followed by a person, lose nothing. And the flag --adopt-unsealed is gone.
# Each case: the hand change (round4/mut.mjs, the re-check's own cases), the run holds the file, the person does what
# the message says, the run ends with exit 0, --check passes, and every word the person meant to keep is on disk.
# Runs on a scratch copy. The worktree is never touched.
#   bash proof_round4_cures.sh <worktree> <scratch dir>
set -u
WT="$1"; SC="$2"; HERE="$(cd "$(dirname "$0")" && pwd)"
rm -rf "$SC"; mkdir -p "$SC/Elementum_App"
cp -r "$WT/Reading" "$SC/Reading"
cp -r "$WT/Elementum_App/tools" "$SC/Elementum_App/tools"
cp -r "$WT/Elementum_App/src" "$SC/Elementum_App/src"
cp "$WT/Elementum_App/package.json" "$SC/Elementum_App/package.json"
ln -s "$WT/Elementum_App/node_modules" "$SC/Elementum_App/node_modules"
ln -s "$WT/Elementum_App/public" "$SC/Elementum_App/public"
cd "$SC/Elementum_App"
J="../Reading/Database/templates/by_axis/json"
DAY="$J/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/MEASURES.day_line.template.json"
DAY2="$J/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/MEASURES.day_line2.template.json"
ARCHIVE="$SC/my_archive.txt"
status() { (cd "$WT" && git status --short | sha256sum | cut -c1-16); }
BEFORE=$(status)
step() { echo; echo "=== $* ==="; }
out() { sed "s#$SC/##g" | cut -c1-330; }
run() { echo "\$ node tools/build-data-var-map.mjs $*"; node tools/build-data-var-map.mjs "$@" 2>&1 | grep -v "^✓ data\|documents:\|files that repeat\|^✗ data" | out; echo "exit ${PIPESTATUS[0]}"; }
fresh() { rm -rf "$SC/Reading"; cp -r "$WT/Reading" "$SC/Reading"; node "$HERE/round4/mut.mjs" "$SC" "$1" > /dev/null; }
# a JSON edit of one template, as a person makes it in an editor
jedit() { node -e "const fs=require('fs');const f=process.argv[1];const d=JSON.parse(fs.readFileSync(f,'utf8'));(${2})(d);fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')" "$1"; }
has() { local n; n=$(grep -c -- "$2" "$1" 2>/dev/null); echo "\"$2\" in $(basename "$1"): ${n:-0}"; }

step "1. (MF2) a note typed beside a slot that holds a value. The person removes the note words, as the message says. The value stays"
fresh linevalue
run
grep -c 'deleted whole' <(node tools/build-data-var-map.mjs 2>&1) | sed 's/^/lines that say "deleted whole": /'
jedit "$DAY" "(d)=>{const s=d.slots.find(x=>x.slot==='drive=Drive_low · a'); delete s.note}"
run
run --check
has "$DAY" "RK linevalue the line a writer wrote"

step "2. (MF2) the key value written twice in one slot. The person keeps the words in one copy and removes the other copy"
fresh twicekey
run
node -e "const fs=require('fs');const f=process.argv[1];fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('\"value\":\"RK twicekey the first copy\",\"value\":\"\"','\"value\":\"RK twicekey the first copy\"'))" "$DAY"
run
run --check
has "$DAY" "RK twicekey the first copy"

step "3. (MF2 a) a file written by Python's json.dump (4 spaces, every non-ASCII letter as a \\u escape) with a value: taken as the tool's own, nothing held, nothing printed"
fresh pyjson
grep -c '\\u00b7' "$DAY" | sed 's/^/escaped dots in the file: /'
run
has "$DAY" "RK pyjson words typed by a person"
run --check

step "4. (MF3) the variable renamed in the map, the old template holds a value, a row and words over a header line"
fresh renamevarall
run
echo "--- the person does what the message says: the value into the same slot of the new template, the other words into an archive file, then removes the old file"
node -e "
const fs=require('fs');const [old,neu,arch]=process.argv.slice(1);const o=JSON.parse(fs.readFileSync(old,'utf8'));const n=JSON.parse(fs.readFileSync(neu,'utf8'));
for(const s of o.slots) if(s.value){const t=n.slots.find(x=>x.slot===s.slot); t.value=s.value}
fs.writeFileSync(neu,JSON.stringify(n,null,2)+'\n');
fs.appendFileSync(arch,'what_this_is (typed): '+o.what_this_is.split('. A placeholder')[0]+'\nrow: '+JSON.stringify(o.values_with_no_slot)+'\n')" "$DAY" "$DAY2" "$ARCHIVE"
rm "$DAY"
run
run --check
has "$DAY2" "RK renamevarall a value"
has "$ARCHIVE" "RK renamevarall words typed by a person"
has "$ARCHIVE" "RK renamevarall a row"

step "5. (MF3) the variable dropped from the map, its template holds a value and words over a header line"
fresh dropvarwords
run
echo "--- the person does what the message says: the words into an archive file, then removes the template"
node -e "const fs=require('fs');const [f,arch]=process.argv.slice(1);const o=JSON.parse(fs.readFileSync(f,'utf8'));fs.appendFileSync(arch,'what_this_is (typed): '+o.what_this_is.split('. A placeholder')[0]+'\nvalues: '+JSON.stringify(o.slots.filter(s=>s.value))+'\n')" "$DAY" "$ARCHIVE"
rm "$DAY"
run
run --check
has "$ARCHIVE" "RK dropvarwords a value"
has "$ARCHIVE" "RK dropvarwords words typed by a person"

step "6. (SF1) the flag --adopt-unsealed is gone: a file with no seal and words of its own is held with the flag as without it"
fresh unsealed
run --adopt-unsealed
has "$DAY" "RK unsealed words typed by a person"
grep -rn "adopt" tools/build-data-var-map.mjs tools/datamap/*.mjs | wc -l | sed 's/^/mentions of adopt in the tools: /'

step "7. (SF1) a file with no seal and nothing typed: taken as the tool's own, nothing held, nothing printed"
fresh noseal
grep -c '"seal": \|"seal_parts": ' "$DAY" | sed 's/^/seal and seal_parts lines in the file: /'
run
run --check

step "8. the worktree was not touched"
[ "$BEFORE" = "$(status)" ] && echo "git status of the worktree is the same before and after"
