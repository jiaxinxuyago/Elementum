# Session handoff, 2026-12-04: housekeeping, the full QA sweep, the code review and nine rulings

Written by the housekeeping session (session_01YXTNNQz6xY3gk9hcikgD9t). This is the newest note in `Memory/`, so it is the live one. The note of 2026-10-17 stays as history and its laws still hold. This note adds what changed today and carries the few lines that lived only in the five September notes, which were deleted today on the owner's ruling (HK-11 g).

## 1 · Where to read first

| For | Read |
|---|---|
| What is open and waits on nobody | `Operations/Project_Management/PM_02_Pending_Tasks.md`: HK-11 (housekeeping) and CR-1 (the code review's structural backlog) |
| What waits on the owner | `Operations/Project_Management/PM_04_Ruling_Queue.md` §3: ENG6-LIVE, ENG8, and the rows marked "waits on the owner" |
| The owner's own release steps (three worker deploys, two migrations, the dev site login) | `Memory/handoffs/2026-12-04-qa-and-code-review/OWNER_STEPS.md` |
| The review: criteria, every finding, what was fixed | `Memory/handoffs/2026-12-04-qa-and-code-review/REVIEW.md` |
| What the birth instant changes, by city | `Memory/handoffs/2026-12-04-qa-and-code-review/BIRTH_INSTANT_IMPACT.md` |
| What was deleted and moved, with the commit that holds each | `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md` |

## 2 · What changed today that a new session must know

- **Handoffs live in `Memory/handoffs/`**, one folder per handoff, `YYYY-MM-DD-topic`. A handoff is a one-time document and is deleted once its work has landed and nothing cites it. Seven folders are still in `ComparativeAnalysis/Handoffs/` (its README says why).
- **Engine switches that are off on elementum.life and on for the dev link's new version:** `ENG1_LIVE`, `ENG5_LIVE`, `ENG6_LIVE` (the birth instant: ENG3, ENG4, ENG6, `DEV_01` §2.9), `ENG7_LIVE` (a birth window reads as three pillars). Each has its older reading kept in the engine behind a `setLegacy…` switch that the store sets. Flip one only on the owner's word.
- **Three tiers of code loading** (`DEV_03` P3): the shell (Welcome, onboarding, Loading, the stores) imports no reading content. The app core (`src/components/appCore.js`: the reveal and the nav-bar screens) is one chunk, warmed on idle and awaited by Loading. Other screens are lazy. A shell file that imports `src/content/` puts 1.3 MB back in front of Welcome.
- **`__DP_BUILD__`** (`vite.config.js`) is the build-time half of `DP2`. The few doors where the unreleased design's heavy modules come in read it through a local `DP_DOOR`, so the product build drops them.
- **`npm run check` grew four tests:** `qa-birth-instant.mjs`, `qa-stripe-webhook.mjs`, `qa-llm-worker.mjs`, `qa-push-worker.mjs`. The three worker tests run the real worker against a database held in memory.
- **Workers changed in code and not yet deployed:** `stripe-webhook` (needs migration 0006), `llm` (needs migration 0007), `push`. Until the owner deploys them, production runs the old versions.
- **Cloud sessions and Playwright:** the repository's Playwright 1.60.0 asks for a Chromium build the cloud containers do not have. Make a folder with a symlink named for the build Playwright asks for (`chromium_headless_shell-<n>`) pointing at the installed build under `/opt/pw-browsers`, and run the sweeps with `PLAYWRIGHT_BROWSERS_PATH` set to that folder and `QA_BASE` set to the dev server. Do not run `playwright install`.
- **A dev server that was running across a rebase can hold an old `vite.config.js`.** Restart it before trusting a sweep.

## 3 · Working rules carried from the September notes

These three lived only in the note of 2026-09-11.

- Surface a collision between a ruling and the locked corpus as a QUESTION to the owner. Never invent doctrine to reconcile the two.
- Restart the Vite dev server after a script has written content files, or on stale hot-reload errors, before trusting a test in a fresh context.
- `archive/` and `BIZ_03` are history. They are never rewritten.
- The automation stack runs only on the primary laptop. Never set it up on a second machine: it would send duplicate emails and race the auto-merge and deploy paths.

## 4 · Records carried from the September notes

These are measurements and a backlog about the door-tagged pools and the P4 Day Master page. That design was retired on 2026-10-17 (`tools/qa-selection-fixtures.mjs`, `PM_03`). They are kept because no other file holds them.

**The sampling-test backlog (owner 2026-09-16: "backlog them and think about the fixes first", review page "Seven Charts, One Story?").** (1) A MISSING energy marked friction gets the overgrowth reading and an overgrowth shadow (S3 Wood 0% on 丁, S5 Earth 0% on 辛). (2) THIN frictions (10% or less) read as overgrown on Underfueled charts. (3) Pool order picks the weaker of a doubled door's two items (S1 Right too early over Lives inside plans. S6 Attentive friend over Regrows from little). (4) Balanced can hide a lopsided chart (S7: Metal 84%, core 0%, reads Balanced. 金多水浊). (5) The 丁 Action gift "Tends what's near" contradicts the wide line "the hard thing your heat was made to work". (6) Underfueled cores get a Body gift that speaks the reserve as deep under a bridge that reads as a chart claim. (7) A 0% CORE presence on a chart whose day master IS that element (S7), an engine presence question.

**The full-coverage report of 2026-09-16 ("Why the Echo Breaks").** The reading space is 20 readings (10 stems by Over or Under. Balanced is 1.3% of charts and nearly all lopsided). 33,604 real charts were run through the app's code. 66% of shown slots echo, 34% partial, 0 break at pool level. 17 live items were unreachable (Body second gift, Mind second shadow). Root causes: RC1 roles are valence only and sentences assume volume (thin friction 49% of charts, missing friction 11%, abundant catalyst 43%, dominant at 40% or more 15%). RC2 the band is the only condition. RC3 selection is condition-only. RC4 pool items have no derivation law binding them to the pair definitions. RC5 bridges assert chart claims over quintessence items. RC6 the day stem has no composition weight, so "core MISSING" is 日主无根. The rulings that followed (R1 to R6) are in `REA_02` §5h.

**Two counts from the rulings of 2026-09-20.** B11, one band per surface: 424 of 33,604 charts had read two bands. D2, no chip through a closed door: 2,737 charts lost a false Body shadow, and 11 lost three baseline shadows.

**Gate readings at head `f2c5200`, 2026-09-23.** Main JS chunk 1,599.09 kB before gzip. Voice audit: 632 pending findings across eight unruled or legacy surfaces. Route sweep: three cells had failed Open-Meteo requests.

## 5 · Pointers that changed

- The note of 2026-10-17, line 106, points to the notes of 2026-09-11, 2026-09-15 and 2026-09-20 for the earlier Day Master laws. Those notes are deleted. The laws are in `Reading/Documents/REA_02_Concept_Dictionary.md` §5h and `Reading/Documents/REA_16_The_Voice.md` §6 and §7, and the lines that lived only in the notes are in §3 and §4 above.
- The five deleted notes are in git history at the commit named in `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`.
