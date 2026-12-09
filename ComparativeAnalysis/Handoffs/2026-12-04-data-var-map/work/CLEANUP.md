# One cleanup at the end (owner Q42): minor notes saved from the checks

- B30: with the sync base missing, the tools blame a JSON-side retired-word row on the owner. A capital-letter slip in one message (work/22check/CHECK.md, third check).
- Round 4: a `members_beside_axis` fault at the content tool and at lockBase.mjs is named under a raw trace (work/26check/CHECK.md, re-check).
- Round 2 re-check: a person who deletes a lock base and writes a new one by hand can turn an edited word green (deliberate act, noted only).
- `build-reading-content.mjs` prints "1 units" (work/20check/CHECK.md).
- A stray scratch file `/ids.txt` at the container root, and two scratch dist copies in the scratchpad `r3c/` (a safety check refuses their deletion).
- G1: `Elementum_App/workers/llm/index.js:65`, the Mentor's system prompt types the ten archetype names and says "The Ember" for 丁. The station (STEM.archetype_name) and every screen say "The Candle". A word differs, so the owner picks. The names there are a typed copy the map never listed.
- G1: `Elementum_App/tools/qa-words-same.mjs` `sizes`: the guard looks only for a chunk named reading-content in the start-up load. With L0's first chunk rule the content file joined the `content` chunk, the whole of it loaded at start (3,147.79 KB against 802.71 KB) and the guard stayed green. It should also fail when a `content-` chunk is in the start-up load, or when the start-up load passes a size.
- G1: `Elementum_App/src/content/readingContentLoader.js:20` and `readingContentEager.js:10 to 11`: the headers still say "Nothing imports this module yet". Not edited here because the other G batches read the same files.
