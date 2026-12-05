# Housekeeping report, 2026-12-04

Written by the housekeeping session (session_01YXTNNQz6xY3gk9hcikgD9t) on the owner's instruction of 2026-12-04: move the handoffs out of `ComparativeAnalysis/`, delete the one-time handoffs that have no use left, then clean the other folders of files that are safe to remove. The app, the reading database and the key documents were not touched.

## Totals

| | Files | Size |
|---|---|---|
| Deleted, task 1 (handoffs) | 782 | 20.45 MB |
| Deleted, task 2 (cleanup) | 1 | 0 |
| Deleted, all | 783 | 20.45 MB |
| Moved to `Memory/handoffs/` | 49 | 0.44 MB |
| Kept in `ComparativeAnalysis/Handoffs/` for now | 200 | 9 MB |
| Kept in the cleanup scope after review | everything else | see task 2 |

Every deleted file is still in git history. To read one: `git show <hash>:<path>`. To bring a folder back: `git checkout <hash> -- <path>`. The hash in each row is a commit that holds the whole path as it was before deletion.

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

### Deleted

| Path | Files | Size | Last commit | Why |
|---|---|---|---|---|
| `ComparativeAnalysis/Reference/competitor-voice/owner-screenshots/.gitkeep` | 1 | 0 | 2f36c92 | Empty placeholder file. The folder holds ten screenshots, so the placeholder does nothing |

### Why so little was deleted

The rule for this task was strict: a file goes only if nothing reads or cites it, it is not the only record of a ruling or of measured results, its purpose has ended, and no tool needs it. I checked every folder in scope against that rule by script (citations, readers in code, byte-identical copies, generated pages and their builders, last commit dates). Outside the handoffs, almost every file failed at least one test, most often because a key document or a station file cites it as a record. The large savings that remain all need a decision the rule did not let me take. They are in the list for the owner below.

The clone this session started from held only 50 commits, so every file looked as if it was committed on 2026-12-03. I fetched history back to 2026-11-01 to apply the 14 day rule properly.

### What was checked and kept

| Path | Size | Why it stays |
|---|---|---|
| `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/` | 45 MB | Committed to in the last 14 days (2026-12-03). Off limits. Not examined. |
| `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/` | 27 MB | Committed to on 2026-11-29 (domains and life-chapters). Off limits. Its `almanac/` part was last changed on 2026-11-14 but sits in the same audit, so I left the whole folder. |
| `ComparativeAnalysis/Evaluations/content-completion-2026-11-29/`, `humanized-2026-11-29/` | 1.5 MB | Committed to in the last 14 days. Off limits. |
| `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/` | 5.9 MB | Rounds 2 to 4 are superseded by round 5, but four scripts read them: `Prompts/out/handoff/2026-10-17-r2-pairs/package.mjs`, `2026-10-17-r2-passages/package.mjs`, `2026-10-17-r3-minor/package.mjs`, `2026-10-17-r4-minor/package.mjs`. `RULINGS.md` is the record. Cited by PM documents. |
| `ComparativeAnalysis/Evaluations/batch-1` to `batch-5` (five folders) | 2.7 MB | The record of each batch: the audits, the owner's picks, the adoption files. Cited by REA documents and BIZ. No builder can remake them. |
| `ComparativeAnalysis/Evaluations/domains-audit-2026-10-17/` | 2.1 MB | Measured results. Cited by PM and by a brief in `Prompts/out`. |
| `ComparativeAnalysis/Evaluations/revelation-2026-11-05/` | 2.1 MB | `EVAL.md` is the rubric the Beta 1 plan scores against. `ladder.js` in the app and the station cite the folder. The HTML pages have builders, but the builders point at a scratch folder that no longer exists, and a Design Library brief cites `blade-revelation.html` as the source of the storyboard. |
| `ComparativeAnalysis/Evaluations/elementum-evaluation-2026-09-17/`, `elementum-review-pack/` | 1.1 MB | The reconciled evaluation and its cited snapshot. Cited by `Operations/README.md`, REA documents and BIZ. |
| `ComparativeAnalysis/Evaluations/handoff-geng-golden-2026-09-23/`, `handoff-geng-golden-2026-10-01/` | 0.5 MB | The owner's read results of the first rounds. Cited by REA documents and the prompt backlog. `Prompts/deck.mjs` writes into the second. |
| `ComparativeAnalysis/Evaluations/llm-ab-test-2026-09-21/`, `type-release-2026-11-14/`, the two loose files | 0.1 MB | Small records, each cited by a key document or a reference study. |
| `ComparativeAnalysis/Prompts/` tools, `runs/`, `data/`, `audit/`, `reference/` | 0.5 MB | The station's tools and their inputs. |
| `ComparativeAnalysis/Prompts/out/` | 37 MB, 1,559 files | The assembled prompts and the model outputs of every round. `compare.mjs` reads it, several `package.mjs` and `gate.mjs` scripts live in it, and hundreds of station files in `Reading/Database/templates/` name a path in it as `rewrite_station`. |
| `ComparativeAnalysis/Reference/` | 10.7 MB | The owner's competitor screenshots (10.5 MB) and two studies. Source material. |
| `archive/` | 0.6 MB | Kept for reference, as the owner asked for folders named archive. |
| `tools/` (root) | 16 KB | Two live tools, named by the Design Library pages and `Design/Source/manifest.md`. |
| `Marketing/` | 32 KB | Live content library, born 2026-10-23. |
| `Memory/` older notes (six files) | 57 KB | See the list for the owner. |
| `Design/Library/`, `Design/Assets/`, `Design/Source/`, `Design/Wireframes/` | 143 MB | No two files in these folders are byte-identical, and no file is a generated page that a script can remake without the app running. Nothing deleted. See the list below. |
| Repository root | | Only `.gitignore`. Nothing loose. |

### Design, outside Documents: what looks outdated (listed, not deleted)

| Path | Size | Note |
|---|---|---|
| `Design/Library/Elementum Design Handoff_JourneyCatalogue/` | 53 MB, 9 files | A design handoff from before November (last commit 2026-11-05 or earlier). One file, `p6-breakdown-boards.html`, is 33 MB. Still cited by DES_13, the Library pages, `Design/Source/manifest.md` and `tokens.css`. The biggest single saving in the repository if the owner rules it finished. |
| `Design/Library/Library_Screens/Reading_Journey.html` | 4.6 MB | Captures of the app dated 2026-07-28. The page itself says to re-run `tools/capture-reading-screens.mjs` after any UI change. The app has changed a great deal since. |
| `Design/Library/Library_Backgrounds.html`, `Library_Components.html`, `Library_Iconography.html`, `Library_Primitives.html` | 14.7 MB | Each has a second copy in `Elementum_App/public/Library/` and the two copies are no longer identical. One of each pair is stale. |
| `Design/Wireframes/` | 188 KB | The d13 wireframes. Cited by DES_13 and HANDOFF_PART1. Last commit 2026-11-05 or earlier. |
| `Design/Assets/Backgrounds/` | 4.4 MB, 24 files | Every file is byte-identical to a file in `Elementum_App/public`. Kept because Design is the source side and the app's copy is off limits. |
| `Design/Library/Design_Pass_2026-10/` | 22 MB | In use (last commit 2026-12-02). The `Ink_Painting_Artifacts/` pages are 1 to 2 MB each. Not outdated, listed for size only. |
| `Design/Library/obsolete-icons/` | 164 KB | Kept, as instructed. |

### Kept, for the owner to decide

1. **`ComparativeAnalysis/Prompts/out/` (37 MB).** The outputs of rounds that landed weeks ago. Deleting them breaks the `rewrite_station` paths in the station files and a handful of scripts. Decide whether the station should keep pointing at them.
2. **`Design/Library/Elementum Design Handoff_JourneyCatalogue/` (53 MB).** A handoff by name. If its work is in the app, it can go once DES_13 and the Library pages stop citing it.
3. **The recent evaluations (73 MB together):** `beta1-content-audit-2026-11-30/` and `section-audit-2026-10-21/`. Off limits today. Both hold many `pages.json` snapshots and generated review pages beside their builders. Worth one pass when the Beta 1 audit closes.
4. **`final-audit-2026-10-17/round-2` to `round-4` (3.8 MB).** Superseded by round 5. They stay only because four one-time `package.mjs` scripts read them. If those scripts are finished, both can go.
5. **The four handoff folders a tool reads** (`2026-10-17-domains`, `2026-12-02-year-reading`, `2026-11-29-humanized-language`, `2026-10-01-geng-golden-v07`). To move them, the data the tools read (`research/qiongtong-tiaohou.json`, `research/shensha-rules.json`, the year `batch/`) would better live in `Reading/Database/`, and the tools would be changed to match. `2026-10-17-domains` also holds eight rounds of review pages (most of its 4 MB) that could be deleted then.
6. **`ComparativeAnalysis/Prompts/handoff.mjs`** still writes new packages to `ComparativeAnalysis/Handoffs/`. Decide whether generated packages count as handoffs and should go to `Memory/handoffs/` too.
7. **The five September notes in `Memory/`** (`2026-09-11` to `2026-09-23`). By the folder's own rule the newest note is the live one and older notes are history. They are cited only by each other and by dispatch prompts of landed work. I kept them because the README says old notes are never rewritten, and I could not prove that no ruling lives only there.
8. **`ComparativeAnalysis/Reference/competitor-voice/owner-screenshots/` (10.5 MB).** Three of the screenshots are 3 MB each. They are the owner's own material.
9. **The older evaluation records** (batches 1 to 5, the domains audit, the September evaluation, about 9 MB). All are cited as records. They could move to an archive if the owner wants `Evaluations/` to hold only current work.
10. **The duplicated Design Library pages** in `Design/Library/` and `Elementum_App/public/Library/`. Decide which side is the source.
11. **A citation that was already broken:** `2026-10-22-capacitor-shell/STEPS.md` is cited by DES_15 and PM_02 but exists only on the branch `capacitor-shell`.

### Things worth knowing

- The zips were not all plain copies of their folders. Eleven of the fifteen were an earlier seal of the package, with a few files that differ from the folder. Both versions are in history at commit 49a6937.
- Some moved folders hold one-time builder scripts (`2026-10-19-life-chapters-content/round-1/build.mjs` and `round-2/build2.mjs`) written to run from the old place. They were not run or changed. If one is ever run again, check its paths first.
- `npm run check` and `npm run build` passed before the work, after task 1 and after task 2.

## Round 2, 2026-12-04 (evening): the owner's rulings on the kept items

The owner ruled every item of `PM_02` HK-11 A, and added two items from the code review (CR-1 i and j). What was done:

**Deleted in round 2: 131 files, 70.49 MB.** Every file is in git history. The hash is a commit that holds it.

| Path | Files | Size | Commit | Why |
|---|---|---|---|---|
| `Design/Library/Elementum Design Handoff_JourneyCatalogue` | 9 | 51.75 MB | 2f36c924 | HK-11 b, owner A: an old design handoff. Its work is in the app |
| `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/round-2` | 16 | 1.34 MB | 2f36c924 | HK-11 d, owner A: superseded by round 5 |
| `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/round-3` | 16 | 1.13 MB | 2f36c924 | HK-11 d, owner A: superseded by round 5 |
| `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/round-4` | 16 | 1.10 MB | 2f36c924 | HK-11 d, owner A: superseded by round 5 |
| `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-r2-pairs/package.mjs` | 1 | 4 KB | 2f36c924 | HK-11 d, owner A: a one-time packaging script that read a deleted round |
| `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-r2-passages/package.mjs` | 1 | 5 KB | 2f36c924 | HK-11 d, owner A: a one-time packaging script that read a deleted round |
| `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-r3-minor/package.mjs` | 1 | 3 KB | 2f36c924 | HK-11 d, owner A: a one-time packaging script that read a deleted round |
| `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-r4-minor/package.mjs` | 1 | 4 KB | 2f36c924 | HK-11 d, owner A: a one-time packaging script that read a deleted round |
| `ComparativeAnalysis/Handoffs/2026-10-01-geng-golden-v07` | 31 | 0.31 MB | 2f36c924 | HK-11 e, owner A: a generated package whose round landed. Its benchmark folder, which deck.mjs reads, moved to Evaluations/handoff-geng-golden-2026-10-01/benchmark |
| `Design/Library/Library_Screens/Reading_Journey.html` | 1 | 4.49 MB | 2f36c924 | HK-11 k, owner A: captures of the app from 2026-07-28. tools/capture-reading-screens.mjs can remake the page |
| `Elementum_App/export-screens-html.mjs` | 1 | 12 KB | 2f36c924 | CR-1 i, owner 2026-12-04: reads a stylesheet that no longer exists and throws. Superseded by tools/capture-reading-screens.mjs |
| `Elementum_App/tools/batchGenerate.js` | 1 | 74 KB | 2f36c924 | CR-1 i, owner 2026-12-04: the legacy batch generator. Imports a package that is not installed. Cited only by the retired manual |
| `Elementum_App/public/Library/Library_Screens/Reading_Journey.html` | 1 | 4.49 MB | 2f36c924 | HK-11 k, owner A: the dev mirror of the July captures |
| `Elementum_App/public/backgrounds/ (bg-energymap-04-split-horizon.png, bg-friends-01-coming-soon.png, bg-friends-02-pair-axis.png, bg-guidance-01-hub-quiet.png, bg-onboarding-02-edge-band.png, bg-onboarding-03-bottom-anchor.png, bg-profile-01-quiet-data.png, bg-reading-02-chapter-mark.png, bg-reading-detail-01-immersive.png, bg-reading-detail-02-quiet-flow.png, bg-today-02-paper-rest.png)` | 11 | 1.10 MB | 2f36c924 | CR-1 j, owner 2026-12-04: shipped to readers and read by nothing |
| `Elementum_App/public/concept-arts/library/ (t_earth_3_p.png, t_earth_4_p.png, t_earth_5_p.png, t_fire_3_p.png, t_fire_4_p.png, t_fire_5_p.png, t_metal_3_p.png, t_metal_4_p.png, t_metal_5_p.png, t_water_3_p.png, t_water_4_p.png, t_water_5_p.png, t_wood_3_p.png, t_wood_4_p.png, t_wood_5_p.png)` | 15 | 2.30 MB | 2f36c924 | CR-1 j, owner 2026-12-04: shipped to readers and read by nothing |
| `Elementum_App/public/concept-arts/pairs/ (fan_geng_earth.png, fan_geng_fire.png, fan_geng_metal.png, fan_geng_water.png, fan_geng_wood.png)` | 5 | 1.24 MB | 20a3dfed | CR-1 j, owner 2026-12-04: shipped to readers and read by nothing |
| `Elementum_App/public/concept-arts/sections/ (guide_codex.png, guide_consultant.png, guide_selfreport.png)` | 3 | 0.71 MB | 4216469e | CR-1 j, owner 2026-12-04: shipped to readers and read by nothing |
| `Elementum_App/public/concept-arts/atmospheric/ (atmospheric-5-layer.png)` | 1 | 0.44 MB | 2f36c924 | CR-1 j, owner 2026-12-04: shipped to readers and read by nothing |

### What else changed

- **HK-11 h.** The three largest competitor screenshots were compressed in place, same size in pixels: 8.65 MB to 1.26 MB.
- **HK-11 e, one folder of four.** `2026-10-01-geng-golden-v07`: its `benchmark/` moved to `ComparativeAnalysis/Evaluations/handoff-geng-golden-2026-10-01/benchmark/`, `Prompts/deck.mjs` reads it there, the rest of the package is deleted.
- **HK-11 j, done the other way round.** The ruling was to make `Design/Library/` the source and delete the copies in `Elementum_App/public/Library/`. On inspection the copies in `public/Library/` are the newer ones: the Beta 1 design pass edited them on 2026-12-03, `DES_04` names one of them as the live library page, and the dev link serves them. So the four pages in `Design/Library/` were brought level with them (the canon is current again), and the mirror was NOT deleted. See the open items.
- **HK-11 l.** Citations of the nine moved folders point to `Memory/handoffs/` in 31 files.
- **HK-11 n.** The two citations of `2026-10-22-capacitor-shell/STEPS.md` now say the file is on the branch `capacitor-shell`.
- **HK-11 b.** `DES_13`, `Design/Source/manifest.md` and two code comments no longer point at the deleted design handoff. The Library pages still name it in their history notes.
- **CR-1 i.** `capture-replicas.mjs` no longer captures the ten retired routes.

### Not done, and why

| Item | State |
|---|---|
| HK-11 a, f, i | Ruled A, which was to keep or leave. Nothing to do. |
| HK-11 c | Ruled A: wait until the Beta 1 audit closes. |
| HK-11 e, three folders | `2026-10-17-domains`, `2026-12-02-year-reading` and `2026-11-29-humanized-language` were not moved. All three were committed to between 29 November and 3 December by the sessions that own them, a Domains batch landed on main today, the Beta 1 audit's scripts read two of them, and 72 station files name paths in the first. Moving them under running sessions would break their next commit. They go with item c, when the audit closes. |
| HK-11 g | Done. Every claim in the five September notes was searched in the key documents, the newest note, the handoffs, the evaluations and the code. Two notes (2026-09-21, 2026-09-23) held nothing that lives only there. Three held a few lines found nowhere else: three working rules, the sampling-test backlog and echo measurements of 2026-09-16, and two chart counts. Those lines are carried into `Memory/2026-12-04_housekeeping-qa-and-code-review.md` §3 and §4, and the five notes (57 KB) are deleted. They are in git history at `2f36c924`. |
| HK-11 j | The mirror in `Elementum_App/public/Library/` stays until the owner confirms. Deleting it removes the library pages from the dev link. |
| HK-11 m | The design pass session moves its three folders. |

## Round 3, 2026-12-05

- `ComparativeAnalysis/Handoffs/2026-10-01-geng-golden-v07/` (44 files, 568 KB) came back in `c3e5b7d6`, a broad commit of the data var map session. It was byte for byte what HK-11 e removed in `f991cde8`, and nothing reads it (the benchmark lives in `ComparativeAnalysis/Evaluations/handoff-geng-golden-2026-10-01/benchmark`). Removed again. A session that commits with `git add -A` from an older working tree can bring it back once more.

