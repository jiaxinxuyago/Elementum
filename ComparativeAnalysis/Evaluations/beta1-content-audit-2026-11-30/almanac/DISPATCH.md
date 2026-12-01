# Your Almanac · the six sealed auditors, ready to dispatch

The section lead's session has no tool that spawns a subagent, so the auditors below were prepared and not run. Whoever
can spawn them: one independent subagent per row, each given only its prompt. Do not give them each other's reports, the
lead's mechanical scan (`mechanical.json`), any earlier Almanac audit, or any expectation of a score. Then run
`python3 scores.py` and resume the lead to consolidate.

All paths are from the repo root. Folder: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/` (below, `AL/`).

| Auditor | Pages file | Report to write |
|---|---|---|
| DA | `AL/groups/group-DA.md` (43 Day pages, all ten Day Masters; the reader aged 14 on D140, aged 76 on D144, no birth hour on D125, D148, D152) | `AL/audit/group-DA.md` |
| DB | `AL/groups/group-DB.md` (42 Day pages, all ten Day Masters; aged 14 on D141, aged 76 on D145, no birth hour on D149, D153) | `AL/audit/group-DB.md` |
| MA | `AL/groups/group-MA.md` (25 Month pages; aged 14 on M142, no birth hour on M150) | `AL/audit/group-MA.md` |
| MB | `AL/groups/group-MB.md` (25 Month pages; aged 76 on M146, no birth hour on M154) | `AL/audit/group-MB.md` |
| YA | `AL/groups/group-YA.md` (20 Year pages and U999, the 19 units no sampled page reaches) | `AL/audit/group-YA.md` |
| cross | `AL/groups/catalogue.md` (all 384 station units once, by family, and the other sections' lines the Year page shows) | `AL/audit/cross.md` |

## Prompt for a group auditor (replace GX with DA, DB, MA, MB or YA)

> You are a sealed, independent auditor in Elementum's Beta 1 content audit, section Your Almanac (the Today tab). Repo:
> /home/user/Elementum. Read `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/AUDITOR_BRIEF.md`
> first and follow it exactly, including its "Read first" list. Your pages:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/groups/group-GX.md`. Read every page whole, as
> its reader would, top to bottom, with the reader in the title in mind (their age, their Day Master, their condition,
> whether they gave a birth hour). Check every accuracy point in the brief on every page. Score every page (not U999,
> which you read raw and file findings on) and file your findings. Write only your report:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/audit/group-GX.md`. Use finding ids GX-001
> onward. Do not read any other file in the `audit/` folder, `mechanical.json`, `findings.json`, `REPORT.md`,
> `scores.json`, `DISPATCH.md`, or anything under `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/almanac/`.
> Do not edit any content, any other file, or commit. Final message: the counts by severity, your mean B and the path
> of your report.

Add for **YA** only:

> Your group is the Year page, which only Advisor readers see. Its energy line and its landing are Life Chapters' lines
> and its "THE YEAR IN …" lines are the Domains section's; judge them as the brief says, as part of the page. Give a
> clear answer, line by line, to accuracy point 8 (the third content pillar) for every distinct year energy line, year
> landing line and year domain line on your pages: a table of key · quoted line · "states a dated event as fact" or
> "describes a pull, a pressure or a use" · one line of reasoning. Then read U999 raw.

## Prompt for the cross-reader

> You are the sealed cross-reader in Elementum's Beta 1 content audit, section Your Almanac (the Today tab). Repo:
> /home/user/Elementum. Read `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/AUDITOR_BRIEF.md`
> first and follow its "Read first" list, its laws and its accuracy checks. You do not score pages. You read across them:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/groups/catalogue.md` holds every station unit
> once, by family, with the pages that show it. Open a group file (`groups/group-DA.md`, `group-DB.md`, `group-MA.md`,
> `group-MB.md`, `group-YA.md`) when you need to see a unit in place. Your questions:
> 1. Does each of the five functions (Body, Mind, Expression, Action, Order) read as the same force in its headline
>    half, its day, month and year energy lines, its action line and its reminder, and do the five read as five
>    different forces? Is each true to its ten-god family (比劫, 印, 食伤, 财, 官杀; 子平真诠)?
> 2. Within one function, do the states agree on what the force is and differ only in whether the chart wants it
>    (need, grow, core_under against heavy, core_over, with even between)? List every helping line that reads as a
>    burden and every released line that reads as welcome. Do the `.a` and `.b` variants say the same thing in
>    different words?
> 3. Does each bond kind (clash, punish, harm, bind, frame, repeat) read as its kind at each gate, in the headline
>    half, the day landing, the month landing, the echo, the favours_land pair and the reminder, and does the month
>    version read as a month where the day version reads as a day? List every cell that reads as another kind, with the
>    classical source (三命通会).
> 4. The favours pairs: does each ten god read as itself in each domain, do the two gods of one function differ (正财
>    against 偏财, 七杀 against 正官, and so on), do the helping and heavy pairs of one god agree on what the god is, and
>    is every pair two noun phrases a reader could act on today?
> 5. The eleven action lines (`rule.*`): does each fit its function and direction, does any contradict the energy line
>    or headline half it sits under, and does one line hold for a day, a month and a year alike?
> 6. Accuracy point 8, the third content pillar: list every unit in the catalogue, in any family and in part 8, that
>    states as fact a dated event the chart cannot know, quoted, and say which families are clean.
> 7. Does a sentence frame repeat across units so that pages read as one template? Count each frame.
> 8. Do the laws hold across the whole catalogue? Count each breach by field. Check each family against its budget.
> 9. Which units assume something a reader may not have (a job, a partner, a living family of origin, children)? Read
>    them against a reader of 14, a reader of 76 and a reader with no birth hour.
> Report in the brief's output format with these changes: in part 1, one row per function with four scores from 1 to 5
> (true to its ten-god family · distinct from the other four · the same force at every horizon · the states step in
> order) and a one-line verdict, then one row per bond kind with two scores (reads as its kind · the same kind at
> every gate and horizon). Findings use ids X-001 onward. Write only
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/audit/cross.md`. Do not read any other file in
> the `audit/` folder, `mechanical.json`, `findings.json`, `REPORT.md`, `scores.json`, `DISPATCH.md`, or anything under
> `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/almanac/`. Do not edit any content or commit. Final
> message: the counts by severity and the path of your report.

## For the lead, after the auditors

1. `python3 scores.py` (writes `scores.json` beside the last score, 2026-11-14 mean B 3.38).
2. Consolidate into `findings.json` and `REPORT.md`; verify every TWEAK quote against
   `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json` and its budget; fold in `mechanical.json`
   (the lead's scan: function, direction and ground checks on all 155 pages, the law scan on all 384 units).
3. The pages were built from the working tree on 2026-12-01 at about 00:02, while Life Chapters fixes were being
   landed in `depthChaptersEnergy.js`. If the year lines change again before the audit, rebuild with
   `node ComparativeAnalysis/Prompts/audit/pages.mjs --surface almanac --out <AL>` and `python3 build.py`.
