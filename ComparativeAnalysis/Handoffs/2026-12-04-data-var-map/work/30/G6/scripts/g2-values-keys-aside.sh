#!/bin/bash
# G6: G2's 117-case values dump of the head, with the dev part joined and withheld, compared with main's leaf for leaf once
# the two export keys G6 changed on purpose (positions.js GATE_ZH gone, journeyData.js POOL_DOORS new) are put aside.
cd /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/G6/proof3 || exit 1
strip() { node -e 'const fs=require("fs"); const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8")); delete (j.exports["content/positions.js"]||{}).GATE_ZH; delete (j.exports["components/journey/journeyData.js"]||{}).POOL_DOORS; fs.writeFileSync(process.argv[2], JSON.stringify(j));' "$1" "$2"; }
strip values.main.json values.main.g6.json
node /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/30/G6/proof8scripts/G2/dump-values.mjs /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG6/Elementum_App values.w1.json 2>&1 | tail -1; strip values.w1.json values.w1.g6.json
echo "== joined"; node /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/30/G6/proof8scripts/G2/compare-values.mjs values.main.g6.json values.w1.g6.json 2>&1 | tail -4
node --import /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/W1/scripts/register-no-dev-part.mjs /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/30/G6/proof8scripts/G2/dump-values.mjs /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtG6/Elementum_App values.nodev.json 2>&1 | tail -1; strip values.nodev.json values.nodev.g6.json
echo "== dev part withheld"; node /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/30/G6/proof8scripts/G2/compare-values.mjs values.main.g6.json values.nodev.g6.json 2>&1 | tail -4
rm -f values.w1.json values.nodev.json values.*.g6.json
