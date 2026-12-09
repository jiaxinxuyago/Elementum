#!/bin/bash
# proofs.sh : the builders' value proofs run by the checker, against main's modules in the checker's own checkouts,
# first on the head (must be green), then on the scratch checkout with nine planted words (must be red and name them).
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map
C=$W/work/28/W1check; G1=$W/work/28/G1/scripts; G2=$W/work/28/G2/scripts; G3=$W/work/28/G3/scripts
K=$S/chkW1; mkdir -p $K/p; cd $K/p
O=$C/out/proofs.out.txt; : > $O
say(){ echo "$@" | tee -a $O; }
say "main $(git -C $K/main rev-parse --short HEAD), L0 $(git -C $K/l0 rev-parse --short HEAD), head $(git -C $K/w1 rev-parse --short HEAD), planted: $(git -C $K/mut status --short | wc -l) files changed on $(git -C $K/mut rev-parse --short HEAD)"
say "== G1 exports"
for t in main w1 mut; do node $G1/dump-exports.mjs $K/$t exports.$t.json 2>&1 | tail -1 | tee -a $O; done
node $G1/compare-exports.mjs exports.main.json exports.w1.json 2>&1 | tail -3 | tee -a $O; say "head: exit ${PIPESTATUS[0]}"
node $G1/compare-exports.mjs exports.main.json exports.mut.json 2>&1 | cut -c1-420 | tee -a $O; say "planted: exit ${PIPESTATUS[0]}"
say "== G1 resolvers (live design, then dev design)"
for t in main w1 mut; do node $G1/resolvers.mjs $K/$t resolvers.$t.live.json 2>&1 | tail -1 | tee -a $O; node --import $G1/register-dev.mjs $G1/resolvers.mjs $K/$t resolvers.$t.dev.json 2>&1 | tail -1 | tee -a $O; done
for d in live dev; do cmp -s resolvers.main.$d.json resolvers.w1.$d.json && say "head $d: byte for byte main's" || say "head $d: DIFFERS"; cmp -s resolvers.main.$d.json resolvers.mut.$d.json && say "planted $d: byte for byte main's (NOT CAUGHT)" || say "planted $d: differs (caught)"; done
say "== G2 values (117 cases)"
for t in l0 w1 mut; do node $G2/dump-values.mjs $K/$t/Elementum_App values.$t.json 2>&1 | tail -1 | tee -a $O; done
node $G2/compare-values.mjs values.l0.json values.w1.json 2>&1 | tail -3 | tee -a $O; say "head: exit ${PIPESTATUS[0]}"
node $G2/compare-values.mjs values.l0.json values.mut.json 2>&1 | grep -v '^same' | cut -c1-420 | head -30 | tee -a $O; say "planted: exit ${PIPESTATUS[0]}"
say "== G2 keys"
node $G2/proof-keys.mjs $K/l0/Elementum_App $K/w1/Elementum_App 2>&1 | tail -3 | tee -a $O; say "head: exit ${PIPESTATUS[0]}"
node $G2/proof-keys.mjs $K/l0/Elementum_App $K/mut/Elementum_App 2>&1 | tail -8 | cut -c1-420 | tee -a $O; say "planted: exit ${PIPESTATUS[0]}"
say "== G3 values"
node $G3/values.mjs $K/l0 $K/w1 2>&1 | tail -4 | tee -a $O; say "head: exit ${PIPESTATUS[0]}"
node $G3/values.mjs $K/l0 $K/mut 2>&1 | grep -v '^2\.' | cut -c1-420 | head -40 | tee -a $O; say "planted: exit ${PIPESTATUS[0]}"
say "== the checker's frames proof (almanacWords.js against main's typed JSX)"
node $C/scripts/frames.mjs $K/mut 2>&1 | grep -v 'stand \|zz \|Behind for tengods' | cut -c1-300 | tee -a $O
say "done $(date -u +%H:%M:%S)"
