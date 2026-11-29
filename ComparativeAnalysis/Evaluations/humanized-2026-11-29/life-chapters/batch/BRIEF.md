# Life Chapters · the humanized-language batch: the writers' brief

On 2026-11-29 the owner ruled the language sample S1 A, S2 A and S3 A, after F A, N1 A and POL A. Your job is to rewrite every unit in your worklist on the sample's model.

## Read first

1. `../../../../Handoffs/2026-11-29-humanized-language/CHECKLIST.md`: the seven tests, the benchmarks and the traps. All of it holds.
2. `../sample.json`: the 21 lines the owner approved, each as `[where, before, after]`. They are your model. The elements are filled in there; in your units keep `{el}`, `{g}` and `{e}`.
3. `/home/user/Elementum/ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/polish/BRIEF.md`: the earlier polish rules. These still hold:
   - M2 and AM1–AM4;
   - M4, M5, M7 and M9;
   - the A3 tic list.
4. `/home/user/Elementum/Reading/Database/Prompts/07_REFERENCE_BENCHMARKS.md`: The Pattern, the north star.

## What the owner ruled

- **F A:** keep the energy as the first thing each line names, and rewrite the sentence around what the reader does.
  - Old: "Your Rising Chapter carries {el}, the energy of Order, and your chart takes to it."
  - New: "Since your late teens you have lived with {el}, the energy of Order, and you do your best work inside its clear lines."
  - The chart can still appear ("though your chart does better without it"), but the reader is the one doing things.
- **N1 A:** the year and landing lines (shared with Your Almanac's Year page) are written on a "You …" spine.
  - They name what the reader meets, never how it ends.
  - Every hard landing gets a carry.
  - No ", and you" and no "you feel" in these lines (AM4).
- **POL A:**
  - "but" only where there is a real turn;
  - each function has its own family of carries, and no possession tails ("within reach", "stay open to you", "yours to call on"). The carry families:
    - Mind release: something done with the hands.
    - Expression release: listening and quiet.
    - Action release: saying no, fewer things.
    - Order release: your own pace, time that is yours.
    - Body release: yielding, time apart.
- **S3 A:** no fixed opening. The gate checks three things:
  - the first sentence has "you" in it;
  - lines that named the energy before name `{el}` in their first sentence;
  - no line opens on an old frame. The old frames are "Your … Chapter carries/carried", "This decade brings", "These years brought", "{el} brings" and "Under it runs/ran".
- **Kept:** P1 A keeps the age frames ("Since your late teens", "From your mid-thirties", "From your late forties") in the chapter lines.

## What must not change

- **Meaning.** Each line keeps its meaning and its one best image (H2 A). No new claim, no lost claim, no forecast.
- **Shape.** The same word band and sentence count per kind:

  | Kind | Words | Sentences |
  |---|---|---|
  | chapter | 30–60 | 2–3 |
  | domain | 14–34 | 1 |
  | manual | 14–36 | 1–2 |
  | decade | 14–38 | 1–2 |
  | decade now | 30–60 | 2–3 |
  | year | 20–42 | exactly 2 |
  | landing | 12–30 | 1, with "this year" |
  | ground | 12–26 | 1 |

- **Tense:** lived lines in the past, now in the present (chapter now lines keep "Since your …"), coming lines in the future (chapter coming lines keep "From your …").
- **Openings by kind:**
  - Domain lines keep their chip opening ("In Career,", "At home,", "With friends,", "In your thinking,").
  - Year lines stay two sentences, and the first names the function ("… Order for a whole year …" or "the energy of Order").
  - A ground line names both energies, `{g}` and `{e}`, and keeps its relation word: feeds, draws off, holds down or pushes back.
- **Voice laws:**
  - no em dash, colon or semicolon, no italic;
  - at most two commas a sentence;
  - no absolutes (never, always, nothing, nobody), no hedges, no "you can";
  - no fate words, no digits;
  - gender-neutral;
  - the reader is the subject of the last sentence.

## The traps

- **Frames.** Units of one function may not share a five-word run, except the age frames and the energy names. Do not open thirty lines on "Since your late teens you have lived with {el}, the energy of". Vary the frame:
  - "you live with {el}";
  - "{el} comes into your life";
  - "you meet {el}";
  - "your days run on {el}";
  - and others of your own.
- **Plain is not flat.** Do not swap one stock phrase for another.

## Hand back

1. Write `out-<group>.json` as `{ "units": [ { key, kind, text } ] }`, covering every key of your worklist and nothing else.
2. In this folder, run `node gate.mjs base.json out-<group>.json` until it prints PASS. When a small set is run alone, the per-file ", and you" budget line can still fail; then make sure it stays within a quarter of each kind.
3. Do not edit `gate.mjs`, `base.json`, `sample.json` or another writer's file.
4. Do not run git.
5. Final message: the count, and any unit where you had to drop or soften something.
