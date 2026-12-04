# Housekeeping report, 2026-12-04

Written by the housekeeping session (session_01YXTNNQz6xY3gk9hcikgD9t) on the owner's instruction of 2026-12-04: move the handoffs out of `ComparativeAnalysis/`, delete the one-time handoffs that have no use left, then clean the other folders of files that are safe to remove. The app, the reading database and the key documents were not touched.

## Totals

| | Files | Size |
|---|---|---|
| Deleted, task 1 (handoffs) | 782 | 20.45 MB |
| Deleted, task 2 (cleanup) | 0 | 0 |
| Deleted, all | 782 | 20.45 MB |
| Moved to `Memory/handoffs/` | 49 | 0.44 MB |


Every deleted file is still in git history. To read one: `git show <hash>:<path>`. To bring a folder back: `git checkout <hash> -- <path>`. The hash in each row is the last commit that changed the path, and the path is whole at that commit.

## Task 1, the handoffs

### Deleted

| Path | Files | Size | Last commit | Why |
|---|---|---|---|---|
| `ComparativeAnalysis/Handoffs/2026-10-01-geng-golden-v07.zip` | 1 | 0.17 MB | 49a6937 | Exact copy of the folder beside it, which stays |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core.zip` | 1 | 0.20 MB | 49a6937 | Zip of a generated package whose work landed. Same files as the folder at the same commit |
| `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. Same files as the folder at the same commit |
| `ComparativeAnalysis/Handoffs/2026-10-15-batch-3-fire-core.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. Same files as the folder at the same commit |
| `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-benchmarked.zip` | 1 | 0.14 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-blind.zip` | 1 | 97 KB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-09-29-geng-golden-blind.zip` | 1 | 0.10 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v06.zip` | 1 | 0.11 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v061.zip` | 1 | 0.12 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-definitions-v073.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072-cap45.zip` | 1 | 0.22 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072.zip` | 1 | 0.22 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-variety-v074.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core.zip` | 1 | 0.23 MB | 49a6937 | Zip of a generated package whose work landed. An earlier seal of the folder, a few files differ, both are in history |
| `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-benchmarked` | 38 | 0.35 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-blind` | 38 | 0.33 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-09-29-geng-golden-blind` | 38 | 0.38 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v06` | 38 | 0.41 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v061` | 38 | 0.42 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-definitions-v073` | 31 | 0.42 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core` | 70 | 2.11 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072` | 71 | 2.33 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072-cap45` | 71 | 2.33 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-variety-v074` | 76 | 2.65 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | 46 | 1.36 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-15-batch-3-fire-core` | 46 | 1.36 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | 46 | 1.36 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core` | 46 | 1.36 MB | 49a6937 | Generated package (handoff.mjs) for a writing round that landed. Outputs are kept in Prompts/out/handoff and Reading/Database/Rewrites. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-15-the-edge-metal-core` | 17 | 0.19 MB | 49a6937 | Generated package for THE EDGE round, landed in the station (ELEMENT_GOD edge). Outputs kept in Prompts/out/handoff. No tool reads it |
| `ComparativeAnalysis/Handoffs/2026-10-16-the-edge-all-cores` | 57 | 0.32 MB | 49a6937 | Generated package for THE EDGE round, landed in the station (ELEMENT_GOD edge). Outputs kept in Prompts/out/handoff. No tool reads it |

### Moved

| From | To | Files | Size |
|---|---|---|---|
| `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` | 9 | 71 KB |
| `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` | 10 | 37 KB |
| `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` | 15 | 0.27 MB |
| `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` | 5 | 21 KB |
| `ComparativeAnalysis/Handoffs/2026-10-22-engine-accuracy` | `Memory/handoffs/2026-10-22-engine-accuracy` | 1 | 3 KB |
| `ComparativeAnalysis/Handoffs/2026-11-05-priority-list` | `Memory/handoffs/2026-11-05-priority-list` | 1 | 5 KB |
| `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` | 5 | 26 KB |
| `ComparativeAnalysis/Handoffs/2026-12-02-metrics` | `Memory/handoffs/2026-12-02-metrics` | 1 | 6 KB |
| `ComparativeAnalysis/Handoffs/2026-12-02-reading-flow` | `Memory/handoffs/2026-12-02-reading-flow` | 1 | 8 KB |
| `ComparativeAnalysis/Handoffs/01_REPO_SESSION_ADDENDUM.md` | `Memory/handoffs/01_REPO_SESSION_ADDENDUM.md` | 1 | 2 KB |

### Stays for now

| Path | Why |
|---|---|
| `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/` | In use by a running session. The design pass session moves it. |
| `ComparativeAnalysis/Handoffs/2026-12-03-content-coverage/` | In use by a running session. The design pass session moves it. |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/` | In use by a running session. The design pass session moves it. |
| `ComparativeAnalysis/Handoffs/2026-10-17-domains/` (4.0 MB) | A tool reads it. `Elementum_App/tools/build-season-table.mjs` reads `research/qiongtong-tiaohou.json`. `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/derivation/derive.mjs` reads `research/shensha-rules.json`. `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/build_rulings.py` reads `r4-doubtful-2026-11-29/style.html`. It also holds the Domains rulings. |
| `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/` | A tool reads it. `Elementum_App/tools/build-year-content.mjs` reads `batch/` and `npm run check` runs that tool. It also holds the Year reading rulings. |
| `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/` (1.5 MB) | A tool reads it. In `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/`, `almanac/consolidate.py` and `almanac/verify_tweaks.py` read `almanac/sample.json`, and `life-chapters/batch-tools/run-gates.sh` runs `almanac/batch/gate.mjs`. |
| `ComparativeAnalysis/Handoffs/2026-10-01-geng-golden-v07/` | A tool reads it. `ComparativeAnalysis/Prompts/deck.mjs` reads `benchmark/`. Its zip was an exact copy and is deleted. |
| `ComparativeAnalysis/Prompts/handoff.mjs` | Not a handoff, the builder. It still writes new packages to `ComparativeAnalysis/Handoffs/` by default. Not edited. |

### Stale citations of moved paths

None of these were edited. One sweep can fix them: replace `ComparativeAnalysis/Handoffs/<name>` by `Memory/handoffs/<name>` for the nine names in the table above. Lines inside the moved folders that cite each other are counted here too.

| File | Line | Old path | New path |
|---|---|---|---|
| `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/day-master/AUDITOR_BRIEF.md` | 13 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis/02_DISPATCH_PROMPT.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis/02_DISPATCH_PROMPT.md` | 8 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Handoffs/2026-10-17-domains/00_CATCH_UP.md` | 5 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/FROM_LIFE_CHAPTERS.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` | 144 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Design/Library/Design_Pass_2026-10/D1-D3_Day_Master_Illustrations_Brief.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Design/Library/Design_Pass_2026-10/Ink_Painting_System.md` | 4 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Design/Library/Design_Pass_2026-10/N1_Pair_Illustrations_Brief.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Design/Library/Design_Pass_2026-10/RS3_Revelation_Ladder_Brief.md` | 4 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Memory/2026-10-17_cross-llm-reading-content-generation-and-comparative-eval-elementum.md` | 105 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Operations/Business/BIZ_07_Product_Pillars.md` | 26 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 167 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Reading/Database/Prompts/fields/STEM/STEM.manifesto.md` | 34 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_type.json` | 10 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `Reading/Database/templates/by_axis/md/TEMPLATED/tpl_type.md` | 14 | `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis` | `Memory/handoffs/2026-10-17-day-master-diagnosis` |
| `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/almanac/AUDITOR_BRIEF.md` | 14 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/almanac/polish/before-station.json` | 9 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/almanac/polish/side-by-side.html` | 134 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/02_DISPATCH_PROMPT.md` | 4 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md` | 15 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` | 91 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/KICKOFF.md` | 28 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-12-03-content-coverage/COVERAGE.md` | 153 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-12-03-content-coverage/COVERAGE.md` | 260 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Handoffs/2026-12-03-content-coverage/METHODS.md` | 73 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Elementum_App/tools/build-almanac-content.mjs` | 40 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Business/BIZ_05_Launch_Strategy.md` | 43 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 86 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 180 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 60 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 61 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 62 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json` | 9 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Reading/Database/templates/by_axis/md/TEMPLATED/tpl_almanac.md` | 14 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/life-chapters/AUDITOR_BRIEF.md` | 14 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/AUDITOR_BRIEF.md` | 11 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Handoffs/2026-10-17-domains/FROM_LIFE_CHAPTERS_2026-11-14.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/02_DISPATCH_PROMPT.md` | 5 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/GATE1_LIFE_CHAPTERS.md` | 35 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md` | 13 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` | 119 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Elementum_App/src/components/journey/ChaptersViews.jsx` | 6 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Elementum_App/tools/build-chapters-content.mjs` | 5 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Elementum_App/tools/build-chapters-content.mjs` | 88 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 145 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 154 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 76 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json` | 9 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Reading/Database/templates/by_axis/md/TEMPLATED/tpl_chapters.md` | 13 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Reading/Documents/REA_16_The_Voice.md` | 193 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/AUDITOR_BRIEF.md` | 10 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `ComparativeAnalysis/Handoffs/2026-10-19-stars-content/02_DISPATCH_PROMPT.md` | 5 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/CONTENT_HANDOFF_TO_DESIGN.md` | 55 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` | 68 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Elementum_App/src/components/journey/inkArt.jsx` | 73 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Elementum_App/tools/build-stars-content.mjs` | 5 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Elementum_App/tools/build-stars-content.mjs` | 51 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 131 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 41 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 42 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 43 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 44 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 45 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 46 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 47 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 48 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 49 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 50 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json` | 9 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Reading/Database/templates/by_axis/md/TEMPLATED/tpl_stars.md` | 13 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Reading/Documents/REA_16_The_Voice.md` | 193 | `ComparativeAnalysis/Handoffs/2026-10-19-stars-content` | `Memory/handoffs/2026-10-19-stars-content` |
| `Operations/Business/BIZ_05_Launch_Strategy.md` | 297 | `ComparativeAnalysis/Handoffs/2026-10-22-engine-accuracy` | `Memory/handoffs/2026-10-22-engine-accuracy` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 37 | `ComparativeAnalysis/Handoffs/2026-10-22-engine-accuracy` | `Memory/handoffs/2026-10-22-engine-accuracy` |
| `Operations/Business/BIZ_07_Product_Pillars.md` | 133 | `ComparativeAnalysis/Handoffs/2026-11-05-priority-list` | `Memory/handoffs/2026-11-05-priority-list` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 35 | `ComparativeAnalysis/Handoffs/2026-11-05-priority-list` | `Memory/handoffs/2026-11-05-priority-list` |
| `Operations/Project_Management/PM_04_Ruling_Queue.md` | 36 | `ComparativeAnalysis/Handoffs/2026-11-05-priority-list` | `Memory/handoffs/2026-11-05-priority-list` |
| `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis/04_RULINGS.md` | 439 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis/04_RULINGS.md` | 448 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/03_RULINGS.md` | 152 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/03_RULINGS.md` | 165 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/04_OPEN_ITEMS.md` | 15 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md` | 68 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` | 13 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md` | 83 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/CONTENT_HANDOFF_TO_DESIGN.md` | 64 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/PLAN.md` | 32 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `Operations/Project_Management/PM_02_Pending_Tasks.md` | 174 | `ComparativeAnalysis/Handoffs/2026-11-14-content-compile` | `Memory/handoffs/2026-11-14-content-compile` |
| `Reading/Documents/REA_20_The_Year_Reading.md` | 86 | `ComparativeAnalysis/Handoffs/2026-12-02-metrics` | `Memory/handoffs/2026-12-02-metrics` |
| `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` | 520 | `ComparativeAnalysis/Handoffs/2026-12-02-reading-flow` | `Memory/handoffs/2026-12-02-reading-flow` |
| `Design/Documents/DES_15_Design_Pass_2026-10.md` | 367 | `ComparativeAnalysis/Handoffs/2026-12-02-reading-flow` | `Memory/handoffs/2026-12-02-reading-flow` |

Four more citations break the path across two lines, so a search for the full path does not find them. All four are in the app's code, in comments only:

| File | Lines | Old path | New path |
|---|---|---|---|
| `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx` | 4 to 5 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Elementum_App/src/components/reading/chaptersResolve.js` | 6 to 7 | `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content` | `Memory/handoffs/2026-10-19-life-chapters-content` |
| `Elementum_App/src/engine/almanac/index.js` | 5 to 6 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |
| `Elementum_App/src/liveFlags.js` | 24 to 25 | `ComparativeAnalysis/Handoffs/2026-10-19-event-signature` | `Memory/handoffs/2026-10-19-event-signature` |

Three tools write a moved path into the `sources` field of a generated file: `Elementum_App/tools/build-almanac-content.mjs` (line 40), `build-chapters-content.mjs` (line 88) and `build-stars-content.mjs` (line 51). The field is a label, the tools do not open the path, and `npm run check` passes. When the tools are corrected, the station files they write change with them.

One older miss, not caused by this cleanup: `Design/Documents/DES_15_Design_Pass_2026-10.md` line 316 and `Operations/Project_Management/PM_02_Pending_Tasks.md` line 22 cite `ComparativeAnalysis/Handoffs/2026-10-22-capacitor-shell/STEPS.md`. That folder was never on main. It lives on the branch `capacitor-shell`.

The copy of `01_REPO_SESSION_ADDENDUM.md` that moved is the general one. `Memory/2026-09-23_core-developer-designer-writer-readiness.md` line 25 links to the copy inside the deleted package `2026-09-23-geng-golden-benchmarked`, which differed only by having the package name filled in.

### Citations of deleted packages

These lines name a package that was deleted. They read as history (what a writer was given in a round). The package is in git at the hash shown.

| File | Line | Path cited | State |
|---|---|---|---|
| `Memory/2026-09-23_core-developer-designer-writer-readiness.md` | 25 | `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-benchmarked` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/handoff-geng-golden-2026-09-23/README.md` | 3 | `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-blind` | deleted, last held by 49a6937 |
| `Memory/2026-09-21_prompt-database-and-comparative-analysis.md` | 30 | `ComparativeAnalysis/Handoffs/2026-09-23-geng-golden-blind` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/2026-09-30_prompt-v06.md` | 3 | `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v06` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/2026-09-30_prompt-v06.md` | 29 | `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v06` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/2026-09-30_v06-review-rulings.md` | 3 | `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v06` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/2026-09-30_v06-review-rulings.md` | 3 | `ComparativeAnalysis/Handoffs/2026-09-30-geng-golden-v061` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-1-metal-core-2026-10-14/README.md` | 35 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-definitions-v073` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-1-metal-core-2026-10-14/README.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/2026-10-14_prompt-v071-iterations.md` | 1424 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/backlog/README.md` | 19 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core` | deleted, last held by 49a6937 |
| `Reading/Documents/REA_18_Reading_Quality_Workflow.md` | 183 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-1-metal-core-2026-10-14/README.md` | 17 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-1-metal-core-2026-10-14/README.md` | 27 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-metal-core-v072-cap45` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-1-metal-core-2026-10-14/README.md` | 41 | `ComparativeAnalysis/Handoffs/2026-10-14-batch-1-variety-v074` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-2-wood-core-2026-10-15/README.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-2-wood-core-2026-10-15/audit/earth.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-2-wood-core-2026-10-15/audit/fire.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-2-wood-core-2026-10-15/audit/metal.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-2-wood-core-2026-10-15/audit/wood.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-2-wood-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-3-fire-core-2026-10-15/README.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-3-fire-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-3-fire-core-2026-10-15/audit/fire.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-3-fire-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-3-fire-core-2026-10-15/audit/metal.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-15-batch-3-fire-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-4-earth-core-2026-10-16/README.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-4-earth-core-2026-10-16/audit/earth.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-4-earth-core-2026-10-16/audit/fire.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-4-earth-core-2026-10-16/audit/metal.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-4-earth-core-2026-10-16/audit/water.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-4-earth-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-5-water-core-2026-10-16/README.md` | 7 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-5-water-core-2026-10-16/audit/earth.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-5-water-core-2026-10-16/audit/fire.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core` | deleted, last held by 49a6937 |
| `ComparativeAnalysis/Evaluations/batch-5-water-core-2026-10-16/audit/wood.md` | 3 | `ComparativeAnalysis/Handoffs/2026-10-16-batch-5-water-core` | deleted, last held by 49a6937 |
| `Reading/Database/Prompts/fields/ELEMENT_GOD/ELEMENT_GOD.edge.md` | 30 | `ComparativeAnalysis/Handoffs/2026-10-15-the-edge-metal-core` | deleted, last held by 49a6937 |
| `Memory/handoffs/2026-10-17-day-master-diagnosis/00_CATCH_UP.md` | 11 | `ComparativeAnalysis/Handoffs/2026-10-16-the-edge-all-cores` | deleted, last held by 49a6937 |

`ComparativeAnalysis/Prompts/out/handoff/` holds 12 more such lines in 7 files, inside the model outputs of the September rounds. They are quoted text in outputs and are not listed one by one.

## Task 2, the cleanup

Not done yet when this version was written. This file is updated when it is.

