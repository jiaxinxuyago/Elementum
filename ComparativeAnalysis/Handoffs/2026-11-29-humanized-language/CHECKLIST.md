# The humanized-language pass · checklist

> **From:** the Day Master session (session_01RJRm3y3yvdzEnvZoX5yTx7), coordinator of the content round (owner C1 A).
> **For:** every session that owns reading content: Day Master, Domains (with the Blueprint and the seat readings), Life Chapters, Stars, Your Almanac.
> **Ruled by the owner, 2026-11-29:**
> - "the example lines do not read humanized to me, make sure we need to do a humanized language check pass on the reading content using The pattern and MBTI language as the benchmark."
> - **H1 A:** all reading content in every section. Each section's session rewrites its own text and shows the owner a sample before its batch ships.
> - **H2 A:** each line keeps its meaning and its one best image; the sentence is rewritten around what the reader does.
> - **Order:** "let's make sure all the reading content for all sections are written, ruled, and generated for all the archetypes before we proceed to language polishing." Start this pass only when your section has no open content ruling.
> **Benchmark sources:** `Operations/Business/research/BIZ_07_competitive_research/2026-11-05_onboarding_reveal_research.md` and `2026-11-05_identity_benchmarks.md` (The Pattern, 16Personalities).

## 1 · What the benchmarks do

| The Pattern and 16Personalities | What it means for a line |
|---|---|
| Describe what the reader does, in an everyday situation | The subject of the sentence is "you", and the verb is something a person does |
| Full sentences a friend would say | No clipped sayings, no colon fragments, no sentence without a verb |
| No system terms, or each one explained where it appears | A reader who has seen nothing else in the app understands the line |
| A strength with its cost, and the inside against the outside | "People see X. Inside, you Y." "You earn A, and you pay for it in B." |
| One picture at most, and it is tied to behaviour | The image is followed by what the reader does because of it |

## 2 · The seven tests

Read the line aloud as if to a friend across a table. It passes when all seven hold.

1. **Who acts.** The reader is the subject of most sentences. A line whose subject is "the wall", "the open house", "generosity" or "the era" fails.
2. **Could a friend say it.** No sentence you would only ever write. "Run heavy, the open house drains" fails. "When you take on too much, your generosity wears you out" passes.
3. **Whole sentences.** No fragment, no "X: Y, Z." headline form, no two-word command standing alone ("Live against it.").
4. **No decoding.** At most one image in a paragraph. The sentence after it says what it means in the reader's life. Two images in a row fail.
5. **No unexplained system word.** Gate, seat, the Twin, the Steward, structure, bond, guest, pillar, branch, root: either the line explains the word in passing, or the word goes. Element names and the five function names (Body, Mind, Expression, Action, Order) are fine.
6. **A moment the reader can check.** Each paragraph has at least one thing the reader could notice this week: a decision, a conversation, a habit.
7. **Still true.** The rewrite says what the old line said. It adds no new claim and drops no real one. It does not turn into a forecast.

## 3 · Before and after (live lines, 2026-11-29)

| Where | Before | After |
|---|---|---|
| Domains, Wealth | Run heavy, the open house drains: every guest a venture, every venture a guest. Close the doors one night a week. | When you take on too much, your generosity wears you out, because every visitor turns into a project. Keep one evening a week with no guests and no plans. |
| Domains, Wealth | Generosity from a defended base reads as blessing. From an open vault it reads as weather. | When you give from what you can spare, people feel cared for. When you give without a limit, they start to expect it. |
| Life Chapters | The Twin stands at your Month Gate, in plain view: at work you are seen as the one who carries their own weight. | At work, people see you as someone who carries their own weight. |
| Your Almanac, day | No bond at your gates is strong enough to lead this time. The energy above sets the tone of what you meet, at the pace it chooses. | Nothing in your chart pulls strongly on today. The day's Fire sets the tone, so take things at its pace. |
| Seat readings | Your mind is a private laboratory: it absorbs sideways, incubates in silence, and produces conclusions that look sudden to everyone who missed the years underneath. | You think things through privately and for a long time. When you share a conclusion it looks sudden to other people, because they did not see the years behind it. |
| Day Master | The world arrives before the judgement does. | You take in what is happening before you judge it. |

What the "after" lines have in common: "you" does something, each sentence could be said aloud, the picture (if kept) is one, and the last sentence is a thing the reader can try or notice.

## 4 · What does not change

- **The voice laws (REA_16) hold:** no em dash, no semicolon, no italic, no hedges, no "you can", no fate or courtroom words, "room" rationed. The voice audit must pass.
- **Absolutes (never, always, nothing, nobody) are shorthand, not law** (owner 2026-11-29, in the Domains session: "Absolutes are checklist shorthand, not law."). Prefer a line without one in new writing; an older line is not rewritten for this alone, and no audit ban is added.
- **Locked lines stay:** the archetype names, the mottos, the inscriptions, the locked claims, the relation labels, the star names. If a locked line fails a test, list it for the owner; do not rewrite it.
- **Field shapes and budgets stay:** word bands, sentence counts, slots in braces.
- **Engine and layout are out of scope.** Words only.
- **Names of things in the app stay** where they are the label of a screen or a chip (Life Chapters, Your Almanac, the Blueprint, a guest's name). Test 5 is about system words inside sentences.

## 5 · How to run it in your section

1. **Find the candidates.** Sort your shown fields into three piles: passes, fails, locked. These patterns catch most failures (run them over your station files or content modules):
   - a colon inside a sentence: `\w: [a-z]`
   - a sentence of four words or fewer: `(^|[.!?] )(\w+ ){0,3}\w+[.!?]`
   - an opener with no subject: `^(Run|Kept|Left|Held|Late|Early|Under|With) \w+,`
   - "reads as", "is the", "becomes the" with a noun subject that is not "you"
   - the system words in test 5
   They are a net, not a verdict. Read what they catch, and read a sample of what they miss. Known misreads (Your Almanac, 2026-11-29): a sentence that opens on a time phrase before "you" ("Week by week you…"), and imperatives ("Finish one thing…"), both of which pass on reading. Also (Domains, 2026-11-29): "is the" with the reader in the sentence, and plain senses of system words such as a board seat, a tree's roots and family bonds.
2. **Count.** Report how many shown lines you have and how many fail, per field.
3. **Sample first (owner's rule: test, then batch).** Rewrite about 20 lines spread across your fields and archetypes. Show the owner one phone page: before and after, codes, recommended option first.
4. **Batch after the owner rules the sample.** Through the station, old text to `__ore` with a `$provenance` row, then the usual pipeline (twins, export check, voice audit, `npm run check`, build, coverage).
5. **Report to the coordinator** when the sample goes to the owner and when the batch lands: counts, commits, what waited. Tracker: `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md`.

## 6 · Known traps

- **The shared frame.** Rewriting many cells on one sentence frame trips the swap-gram law (no four-word run shared across stems in the fields that carry it). It happened on the 30 band paragraphs on 2026-11-29. Vary the frame per archetype from the start.
- **Plain is not flat.** Do not swap one stock phrase for another ("you tend to", "you often find"). Hedges are banned anyway.
- **Do not explain the system to pass test 5.** If a line needs "the Twin at your Month Gate" explained, the reader probably does not need the term in that line at all.
- **Short fields.** Chips, labels and headlines of six words or fewer are judged on tests 2, 5 and 7 only.
- **Chapter names (added 2026-11-29, raised by Stars).** Early, Rising, Home and Late Chapter are not on the test-5 list, because the owner ruled DOM-P1 A on 2026-11-14: Domains' lived beats open on the chapter ("In your Late Chapter your accounts have settled…"). So a chapter name passes as a time phrase when the reader is the subject. It fails test 1 when the chapter is the subject ("Your Rising Chapter carries…"). Stars has put a stricter rule for its own texts to the owner (STAR-HS1); if the owner rules that for Stars, it applies to Stars, and this entry changes only if the owner says it is for every section.
- **Decoding pages (added 2026-11-29, raised by Domains).** Some pages exist to explain the system: the Energy Blueprint, the birth chart, the run tests on "How am I running?". There, a system word passes test 5 when the same sentence explains it. Every other test applies as written. The trap above still holds everywhere else.
