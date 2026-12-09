#!/bin/bash
# B32, the mends of the check's three should fix, on a scratch worktree (never the real one).
#   bash p6-check-mends.sh <scratch worktree> <B32 head> <scratch commit with all 328 rows filled> <main ref>
set -u
S=$1; HEAD=$2; FULL=$3; MAIN=$4; P=$(cd "$(dirname "$0")" && pwd); C=Elementum_App/src/content/reading-content.json; M=Reading/Database/templates/by_axis/md
main_same() { git -C /home/user/elementum show $MAIN:$C | cmp -s - $S/$C && echo "  the content file is byte for byte $MAIN's" || echo "  the content file DIFFERS from $MAIN's"; }
steps() { node tools/build-data-var-map.mjs > /tmp/b32-p6.txt 2>&1; a=$?; node tools/build-template-twins.mjs >> /tmp/b32-p6.txt 2>&1; b=$?; node tools/build-data-var-map.mjs >> /tmp/b32-p6.txt 2>&1; c=$?; node tools/build-data-var-map.mjs --check >> /tmp/b32-p6.txt 2>&1; echo "  the four map steps: exit $a $b $c $?"; grep -A2 "failed" /tmp/b32-p6.txt | head -3 | cut -c1-200 | sed 's/^/    /'; }
fresh() { git -C $S checkout -q -f --detach $1; git -C $S clean -qfd -- Reading Elementum_App/src; }
mdcheck() { node tools/sync-md-to-station.mjs --check > /tmp/b32-p6-c.txt 2>&1; echo "  md --check exit $?"; grep -A3 "by hand" /tmp/b32-p6-c.txt | cut -c1-420 | sed 's/^/    /'; }
content() { node tools/build-reading-content.mjs "$@" > /tmp/b32-p6-b.txt 2>&1; echo "  build-reading-content $*: exit $?"; cut -c1-330 /tmp/b32-p6-b.txt | head -9 | sed 's/^/    /'; }
fresh $HEAD; cd $S/Elementum_App

echo "===== 1. A line written by hand in the JSON at the key of a row marked to write"
echo "== 1a. ELEMENT_GOD/土_七杀.json candidates.edge_latent (a key B32 made)"
node $P/jset.mjs $S "ELEMENT_GOD/土_七杀.json" edge_latent "Scratch line, written by hand in the JSON."
mdcheck
echo "  the twin tool alone, as someone would run it:"; node tools/build-template-twins.mjs > /dev/null 2>&1; echo "  twin tool exit $?"; grep -n 'edge_latent\|土_七杀. · read-only' "$S/$M/ELEMENT_GOD/土_七杀.md" | cut -c1-330 | sed 's/^/    /'
mdcheck
node $P/state.mjs $S | cut -c1-300
echo "  --dry:"; node tools/sync-md-to-station.mjs --dry | grep "would take\|planned variable\|--dry" | cut -c1-420 | sed 's/^/    /'
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /tmp/b32-p6-s.txt 2>&1; echo "  sync exit $?"; grep "^took\|planned variable\|filled\|✗" /tmp/b32-p6-s.txt | cut -c1-420 | sed 's/^/    /'
node $P/state.mjs $S "ELEMENT_GOD/土_七杀.json" edge_latent "ELEMENT_GOD.edge_latent" | cut -c1-420
mdcheck; node tools/build-data-var-map.mjs --check > /dev/null 2>&1; echo "  map --check exit $?"; node tools/build-reading-content.mjs --check; main_same
node tools/qa-data-var-map.mjs 2>&1 | grep -i "warning" | cut -c1-120
echo "== 1b. TEMPLATED/tpl_year.json units[\"worldname.戊申\"] (a year row, whose key is worked out)"
node $P/jset.mjs $S "TEMPLATED/tpl_year.json" 'units["worldname.戊申"]' "Scratch year name, written by hand."
mdcheck
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /tmp/b32-p6-s.txt 2>&1; echo "  sync exit $?"; grep "^took\|filled\|✗" /tmp/b32-p6-s.txt | cut -c1-420 | sed 's/^/    /'
node $P/state.mjs $S "TEMPLATED/tpl_year.json" 'units["worldname.戊申"]' "tpl_year · worldname" | cut -c1-420
mdcheck

echo "===== 2. The content tool never drops a unit unnamed"
fresh $HEAD
echo "== 2a. A live variable set to planned by a slip (code.CompatB1.TIE, 10 units in the file)"
node $P/flip.mjs $S set planned "code.CompatB1.TIE"; steps
node tools/build-reading-content.mjs --check | tail -4 | cut -c1-330 | sed 's/^/    /'
content; main_same
content --drop "code.CompatB1.TIE"
node $P/flip.mjs $S set live "code.CompatB1.TIE"; steps
content; main_same
echo "== 2b. A station word edited by hand in the JSON (a unit changed, not dropped): no flag"
fresh $HEAD
node $P/jset.mjs $S "TEMPLATED/tpl_almanac.json" 'units["ENERGY action · day.even.a"]' "{el} brings Action, a fair share of work that suits your chart."
content
echo "== 2c. A word replaced through the md sync (the old word retired to __ore): no flag"
fresh $HEAD
sed -i 's/^| `units\["ENERGY action · day.even.a"\]` | \(.*\) |$/| `units["ENERGY action · day.even.a"]` | {el} brings Action, a fair share of work that suits your chart. |/' $S/$M/TEMPLATED/tpl_almanac.md
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /tmp/b32-p6-s.txt 2>&1; echo "  sync exit $?"; grep "^wrote\|✗ build-reading\|would drop\|step" /tmp/b32-p6-s.txt | cut -c1-330 | sed 's/^/    /'
node -e "const d=require('$S/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json');const c=require('$S/$C');console.log('  the old word is in candidates.__ore:',JSON.stringify(d.candidates.__ore).includes('a share of work that suits your chart'),'· the content file holds the old word:',JSON.stringify(c).includes('a share of work that suits your chart.'),'· units:',c.counts.units)"
echo "== 2d. A key taken out of the JSON by hand (a unit that would go): stopped, then named"
fresh $HEAD
node $P/jset.mjs $S "TEMPLATED/tpl_almanac.json" 'units["ENERGY action · day.even.a"]' --delete
content; main_same
content --drop "tpl_almanac · ENERGY · day"
echo "== 2e. The same through the sync: the JSON removed the key, the md still holds the word, the owner keeps the JSON"
fresh $HEAD
node $P/jset.mjs $S "TEMPLATED/tpl_almanac.json" 'units["ENERGY action · day.even.a"]' --delete
SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs --keep json TEMPLATED/tpl_almanac.md 'units["ENERGY action · day.even.a"]' > /tmp/b32-p6-s.txt 2>&1; echo "  sync --keep json exit $?"; grep "^kept\|✗ build-reading\|would go\|If th\|step" /tmp/b32-p6-s.txt | cut -c1-330 | sed 's/^/    /'; main_same

echo "===== 3. What going live takes (the README's claims)"
echo "== 3a. One line of 50 written, status partial: the map takes it, the word comes into the file"
fresh $HEAD
node $P/type-row.mjs $S "ELEMENT_GOD/木_比肩.md" edge_latent "Scratch proof line A, typed in the md." > /dev/null; SYNC_DATE=2026-12-09 node tools/sync-md-to-station.mjs > /dev/null 2>&1; echo "  one row filled, sync exit $?"
node $P/flip.mjs $S set live "ELEMENT_GOD.edge_latent"; node tools/build-data-var-map.mjs 2>&1 | grep -A2 "failed" | head -3 | cut -c1-200 | sed 's/^/    /'
node $P/flip.mjs $S set partial "ELEMENT_GOD.edge_latent"; steps; content
node $P/flip.mjs $S read "ELEMENT_GOD.edge_latent" | cut -c1-330
node $P/flip.mjs $S set planned "ELEMENT_GOD.edge_latent"; steps; content; content --drop "ELEMENT_GOD.edge_latent"; main_same
echo "== 3b. No page: MEASURES.day_ask and MEASURES.pair_ask refused. The tier: tpl_almanac · GOD · month_line and MEASURES.day_line refused (all 328 rows filled)"
fresh $FULL; git -C $S checkout -q $HEAD -- Elementum_App/tools
for id in "MEASURES.day_ask" "MEASURES.pair_ask" "tpl_almanac · GOD · month_line" "MEASURES.day_line"; do node $P/flip.mjs $S set live "$id"; node tools/build-data-var-map.mjs 2>&1 | grep -A1 "failed" | tail -1 | cut -c1-200 | sed 's/^/    the map: /'; node $P/flip.mjs $S set planned "$id" > /dev/null; done
fresh $HEAD; echo "== clean: $(git -C $S status --short | wc -l) files differ from $HEAD"
