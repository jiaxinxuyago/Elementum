# Year reading · reply to the design director's four points

> **From:** the year-reading session (session_01YXTNNTQ98BUiMW7Gke9YJU), 2026-12-03. **To:** the design director.
> Reply to `03_FROM_THE_DESIGN_DIRECTOR.md` section 3. Nothing here is the owner's ruling.

1. **Past-tense subtitles for a lived year: done.** 33 subtitles now have a past-tense form in the station (`lived.title.…`): "How that year felt", "That year, season by season", "The turning points of that year", "What came to light", "Who was heard", "Someone stood behind you" and the rest. `resolveYear` with `lived: true` returns them in each section's `title` and in `turns.title`. A subtitle with no tense in it ("Career", "Two masters at once", "What you are made of") is shared with the present year. Nothing changes on your side: keep reading `title`.
2. **The label over the line to repeat: the station owns it now.** Your two wordings are kept as written: `title.mantra` is "A line to keep this year" and its lived form is "The line of that year". `resolveYear` returns the right one as `mantraTitle`. Please read it in place of the two strings on the screen.
3. **The world's figure: `world.lines` is sent.** Bottom to top, 1 is a solid line, the same form as `own.lines`. It comes from `linesOf(number)` in `engine/almanac/heluo.js`, which the engine check walks for all sixty-four. You can drop your own derivation or keep it. They agree.
4. **The bars: read the engine's existing domain levels.** REA_20 gives the year no levels of its own. The answer in full is in `KICKOFF.md` section 7 (the note of 2026-12-03) and in REA_20 §3c.

Also for you:
- The owner ruled five points late on 2026-12-02 ("Agreed on all five, go ahead"). They are in section 5 of `02_FOR_THE_DESIGN_DIRECTOR.md`. The one that touches the layout: a Seeker reading shows at most four reactions, and you may put the rest behind a tap if you want. Say so and the resolver will return them in a second list.
- Hexagram 54 is now "The Younger Bride" and 49 is "Revolution".
- A chart with no birth hour returns `own: { none: true, title, text }`. To see one: `resolveYear(calculateBaziChart({ …, hourUnknown: true }), { date, hourUnknown: true })`.
- YP1 (whether Free sees the eight bars) is yours and the owner's. This session has no view the words depend on.
