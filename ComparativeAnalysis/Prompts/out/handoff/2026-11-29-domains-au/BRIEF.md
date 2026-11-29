# The AU batch · writer's brief (owner AU-1 to AU-16 A, 2026-11-29)

You are one sealed writer. You get one worklist (`w-<you>.json` in this folder) and write one file (`out-<you>.json`) as `{ "units": [ { "key": "...", "text": "..." } ] }`, one unit for every line on your worklist, keys copied exactly. You touch nothing else, and you do not commit, push or run any landing script.

The owner ruled sixteen decisions from a sealed re-audit of Domains, the Energy Blueprint and the seat readings. The rulings and the auditors' findings are the reason each line is on your worklist. Each line carries:
- `now`: the live text (or, for a new key, `null` and the text it grows from in `base_now` or the note it replaces in `now`);
- `gate_problems`: what the gate says is wrong with it today;
- `findings`: what the auditors filed on it (MAJOR and MINOR, with their proposed fix). Use the fix when it is right; it is a proposal, not an order;
- family context (`where`, `how_you_are`, `character`, `pole`, `tense`, `path_source`).

Keep each line's meaning and its one best image. Add no claim the chart cannot know, and drop no real one. A line that already passes and has no problem or finding may come back unchanged.

## The laws for every line

- Second person, plain spoken English a friend would say (the humanized checklist: `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`). The reader is the subject.
- Periods and commas only, at most two commas in a sentence. No colon, semicolon or dash. No italic. British spelling (honour, favour, neighbour, centre, organise, travelling, judgement, cosy, programme).
- No hedge (may, might, perhaps, probably, likely, tends to, often, sometimes, usually), no "you can", no "should".
- No fate word (destiny, fate, luck, lucky, fortune, karma, cosmic, universe), no "room", no stock word (journey, navigate, landscape, unlock, realm, vibrant, foster).
- No system word inside a sentence: gate, seat, stem, branch, pillar, root, structure, palace, and no character name (the Twin, the Rival, …) except where your family's section allows it. Element names are fine. A chapter name (Early, Rising, Home, Late Chapter) is fine as a time phrase with the reader as subject, never as the subject.
- Gender-neutral (no he, she, his, her, husband, wife). Absolutes (never, always, nothing) are allowed but use them only when true.
- **AU-3:** no marriage, spouse, vows, wedding or in-laws; at the Day Gate "a partner", singular, with no count of partners and no ending; no "your partner" that asserts one exists; no children, grandchildren or heirs stated as the reader's fact. The Hour Gate's people are "the people after you": children, younger relatives or someone the reader trains. Vary how you say it and never print that list as a fixed phrase.
- **AU-4:** no death, estate, inheritance, will, heirs, grief or lifespan ("after you are gone", "your run ends early", "outlive"). The Late Chapter is what the reader does and makes.
- No medical or pain word (illness, diagnosis, cure, medicine, symptoms, pain, aches, stings).

## Your family

### Seat readings (`seat-<character>`): the second pass (AU-12)

The seat card for one character at each of its seven seats. Fields and budgets: teaser 10–30 words; reading 55–85 (3–4 sentences: the drive, its cause, its cost, the era and the people it arrives through); each domain paragraph 35–60; the people (relations) 30–55; when it runs low and when it runs high, 10–30 each; the shadow 10–30; health 10–30. The defline (in `defline`) is locked naming; do not repeat it.

- **One claim per field.** The teaser carries the card's headline claim. No other field repeats it, and no two fields share a five-word run. Each domain paragraph makes one claim about that domain.
- **Advice only in the turn lines.** The two turn lines are two plain sentences each: what the reader does when this side of them is held back (low) or takes over (high), then one thing to try. Every other field describes; none starts on an instruction or says "should". Health lines describe the body's habits in wellness words.
- **Teasers say what the reader does,** with any forecast turned into how the reader uses it, never the world as the subject ("Institutions will trust you early" fails).
- **The Rival and the Horizon stay apart.** The Rival's money moves through competition, peers and sharing, never windfalls or side doors; the Horizon's through range, side doors and windfalls.
- **Month seats are read by people of 18 to 34.** Speak to someone in the middle of work and study, never a finished career ("You built your working life" fails for an 18-year-old).
- **Year seats** read the family you grew up in, in the past tense where it is the past.
- Gate: `node Elementum_App/tools/qa-seat-gate.mjs --with ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/out-<you>.json --only` (run from the repo root) until it prints PASS.

### Domains beats (`beats-a` Year and Month seats, `beats-b` Day, `beats-c` Hour)

The seat beats on a Domains page (headline 3–12 words; recognition, "How you are", 30–65 words in 2–3 sentences; lived and lived_past 22–50 in 2; ahead 20–55 in 2) and the gap rows (14–32 words, 1 sentence, no loss claimed).
- **AU-2:** a lived or past beat says what those years built: a skill, a result, a habit formed, never the How you are habit again (`how_you_are` is on each line). It may share at most two content words with How you are.
- lived_past is in the simple past (no "since", "so far", "have been", "still"). A Late Chapter lived beat opens on the chapter ("In your Late Chapter …"). An ahead beat opens on its chapter and says what the reader does with it, no "will" for an event.
- **AU-9:** the Early Chapter beats vary their frame ("your first home", "an older relative" at most a few times in a domain).
- No advice, no imperative. The reader is the subject of the last sentence ("you" within its first four words, or after a short opening clause). Each character keeps its own words (the R15 table: `Elementum_App/tools/domains-gate/verbs.json`); a Day or Hour seat beat uses at least one of its own. A Love ahead beat states no shared home. No digits.
- Gate: `node Elementum_App/tools/qa-domains-gate.mjs --with ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/out-<you>.json --only` until it prints PASS.

### Decade lines (`decades-a`, `decades-b`)

One line per character × domain × pole (helping, heavy) × tense (lived, ahead): 18–45 words, 1–2 sentences.
- **AU-5:** every sentence has the reader as its subject ("you" within its first four words, or after a short opening clause, or after ", and"). "Learning comes easily …" and "Your work gains …" fail.
- A helping decade never reads as a burden; a heavy decade names its cost and what carries the reader through. Lived is in the past; ahead in the present or future without forecasting a named event. Never restate the period ("these years", "this decade"). No advice.
- Gate: the Domains gate, as above.

### The Blueprint: season needs and structure notes (`bp-needs-notes`)

- **Season needs (AU-6),** `GOD <character> · season_need.<shown|rooted|hidden>`: 14–32 words, 1 sentence, under a label that already names the character, its stem and where it sits ("first need · 壬, the Rival · inside a branch, not on show"). Say what the reader does with that support when it is on show (shown), held inside (rooted) or held deep (hidden). Never claim the season lacks the element (the birth month is sometimes that element's own), never use chart words (branch, stem), and never hand strength to a reader who is short of it.
- **Path notes (AU-7),** new keys `STRUCTURE <id> · status.formed.<cured|none>.<path>`: 12–36 words, 1–2 sentences, the formed note for one classical route, which `path_source` names in 子平真诠's words and `now` gives as today's shared note. Write it for that route only. The routes: seal (support carries a weak chart, or turns pressure into learning), peers (equals carry a weak chart's wealth, or share out what weighs), guarded (peers held off by officer or output), output (output checks pressure or carries wealth), officer (an officer uses the strength), drained (a strong chart spends its surplus support through output or wealth), shielded (a weak chart protected by the Alchemist), wealth (the strength has money to work on), general (a General held in check), branch (officers or output inside the branches), jinshui (金水伤官: the sharp voice wants the Magistrate's frame), shuimu (水木伤官: wealth and the Magistrate together). Drop "can" ("You lean on …").
- **State notes with findings:** fix what the findings name.
- Gate: the Domains gate, as above.

### The Blueprint: bonds (`bp-bonds`)

- **AU-13:** a bond between two gates that reaches the Day or Hour Gate gets two versions: `.lived` for a reader who has reached the later gate (simple past) and `.coming` for one who has not (open on that chapter, say what the reader does with it, no "will", no event, no partner or children stated as fact). `base_now` is today's single line: keep its meaning and its kind. Bind is a tie that holds both, clash a change that comes from tension, punish a friction that repeats, harm a quiet irritation, frame an alliance, self-punish a pattern the reader repeats on themselves. 12–30 words, 1 sentence.
- Existing lines with findings: fix what the findings name.
- Gate: the Domains gate, as above.

## Reply

Reply with three things: the gate's PASS line; the number of units you wrote; and any line where keeping the meaning and passing the gate pulled against each other (its key and one sentence).
