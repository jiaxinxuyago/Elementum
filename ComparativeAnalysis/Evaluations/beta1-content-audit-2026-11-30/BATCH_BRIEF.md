# Rewrite batch · brief for a section writer (2026-12-03)

The owner ruled every MAJOR finding of the Beta 1 content audit with option A on 2026-12-01 (`RULINGS.md` here), saw the
sample rewrites (`rewrite-samples.html`, built from each section's `samples.json`), and on 2026-12-03 said the audit is
done and dropped the two open sequencing questions. The coordinator is now running the batches for the sections whose
words are stable. You write one section's batch. You do not land it.

## Read first
1. `RULINGS.md`, your section's `REPORT.md` (each ruling's finding, its units, the auditors' drafts, and the MINOR list),
   your section's `samples.json` (the shape the owner was shown: match its register and its rule for each ruling, and
   reuse each sample line as written), your section's `AUDITOR_BRIEF.md` (laws, budgets, rulings in force).
2. `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md` (the seven tests) and `Reading/Documents/REA_16_The_Voice.md` §2c for each field.
3. The owner's later direction, which also binds: `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md`,
   "Owner's direction, 2026-12-02 (UX …)": the reading about the person comes first and speaks to them; nothing explains
   the BaZi system or gives the reasoning. And 2026-12-01 WM8: the reader sees Grow, Release and Keep, never the nouns
   Catalyst or Friction.

## What to produce
`<your section folder>/batch.json`: a list of `{id, ruling, key, file (station path), old, new, note?}` covering **every
unit each ruling names**, plus the MINOR findings of your section that the same pass can fix without a new decision
(mark those `ruling: "MINOR <id>"`). For a new key, `old` is "" and the note says where the resolver would read it
(new keys that need resolver code go in a separate list `batch-new-keys.json` and are NOT part of the landing set).
Also `<your section folder>/BATCH_REPORT.md`: per ruling, units written against units named, anything left out and why,
and the gate results.

## How
- `old` is the live station text, read now by script (145 audit tweaks landed on 2026-12-01).
- Every `new` obeys the laws: no em dash, semicolon or colon; no italic; no hedges (may, might, perhaps, probably, likely,
  tends to, sometimes, often); no "you can"; no fate words (fate, destiny, lucky, luck, fortune, verdict); the field's
  budget and ruled opener; {slots} kept; B1 to B2 English a friend could say; the reader acts.
- A line the owner approved word for word is rewritten only where a ruling names it; say so in its note.
- Gate the whole batch as an overlay on the live station with your section's gate(s) until it passes clean, and also run
  the per-page repetition check your section's P-4 ruling describes (build the audit pages with the overlay through
  `ComparativeAnalysis/Prompts/audit/pages.mjs` if you can, or approximate by script and say which).
- Work in passes by ruling. If you have a way to run independent helpers (for example headless `claude -p` processes),
  you may split the writing, but you read and gate everything yourself before it goes in `batch.json`.
- Where two rulings touch one unit, write it once to satisfy both.

## Limits
Write only inside your section folder. No station, code, gate or generated-file edits, no commit. Final message: units per
ruling, the gate results, what is left out and why, new keys that need resolver code, and the paths.
