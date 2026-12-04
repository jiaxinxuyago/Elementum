# Life Chapters · Gate 1 done note (2026-11-29)

**State:** done. Life Chapters is content-complete, ruled and humanized. No Life Chapters row is open in PM_04 §3.

## Commits on main

| Commit | What it did |
|---|---|
| `aeeb979` | Engine luck start from the exact instant (LC-M1R A, `ENGINE_VERSION` 5) |
| `f5d9989` | N3 A: 27 grow lines |
| `ac5895a` | The language sample |
| `bb6a6c3` | The humanized batch: 404 units, with 418 old texts in `__ore` |

## Checks

| Check | Result |
|---|---|
| `qa-reading-coverage --n 1200` | Life Chapters 0 of 41,798 lines failing (0.00%). Almanac · year, which reads these year and landing lines, 0 of 19,248. 0 threw |
| `qa-reading-coverage --n 600 --from 2010 --to 2026` | 0.00% |
| `voice-audit` | Clean |
| `export-reading-templates --check` | In sync |
| `npm run check` | Passes |
| `npm run build` | Passes |

## Live or dev

Everything ships on both sites with `CHAPTERS_ENERGY = true`, live since 2026-10-21. There is no new flag.

## S2 and Your Almanac

The Almanac reads the shared lines from `src/content/depthChaptersEnergy.js`, so it had no generator or station file to rebuild.

## Open items for the Beta 1 kickoff

The detail for every item is in `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/04_OPEN_ITEMS.md`.

1. The shorter page (N5 A), a view change for the design director.
2. No sealed audit has run since the humanized batch.
3. A ground or landing line repeated on one page needs a `.b` variant (resolver and 56 lines).
4. M6 extension: favours also skip a coming chapter's domains.
5. The domain chips "In Career," and "In Love," read as places; a design ruling if ever changed.
6. Decade labels are accurate to about a year against the exact handover (交运).
7. `ENGINE_VERSION` 5 moved about 9% of readers' decades on every section (2% by ten years, 7% by one).
8. The Almanac's own 19 year energy lines never show: retire them or keep them as the fallback.
9. Batch judgement calls: two Action carries, the Year-Gate `.late` family wording, and one trimmed sample line.
10. `PLATE_BG.decade` is an unused asset.

## After Beta 1 starts

Nothing needs this session. Everything it knows is in `03_RULINGS.md`, `04_OPEN_ITEMS.md` and PM_02 LC-1, so the session can be closed.
