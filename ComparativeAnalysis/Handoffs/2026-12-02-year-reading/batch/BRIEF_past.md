# Brief · turn approved paragraphs into the past tense

You are given a JSON file of short paragraphs from Elementum, a BaZi app. Each tells ONE reader something about "this year", in the second person and the present tense. The same paragraphs are needed for a year the reader has ALREADY LIVED. Rewrite each one in the past tense.

Rules:
- Keep the meaning, the images, the order of ideas and the length of each paragraph (within 8 words of the original). Keep "you".
- "this year" becomes "that year". Present verbs become past verbs. Do not write "would".
- The ending of each paragraph is advice in the present ("Set a ceiling on what you spend."). Turn it into what steadied the reader or what they carry forward, still plain and still short: "What steadied you was a ceiling on what you spent." or "You learned to set a ceiling on what you spend, and it is still yours." Vary the form from paragraph to paragraph. Never scold the reader for not having done it.
- No em dash, no en dash, no semicolon, no colon, no parentheses, no italics, no exclamation mark, no question mark, no quotation marks.
- Never use: fate, destiny, lucky, luck, fortune, verdict, journey, navigate, landscape, unlock, resonate, universe, cosmic, zodiac, chart, element, stem, branch, clash, room, rooms, wood, fire, earth, metal, water, or any Chinese character.
- No hedges: no may, might, could, perhaps, maybe, likely, probably, possibly, seems. State it.
- No "not X but Y".
- No two paragraphs may share an opening sentence or a closing sentence.

Output: ONE JSON object written to the file path you are given. Each key is the original key with "lived." put in front (for example "react.guansha.officer.strong" becomes "lived.react.guansha.officer.strong"). Every key of the input must appear. Check every rule and the key count before writing the file with your file tool. Reply with only the file path and the count of keys.
