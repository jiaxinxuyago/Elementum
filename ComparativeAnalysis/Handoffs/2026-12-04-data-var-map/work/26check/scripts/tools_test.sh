#!/bin/bash
# every mode of the generators on the scratch worktree, with a whole-station snapshot before and after each
SP=$1; WT=$SP/wtR4cx; H=$SP/r4c/handoffs; rm -rf $H; mkdir -p $H
cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src Elementum_App/workers 2>/dev/null
mk() { # $1 station name, $2 handoff dir, $3 file name: all units, the first two changed
  mkdir -p $2; echo "process.exit(0)" > $2/gate.mjs
  node -e '
const fs=require("fs");const st=JSON.parse(fs.readFileSync(process.argv[1]));const ks=Object.keys(st.candidates.units);
const units=ks.map((k,i)=>({key:k,kind:"x",text:i<2?st.candidates.units[k]+" (checker)":st.candidates.units[k]}));
fs.writeFileSync(process.argv[2],JSON.stringify({units},null,1));console.log("handoff",process.argv[2].split("/").slice(-2).join("/"),units.length,"units, changed:",ks.slice(0,2).join(" ; "));' $WT/Reading/Database/templates/by_axis/json/TEMPLATED/$1.json $2/$3; }
run() { # $1 label, rest: command
  local label=$1; shift; (cd $WT/Elementum_App && "$@" > $SP/r4c_logs/tt.log 2>&1); local ex=$?
  node $SP/r3c/snap.mjs take $WT $SP/r4c/snap_t.json > /dev/null
  echo "## $label: exit $ex | $(tail -1 $SP/r4c_logs/tt.log | cut -c1-140)"
  node $SP/r3c/snap.mjs cmp $SP/r4c/snap_head.json $SP/r4c/snap_t.json | grep -v "gone under\|changed under\|added under" | cut -c1-230
  (cd $WT && git status --short | cut -c1-150 | head -8)
  # the round's keys, still there and the same
  node $SP/r4c/round_keys.mjs $WT
  (cd $WT && git checkout -q -- . && git clean -fdq Reading Elementum_App/src Elementum_App/workers 2>/dev/null)
}
mk tpl_chapters $H/ch approved.json; run "chapters --adopt" node tools/build-chapters-content.mjs --adopt $H/ch
mk tpl_chapters $H/chp base.json; node -e 'const fs=require("fs");const b=JSON.parse(fs.readFileSync(process.argv[1]+"/base.json"));const st=JSON.parse(fs.readFileSync(process.argv[2]));const ks=Object.keys(st.candidates.units);b.units.forEach((u,i)=>{if(i<2)u.text=st.candidates.units[u.key]});fs.writeFileSync(process.argv[1]+"/base.json",JSON.stringify(b,null,1));fs.writeFileSync(process.argv[1]+"/out-1.json",JSON.stringify({units:[{key:ks[3],kind:"x",text:st.candidates.units[ks[3]]+" (polished by the checker)"}]},null,1));fs.writeFileSync(process.argv[1]+"/retire.txt",ks[5]);' $H/chp $WT/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json
run "chapters --polish --retire" node tools/build-chapters-content.mjs --polish $H/chp --retire "$(cat $H/chp/retire.txt)" --why "checker test"
mk tpl_chapters $H/chf approved.json; node -e 'const fs=require("fs");const a=JSON.parse(fs.readFileSync(process.argv[1]+"/approved.json"));a.units.forEach((u)=>{u.text=u.text.replace(/ \(checker\)$/,"")});fs.writeFileSync(process.argv[1]+"/approved.json",JSON.stringify(a,null,1));fs.writeFileSync(process.argv[1]+"/fixes.json",JSON.stringify([{key:a.units[7].key,text:a.units[7].text+" (fixed by the checker)",id:"CHK-1"}]));' $H/chf
run "chapters --fix" node tools/build-chapters-content.mjs --fix $H/chf/fixes.json $H/chf --why "checker test"
mk tpl_depth $H/dp approved.json; run "depth --adopt" node tools/build-depth-content.mjs --adopt $H/dp
mk tpl_stars $H/st approved.json; run "stars --adopt" node tools/build-stars-content.mjs --adopt $H/st --why "checker test"
run "year --adopt (the real batch folder)" node tools/build-year-content.mjs --adopt
run "almanac --adopt (the real handoff)" node tools/build-almanac-content.mjs --adopt
run "domains default" node tools/build-domains-content.mjs
run "dm-pools default" node tools/build-dm-pools.mjs
run "twin tool" node tools/build-template-twins.mjs
run "md sync, no edit" node tools/sync-md-to-station.mjs
