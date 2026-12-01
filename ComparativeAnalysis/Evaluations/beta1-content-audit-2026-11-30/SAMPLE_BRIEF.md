# Sample-first writing · brief for a section writer (2026-12-01)

The owner ruled every MAJOR finding of the Beta 1 content audit with option A (`RULINGS.md` in this folder; the question,
example and options for each row are in the three `rulings-*.html` pages here, and the full finding with its units and the
auditors' drafts is in your section's `REPORT.md`). The owner's standing method is **test first, then batch**: before any
batch of rewrites lands, the owner sees a small sample for each ruling. You write that sample. You change no content.

## What to produce
`<your section folder>/samples.json`: a list, one entry per writing ruling in your section (your task names them):
`{code, rule (one plain sentence: the rule the rewrites follow), size (how many units the full batch is), samples: [{key, where (which screen and slot, in a reader's words), old, new}]}`
with **three samples per ruling** (five for a ruling of more than 100 units), chosen to show the hard cases, not the easy ones.

## How to write them
- Read your section's `AUDITOR_BRIEF.md` (the laws, budgets and rulings in force), `REPORT.md` (the finding and the drafts),
  `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md` (the seven tests) and `Reading/Documents/REA_16_The_Voice.md` §2c for the field.
- `old` is the live text, verbatim from the station at that key (read the station now; 145 small fixes landed on 2026-12-01).
- `new` obeys every law: no em dash, semicolon or colon, no italic, no hedges (may, might, perhaps, probably, likely, tends to,
  sometimes, often), no "you can", no fate words (fate, destiny, lucky, luck, fortune, verdict), the field's word budget, the
  field's ruled opener where one exists, {slots} kept. Plain B1 to B2 English a friend could say. The reader acts.
- Run each `new` through your section's gate where one exists (your `AUDITOR_BRIEF.md` or the section's humanized batch folder
  names it) and fix until it passes. Say which gate you ran.
- An auditor's draft is a starting point, not the answer; improve it.
- Where a ruling's rule needs a decision the owner has not made (a wording choice between two readings), write the sample to
  the more conservative reading and say so in a `note` on the entry.

## Limits
Write only `samples.json` (and scratch files in your folder). No station edits, no code edits, no commit. Final message: the
rulings covered, anything you could not sample and why, and the path.
