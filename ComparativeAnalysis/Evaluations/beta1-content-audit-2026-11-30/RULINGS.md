# Beta 1 content audit · owner rulings (2026-12-01)

The owner answered in chat: **"CS-ALL A, DM-ALL A, AD-ALL A"**. Every row on the three rulings pages takes its option A
(the recommended one). The pages, with each row's question, example and options, are in this folder:

| Code | Page | Rows ruled A |
|---|---|---|
| CS-ALL A | `rulings-chapters-stars.html` (https://claude.ai/artifact/VtB3t2vYf4oTEoGFZm2KZn) | P-1, P-2, P-3, P-4 · LC-1 to LC-6 · ST-1 to ST-7 · E-1 to E-5 |
| DM-ALL A | `rulings-day-master.html` (https://claude.ai/artifact/SLvbNVEEPbVsSfBNe4vgNe) | DM-1, DM-2, DM-3, DM-5, DM-6, DM-7, DM-8 · DM-4, DM-9, DM-10 |
| AD-ALL A | `rulings-almanac-domains.html` (https://claude.ai/artifact/VpE4ZXwc7G1U6npXXzikdX) | ALM-1 to ALM-8 · DOM-1 to DOM-6, R4-16 · OWN-1 to OWN-3 · DOM-7, ALM-9, ENG-R |

Each section's `REPORT.md` holds the full finding behind a row (LC-B*, STAR-A*, DM-*, ALM-B*, DOM-B*), its units and the
auditors' draft rewrites. Page codes map to report codes in order (LC-1…6 = LC-B5, B6, B8, B9, B10, B11; ST-1…7 = STAR-A2,
A3, A6, A8, A9, A10, A7's wording half; P-1 = LC-B3 + STAR-A1; P-2 = LC-B2 + LC-B4 + STAR-A5; P-3 = LC-B1 + STAR-A7's
age half; P-4 = LC-B7 + STAR-A4).

## How the rulings are carried out
1. **Code and engine rows** (E-1 to E-5, DM-4, DM-9, DM-10, DM-3's one source for the step, DM-1 step 1, P-3's hiding,
   ST-3 and ST-6 resolver halves, ALM-2, ALM-3, ALM-9, DOM-4, DOM-7): one batch, each with a test chart. DOM-7 goes to
   the dev site first (ruled so). ENG-R is a review that reports to the owner before any engine change.
2. **Writing rows:** the owner's standing method is test first, then batch. One sample page shows a few rewritten lines
   per ruling; the batch for a ruling runs after the owner has seen its sample. Station first, old text to `__ore`.
3. **Re-score:** each section is re-audited on rebuilt pages after its batch lands. Pass is mean B 3.5 with no MAJOR open.

## WM8 (owner, 2026-12-01, given to the design director and relayed)
"we do not say Catalysts/Friction to the user but Grow/Release, catalysts and frictions are nouns that we use to communicate". The reader sees the verbs Grow and Release (Keep when Balanced), never the nouns Catalyst or Friction (REA_02 §5c). Applied to the labels, pills and chips in the screens the same day. Still to come with the DM-1 batch: the "in your chart" line on the energy pages, which is built in `journeyData.js` and still says "catalyst" and "friction" in its sentences.
