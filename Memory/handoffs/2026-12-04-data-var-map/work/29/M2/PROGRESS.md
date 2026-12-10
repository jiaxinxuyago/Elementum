# M2 PROGRESS (the merger of wave 2: G4 then G5 on origin/main)

Merger, 9 December 2026. Worktree scratchpad/wtM2 at origin/main 008f0eaa (app tree the same as 75c51161 and 533dbb9c).
Base for the value proofs: scratchpad/wtM2base at origin/main (never edited). Scratch: scratchpad/M2/.
node_modules linked in both as in wtG4.

## Plan
1. Cherry-pick G4's six (87dfaad6..a93590a3) in order. Generated files in conflict: take either side, rebuild by the tools.
   Hand kept files: merge by meaning. After G4: map steps, content tool, md check, lock check (G4's mapsteps.sh).
2. Cherry-pick G5's eight (b5f8bf62..9cd19836) the same way, then the same steps.
3. Content file compare unit by unit against origin/main, G4 head, G5 head. Locks: union.
4. Proofs: G4 e2values (400 charts) and jsxproof (313 states), G5 SSR render (8,019 renders), base wtM2base. Proof 7, proof 8.
5. Gates and both builds kept at scratchpad/M2/dist_m2w_live and dist_m2w_dev with tree sha1.

## Log
- Worktrees made.
RESUME: nothing long running.
- G4's six picked clean (3746a909..8fcffedb). App tree byte for byte G4's head a93590a3. Map steps wrote 0, content tool, md, lock check exit 0, tree clean (logs/mapsteps-after-g4.txt). No merger commit needed after G4.
- Next: G5's eight with scripts/pick.sh (W1's, temp files in scratchpad/M2): generated files back to the stack's side, hand kept merged, then one merger commit with the rebuilt generated files.
RESUME: nothing long running. If cut mid pick: git -C scratchpad/wtM2 status, finish or reset the pick in progress.
- G5's eight picked (a9848bb1..316295c2), generated files back to the stack's side. Two conflicts, both in variables.json, both code.AlmanacViews.CODEX_NOTE: source.also (G4 took out CompatB1.jsx:342, G5 took out DepthViews.jsx:59: both removals taken, "also" goes, scripts/settle-codex-note.py), notes against proof (notes of G4, proof :75 of G5, each other side the base's, scripts/settle-codex-note-2.py). pages.json merged clean by git.
- Next: the lock of CODEX_NOTE has no place left (W1's locks-go rule), then the map steps and the content tool, one merger commit of the generated files.
RESUME: nothing long running.
- 54f6fcfd: lock of code.AlmanacViews.CODEX_NOTE off (7 words), scripts/locks-go.mjs. Search of src: no printed copy.
- b3de6e95: generated files after G5 (map step 1 wrote 131, step 3 wrote 0, check 0, content 8,794 units, md, lock check 0). Hand part of REA_01, REA_03 the same on all sides (logs/hand-parts.txt).
- Files: 312 differ from main, 125 byte for byte G4's head, 164 G5's, 23 neither (exactly the 23 both touch).
- check-variables.mjs: 33,876 fields, 1,122 one side, 1 list both (CODEX_NOTE also), 8 merger, 0 not as wanted.
- content-units.mjs: live G4 21, G5 30, both 0, other 0. dev G5 10. eager G4 70. Clash 0.
- Next: value proofs (G4 e2values, jsxproof, G5 render) against scratchpad/wtM2base, gates, builds, proof 7, proof 8.
RESUME: nothing long running.
RESUME: value proofs running: setsid nohup bash work/29/M2/scripts/values.sh (out scratchpad/M2/vp, summary logs/values.out.txt). Done when scratchpad/M2/vp/finished exists. Run it again if cut.
- 20:13 UTC value proofs done (logs/values.out.txt): G4 e2values 303,762 leaves 0 differ, byte for byte. G4 jsxproof 313 of 313 live and dev. G5 render 8,019 of 8,019 live and dev, threw 0.
- Proof 8 needs scratchpad/wtW1main (362311b5) and wtW1l0 (c5ebc96f), gone from the disk: made again at those commits (node_modules linked).
- Proof 7 list: scripts/live-words-explained-m2.json = G4's list plus G5's one entry (35 entries).
RESUME: gates running: setsid nohup bash work/29/M2/scripts/gates.sh (logs scratchpad/M2/gates, dists scratchpad/M2/dist_m2w_*). Done when scratchpad/M2/gates/finished exists. Run it again if cut.
- 20:18 UTC gates green on b3de6e95 (scratchpad/M2/gates/gates.txt, copied to logs/gates.txt). Live dist 335 files sha1 1b65c1ad7e04, dev 340 files sha1 53cc6524cb88.
- Proof 7 exit 0: 7,459 ship, 7,167 strings, 78 templates, 214 list, 0 dev only (logs/proof7.out.txt).
RESUME: proof 8 running: setsid nohup bash work/28/W1/scripts/proof3-on.sh scratchpad/wtM2 work/29/M2/proof8 scratchpad/M2/proof3. Done when scratchpad/M2/proof3/finished exists. Run it again if cut.
- 20:35 UTC proof 8 done (proof8/): all 0 differ, the withheld resolvers differ in dayMetrics only, as G4's own proof 8 (dev only). SUMMARY.md written. Reported to the director.
RESUME: nothing running. Waiting for the director (gate walk, the checker).
- Mends after the check (work/29/M2check/CHECK.md): f0aa4cc6 S1, the lock of DOMAIN_TAXONOMY back as main held it (domainsResolve.js:47 and :102 in source.also, lock base by lockBase.mjs --write, equal to main's). Then the CODEX_NOTE notes say once that the lock came off (commit after it). Map steps green after each.
RESUME: gates running: setsid nohup bash work/29/M2/scripts/gates2.sh (logs scratchpad/M2/gates2, builds dist_m2w2_*). Never touch dist_m2w_* (the gate walk). Done when scratchpad/M2/gates2/finished exists.
- 20:55 UTC mends done, head 25538569. Gates green (logs/gates2.txt). Live dist byte for byte, dev differs only in dataVarMap.generated and what names it (logs/dist-diff-dev.txt). SUMMARY.md has a section. Reported.
RESUME: nothing running.
