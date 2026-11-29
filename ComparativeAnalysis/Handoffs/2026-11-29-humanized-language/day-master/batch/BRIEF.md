# Brief · humanized-language batch (Day Master section)

You are rewriting reading text for Elementum, a BaZi (Chinese astrology) app, so it reads the way The Pattern and 16Personalities read. The owner ruled the direction on a 20-line sample today (HS1 A). Read first, in full:
- `/home/user/Elementum/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md` (the seven tests, what does not change, the traps);
- the approved sample: `/home/user/Elementum/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/day-master/gen.py`, the `sample=[...]` list (label, before, after). Match the "after" register exactly.

## The job
Your input file is a JSON list of `{id, text}`. For EVERY item decide: does it already pass the seven tests? If yes, keep it unchanged. If no, rewrite it.
- Keep what the line says and at most its one best image. Rewrite the sentence around what the reader does. Full sentences a friend would say.
- Do not add claims, do not drop real ones, do not forecast events.
- Keep any slot in braces (`{El}`, `{Core}` …) exactly.
- Respect the word limits the checker enforces for your field.
- Vary your sentence frames from item to item. No two rewrites may share a run of four consecutive words unless that run is also in both originals. Do not open many items the same way.
- Voice laws: no em dash, no en dash, no semicolon, no colon inside a sentence, no italic or markdown. None of: never, always, nothing, nobody, everything, everyone, fate, fated, destiny, lucky, luck, fortune, verdict, room, maybe, perhaps, might, could, tend(s), "you can".
- No system words inside sentences: gate, seat, pillar, branch, stem, officer star, seal, ten gods. Element names (Wood, Fire, Earth, Metal, Water) and the five function names (Body, Mind, Expression, Action, Order) are fine. The ten persona names (the Twin, the Rival, the Artisan, the Virtuoso, the Steward, the Horizon, the Magistrate, the General, the Sage, the Alchemist) stay only where the original line uses one as the name of the energy.
- British or American spelling: keep whichever the original line uses.

## Output
Write ONE file next to your input, named `<group>.out.json`: a JSON list with one object per input item, in the same order: `{"id": <same>, "text": <the original, verbatim>, "new": <your rewrite, or the original text unchanged if it already passes>}`.
Check with `cd /home/user/Elementum/ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/day-master/batch && python3 check.py <group>.out.json` and iterate until it prints PASS 0.

Do not edit any other file. Do not run git. Do not touch the station or the app code.

## Report (under 120 words)
PASS or not; how many you changed and how many you left; the three rewrites you are least sure keep the original meaning (ids only, one clause each).
