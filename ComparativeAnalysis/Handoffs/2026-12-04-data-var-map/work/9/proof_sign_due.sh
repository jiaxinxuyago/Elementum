#!/bin/bash
# Work 9, round 3, the owner's ruling on Q5: the 12 variables written again for each year sign hold empty
# slots for the sign due next (per_next_sign in variables.json). This proves, on a scratch copy:
#   1. the loader takes the field and refuses a value that is not a sign, or is a sign already written
#   2. a template with a slot of the due sign missing fails the check, and the tool puts it back
#   3. a line a writer types into a slot of the due sign is kept
#   4. when a line of the due sign is in the station, its slot is a pointer, and the value typed is kept and said
# The worktree is never touched.   bash proof_sign_due.sh <worktree> <scratch dir>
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
V="../Reading/Database/datamap/variables.json"
F="$J/00_NEW_AXES/2_TO_HOME/POLE/tpl_year.closing.template.json"     # 3 members, 2 signs written, 1 due
out() { sed "s#$SC/##g" | cut -c1-460; }
step() { echo; echo "=== $* ==="; }
status() { (cd "$WT" && git status --short | sha256sum | cut -c1-16); }
BEFORE=$(status)
check() { echo "\$ node tools/build-data-var-map.mjs --check"; node tools/build-data-var-map.mjs --check 2>&1 | grep -v "files that repeat" | out; echo "exit ${PIPESTATUS[0]}"; }
run() { echo "\$ node tools/build-data-var-map.mjs"; node tools/build-data-var-map.mjs 2>&1 | grep -v "documents:" | out; echo "exit ${PIPESTATUS[0]}"; }

step "0. the scratch copy is in step, and the 12 templates hold the slots of the sign due"
check
node -e "
const fs=require('fs'),path=require('path');let n=0,slots=0;const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.template.json')){const t=JSON.parse(fs.readFileSync(p,'utf8'));if(!t.each_year_sign)continue;n++;const due=t.slots.filter(s=>s.year_sign===t.each_year_sign.sign_due_next&&s.state==='empty').length;slots+=due;console.log('  '+t['\$template'].padEnd(28),'written:',t.each_year_sign.signs_written.join(' '),' due:',t.each_year_sign.sign_due_next,' empty slots of it:',due,' the map:',t.numbers_of_the_map.to_write)}}};walk('$J');console.log('  templates',n,'slots of the sign due',slots)"

step "1. the loader: a value that is not a sign, then a sign already written"
cp "$V" "$SC/keep_variables.json"
node -e "const fs=require('fs');const f='$V';const d=JSON.parse(fs.readFileSync(f,'utf8'));d.variables.find(v=>v.id==='tpl_year · closing').per_next_sign='next year';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')"
check
node -e "const fs=require('fs');const f='$V';const d=JSON.parse(fs.readFileSync(f,'utf8'));d.variables.find(v=>v.id==='tpl_year · closing').per_next_sign='丁未';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')"
check
cp "$SC/keep_variables.json" "$V"

step "2. a slot of the due sign deleted from a template: the check fails, the tool puts it back"
cp "$F" "$SC/keep.json"
grep -v '"slot":"closing.戊申.release"' "$SC/keep.json" > "$F"
check
run
grep -c '"slot":"closing.戊申.release"' "$F"
cmp -s "$F" "$SC/keep.json" && echo "the file is again as the tool writes it"

step "3. a writer types a line into a slot of the due sign: kept by the tool and by the twin tool"
node -e "const fs=require('fs');const f='$F';let s=fs.readFileSync(f,'utf8');const a='{\"slot\":\"closing.戊申.grow\",\"member\":\"grow\",\"year_sign\":\"戊申\",\"state\":\"empty\",\"value\":\"\"';if(!s.includes(a)){console.error('slot not found');process.exit(1)}fs.writeFileSync(f,s.replace(a,a.replace('\"value\":\"\"','\"value\":\"PROOF a line for the sign due\"')))"
check
run
node tools/build-template-twins.mjs > /dev/null 2>&1; echo "twin tool exit $?"
run
check
grep -c 'PROOF a line for the sign due' "$F"
grep -n '^Filled:' "$J/00_AXES.md"

step "4. the line of the due sign arrives in the station: its slot is a pointer, the value typed is kept and said"
node -e "const fs=require('fs');const f='$J/TEMPLATED/tpl_year.json';const d=JSON.parse(fs.readFileSync(f,'utf8'));const u=d.candidates.units;if(!u['closing.丁未.grow']){console.error('model line not found');process.exit(1)}u['closing.戊申.grow']=JSON.parse(JSON.stringify(u['closing.丁未.grow']));fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')"
check
run
node tools/build-template-twins.mjs > /dev/null 2>&1; echo "twin tool exit $?"
run
check
grep -o '{"slot":"closing.戊申.grow"[^}]*}[^}]*}' "$F" | cut -c1-300
grep -n 'values_with_no_slot' -A3 "$F" | cut -c1-300
echo "\$ node tools/qa-data-var-map.mjs (the recount says the station holds a sign the map does not name as written)"
node tools/qa-data-var-map.mjs 2>&1 | grep -i -B1 -A6 'closing\|differ' | head -24 | out

step "5. the worktree is as it was"
[ "$BEFORE" = "$(status)" ] && echo "git status of the worktree is the same before and after" || echo "THE WORKTREE CHANGED"
