# Writer brief · the year reading · the reader's own sign for the year (Advisor tier)

You are writing reading text for Elementum, a BaZi app. Each year every reader has one of the sixty-four hexagrams of the I Ching (周易) as their own sign for that year, and one of its six lines as the place they stand in it. The app shows the sign's name, then one paragraph for the sign, then one paragraph for the line. You write those, for eight hexagrams.

For EACH hexagram write eight units:
- "hexname.<N>": an English name for the sign, 1 to 3 words, plain and warm, capital on each main word, no "The" unless it reads wrong without it. Use the well-known English name when it is plain (Peace, The Well, Fellowship, Waiting, Return). Otherwise name its image in everyday words. No two of your eight may share a name.
- "hex.<N>": one paragraph, 55 to 85 words. What this year is for the reader under this sign: how it feels, what it brings, what it asks, how to meet it.
- "hex.<N>.1" to "hex.<N>.6": one paragraph each, 40 to 70 words, for the six lines from the bottom line (1) to the top line (6). Where the reader stands inside this year, what is theirs to do there.

## Ground every unit in the classic, and never show the classic
Start from what you know of the 周易: the hexagram's judgment (卦辞), its image (大象), and each line's text (爻辞). Keep its real meaning and its real image (the well, the sagging beam, the fish in the basket, the wild goose reaching the shore). Then say it as a feeling and a way to live this year. Where the classic says a line is dangerous or unfortunate, write what it costs and what gets the reader through. Where it says a line is fortunate, keep one honest friction in it.

The owner's law: "we do not want any explanation on how the 卦象 looks, just show what it is and what it represents." So NEVER describe the figure, the lines, their positions or how anything is worked out. No "this line", "the top line", "the fifth place", "your line", "hexagram", "trigram", "yin", "yang", "the sign shows". Speak only about the reader's year.

## The voice
"Soft, personal, and sometimes inspirational and motivating, most importantly emotionally resonating. NO technical explanations." The model is The Pattern app: second person, present tense, plain statements. These units are used in every year, so never name a year, an animal or a season of the calendar. Say "this year". You do not know the reader's sex, age, job or family, so write widely.

Approved examples of the voice (from another part of the same reading):
"There is a quiet part of you that makes things for the pleasure of it, that cooks, writes, plays, says what it thinks. It is small in you, and this year it is the most useful thing you own. When the pressure climbs, that part takes the heat out of it. Keep one thing that is yours alone and done for joy. On the days you skip it, the year feels twice as heavy."
"Someone with standing steps in for you this year, and they do it when it counts. Often it is a person who owes you nothing, who hears your name at the right table and speaks up before you even know there is trouble. The worst moment turns because of them. You still have to let yourself be seen struggling. Tell one person the truth about where you are stuck."

## Hard rules (a unit that breaks one is thrown away)
- Speak to "you". Present tense. Plain statements. Grade 6 to 7 reading level.
- No em dash, no en dash, no semicolon, no colon, no parentheses, no italics, no exclamation mark, no question mark, no quotation marks.
- Never use: fate, destiny, lucky, luck, fortune, fortunate, misfortune, omen, verdict, journey, navigate, landscape, tapestry, unlock, resonate, vibrant, realm, profound, pivotal, crucial, universe, cosmic, manifest, vibration, zodiac, chart, element, BaZi, stem, branch, clash, room, rooms, hexagram, trigram, yin, yang, or any Chinese character. The words wood, fire, earth, metal and water may appear only as plain things in an image (a well of water, a fire on the hill), never as a person's nature.
- No hedges: no may, might, could, perhaps, maybe, likely, probably, possibly, tends to, seems. State it.
- No "not X but Y", no "less X, more Y", no "it is not about X". No lists of three adjectives.
- No concrete event, sum of money, illness, death, break-up, pregnancy or date. Moods and kinds of situation only.
- Name feelings and places in everyday words: sleep, shoulders, the table, the door, the phone, the commute.
- Every hard thing is paired with what eases it. End each paragraph on something the reader can do or keep.
- In each paragraph, one long winding sentence and one short one.
- No two of your units may share an opening sentence or a closing sentence. Do not open more than three units with "This year".

Output: ONE JSON object written to the file path you are given, keys exactly as described (for example "hexname.28", "hex.28", "hex.28.1" … "hex.28.6"), values plain strings. That is 64 keys for eight hexagrams. Count the words of every unit and check every hard rule before writing the file with your file tool. Then reply with only the file path, the count of keys, and the eight names you chose.
