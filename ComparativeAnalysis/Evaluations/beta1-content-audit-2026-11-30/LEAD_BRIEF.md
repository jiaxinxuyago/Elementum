# Beta 1 content audit · brief for a section lead (2026-11-30)

The owner ruled AUDIT-1 A on 2026-11-30: the coordinator session runs Part 1 of
`ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` ("the automated content audit"). You are the lead
for one section, named in your task. You organise the audit of that section. You do not audit the pages yourself and you
do not change any reading content.

Elementum is a BaZi (Five Elements) personality app in English; the app is in `Elementum_App`. Readers are 18 to 35,
mostly women, therapy-literate.

## Read first
1. `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/BRIEF.md`: the method (steps 1 to 5 are yours; 6 and 7 are the coordinator's).
2. `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/SOP.md`: criteria A1–A5, B, C, D1–D6 and the severity classes.
3. The most recent run, as the model to copy: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/` (`AUDITOR_BRIEF.md`, `build.mjs`, `groups/`, `audit/`, `scores.py`, `rulings.json`).
4. `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`: the seven humanized-language tests, part of criterion B.
5. `Reading/Documents/REA_16_The_Voice.md` §2c for your section's fields and budgets.
6. Your section's own rulings file and any earlier auditor brief, named in your task.

## Your steps
1. **Pages.** Build assembled pages as the reader sees them, every block keyed by its station address in brackets, for a
   spread of charts: all ten Day Masters, the three conditions (Underfueled, Balanced, Overfueled), both genders, hour
   known and unknown, readers from 18 to 80. Use `ComparativeAnalysis/Prompts/audit/pages.mjs` where your surface exists;
   add your surface there (under the contract in its header) where it does not. Render through the app's live resolvers,
   never by re-implementing them. Include a "unreached" page for units no sampled chart reaches.
2. **Groups.** Split into groups of about 30 pages (keep a group file under about 300 KB), written to `<your folder>/groups/`.
3. **Auditor brief.** Write `<your folder>/AUDITOR_BRIEF.md`, adapted from the model: what a page is, its parts and budgets,
   the laws and rulings in force for this section, the accuracy checks with classical sources, the output format (the
   same five-part report: scores table, findings table, systemic patterns, best and worst, for other sections).
   Laws every brief carries: no em dash, no semicolon, no colon in reading text unless the section's rulings allow it, no
   italic, no hedges (may, might, perhaps, probably, likely, tends to, sometimes, often), no "you can", no fate or
   courtroom words (fate, destiny, lucky, luck, fortune, verdict). **Absolutes (never, always, nothing, nobody) are
   "checklist shorthand, not law" (owner 2026-11-29): file one only when it makes a false or unkind claim.** Do not let
   auditors re-litigate an owner ruling; they judge the text against it.
4. **Sealed auditors.** Spawn one independent subagent per group plus one cross-reader (same character, energy, star or
   chapter reads as the same thing everywhere; the ten Day Masters read as ten different people). Auditors read and
   write only their own report in `<your folder>/audit/`. They never edit content and never commit. Do not give them your
   expectations or earlier scores. At most six auditors in all.
5. **Consolidate.** Merge duplicates, separate systemic from local, rank by reader impact. Write:
   - `<your folder>/findings.json`: a list of {id, severity (MAJOR|MINOR|TWEAK), criterion, pages, key, quote, problem, fix, auditors};
   - `<your folder>/scores.json`: per page and per group means for A1–A5, B, C, D, and the section's mean B, beside the last score for the section where one exists;
   - `<your folder>/REPORT.md`: the score table, the MAJOR list as proposed owner rulings (code, question, options with the recommended first), the MINOR list with rewrites, the TWEAK list with exact replacements, the systemic patterns, the best and worst lines.
   Check each TWEAK yourself: the quote exists verbatim in the station at that key, and the replacement obeys the laws and the field's budget. Drop or downgrade any that fails and say so.

## Hard limits
- Do not edit anything under `Reading/Database/templates/`, `Elementum_App/src/content/` or any screen. The coordinator lands fixes.
- You may add a surface to `ComparativeAnalysis/Prompts/audit/pages.mjs` and write files under your folder. Nothing else.
- Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run `export-reading-templates.mjs --harvest`. Never run wrangler.
- Do not commit and do not push. Other leads are working in the same checkout: touch only your own folder (and your own surface function in `pages.mjs`, appended, without reformatting the file).
- If `node` fails with missing packages, run `npm ci --no-audit --no-fund` in `Elementum_App` once.

## Final message
The counts by severity, the section's mean B (and the last score), the three most important findings in one line each,
anything that needs the engine, money or legal, and the paths of your three files. State plainly anything you could not
do or did not verify.
