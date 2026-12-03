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

## The owner's reading-page direction of 2026-12-02, and what it does to the queued batches
Given to the Beta 1 design session and quoted in full in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` ("Owner's direction, 2026-12-02 (UX …)", "Owner's follow-up, 2026-12-02 (UX-R5 …)"). In short: the reading about the person comes first; nothing on a reading page explains the BaZi system or gives the reasoning; technical readings move to the Codex (general) or the Advisor layer (specific); Free reads a personal portrait of two paragraphs and a teaser.

It is later than the audit rulings of 2026-12-01 and changes how some of them are carried out:
- **Your Almanac:** the energy lines open by decoding ("{el} brings more Body, the energy you are made of …"). The v1 samples kept that ruled opener. The samples are being rewritten person first, with the decoding as a separate Advisor line (`almanac/samples-v1.json` keeps the first version).
- **Asked of the owner (UXC-1), not yet answered:** whether the same rule moves these queued rewrites into the Advisor or Codex layer instead of rewriting them for every reader: Life Chapters' "Underneath" lines (LC-2), the Day Master "in your chart" line (DM-1) and the reasons on "How am I running?" (DM-3).

## The owner's design direction of 2026-12-03, and the content queue
Given to the Beta 1 design session (`DESIGN_PASS_PLAN.md`, sections dated 2026-12-03). It reshapes pages the audit's rewrites were written for:
- **Energy pages (EP1 to EP5):** two tiles only (the energy, the function); the remedy and the diagnosis move to the function's page; the function page is being rebuilt as guided pages (FP1 open).
- **Day Master reading (DMR1 to DMR5):** the five energy readings leave it; six pages on three topics (what the Day Master is, how the reader runs, what to grow against release).
- **Almanac (AD4, AD5, YC4, LS):** a day is measured by Drive, Mood, Stamina, Intimacy, and Instinct vs Intellect; no long scroll; the year page consolidated.
- **UX-R1b A:** the three intro lines that explain the system (Life Chapters, Stars, Blueprint) leave the reading for a Codex door.
- **Content asks from that round** (the design session's list): a line per level for the fifteen function measures; a line per band for the five day measures; `energy_faces` for the stems (empty for 庚); a line for an energy to grow that the chart does not hold.

Effect on the audit batches: Stars, Domains and the seat readings, and most of Life Chapters, are unaffected in their words. The Day Master batch (DM-1, DM-5 in part) and the Almanac batch were written for slots that are moving. Put to the owner as SEQ-1.

## 2026-12-03: the owner closed the open questions
Recorded by the design session in `DESIGN_PASS_PLAN.md` ("Owner ruling, 2026-12-03: every remaining ruling is A, and two are dropped"). The owner's words: "Rulings are all As besides UXC-1 and SEQ-1, I don't think these are important since the audit is done". UXC-1 and SEQ-1 are dropped and are not raised again. The coordinator proceeds on its own judgement: the audit rulings stand as given (the decoding lines are still rewritten; where they show is the design pass's), and the batches run in the order the words are stable (Stars, Domains and seats, Life Chapters first; Day Master and the Almanac once their redesigned pages settle).
Content packages the owner ruled the same day, for the content side: CBR-3 A (50 latent edge leads), CBR-1 A function part (a line per level of each function measure, 75 revived and keyed by measure and level), CBR-2 A (the month's fuller line, 60 units), UX7 A (a Free portrait for a day and a month). Held: lines for the day, pair and domain measures, until a BaZi reader checks those rules (MMR-2 A).
