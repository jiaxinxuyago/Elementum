#!/bin/bash
# G2: the wide values run on 3,000 invented births (the station as it is), one process at a time, then the coverage of the label units.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
P=/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G2
cd $S
{ nice node $P/scripts/dump-hash.mjs wtG2m/Elementum_App G2/hash3000-main.json --cases 3000
  nice node $P/scripts/dump-hash.mjs wtG2/Elementum_App G2/hash3000-b.json --cases 3000
  node $P/scripts/compare-hash.mjs G2/hash3000-main.json G2/hash3000-b.json; echo "exit $?"
  node $P/scripts/coverage.mjs wtG2 G2/hash3000-b.strings.json "code.depthResolve.stars_claim,code.depthResolve.statusLabel,code.depthResolve.rescue_label,code.depthResolve.missing_label,code.depthResolve.need_label,code.depthResolve.bond_label,code.depthResolve.domain_intro,code.depthResolve.seat_meta,code.depthResolve.gap_label,code.depthResolve.period_label,code.depthResolve.star_where,code.depthResolve.FAMILY_NOUN,code.depthResolve.shareWords,code.depthResolve.WHEN,code.chaptersResolve.claim,code.chaptersResolve.FN_WORD,code.chaptersResolve.decade_label,code.chaptersResolve.LAND_VERB,code.chaptersResolve.brings,code.almanacResolve.LIFT_WORD,code.domainsResolve.OWN,code.journeyData.mechTitle,code.MergedViews.pillOf,code.positions.DOMAIN_TAXONOMY,code.journeyData.EL_HZ,CONDITION.term,CONDITION.defline,CONDITION.fold_verdict,CONDITION.appr_tail,REMEDY.term"
} > $P/logs/values-wide-3000.out.txt 2>&1
