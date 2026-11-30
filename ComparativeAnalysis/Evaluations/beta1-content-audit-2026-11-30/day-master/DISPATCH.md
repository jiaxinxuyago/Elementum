# Day Master section · the six sealed auditors, ready to dispatch

The section lead's session has no tool that spawns a subagent, so the auditors below were prepared and not run. Whoever
can spawn them: one independent subagent per row, each given only its prompt. Do not give them each other's reports, the
lead's mechanical scan (`mechanical.json`), or any expectation of a score. Then run `python3 scores.py` and consolidate.

All paths are from the repo root. Folder: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/` (below, `DM/`).

| Auditor | Pages file | Report to write |
|---|---|---|
| GA | `DM/groups/group-GA.md` (Wood: 甲 Oak, 乙 Vine; 6 pages) | `DM/audit/group-GA.md` |
| GB | `DM/groups/group-GB.md` (Fire: 丙 Sun, 丁 Candle; 6 pages) | `DM/audit/group-GB.md` |
| GC | `DM/groups/group-GC.md` (Earth: 戊 Mountain, 己 Field; 6 pages) | `DM/audit/group-GC.md` |
| GD | `DM/groups/group-GD.md` (Metal: 庚 Blade, 辛 Jewel; 6 pages, the golden chart D001 among them) | `DM/audit/group-GD.md` |
| GE | `DM/groups/group-GE.md` (Water: 壬 Ocean, 癸 Rain; 6 pages, and D999 read raw) | `DM/audit/group-GE.md` |
| cross | `DM/groups/catalogue.md`, then `DM/groups/raw-energy-lines.md` | `DM/audit/cross.md` |

## Prompt for a group auditor (replace GX)

> You are a sealed, independent auditor in Elementum's Beta 1 content audit. Repo: /home/user/Elementum. Read
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/AUDITOR_BRIEF.md` first and follow it
> exactly, including its "Read first" list. Your pages: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/groups/group-GX.md`.
> Read every page whole, as its reader would, screen by screen. Score every page (not D999) and file your findings.
> Write only your report: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/audit/group-GX.md`.
> Use finding ids GX-001 onward. Do not read any other file in the `audit/` folder, `mechanical.json`, `findings.json`,
> `REPORT.md` or `scores.json`. Do not edit any content, any other file, or commit. Final message: the counts by
> severity, your mean B and the path of your report.

## Prompt for the cross-reader

> You are the sealed cross-reader in Elementum's Beta 1 content audit, Day Master section. Repo: /home/user/Elementum.
> Read `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/AUDITOR_BRIEF.md` first and follow its
> "Read first" list, its laws and its accuracy checks. You do not score pages. You read across them:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/groups/catalogue.md` holds every distinct
> unit once, by family, with the pages that show it, and `groups/raw-energy-lines.md` the pair cells' energy-page lines
> no sampled page shows. Open a group file (`groups/group-GA.md` to `group-GE.md`) when you need to see a unit in place.
> Your questions:
> 1. Do the ten Day Masters read as ten different people, each true to its classical stem image (滴天髓 天干论), in the
>    stem lines, the claims, the sign, your nature, the three band paragraphs and the five sheet stories? Which pairs
>    blur (甲 and 乙, 丙 and 丁, 戊 and 己, 庚 and 辛, 壬 and 癸, and any other)?
> 2. Is one Day Master the same person in all three band paragraphs, and does each paragraph fit its band?
> 3. In the 50 pair cells, is every headline, story and rung-1 picture true to the generating or controlling relation
>    and its direction, and do the Yin versions show the Yin object? List every cell that is wrong, with the cycle.
> 4. Does one function (Body, Mind, Expression, Action, Order) mean the same thing in every row that names it: card 2,
>    rung 2, the mode sentence, the need phrase, the condition reading, the energy page? Do the five amount bands of one
>    function step in order, and do the grow, release and keep steps of one function agree on what it is?
> 5. Do the shared rows repeat a sentence frame across Day Masters or functions so that pages read as one template?
> 6. Do the laws hold across the whole catalogue (the brief's list)? Count each breach by field.
> Report, in the brief's output format with these changes: in part 1, one row per Day Master (甲 to 癸) with four scores
> from 1 to 5 (true to its classical image · distinct from the other nine · the same person on every screen and band ·
> Yin or Yang as the classics say) and a one-line verdict, then one row per function with one score (the same thing
> everywhere). Findings use ids X-001 onward. Write only
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/audit/cross.md`. Do not read any other file
> in the `audit/` folder, `mechanical.json`, `findings.json`, `REPORT.md` or `scores.json`. Do not edit any content or
> commit. Final message: the counts by severity and the path of your report.
