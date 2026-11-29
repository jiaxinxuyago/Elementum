# Stars · the humanized-language rewrite (owner H1 A, H2 A; HS1, HS2, HS3, HP1 and T1–T24 all A, 2026-11-29)

You rewrite Stars reading texts that already exist and are live. The law for the content is unchanged: read `../2026-11-14-stars-batch/BRIEF.md` in full first (the pillar, the gates, tense, unit kinds, the guests table and the voice laws). This brief adds the humanized-language pass on top of it.

## What the owner asked

"The example lines do not read humanized to me … use The Pattern and MBTI language as the benchmark." Each text **keeps its meaning and its one best image**, and the sentence is **rebuilt around what the reader does** (H2). Read `/home/user/Elementum/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md` in full: the seven tests, the before and after table, the traps.

## The seven tests, as they apply to Stars

1. **Who acts.** You are the subject of most sentences. Not "Your Rising Chapter carries…", "your home knows…", "the ease makes you…", "This decade gives you…".
2. **Could a friend say it.** Read it aloud across a table. No sentence you would only ever write.
3. **Whole sentences.** No fragments, no colons.
4. **No decoding.** At most one image in a text, and the next sentence says what it means in the reader's life. Two images in a row fail ("a wall where they hoped for a gate").
5. **No system word inside a sentence (HS1, HS2):**
   - no chapter names ("Early, Rising, Home, Late Chapter"); say the ages and the part of life: "as a child", "in your first home", "through your twenties", "in these working years", "from your late teens", "from your mid-thirties", "at home", "from your late forties", "in your later years", "the people after you";
   - no "guest", "gate", "seat", "pillar", "branch", "stem", "bond" in the texts; the year texts open "That year";
   - the Empty Seat (kongwang) keeps its image at most once per text, with what it does right after (HS3).
6. **A moment the reader can check.** Each text has at least one thing the reader could notice this week: a decision, a conversation, a habit.
7. **Still true.** The rewrite says what the old text said. No new claim, nothing real dropped, no forecast.

Chip lines (six words or fewer) are judged on tests 2, 5 and 7 only.

## Calibration

`approved.json` holds the 24 lines the owner approved today. Match their plainness and weight. Never copy their sentences, and never reuse a five-word run from them for the same star.

## The traps

- **Plain is not flat.** Do not swap one stock phrase for another. Hedges stay banned.
- **Vary the frame.** Do not open every reading of a star the same way ("From your mid-thirties you…" five times). Vary the closes too. The gate caps any one closing opener across the whole corpus.
- **Do not explain the system.** If a text needs a term explained, it does not need the term.
- Every law of the first brief still holds: budgets, sentence counts, at most two commas a sentence, no advice, no fate or forecast words, gender-neutral, R14, R15 reserved words, the reader is the subject of the last sentence.

## Your task

Your worklist is `worklist-<you>.json`: each entry has `key`, `kind`, `page` and `before` (the live text). Write `out-<you>.json` as `{ "units": [ { "key", "kind", "page", "text" } ] }` in the same order, with the rewrite in `text` (drop `before`). Then run, from this folder:

    node gate.mjs approved.json kept.json out-<you>.json

and fix every failure until it prints PASS. `kept.json` holds the texts that stay; your rewrites must not share a five-word run with them or with `approved.json` for the same star. Edit no other file. Do not touch git. Reply with the final PASS line only.
