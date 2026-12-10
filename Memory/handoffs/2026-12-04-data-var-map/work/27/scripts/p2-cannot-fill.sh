#!/bin/bash
# B32 step 4, the rows that still cannot be filled. On a scratch worktree (never the real one).
#   bash p2-cannot-fill.sh <scratch worktree>
S=$1; J=Reading/Database/templates/by_axis/json; M=Reading/Database/templates/by_axis/md
B=00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/day_measure_bands
clean() { git -C $S checkout -q -- . && git -C $S clean -qfd -- Reading Elementum_App/src; }
same() { if git -C $S diff --quiet -- "$1"; then echo "  $2: byte for byte as before"; else echo "  $2: CHANGED"; fi; }
sync() { node tools/sync-md-to-station.mjs > /tmp/b32-p2.txt 2>&1; echo "  sync exit $?"; grep -n "✗\|line [0-9]*:" /tmp/b32-p2.txt | head -4 | cut -c1-330; }
cd $S/Elementum_App
echo "== N1: a not-due cell has no row in the md (worldname of 己酉, 2029). A row added for it by hand is refused"; clean
grep -c 'worldname.己酉' $S/$M/TEMPLATED/tpl_year.md | sed 's/^/  rows of the twin that name worldname.己酉: /'
node -e "
const fs=require('fs');const f='$S/$M/TEMPLATED/tpl_year.md';const l=fs.readFileSync(f,'utf8').split('\n');const at=l.findIndex(x=>x.startsWith('| \`units[\"worldname.戊申\"]\` · to write |'));l.splice(at+1,0,'| \`units[\"worldname.己酉\"]\` · to write | A name for a year that is not due. |');fs.writeFileSync(f,l.join('\n'));console.log('  added by hand at line',at+2);"
sync; same $J/TEMPLATED/tpl_year.json tpl_year.json; same Elementum_App/src/content/reading-content.json "the content file"
echo "== N2: a row marked not due (planted: the state of one row of day_measure_bands.json set to not_due). Its key is read-only, and a line typed there is refused"; clean
node -e "
const fs=require('fs');const f='$S/$J/$B.json';const d=JSON.parse(fs.readFileSync(f,'utf8'));const x=d.__to_write.slots.find(r=>r.slot==='drive=Drive_mid · a');x.state='not_due';x.why='Not due yet (planted for the proof).';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n');"
node tools/build-template-twins.mjs > /dev/null 2>&1; grep -n 'drive=Drive_mid"\].a\|drive=Drive_mid · a. · read-only' $S/$M/$B.md | cut -c1-200 | sed 's/^/  /'
git -C $S add -A; git -C $S -c user.name=scratch -c user.email=scratch@example.invalid commit -q -m "scratch: N2 planted"
sed -i 's/^| `line\["drive=Drive_mid"\].a` · read-only | (no words yet) |$/| `line["drive=Drive_mid"].a` · read-only | A line typed into a row that is not due. |/' $S/$M/$B.md; grep -c "A line typed into a row that is not due" $S/$M/$B.md | sed 's/^/  typed rows: /'
sync; same $J/$B.json day_measure_bands.json; same Elementum_App/src/content/reading-content.json "the content file"
git -C $S reset -q --hard HEAD~1
echo "== N3: a row marked unreachable (planted the same way). Read-only, and a line typed there is refused"; clean
node -e "
const fs=require('fs');const f='$S/$J/$B.json';const d=JSON.parse(fs.readFileSync(f,'utf8'));const x=d.__to_write.slots.find(r=>r.slot==='drive=Drive_mid · b');x.state='unreachable';x.why='No reader reaches this cell (planted for the proof).';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n');"
node tools/build-template-twins.mjs > /dev/null 2>&1; grep -n 'drive=Drive_mid"\].b\|drive=Drive_mid · b. · read-only' $S/$M/$B.md | cut -c1-200 | sed 's/^/  /'
git -C $S add -A; git -C $S -c user.name=scratch -c user.email=scratch@example.invalid commit -q -m "scratch: N3 planted"
sed -i 's/^| `line\["drive=Drive_mid"\].b` · read-only | (no words yet) |$/| `line["drive=Drive_mid"].b` · read-only | A line typed into a row out of reach. |/' $S/$M/$B.md; grep -c "A line typed into a row out of reach" $S/$M/$B.md | sed 's/^/  typed rows: /'
sync; same $J/$B.json day_measure_bands.json
git -C $S reset -q --hard HEAD~1
echo "== N4: the key of a row taken out of the JSON (as a tool that dropped it would). The row is read-only and says why"; clean
node -e "
const fs=require('fs');const f='$S/$J/$B.json';const d=JSON.parse(fs.readFileSync(f,'utf8'));delete d.candidates.line['mood=Mood_low'].a;fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n');"
node tools/build-template-twins.mjs > /dev/null 2>&1; grep -n 'mood=Mood_low · a' $S/$M/$B.md | head -1 | cut -c1-330 | sed 's/^/  /'
clean
echo "== N5: a word that is already written cannot be emptied through its row (the first proof line)"; 
sed -i 's/^| `line\["drive=Drive_low"\].a` | Scratch proof line B, typed in the md. |$/| `line["drive=Drive_low"].a` |  |/' $S/$M/$B.md
sync; same $J/$B.json day_measure_bands.json
clean; echo "== clean: $(git -C $S status --short | wc -l) files differ from the scratch head"
