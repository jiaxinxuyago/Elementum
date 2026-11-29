# Life Chapters · open items carried into Beta 1 (2026-11-29)

Life Chapters is content-complete. There are 484 units in the station (`TEMPLATED/tpl_chapters.json`), built by `tools/build-chapters-content.mjs` into `src/content/depthChaptersEnergy.js`. Everything the owner has ruled is applied: the rounds, M1–M9, the re-audit rows and the humanized batch. Your Almanac's Year page reads the year and landing lines straight from that module. Nothing waits on the owner.

**How to change a line.** Make a folder with `base.json` (the station as `{ units: [{ key, kind, text }] }`), `gate.mjs` and `out-*.json`. Then run `node tools/build-chapters-content.mjs --polish <folder> --why "<ruling>"`. The current gate is `ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/gate.mjs`; copy it. Replaced text goes to `__ore`. After that, run the twins, `npm run check`, the build and `qa-reading-coverage`.

## Open

1. **The shorter page (N5 A):** a view change for the design director, with no new writing:
   - the current chapter in full;
   - the current and next decade with their lines;
   - other decades as labels with the lift meter;
   - lived chapters keep their energy line.

   Detail: `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/FROM_LIFE_CHAPTERS.md`.
2. **No audit since the humanized batch.** The last sealed audit was the re-audit of 2026-11-14, before the polish and language rounds. Run `node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <dir>` and the auditor brief `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/AUDITOR_BRIEF.md`.
3. **A ground or landing line repeated on one page** reads word for word the second time. It needs a `.b` variant in `chaptersResolve.js` and 56 new lines (re-audit G1-014, G2-013, G3-018).
4. **Favours can repeat a coming chapter's domains (re-audit G3-027).** The current decade's favours skip only the current chapter's domains. Extend M6 to the domains a coming chapter of the same function and direction reads.
5. **The domain chips read as places ("In Career,", "In Love,") (re-audit G3-017).** The chip labels are app names, so the owner keeps them. Changing them would be a design ruling.
6. **Decade labels are accurate to about a year.** "From YEAR" is the birth year plus the start age, and the classical handover (交运) falls within a year of it (814 of 3,000 charts differ by a year). Detail: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/STATE.md` §2.
7. **ENGINE_VERSION 5 (LC-M1R A, `aeeb979`).** It moved the decades of about 9% of readers on every section: about 2% by ten years and about 7% by one. Cached charts recompute on open. No stored text depends on the old decades.
8. **The Almanac's own 19 year energy lines never show,** because Life Chapters supplies them. Retire them or keep them as the fallback (the Almanac's item 4 in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md`).
9. **Batch judgement calls.** Two Action release carries only partly follow the Action family: `chapter.hour.release.now` keeps a morning walk, and `chapter.day.release.lived` keeps a partner's steadiness. The six Year-Gate `.late` landings vary "the family you came from" so that no five-word run is shared. The sample's Mind `decade.release.lived.a` was trimmed to its word band. The writers' reports are summarised in `ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/`.
10. **Unused asset.** `PLATE_BG.decade` in `src/styles/backgrounds.js` is unused since `DecadePage.jsx` was retired (A4).
