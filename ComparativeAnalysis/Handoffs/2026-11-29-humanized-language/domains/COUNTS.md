# Humanized-language pass · Domains, the Energy Blueprint, the seat readings · steps 1 and 2 (2026-11-29)

Run: `node ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/domains/scan.mjs [--json out.json]`, over the station files.
The flags are the checklist's net (§5.1) plus test 5's system words and a test-1 check (the reader is the subject of at
most half the sentences). They are candidates, not verdicts. A sample of each pile was read by hand; the net matched.
Nothing readers see has changed.

| Surface | Shown lines | Pass | Flagged | Locked |
|---|---|---|---|---|
| Domains (seat beats, decade lines, pairing lines, section templates) | 803 | 772 | 31 (4%) | 0 |
| Seat readings, element pages (`positions.js`) | 790 | 89 | 561 | 140 (the 70 seat names, the 70 deflines) |
| Energy Blueprint and By-year lines | 429 | 284 | 145 | 0 |
| **Total** | **2,022** | **1,145** | **737** | **140** |

## Where the failures are

- **Seat readings: almost every short field fails.**
  - Fields that fail in full: `turn_catalyst` and `turn_friction` 70 of 70 each, the "Run heavy, the X …:" headline form; `shadow_line`, `health_line` and `relations` 70 of 70 each, with colon fragments and noun subjects; `domain_readings` 160 of 160.
  - Fields that mostly pass: `teaser` 45 of 70 fail, `reading` 6 of 70 fail (rewritten to the newer voice in earlier rounds).
- **Domains: 31 flagged.**
  - Most are a system word in a seat beat ("gate").
  - A few have a noun subject in How you are.
  - The seat beats were written under the R10–R16 rulings, which already ask for the reader as the subject.
- **Energy Blueprint: 145 flagged.**
  - Test 1: 69 season readings open on the season ("The Metal season peaks in the middle of autumn …").
  - Test 5: the structure rule lines (9), the season-need lines (30), the fused pairing lines (9), the structure lines (14) and the missing lines (11) name seats, stems, branches and gates.

## Question for the coordinator (test 5 and the Blueprint)

The Blueprint is the decoding page by the owner's design: "why the rest of your reading comes out the way it does", with its rule line labelled "why · the revealed-stem rule". Its lines name a seat, a stem or a gate on purpose, and most explain the word in passing ("held midway down your strongest seat").

Proposal: on the Blueprint, test 5 passes a system word that the same sentence explains, and fails only an unexplained one. Every other test applies as written.

## Next (owner's order: content first)

Step 3, a sample of about 20 rewrites on one phone page, comes after the open content rulings DOM-P2 and DOM-FW2 land (https://claude.ai/artifact/5kAWzAfDZrZhGhMmwNQJta). The seven DOM-FW2 "luck" lines sit in `turn_catalyst` and `teaser`, which this pass rewrites in full, so they will be read again in the batch.

## Since then (2026-11-29)

- **Step 3 done:** DOM-P2 and DOM-FW2 were ruled A and landed (5c96e97). The sample page went to the coordinator as DOM-H1–H6 and DOM-L1–L19: https://claude.ai/artifact/MwfijzHzjXUTDqHypTuU55. In version 2, line L14 no longer says "luck".
- **The batch is prepared and waits on the owner's ruling:** `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/`, commit 13572a2 and after.
  - Worklists: 624 lines on 12 worklists.
  - The batch gate.
  - The writers' brief.
  - `land.mjs`.
- **H6 re-read: 16 of the 103 lines truly fail.** They are in `h6.json`, and the landing script lands them with the batch.
  - **Domains (13 lines).**
    - 10 use "structure" (and 1 uses "gates") as a system word in an everyday sentence.
    - 2 Love ahead beats do not have the reader as subject.
  - **Blueprint (2 lines).** The Magistrate's missing lines use "structure" in its everyday sense on the page where it names the chart's structure.
  - **The Blueprint bond line `bond.clash.year_month`.** It brings the bond family back under the R16 cap of five ", and you" closes.
  - **The other 87 pass.**
    - "Bond" and "guest" mean a relationship and a visitor.
    - The Blueprint's labels decode its chart words (for example "first need · 壬, the Rival · inside a branch, not on show").
    - One line is not shown anywhere.
  - **Gate check:** with the 16 drafts, the whole Domains and Blueprint corpus passes the rulings gate (1,030 units, nothing outstanding).
- **Count correction.** The scan counted 14 depth units that no screen reads: `GOD … · chapter_decade.*` ×7 and `GOD … · year_line.*` ×7. The Blueprint's real shown count is 415, not 429.

## After the batch landed (2026-11-29, Domains open item 11)

The net now judges three shapes the way a reader would:
- An imperative counts as the reader acting ("Take charge of one difficult job this quarter.").
- "Is the" flags only a sentence with no "you" in it.
- Plain senses of system words pass:
  - a board or committee seat;
  - a tree's roots in a season reading;
  - "bond" and "guest" outside the Blueprint.
- On the Blueprint, test 5 passes under the decoding-page rule.

**Result on the landed text:**

| Surface | Shown | Flagged |
|---|---|---|
| Domains | 803 | 0 |
| Seat readings | 790 | 4 |
| Blueprint | 415 | 0 |

- The 4 seat-reading flags pass on reading: a four-word imperative, an H6 reading that already passed, and two "is the" clauses in sentences about the reader.
- The Blueprint count is 415 now that the 14 unshown depth units are retired.
- **Check that the net still works:** run on the 624 old lines the batch replaced, it flags 570.
