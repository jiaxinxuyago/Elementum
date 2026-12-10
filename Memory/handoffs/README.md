# Memory/handoffs

Handoffs between sessions live here since 2026-12-04 (owner's instruction). Before that they sat in `ComparativeAnalysis/Handoffs/`.

## What belongs here

A handoff is a package one session writes for another session, or for the owner: a brief, a catch-up note, a notice, the record of a round of rulings. It is a one-time document. It is not a key document. Rules that last belong in `Operations/`, `Design/Documents/` or `Reading/Documents/`, and the handoff points to them.

## Naming

One folder per handoff: `YYYY-MM-DD-topic`, the date the handoff was opened and a short topic in lowercase with hyphens. Files inside are numbered in reading order where order matters (`00_CATCH_UP.md`, `01_TASK_BRIEF.md`, `03_RULINGS.md`).

## When a handoff is deleted

A handoff is deleted once its work has landed and nothing cites it. It is kept while any of these is true:

- it is the only record of an owner ruling or decision,
- a running or planned piece of work still follows its brief,
- a key document, a tool or the app's code cites it as the source of a live rule or number.

Git history keeps every deleted handoff. The housekeeping report of each cleanup lists what was removed and the commit that last held it.

## What is here now

| Folder | Why it is kept |
|---|---|
| `2026-10-17-day-master-diagnosis/` | `04_RULINGS.md` is the record of the Day Master rulings. Cited by PM_02, BIZ_07, the Design Library briefs and the STEM manifesto card. |
| `2026-10-19-event-signature/` | `03_RULINGS.md` is the record of the Almanac rulings. `P4_STEPS.md` holds the steps the owner still has to run to turn the reminders on (PM_02, PM_04 ALM-P4). |
| `2026-10-19-life-chapters-content/` | `03_RULINGS.md` and `04_OPEN_ITEMS.md`. Cited by PM_02, REA_16 and the app's code. |
| `2026-10-19-stars-content/` | `03_RULINGS.md` and `GUEST_FAMILIES.md`. Cited by PM_02, PM_04 and the app's code. |
| `2026-10-22-engine-accuracy/` | The notice to the content sessions. Cited by BIZ_05 and PM_02. |
| `2026-11-05-priority-list/` | The notice for ruling PR1. Cited by BIZ_07. |
| `2026-11-14-content-compile/` | The compile tracker (owner C1 A). Cited by PM_02. |
| `2026-12-02-metrics/` | The metrics proposal, not yet ruled. Cited by a Reading document. |
| `2026-12-02-reading-flow/` | The reading flow rules UX-R1 to UX-R5. Cited by a Design document. |
| `2026-11-29-pre-beta/` | `BETA_1_KICKOFF.md`, the Beta 1 kickoff. `DESIGN_PASS_PLAN.md` records the owner's words and rulings of the design pass (ENG1 to ENG5, UX, MET). `SCREEN_TEXT_INVENTORY.md` lists the text written inside screens. Cited by DES_13, DES_15, DEV_01, DEV_04, PM_04, REA_16, the Beta 1 audit briefs in `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/`, two handoffs of `ComparativeAnalysis/Handoffs/` and several handoffs here. Grep the folder name before pruning it. |
| `2026-12-03-content-coverage/` | The content coverage audit of 2026-12-03 (`COVERAGE.md`, `METHODS.md`, `ASSETS.md`, `coverage.json` and the scripts that made them). The data variable map brief and `PENDING_RULINGS.md` of the pre-beta folder cite it as their source. |
| `2026-12-04-data-var-map/` | `BACKLOG.md` holds the owner's rulings of the data variable map and the database work (Q1 to Q47), `01_AXIS_RULINGS.md` the director's 61 axis rulings, `work/` every brief, report and check. Cited by REA_01, REA_03, the datamap README, `datamap/JUDGEMENT_CALLS.md` and the sources of the station files. Grep the folder name before pruning it. `Elementum_App/tools/datamap/codeCopies.mjs` reads `work/18/audit.json`. |
| `01_REPO_SESSION_ADDENDUM.md` | The addendum pasted after a dispatch prompt when a package built by `ComparativeAnalysis/Prompts/handoff.mjs` is run inside the repository. |

Four folders are still in `ComparativeAnalysis/Handoffs/`. Its README says which and why.

`_HOUSEKEEPING_2026-12-04.md` is the report of the cleanup that created this folder. Many documents still cite the old paths. The report lists every one.
