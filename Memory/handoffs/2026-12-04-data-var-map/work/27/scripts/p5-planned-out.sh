#!/bin/bash
# B32, after the ruling: a planned variable's words stay out of the content file until its status is live.
#   bash p5-planned-out.sh <scratch worktree> <B32 head> <scratch commit with all 328 rows filled> <main ref>
set -u
S=$1; HEAD=$2; FULL=$3; MAIN=$4; P=$(cd "$(dirname "$0")" && pwd); C=Elementum_App/src/content/reading-content.json
main_same() { git -C /home/user/elementum show $MAIN:$C | cmp -s - $S/$C && echo "  the content file is byte for byte $MAIN's" || echo "  the content file DIFFERS from $MAIN's"; }
steps() { node tools/build-data-var-map.mjs > /tmp/b32-p5.txt 2>&1; a=$?; node tools/build-template-twins.mjs >> /tmp/b32-p5.txt 2>&1; b=$?; node tools/build-data-var-map.mjs >> /tmp/b32-p5.txt 2>&1; c=$?; node tools/build-data-var-map.mjs --check >> /tmp/b32-p5.txt 2>&1; echo "  the four map steps: exit $a $b $c $?"; grep "✗" /tmp/b32-p5.txt | head -3 | cut -c1-300; }
git -C $S checkout -q -f --detach $HEAD; git -C $S clean -qfd -- Reading Elementum_App/src; cd $S/Elementum_App
echo "== A. The tree as built ($HEAD): nothing of a planned variable is written"
node tools/build-reading-content.mjs --check; echo "  content --check exit $?"; main_same
echo "== B. One row of a planned variable written from the md (ELEMENT_GOD/木_比肩.md edge_latent)"
node $P/type-row.mjs $S "ELEMENT_GOD/木_比肩.md" edge_latent "Scratch proof line A, typed in the md." | sed 's/^/  /'
echo "  --dry says:"; node tools/sync-md-to-station.mjs --dry | grep -A2 "planned variable" | cut -c1-520 | sed 's/^/    /'
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /tmp/b32-p5-sync.txt 2>&1; echo "  sync exit $?"; grep -A2 "planned variable\|^wrote by_axis" /tmp/b32-p5-sync.txt | cut -c1-520 | sed 's/^/    /'; grep "reading-content.json" /tmp/b32-p5-sync.txt | cut -c1-200 | sed 's/^/    /'
node $P/state.mjs $S "ELEMENT_GOD/木_比肩.json" edge_latent "ELEMENT_GOD.edge_latent" | cut -c1-420
node tools/build-reading-content.mjs --check; echo "  content --check exit $?"; main_same
node tools/sync-md-to-station.mjs --check | tail -1 | cut -c1-90; echo "  md --check exit ${PIPESTATUS[0]}"
echo "== C. The same word polished in the md (an edit of a written word of a planned variable)"
sed -i 's/^| `edge_latent` | Scratch proof line A, typed in the md. |$/| `edge_latent` | Scratch proof line A, polished in the md. |/' "$S/Reading/Database/templates/by_axis/md/ELEMENT_GOD/木_比肩.md"
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /tmp/b32-p5-sync.txt 2>&1; echo "  sync exit $?"; grep -A2 "planned variable\|^wrote by_axis" /tmp/b32-p5-sync.txt | cut -c1-420 | sed 's/^/    /'
node tools/build-reading-content.mjs --check; echo "  content --check exit $?"; main_same
echo "== D. The scratch tree with all 328 rows filled ($FULL), with the tools of $HEAD"
git -C $S checkout -q -f --detach $FULL; git -C $S clean -qfd -- Reading Elementum_App/src
git -C $S checkout -q $HEAD -- Elementum_App/tools Reading/Database/templates/README.md
node tools/build-reading-content.mjs | cut -c1-260; main_same; node tools/build-reading-content.mjs --check; echo "  content --check exit $?"
node $P/flip.mjs $S read "ELEMENT_GOD.edge_latent" "tpl_almanac · ENERGY · day_portrait" | cut -c1-360
cp $S/$C /tmp/b32-p5-before.json
echo "== E. Two planned variables made live, as whoever builds their screen would (status in variables.json)"
node $P/flip.mjs $S set live "ELEMENT_GOD.edge_latent" "tpl_almanac · ENERGY · day_portrait"
steps
node tools/build-reading-content.mjs | cut -c1-260; node tools/build-reading-content.mjs --check; echo "  content --check exit $?"
node $P/flip.mjs $S read "ELEMENT_GOD.edge_latent" "tpl_almanac · ENERGY · day_portrait" | cut -c1-360
node -e "
const fs=require('fs');const a=JSON.parse(fs.readFileSync('/tmp/b32-p5-before.json','utf8')).variables,b=JSON.parse(fs.readFileSync('$S/$C','utf8')).variables;
const added=Object.keys(b).filter(k=>!(k in a)),gone=Object.keys(a).filter(k=>!(k in b)),changed=Object.keys(a).filter(k=>k in b&&JSON.stringify(a[k])!==JSON.stringify(b[k]));
console.log('  variables added:',JSON.stringify(added),'· removed:',gone.length,'· changed among the',Object.keys(a).length,'that were there:',changed.length);"
echo "== F. Both made planned again"
node $P/flip.mjs $S set planned "ELEMENT_GOD.edge_latent" "tpl_almanac · ENERGY · day_portrait"
steps
node tools/build-reading-content.mjs | cut -c1-260; main_same; node tools/build-reading-content.mjs --check; echo "  content --check exit $?"
node $P/flip.mjs $S read "ELEMENT_GOD.edge_latent" "tpl_almanac · ENERGY · day_portrait" | cut -c1-200
echo "== G. Partial and dormant variables in the file, against $MAIN's"
node -e "
const fs=require('fs');const v=JSON.parse(fs.readFileSync('$S/Reading/Database/datamap/variables.json','utf8')).variables;const c=JSON.parse(fs.readFileSync('$S/$C','utf8')).variables;
const by={};for(const x of v){if(x.id in c)by[x.status]=(by[x.status]||0)+1;}console.log('  variables in the content file by status:',JSON.stringify(by));"
