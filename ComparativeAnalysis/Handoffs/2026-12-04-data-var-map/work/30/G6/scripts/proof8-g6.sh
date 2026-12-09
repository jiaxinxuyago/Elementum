#!/bin/bash
# G6 copy (9 December 2026): G1's and G2's scripts read from work/30/G6/proof8scripts, where the three imports of content/domains.js
# give null on a head without the module (the two domain resolvers do not read that argument).
# proof3-on.sh <head worktree> <log dir> <scratch dir> : proof3.sh for any head (made from it by sed, 9 December 2026). each batch's own value proof, run again on the stack (no browser). Main's modules are read from the
# merger's two worktrees: wtW1main (origin/main) and wtW1l0 (L0's head, main's modules with the proof tool whose case
# list G2's dump reads). Out: work/28/W1/logs/proof3-*.out.txt. Scratch: scratchpad/W1/proof3.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map
H=$(cd "$1" && pwd); L=$2; X=$3; mkdir -p $L; P=$W/work/28/W1/scripts; G1=$W/work/30/G6/proof8scripts/G1; G2=$W/work/30/G6/proof8scripts/G2; G3=$W/work/28/G3/scripts
mkdir -p $X; cd $X || exit 1
head="the head $(git -C $H rev-parse --short HEAD), main $(git -C $S/wtW1main rev-parse --short HEAD), L0 $(git -C $S/wtW1l0 rev-parse --short HEAD)"
{ echo "$head"; node $G1/dump-exports.mjs $S/wtW1main exports.main.json; node $G1/dump-exports.mjs $H exports.w1.json; node $G1/compare-exports.mjs exports.main.json exports.w1.json; echo "compare exit $?"; cmp exports.main.json exports.w1.json && echo "the two dumps byte for byte the same"; sha1sum exports.main.json exports.w1.json; } > $L/proof3-g1-exports.out.txt 2>&1
{ echo "$head"; for t in "main $S/wtW1main" "w1 $H"; do set -- $t; node $G1/resolvers.mjs $2 resolvers.$1.live.json 2>&1 | tail -2; node --import $G1/register-dev.mjs $G1/resolvers.mjs $2 resolvers.$1.dev.json 2>&1 | tail -2; done; for d in live dev; do cmp resolvers.main.$d.json resolvers.w1.$d.json && echo "resolvers $d: main and the stack byte for byte the same ($(stat -c %s resolvers.w1.$d.json) bytes)"; done; sha1sum resolvers.*.json; } > $L/proof3-g1-resolvers.out.txt 2>&1
{ echo "$head"; node $G2/dump-values.mjs $S/wtW1l0/Elementum_App values.main.json 2>&1 | tail -2; node $G2/dump-values.mjs $H/Elementum_App values.w1.json 2>&1 | tail -2; node $G2/compare-values.mjs values.main.json values.w1.json 2>&1 | tail -4; echo "compare exit $?"; sha1sum values.main.json values.w1.json; rm -f values.w1.json; } > $L/proof3-g2-values.out.txt 2>&1
{ echo "$head"; node $G2/proof-keys.mjs $S/wtW1l0/Elementum_App $H/Elementum_App 2>&1 | tail -5; echo "proof-keys exit $?"; } > $L/proof3-g2-keys.out.txt 2>&1
{ echo "$head"; for m in "" "--unwritten"; do t=${m#--}; t=${t:-plain}; node $G2/dump-hash.mjs $S/wtW1l0/Elementum_App hash600-main-$t.json --cases 600 $m 2>&1 | tail -1; node $G2/dump-hash.mjs $H/Elementum_App hash600-w1-$t.json --cases 600 $m 2>&1 | tail -1; node $G2/compare-hash.mjs hash600-main-$t.json hash600-w1-$t.json 2>&1 | tail -2; echo "compare $t exit $?"; done
  node $G2/dump-hash.mjs $S/wtW1l0/Elementum_App hash3000-main.json --cases 3000 2>&1 | tail -1; node $G2/dump-hash.mjs $H/Elementum_App hash3000-w1.json --cases 3000 2>&1 | tail -1; node $G2/compare-hash.mjs hash3000-main.json hash3000-w1.json 2>&1 | tail -2; echo "compare 3000 exit $?"; } > $L/proof3-g2-values-wide.out.txt 2>&1
# G3: its values proof against main's modules, and its J list proof. jproof holds the stack's content file against a
# base file and passes only when the 18 J words are all that was added. Against main the stack also adds G1's 5 units
# of the day's tone, so it is run twice: against main (it must name exactly those 5) and against the stack as it stood
# before G3 (the tag w1-pass2: it must pass).
if git -C $H cat-file -e HEAD:Elementum_App/src/components/dashboard/almanac/almanacWords.js 2>/dev/null; then
  { echo "$head"; node $G3/values.mjs $S/wtW1l0 $H 2>&1 | tail -16; echo "values exit ${PIPESTATUS[0]}"; } > $L/proof3-g3-values.out.txt 2>&1
  rm -rf before_g3; mkdir -p before_g3; git -C $H archive w1-pass2 Elementum_App/src/content/reading-content.json Elementum_App/workers/push/almanacCopy.js | tar -x -C before_g3
  { echo "$head"; echo "== against the stack before G3 (w1-pass2 $(git -C $H rev-parse --short w1-pass2))"; node $G3/jproof.mjs before_g3 $H $G3/jwords.out.txt 2>&1 | cut -c1-600; echo "jproof exit ${PIPESTATUS[0]}"
    echo "== against main's content file (L0 head: it must name the 5 units of G1 and nothing else)"; node $G3/jproof.mjs $S/wtW1l0 $H $G3/jwords.out.txt 2>&1 | cut -c1-900; echo "jproof exit ${PIPESTATUS[0]}"
    echo "workers/push/almanacCopy.js sha1: main $(sha1sum < $S/wtW1main/Elementum_App/workers/push/almanacCopy.js | cut -c1-40), the stack $(sha1sum < $H/Elementum_App/workers/push/almanacCopy.js | cut -c1-40)"; } > $L/proof3-g3-jproof.out.txt 2>&1
fi
# the misses a dev build would write to its console (part 6's onMiss), counted with no browser: the modules loaded and
# the resolvers run over G1's 27 cases (live and dev design) and G2's 117 cases, with the doors made loud
{ echo "$head"; node --import $P/register-loud-miss.mjs $G1/dump-exports.mjs $H /dev/null 2> miss.exports.txt | tail -1
  node --import $P/register-loud-miss.mjs $G1/resolvers.mjs $H /dev/null 2> miss.resolvers.live.txt | tail -1
  node --import $P/register-loud-miss.mjs --import $G1/register-dev.mjs $G1/resolvers.mjs $H /dev/null 2> miss.resolvers.dev.txt | tail -1
  node --import $P/register-loud-miss.mjs $G2/dump-values.mjs $H/Elementum_App miss.values.json 2> miss.values.txt | tail -1; rm -f miss.values.json
  : > miss.g3values.txt; [ -f $H/Elementum_App/src/components/dashboard/almanac/almanacWords.js ] && node --import $P/register-loud-miss.mjs $G3/values.mjs $S/wtW1l0 $H 2> miss.g3values.txt | tail -1
  for f in miss.exports.txt miss.resolvers.live.txt miss.resolvers.dev.txt miss.values.txt miss.g3values.txt; do echo "$f: $(grep -c '^\[reading content\]' $f) misses written, $(grep -vc '^\[reading content\]' $f) other lines on stderr"; done
  echo "distinct addresses over the runs: $(cat miss.*.txt | grep '^\[reading content\]' | sed 's/\. Pass .*//' | sort -u | wc -l)"
  echo "by door and variable:"; cat miss.*.txt | grep '^\[reading content\]' | sed 's/\. Pass .*//' | sort -u | sed -E 's/^\[reading content\] (the [a-z ]+): no unit at ([^>]+) > .*/  \1: \2/' | sort | uniq -c
  echo "the first 40:"; cat miss.*.txt | grep '^\[reading content\]' | sed 's/\. Pass .*//' | sort -u | head -40; } > $L/proof3-misses.out.txt 2>&1
# The same proofs with the dev only part WITHHELD (the second check of the mend, T1, 9 December 2026). The door of the dev
# part joins it into the loader's one reader, so on the dev link and in node a live reachable function that read a dev
# only unit would get its word, and on elementum.life a blank. register-no-dev-part.mjs stands the head as the live
# build stands it (the door joins nothing): G1's exports, G1's resolvers on the live design, G2's values and the Almanac's
# resolver must still equal main. Only resolveYear, the dev only year reading, may differ (it gives nothing), and must.
if [ -f $H/Elementum_App/src/content/readingContentDev.js ]; then
  N="--import $P/register-no-dev-part.mjs"
  { echo "$head. The head's modules are loaded with the dev only part NOT joined (as the live build stands)."
    echo "== G1 exports"; node $N $G1/dump-exports.mjs $H exports.nodev.json | tail -1; node $G1/compare-exports.mjs exports.main.json exports.nodev.json | tail -1; echo "compare exit ${PIPESTATUS[0]}"
    echo "== G1 resolvers, the live design"; node $N $G1/resolvers.mjs $H resolvers.nodev.live.json 2>&1 | tail -1; cmp resolvers.main.live.json resolvers.nodev.live.json && echo "resolvers live: byte for byte main's"; echo "cmp exit $?"
    echo "== G2 values (117 cases)"; node $N $G2/dump-values.mjs $H/Elementum_App values.nodev.json 2>&1 | tail -1; node $G2/compare-values.mjs values.main.json values.nodev.json 2>&1 | tail -3; echo "compare exit ${PIPESTATUS[0]}"; rm -f values.nodev.json
    echo "== the Almanac by function (27 invented charts, 53 days)"; node $N $P/g3-by-function.mjs $S/wtW1l0 $H --withheld 2>&1 | cut -c1-260; echo "by function exit ${PIPESTATUS[0]}"
    echo "== the same with the part joined (as the dev build stands)"; node $P/g3-by-function.mjs $S/wtW1l0 $H 2>&1 | tail -2 | cut -c1-260; echo "by function exit ${PIPESTATUS[0]}"
  } > $L/proof3-withheld.out.txt 2>&1
fi
# the frames of the Almanac by values (the checker's proof, in the kit since 9 December 2026)
{ echo "$head"; node $P/frames.mjs $H 2>&1 | tail -14; echo "frames exit ${PIPESTATUS[0]}"; } > $L/proof3-frames.out.txt 2>&1
date -u > $X/finished
