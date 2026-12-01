# Domains, Energy Blueprint and seat readings · the four sealed auditors, ready to dispatch

The section lead's session has no tool that spawns a subagent, so the auditors below were prepared and not run. Whoever
can spawn them: one independent subagent per row, each given only its prompt. Do not give them each other's reports,
the lead's files (`sample-lead.json`, `lead-notes.json`, `mechanical.json`), any earlier audit, or any expectation of a
score. Then resume the lead to consolidate (`python3 scores.py`, then `findings.json`, `scores.json`, `REPORT.md`).

All paths are from the repo root. Folder: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/` (below, `DOM/`).

| Auditor | Pages file | Report to write | Finding ids |
|---|---|---|---|
| D | `DOM/groups/sample-D.md` (30 Domains pages over the eight domains, and D999 read raw; 157 KB) | `DOM/audit/sample-D.md` | D-001 on |
| B | `DOM/groups/sample-B.md` (30 Blueprint pages, and B999 read raw; 171 KB) | `DOM/audit/sample-B.md` | B-001 on |
| S | `DOM/groups/sample-S.md` (30 of the 70 seat readings, over the four gates and ten characters; 87 KB) | `DOM/audit/sample-S.md` | S-001 on |
| cross | `DOM/groups/catalogue-seats.md`, `catalogue-domains.md`, `catalogue-blueprint.md` | `DOM/audit/cross.md` | X-001 on |

## Prompt for auditor D (Domains pages)

> You are a sealed, independent auditor in Elementum's Beta 1 content audit. Repo: /home/user/Elementum. Read
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/AUDITOR_BRIEF.md` first and follow it exactly,
> including its "Read first" list. Your pages: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/groups/sample-D.md`
> (30 Domains pages and D999). Read every page whole, as the reader named in its title would, part by part. Score every
> page (not D999, which you read raw for findings) and file your findings with ids D-001 onward. Score the page on its
> domain parts; the SEAT CARD blocks are context. Write only your report:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/audit/sample-D.md`. Do not read anything else
> in that `domains/` folder (no other file in `audit/` or `groups/`, no `*.json`, no `DISPATCH.md`), and nothing under
> `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/`. Do not edit any content or any other file, and do not
> commit. Final message: the counts by severity, your mean B and the path of your report.

## Prompt for auditor B (Blueprint pages)

> You are a sealed, independent auditor in Elementum's Beta 1 content audit. Repo: /home/user/Elementum. Read
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/AUDITOR_BRIEF.md` first and follow it exactly,
> including its "Read first" list. Your pages: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/groups/sample-B.md`
> (30 Blueprint pages and B999). Read every page whole, as its reader would, the four parts in order. For accuracy,
> work each chart from the birth date in its title where a claim depends on it: the structure and its state against the
> band on the page (子平真诠), the season reading and its needs against 穷通宝鉴 for that Day Master and month with the
> R4 rulings, each bond against its gates and kind, and the reader's age against every lived or coming line. Score every
> page (not B999, which you read raw for findings) and file your findings with ids B-001 onward. Write only your report:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/audit/sample-B.md`. Do not read anything else
> in that `domains/` folder (no other file in `audit/` or `groups/`, no `*.json`, no `DISPATCH.md`), and nothing under
> `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/`. Do not edit any content or any other file, and do not
> commit. Final message: the counts by severity, your mean B and the path of your report.

## Prompt for auditor S (seat readings)

> You are a sealed, independent auditor in Elementum's Beta 1 content audit. Repo: /home/user/Elementum. Read
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/AUDITOR_BRIEF.md` first and follow it exactly,
> including its "Read first" list; the section "What a seat-reading page is" and its laws are yours. Your pages:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/groups/sample-S.md` (30 seat readings). Read
> every card whole, in the order a reader meets it, once as a reader of 22 and once as a reader of 50. Score every page
> and file your findings with ids S-001 onward. Write only your report:
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/audit/sample-S.md`. Do not read anything else
> in that `domains/` folder (no other file in `audit/` or `groups/`, no `*.json`, no `DISPATCH.md`), and nothing under
> `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/`. Do not edit any content or any other file, and do not
> commit. Final message: the counts by severity, your mean B and the path of your report.

## Prompt for the cross-reader

> You are the sealed cross-reader in Elementum's Beta 1 content audit, for the Domains, the Energy Blueprint and the
> seat readings. Repo: /home/user/Elementum. Read
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/AUDITOR_BRIEF.md` first and follow its "Read
> first" list, its laws and its accuracy checks. You do not score pages. You read across them. In
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/groups/`, three catalogues hold every distinct
> unit once, by family, with the pages that show it: `catalogue-seats.md` (the 70 seat cards' fields),
> `catalogue-domains.md` (the seat beats by domain, the decade and year lines, the gap rows, the pair lines) and
> `catalogue-blueprint.md` (the structures and their state notes, the missing, seen and season-need lines, the season
> readings, the pairings, the bonds). Read by character: take one character at a time and read everything keyed to it
> across the three files. Open a full group file (`group-DA.md` to `group-DE.md`, `group-BA.md` to `group-BC.md`,
> `group-SA.md`, `group-SB.md`) only when you need to see a unit in place on a page. Your questions:
> 1. Does each of the ten characters read as the same force everywhere it appears: its seven seats, its Domains beats,
>    its helping and heavy decades, its year lines, its seen, missing and season-need lines, its structure and that
>    structure's notes? Do the ten read as ten different forces? Which pairs blur (the Twin and the Rival, the Artisan
>    and the Virtuoso, the Horizon and the Steward, the General and the Magistrate, the Alchemist and the Sage, and any
>    other)?
> 2. Does each gate read as itself everywhere (its ages, its life area, its people), on the seat card, in the Domains
>    beats and in the bond lines? Does any line shown to a reader of 18 to 34 state a home, a partner, children or a
>    finished career as present fact?
> 3. Does each domain read as itself across the seat card's domain paragraph, the Domains beats and the decade and
>    year lines? Where the seat card and the Domains beat for one seat and one domain sit together, do they agree
>    without repeating each other?
> 4. Do the poles agree: the helping and heavy decade of one character, the lived, past and ahead beats of one seat,
>    the lived and coming versions of one bond, the low and high turn lines of one seat?
> 5. Does a sentence frame repeat across characters, seats or domains so that pages read as one template? Count each
>    frame and give two examples.
> 6. Do the laws hold across the catalogues, AU-3 and AU-4 above all (the brief's list)? Count each breach by field.
> Report in the brief's output format with these changes: in part 1, one row per character (Twin to Sage) with four
> scores from 1 to 5 (true to its classical nature · distinct from the other nine · the same force on every surface ·
> its poles agree) and a one-line verdict, then one row per gate and one row per domain with one score each (reads as
> itself everywhere). Findings use ids X-001 onward. Write only
> `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/audit/cross.md`. Do not read any other file in
> `audit/`, any `*.json` in that `domains/` folder, `DISPATCH.md`, or anything under
> `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/`. Do not edit any content or commit. Final message: the
> counts by severity and the path of your report.

## After they finish (the lead, on resume)

1. `python3 DOM/scores.py` → `DOM/scores.json` (per page, per sample, per surface, with the 2026-11-29 figures and the
   like-for-like figure over the same charts).
2. Consolidate into `DOM/findings.json` and `DOM/REPORT.md`; check every TWEAK against the station at its key.
3. Restate the seven engine follow-ups from `DOM/lead-notes.json` in the report.
