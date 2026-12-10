#!/bin/bash
# R3: the lock on the merged stack, one locked word per batch (and the S4 rule switched_from_code beside S6's 00_ files).
# For each: an md edit is refused by the sync and named, the station unchanged. A hand edit of the JSON is refused by
# the content tool (the content file unchanged) and named by lockBase --check and sync --check.
# bash lock-proof.sh <stack commit>
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad; X=$S/wtR3lock
git -C /home/user/elementum worktree remove --force $X 2>/dev/null; git -C /home/user/elementum worktree add --detach $X $1 >/dev/null 2>&1
ln -s /home/user/elementum/Elementum_App/node_modules $X/Elementum_App/node_modules
J=Reading/Database/templates/by_axis/json; M=Reading/Database/templates/by_axis/md; T=$(mktemp -d)
clean() { git -C $X checkout -q -- . && git -C $X clean -qfd -- Reading Elementum_App/src; }
cd $X/Elementum_App
echo "== the locked words by batch (lockBase): $(node tools/datamap/lockBase.mjs --check)"
node -e "
import('$X/Elementum_App/tools/datamap/load.mjs').then(({loadMap, shownFromCode})=>{const m=loadMap(); const by={};
for (const v of m.variables){ const n=v.notes||''; const b=n.includes('B26 S4')?'S4':n.includes('B26 S5')?'S5':n.includes('B26 S6')?'S6':n.match(/B26 S[123]/)?'round 2':null; if(!b) continue; const locked=shownFromCode(v).length>0; (by[b] ||= {locked:0, open:0, ids:[]}); locked?by[b].locked++:(by[b].open++, by[b].ids.push(v.id)); }
for (const [b,x] of Object.entries(by)) console.log('  '+b+': '+x.locked+' records locked, '+x.open+' not'+(x.ids.length?' ('+x.ids.join(', ')+')':''));
const sw=m.variables.filter(v=>v.switched_from_code).map(v=>v.id+(shownFromCode(v).length?' locked':' NOT locked')); console.log('  switched_from_code: '+sw.join(', '));
const nul=m.variables.filter(v=>(v.source&&v.source.path||'').startsWith('00_')).map(v=>v.id+(shownFromCode(v).length?' locked':' NOT locked')); console.log('  sources in 00_ folders: '+nul.length+', '+nul.filter(x=>x.endsWith('NOT locked')).length+' not locked');
})"
md() { # batch twin old new
  clean; local f=$X/$M/$2; sed -i "s/$3/$4/" $f; echo "== md edit, $1: $2 ($(grep -c "$4" $f) row edited)"
  cp -r $X/$J $T/j-before; node tools/sync-md-to-station.mjs > $T/s.txt 2>&1; echo "  sync exit $?, the lock named: $(grep -c 'would never reach a reader' $T/s.txt) line(s): $(grep -o 'still shows this word from [^,]*' $T/s.txt | head -1)"
  diff -rq $T/j-before $X/$J > /dev/null && echo "  the station: byte for byte the same" || echo "  the station: CHANGED"; rm -rf $T/j-before
  node tools/sync-md-to-station.mjs --check > /dev/null 2>&1; echo "  sync --check exit $?"; }
md S4 TEMPLATED/tpl_almanac.md '| A quiet month in every part |$' '| A quiet month in every single part |'
md S4-B POSITION/bijian_year_stem.md '^\(| `term` · read-only[^|]*\)| The Twin at the Year Gate |$' '\1| The Twin at the Year Door |'
md S5 TEMPLATED/tpl_hour_finder.md '| A clear resonance\. Your hour reads with confidence\. |$' '| A clear resonance. Your hour reads true. |'
md S6 00_NAMED/LIFT/lifts.md '| Lifts you |$' '| Lifts you up |'
json() { # batch file key-path(js) word
  clean; cp src/content/reading-content.json $T/rc.json
  node -e "const fs=require('fs');const f='$X/$J/$2';const d=JSON.parse(fs.readFileSync(f,'utf8'));$3='$4';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')"
  echo "== JSON hand edit, $1: $2"
  node tools/build-reading-content.mjs > $T/c.txt 2>&1; echo "  build-reading-content exit $?, naming it: $(grep -c "$2" $T/c.txt)"
  cmp -s $T/rc.json src/content/reading-content.json && echo "  the content file: byte for byte as before" || echo "  the content file: CHANGED"
  node tools/build-reading-content.mjs --check > /dev/null 2>&1; echo "  build-reading-content --check exit $?"
  node tools/datamap/lockBase.mjs --check > $T/l.txt 2>&1; echo "  lockBase --check exit $?: $(grep -o '([^)]*) *: the station word' $T/l.txt | head -1)"
  node tools/sync-md-to-station.mjs --check > /dev/null 2>&1; echo "  sync --check exit $?"; }
json S4 TEMPLATED/tpl_almanac.json "d.candidates.void_line" "A Void day: what starts today comes late."
json S4-B POSITION/bijian_year_stem.json "d.candidates.term" "The Twin at the Year Door"
json S5 TEMPLATED/tpl_hour_finder.json "d.candidates.conf_note.high" "A clear resonance."
json S6 00_NAMED/LIFT/lifts.json "d.candidates.word['Lifts you']" "Lifts you up"
clean; cd /; git -C /home/user/elementum worktree remove --force $X; echo "== clean"
