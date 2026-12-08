#!/bin/bash
# B26 S4: every mode of the tools that write tpl_almanac.json or tpl_compat.json (or read them beside the S4 keys),
# the md sync on the S4 twins and on a POSITION twin of the (B) records, the twin tool, and the lock from the JSON side.
# bash prove-tools.sh <scratch worktree at the S4 head> <main's build-almanac-content.mjs (before the mend)>
X=$1; OLDTOOL=$2; P=$(cd "$(dirname "$0")" && pwd)
D=Reading/Database/templates/by_axis/json/TEMPLATED; M=Reading/Database/templates/by_axis/md
ALM=condition_head,landing_clause,also_touched,land_head,season_month,void_line,ahead,lock_whole_year; CMP=measures_head
T=$(mktemp -d)
clean() { git -C $X checkout -q -- . && git -C $X clean -qfd -- Reading Elementum_App/src Elementum_App/workers; }
same() { if git -C $X diff --quiet -- "$1"; then echo "  $2: byte for byte the same"; else echo "  $2: CHANGED ($(git -C $X diff --stat -- "$1" | tail -1))"; fi; }
head_of() { git -C $X show HEAD:$1 > $T/head.json; }
cd $X/Elementum_App
echo "== build-almanac-content.mjs (default: write almanac.js and the push copy)"; clean
node tools/build-almanac-content.mjs | tail -2; same $D/tpl_almanac.json tpl_almanac.json; same $D/tpl_compat.json tpl_compat.json; same src/content/almanac.js almanac.js; same workers/push/almanacCopy.js almanacCopy.js
echo "== build-almanac-content.mjs --check"; clean; node tools/build-almanac-content.mjs --check | tail -1; same $D/tpl_almanac.json tpl_almanac.json
echo "== build-almanac-content.mjs --adopt, main's tool (before the mend)"; clean; cp $OLDTOOL tools/build-almanac-content.mjs
node tools/build-almanac-content.mjs --adopt 2>&1 | tail -1; head_of $D/tpl_almanac.json; node $P/keep.mjs $T/head.json $X/$D/tpl_almanac.json $ALM provenance
echo "== build-almanac-content.mjs --adopt, the mended tool"; clean
node tools/build-almanac-content.mjs --adopt 2>&1 | tail -2; head_of $D/tpl_almanac.json; node $P/keep.mjs $T/head.json $X/$D/tpl_almanac.json $ALM provenance,\$provenance
node -e "
const a=JSON.parse(require('fs').readFileSync('$T/head.json','utf8')), b=require('$X/$D/tpl_almanac.json');
const r=b.candidates.__ore.retired; const ret=new Map(r.map(x=>[x.key,x.text]));
const old=a.candidates.units, nu=b.candidates.units; const gone=Object.keys(old).filter(k=>nu[k]!==old[k]);
console.log('    units before', Object.keys(old).length, '· after', Object.keys(nu).length, '· changed or left out', gone.length, '· each in __ore.retired with its words:', gone.every(k=>ret.get(k)===old[k]), '· with its provenance:', r.every(x=>x.provenance===a.provenance[x.key]), '· \$provenance rows added:', b.\$provenance.length-a.\$provenance.length, '· __to_write equal:', JSON.stringify(a.__to_write)===JSON.stringify(b.__to_write), '· top __ore equal:', JSON.stringify(a.__ore)===JSON.stringify(b.__ore));
"
same $D/tpl_compat.json tpl_compat.json
echo "== build-almanac-content.mjs --adopt over a station that already has candidates.__ore (a planted retired row and another set): both kept"; clean
node -e "
const fs=require('fs'); const f='$X/$D/tpl_almanac.json'; const d=JSON.parse(fs.readFileSync(f,'utf8')); d.candidates.__ore={retired:[{key:'probe',text:'probe word'}], other:{k:'kept'}}; fs.writeFileSync(f, JSON.stringify(d,null,2)+'\n');"
node tools/build-almanac-content.mjs --adopt 2>&1 | tail -1; node -e "const d=require('$X/$D/tpl_almanac.json'); const r=d.candidates.__ore; console.log('    the planted __ore.retired row first:', r.retired[0].text==='probe word', '· __ore.other kept:', JSON.stringify(r.other)==='{\"k\":\"kept\"}')"
echo "== build-chapters-content.mjs (default and --check: it reads the shared land.year units of tpl_almanac)"; clean
node tools/build-chapters-content.mjs | tail -1; node tools/build-chapters-content.mjs --check | tail -1; same $D/tpl_almanac.json tpl_almanac.json
echo "== build-push-copy.mjs"; clean; node tools/build-push-copy.mjs | tail -1; same workers/push/almanacCopy.js almanacCopy.js; same $D/tpl_almanac.json tpl_almanac.json
echo "== export-reading-templates.mjs (its default is the check, it writes nothing)"; clean; node tools/export-reading-templates.mjs 2>&1 | tail -1; same $D/tpl_almanac.json tpl_almanac.json; same $D/tpl_compat.json tpl_compat.json
echo "== build-template-twins.mjs, then --restore"; clean
node tools/build-template-twins.mjs | tail -1; same $M/TEMPLATED/tpl_almanac.md tpl_almanac.md; same $M/TEMPLATED/tpl_compat.md tpl_compat.md; same $D/tpl_almanac.json tpl_almanac.json
node tools/build-template-twins.mjs --restore 2>&1 | tail -1; same $M/TEMPLATED/tpl_almanac.md "tpl_almanac.md after --restore"; same $D/tpl_compat.json tpl_compat.json
echo "== sync-md-to-station.mjs --check"; clean; node tools/sync-md-to-station.mjs --check 2>&1 | tail -1
echo "== sync: an edit of a locked S4 word (tpl_almanac.md land_head.none) is refused"; clean
sed -i 's/| A quiet month in every part |$/| A quiet month in every single part |/' $X/$M/TEMPLATED/tpl_almanac.md; grep -c "every single part" $X/$M/TEMPLATED/tpl_almanac.md | sed 's/^/  edited rows: /'
node tools/sync-md-to-station.mjs > $T/s1.txt 2>&1; echo "  sync exit $?"; grep -i "land_head\|not synced\|refus" $T/s1.txt | head -3 | cut -c1-260; same $D/tpl_almanac.json tpl_almanac.json
echo "== sync: an edit of a locked (B) word (POSITION/bijian_year_stem.md term) is refused"; clean
sed -i 's/| The Twin at the Year Gate |$/| The Twin at the Year Door |/' $X/$M/POSITION/bijian_year_stem.md; grep -c "Year Door" $X/$M/POSITION/bijian_year_stem.md | sed 's/^/  edited rows: /'
node tools/sync-md-to-station.mjs > $T/s2.txt 2>&1; echo "  sync exit $?"; grep -i "term\b\|not synced" $T/s2.txt | head -2 | cut -c1-260; same Reading/Database/templates/by_axis/json/POSITION/bijian_year_stem.json bijian_year_stem.json
echo "== sync: an edit of a word that is not locked (tpl_almanac.md, a unit) is written, the S4 keys kept"; clean
sed -i 's/^| `units\["ENERGY action · day.even.a"\]` | {el} brings Action, a share of work that suits your chart\./| `units["ENERGY action · day.even.a"]` | {el} brings Action, a fair share of work that suits your chart./' $X/$M/TEMPLATED/tpl_almanac.md; grep -c "a fair share of work" $X/$M/TEMPLATED/tpl_almanac.md | sed 's/^/  edited rows: /'
node tools/sync-md-to-station.mjs --dry > $T/s3d.txt 2>&1; same $D/tpl_almanac.json "tpl_almanac.json after --dry"
node tools/sync-md-to-station.mjs > $T/s3.txt 2>&1; echo "  sync exit $?"; head_of $D/tpl_almanac.json; node $P/keep.mjs $T/head.json $X/$D/tpl_almanac.json $ALM \$provenance
node -e "const d=require('$X/$D/tpl_almanac.json'); console.log('    the unit now:', JSON.stringify(d.candidates.units['ENERGY action · day.even.a'].slice(0,50)), '· old word in candidates.__ore:', JSON.stringify(d.candidates.__ore||{}).includes('a share of work that suits'))"
echo "== sync: an edit of a word that is not locked (tpl_compat.md teaser.same) is written, measures_head kept"; clean
sed -i 's/^| `teaser.same` | {You} meets {They} — kindred energies that recognise each other\. |$/| `teaser.same` | {You} meets {They} — kindred energies that know each other. |/' $X/$M/TEMPLATED/tpl_compat.md; grep -c "know each other" $X/$M/TEMPLATED/tpl_compat.md | sed 's/^/  edited rows: /'
node tools/sync-md-to-station.mjs > $T/s4.txt 2>&1; echo "  sync exit $? (the code copy in compatContent.js is named, as B30 does)"; head_of $D/tpl_compat.json; node $P/keep.mjs $T/head.json $X/$D/tpl_compat.json $CMP \$provenance
echo "== sync: an edit of a word that is not locked in a POSITION twin (domains[0]) is written, the locked words kept"; clean
sed -i 's/^| `domains\[0\]` | Social |$/| `domains[0]` | Social life |/' $X/$M/POSITION/bijian_year_stem.md; grep -c "Social life" $X/$M/POSITION/bijian_year_stem.md | sed 's/^/  edited rows: /'
node tools/sync-md-to-station.mjs > $T/s5.txt 2>&1; echo "  sync exit $?"; node -e "const d=require('$X/Reading/Database/templates/by_axis/json/POSITION/bijian_year_stem.json'); console.log('    domains[0] now:', d.candidates.domains[0], '· term, term_zh, slot_zh:', d.candidates.term, d.candidates.term_zh, d.candidates.slot_zh)"
echo "== the lock from the JSON side: a locked S4 word and a locked (B) word changed by hand in the JSON"; clean
node -e "const fs=require('fs');for(const [f,k,w] of [['$X/$D/tpl_almanac.json','void_line','A Void day: what starts today comes late.'],['$X/Reading/Database/templates/by_axis/json/POSITION/bijian_year_stem.json','term','The Twin at the Year Door']]){const d=JSON.parse(fs.readFileSync(f,'utf8'));d.candidates[k]=w;fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')}"
cp src/content/reading-content.json $T/rc-before.json
node tools/build-reading-content.mjs > $T/j1.txt 2>&1; echo "  build-reading-content exit $?"; grep -c "void_line\|bijian_year_stem.json · term" $T/j1.txt | sed 's/^/  lines naming the two words: /'
cmp -s $T/rc-before.json src/content/reading-content.json && echo "  the content file is byte for byte as before" || echo "  the content file CHANGED"
node tools/build-reading-content.mjs --check > /dev/null 2>&1; echo "  build-reading-content --check exit $?"
node tools/datamap/lockBase.mjs --check > $T/j2.txt 2>&1; echo "  lockBase --check exit $?"; grep -o "AlmanacDayB1.jsx\|positions.js" $T/j2.txt | sort -u | tr '\n' ' '; echo
node tools/sync-md-to-station.mjs --check > /dev/null 2>&1; echo "  sync --check exit $?"
clean; echo "== clean"; git -C $X status --short | wc -l
