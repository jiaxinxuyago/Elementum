#!/bin/bash
# Work 9, round 2: a station key added, removed or renamed by another session never fails the check.
# It is a warning that names the template, and a run of the tools clears it. A slot deleted by hand and a
# code pointer changed by hand still fail. Runs on a full scratch copy. The worktree is never touched.
#   bash proof_station_behind.sh <worktree> <scratch dir>
set -u
WT="$1"; SC="$2"
rm -rf "$SC"; mkdir -p "$SC/Elementum_App"
cp -r "$WT/Reading" "$SC/Reading"
for d in tools src workers supabase; do cp -r "$WT/Elementum_App/$d" "$SC/Elementum_App/$d"; done
for f in package.json eslint.config.js index.html vite.config.js site.config.json; do cp "$WT/Elementum_App/$f" "$SC/Elementum_App/"; done
ln -s "$WT/Elementum_App/node_modules" "$SC/Elementum_App/node_modules"
ln -s "$WT/Elementum_App/public" "$SC/Elementum_App/public"    # read only: no tool writes under public
cd "$SC/Elementum_App"
J="../Reading/Database/templates/by_axis/json"
STATION="$J/TEMPLATED/tpl_stars.json"
T="$J/00_NEW_AXES/2_TO_HOME/STAR/tpl_stars.STAR.arriving.template.json"
run() { echo; echo "\$ $*"; "$@" 2>&1 | sed "s#$SC/##g" | tail -${TAIL:-4}; echo "exit ${PIPESTATUS[0]}"; }
step() { echo; echo "=== $* ==="; }
status() { (cd "$WT" && git status --short | sha256sum | cut -c1-16); }
BEFORE=$(status)

step "0. the scratch copy is in step"
run node tools/build-data-var-map.mjs --check
ls "$T" | sed "s#.*/by_axis/json/##"

step "(a) 1. a content session adds one key to a station file and transcribes it to the app, as it does every day. It does not run the twin tool"
node -e "
const fs=require('fs'); const f=process.argv[1]; const d=JSON.parse(fs.readFileSync(f,'utf8'));
const k='STAR guasu · arriving.decade.coming.b';
if (k in d.candidates.units) { console.error('the key is already there'); process.exit(1) }
d.candidates.units[k]='A TEST LINE: a second version of one arriving line, added for the proof of work 9.';
fs.writeFileSync(f, JSON.stringify(d,null,2)+'\n'); console.log('added to TEMPLATED/tpl_stars.json: candidates.units[\"'+k+'\"]')" "$STATION"
run node tools/build-stars-content.mjs

step "(a) 2. --check: exit 0, with a warning that names the template"
TAIL=6 run node tools/build-data-var-map.mjs --check

step "(a) 3. npm run check: exit 0. The warning is printed by --check and again with the recount"
npm run check > "$SC/npm_check.log" 2>&1; echo "npm run check exit $?"
grep -n "behind the station\|To bring them in step\|tpl_stars.STAR.arriving\|The recount:\|of the recount\|(behind)" "$SC/npm_check.log" | sed "s#$SC/##g" | cut -c1-330
tail -1 "$SC/npm_check.log" | cut -c1-90

step "(a) 4. the cure: the map tool, the twin tool, the map tool again. The warning is gone and the template points at the new key"
run node tools/build-data-var-map.mjs
TAIL=1 run node tools/build-template-twins.mjs
run node tools/build-data-var-map.mjs
run node tools/build-data-var-map.mjs --check
grep -c 'arriving.decade.coming.b' "$T"
node tools/qa-data-var-map.mjs 2>&1 | grep -n "placeholder template\|Placeholder templates"

step "(a) 5. the key is taken out of the station again (a line retired, or a key renamed): a warning, exit 0, and the tools clear it"
node -e "
const fs=require('fs'); const f=process.argv[1]; const d=JSON.parse(fs.readFileSync(f,'utf8'));
delete d.candidates.units['STAR guasu · arriving.decade.coming.b']; fs.writeFileSync(f, JSON.stringify(d,null,2)+'\n')" "$STATION"
run node tools/build-stars-content.mjs
TAIL=6 run node tools/build-data-var-map.mjs --check
run node tools/build-data-var-map.mjs
TAIL=1 run node tools/build-template-twins.mjs
run node tools/build-data-var-map.mjs --check
diff -rq "$WT/Reading/Database/templates/by_axis/json" "$J" && echo "the station folder of the scratch copy is again the same as the worktree's, file for file"

step "(b) 1. a slot is deleted from a template by hand (an empty slot): --check fails"
M="$J/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/MEASURES.day_ask.template.json"
cp "$M" "$SC/keep_m.json"
node -e "const fs=require('fs'); const f=process.argv[1]; fs.writeFileSync(f, fs.readFileSync(f,'utf8').split('\n').filter((l)=>!l.includes('\"slot\":\"mood\"')).join('\n'))" "$M"
TAIL=6 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_m.json" "$M"

step "(b) 2. a pointer slot of a station variable is deleted by hand: --check fails too, because the member has a cell too few"
P="$J/STEM/STEM.manifesto.template.json"
cp "$P" "$SC/keep_p.json"
node -e "const fs=require('fs'); const f=process.argv[1]; fs.writeFileSync(f, fs.readFileSync(f,'utf8').split('\n').filter((l)=>!l.includes('\"slot\":\"jia · manifesto\"')).join('\n'))" "$P"
TAIL=9 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_p.json" "$P"

step "(b) 3. a code pointer is changed by hand: --check fails"
C="$J/POSITION/POSITION.slot_zh.template.json"
cp "$C" "$SC/keep_c.json"
grep -c '"file":"Elementum_App/src/content/positions.js"' "$C"
sed -i '0,/"file":"Elementum_App\/src\/content\/positions.js"/s##"file":"Elementum_App/src/content/somewhere_else.js"#' "$C"
TAIL=6 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_c.json" "$C"

step "(b) 4. a line of the header is changed by hand: --check fails"
sed -i 's/"units": 10,/"units": 11,/' "$P"
TAIL=6 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_p.json" "$P"

step "(b) 5. a slot the map does not hold is added by hand: --check fails"
node -e "const fs=require('fs'); const f=process.argv[1]; fs.writeFileSync(f, fs.readFileSync(f,'utf8').replace('{\"slot\":\"mood\"', '{\"slot\":\"courage\",\"member\":\"courage\",\"state\":\"empty\",\"value\":\"\"},\n    {\"slot\":\"mood\"'))" "$M"
TAIL=6 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_m.json" "$M"

step "(b) 6. a template is deleted, and a template is broken JSON: --check fails on each"
mv "$P" "$SC/moved.json"
TAIL=6 run node tools/build-data-var-map.mjs --check
mv "$SC/moved.json" "$P"
sed -i 's/{"slot":"drive","member":"drive","state":"empty","value":""}/{"slot":"drive","member":"drive","state":"empty","value":"a line with a missing quote}/' "$M"
TAIL=3 run node tools/build-data-var-map.mjs --check
cp "$SC/keep_m.json" "$M"

step "(b) 7. all put back: --check passes with no warning"
run node tools/build-data-var-map.mjs --check

step "the worktree was not touched by this proof"
[ "$BEFORE" = "$(status)" ] && echo "git status of the worktree is the same before and after"
