# Stars corrective batch after the re-score (2026-12-03): the texts, by guest.
# Each entry: (key without "STAR ", rules, findings, new, note). `rules` are the numbers of the task's eight rules
# (1 the joint ", and you" · 2 year units carry no time opener · 3 no forecasts · 4 spans · 5 past patterns ·
# 6 gate chips · 7 Empty Seat notes · 8 a filed TWEAK or MINOR). `new` is the whole text, or a list of
# (old fragment, new fragment) pairs applied to the live station text, for a change of a few words.
E = []
def e(key, rules, findings, new, note=''): E.append((key, rules, findings, new, note))
AP = 'Owner-approved line. Changed only where the rule requires it: '
SM = 'Sample line the owner saw. Changed only where the rule requires it: '

# ── the Empty Seat notes (rule 7) ──
e('TEMPLATED tpl_stars · star_void.help', '7', 'RB-026 RC-022 RD-013',
  'You get a lighter share of this gift, beside the Empty Seat.',
  AP + 'rule 7 bars the reason clause ("because the Empty Seat stands beside it"). The auditors\' wording ("with the Empty Seat beside it") shares a five-word run with the lived form, which the gate refuses, so the tail is "beside the Empty Seat".')
e('TEMPLATED tpl_stars · star_void.test', '7', 'RB-026 RD-013',
  'You carry this cost more lightly, alongside the Empty Seat.',
  AP + 'rule 7 bars the reason clause ("since the Empty Seat shares its place") and "than it reads" talks about the page.')
e('TEMPLATED tpl_stars · star_void.own', '7', 'RA-026 RB-025 RC-023 RD-014',
  'You carry everything else in this part of your life more lightly too, good and hard.',
  'One text from four proposals: the reader is the subject, no "this seat", nothing to decode. Its tense forms and a slot for the guests it covers are engine work (REPORT, extras).')
e('TEMPLATED tpl_stars · star_void.own.lived', '7', 'RA-026 RB-025 RC-024',
  'You carried the rest of those years more lightly as well, the kind and the hard.',
  'Lived form of the own-card note, worded apart from the present form so the two share no five-word run.')

# ── guasu · the Quiet Hermit ──
e('guasu · line', '3', 'RD-001',
  'You grow steady and self-possessed through long seasons in your own company.',
  'The chip had "Long seasons" as its subject; the reader is the subject now. Same words otherwise.')
e('guasu · reading.month.coming', '1', 'RC-001', [(' do, and you grow sure', ' do and grow sure')], 'Joint only.')
e('guasu · reading.month.lived', '4 8 1', 'RB-035 RB-044 RC-001',
  'From your late teens into your early thirties you kept long stretches for yourself and carried an even calm through them. You turned down or missed many of the gatherings your circle built its ties on. You learned in those years to be good company for yourself.',
  'Span opener off "study and your first jobs"; "self-possessed" no longer repeats the chip. The second sentence is one side of RA-001 and is left for the ruling.')
e('guasu · reading.day.lived', '1', 'RC-001',
  [(' to yourself, and you chose each one. Some invitations lapsed, and you kept', ' to yourself, choosing each one. You let some invitations lapse and kept')],
  'Both joints recast; the invitations no longer act.')
e('guasu · reading.hour.coming', '1', 'RC-001', [(' of your own, and you need little', ' of your own and need little')], 'Joint only.')
e('guasu · reading.hour.now', '4 1', 'RA-011 RC-001',
  [('Since your late forties you have passed long hours alone, and you are at ease', 'In your late forties and after, you pass long hours alone and are at ease')],
  'A reader of 48 has no "since". The second sentence is one side of RA-001 and is left for the ruling; the close is kept (an auditor\'s best line).')
e('guasu · arriving.decade.now', '8', 'RB-039 RC-039', [('nobody calls you feel', 'nobody calls, you feel')], 'The comma both auditors ask for. "Nobody calls" is one side of RA-001 and is left for the ruling.')
e('guasu · arriving.decade.coming', '1 8', 'RC-001 RC-021 RD-038',
  'In your next decade you spend long spells by yourself and come out of them steadier. You answer fewer invitations in the quiet, getting to know your own mind in the hours you keep free.',
  'One text from two proposals: "the hours nobody else is in" did not parse and "clearest thinking" is the Bright Scholar\'s close.')
e('guasu · arriving.year', '2 3 1', 'RB-001 RC-001',
  'You keep more to yourself than usual and find that the calm suits you. You let some invitations go unanswered, content to hear the house stay still in the evenings.',
  SM + 'rule 2 takes the opener "Over those months", rule 3 the clause "the calm suits you", rule 1 the two joints.')

# ── guchen · the Lone Watcher ──
e('guchen · reading.month.lived', '5 1', 'RC-002',
  [(' joined them, and you needed time', ' joined them, needing time'), ('Colleagues took that for coolness, and some ties thinned.', 'You let colleagues take that for coolness and let some ties thin.')],
  'The middle sentence had colleagues and ties as its subjects.')
e('guchen · reading.day.coming', '8', 'RB-043', [('A partner reads those hours', 'They read those hours')], 'TWEAK: "a partner" ended one sentence and opened the next.')
e('guchen · reading.day.now', '1', 'RC-001',
  [(' closely, and you need some quiet', ' closely, needing some quiet'), (' go silent, and you leave it', ' go silent and leave it')], 'Both joints recast; the close (an auditor\'s best line) stands.')
e('guchen · arriving.year', '2 3', 'RA-002 RC-014 RC-036 RD-001 RB-001',
  'You draw inward and watch the people around you more than you join them. You go quiet without stepping away, and what you want is time alone that leaves the closeness intact.',
  AP + 'rule 2 takes "In a year it visits", rule 3 takes "People close to you take the silence as a step away". The close is the approved one.')

# ── hongluan · the Red Matchmaker ──
e('hongluan · line', '6', 'RA-013 RB-007 RC-009 RD-003',
  'You give your heart to one person and keep much of it unsaid.',
  'One text from four proposals: one to one, the cost the feeling unsaid. "You draw romance" was the Blossom Charmer\'s.')
e('hongluan · reading.month.coming', '8', 'RD-039',
  [('for just one person, and much of your time goes to thinking about them', 'for one person each time and give much of your time to thinking about them')],
  '"Just one person" forecast a single love in eighteen years. "One person at a time" would share a run with the lived reading, so "each time".')
e('hongluan · reading.month.now', '8', 'RB-008',
  [('Where you study or work you feel', 'Between study and work you feel'), ('You love with your whole heart once you have given it.', 'You love with nothing held back once you have said so.')],
  'The frame put the romance in the classroom or the office and the close was circular. The gate asks a Month reading to name study or work, so "Between study and work".')
e('hongluan · reading.day.lived', '1', 'RC-001', [(' needed to, and you let good moments', ' needed to, letting good moments')], 'One of two joints recast.')
e('hongluan · reading.hour.coming', '8 1', 'RB-038', [('and after you keep romance alive in yourself, and you save', 'and after, you keep romance alive in yourself and save')], 'TWEAK: the comma that stops "after you keep". Joint dropped.')
e('hongluan · reading.hour.now', '1', 'RC-001', [(' at this stage, and you no longer', ' at this stage and no longer')], SM + 'rule 1, one joint of two.')
e('hongluan · reading.hour.lived', '4', 'RD-006',
  [('In the years after your late forties you stayed open to romance, and you gave', 'In your late forties and after, you stayed open to romance and gave')], 'The Hour Gate opens at 48; "after your late forties" left out its first years.')
e('hongluan · arriving.decade.now', '1', 'RC-001',
  'This decade you love warmly and give your whole heart to a single person. Most of it you leave unspoken, holding more love inside than you show.',
  'A double unit on RC-001\'s list. Both joints recast.')
e('hongluan · arriving.decade.coming', '1', 'RC-001', [(' at first, and you are happiest', ' at first and are happiest')], SM + 'rule 1, one joint of two.')
e('hongluan · arriving.year', '2 3 1', 'RB-001 RC-001',
  'In love you feel more strongly than usual and give it all to one person. You find it easier to feel than to say, carrying more of it than you tell that person.',
  'No time opener; the feeling and the person no longer act ("it gathers", "than the person knows").')

# ── huagai · the Temple Poet ──
e('huagai · reading.month.lived', '4 5', 'RA-021 RB-016 RB-035 RC-002 RD-016',
  'As a student and then at work you gave your free time to art, faith or one long line of thought, going deeper with it than anyone in your circles asked. You made it for yourself more than for any of them. To this day you follow one idea further than most people would.',
  'One text from three proposals. The possession ("You have work from those years") and "Few of them understood it" are gone; the span frame reaches 34.')
e('huagai · reading.day.lived', '4', 'RA-010 RC-040', [('late thirties', 'mid-thirties')], 'TWEAK: the Day Gate opens at 35.')
e('huagai · reading.hour.coming', '8', 'RB-037', [('and after you put', 'and after, you put')], 'TWEAK: the comma that stops "after you put".')
e('huagai · reading.hour.lived', '4', 'RD-006', [('In the years after your late forties you gave', 'In your late forties and after, you gave')], 'Span opener only.')
e('huagai · arriving.decade.now', '3 8 1', 'RC-003 RB-031',
  'This decade you follow art, belief or one long question further than the people around you do. You spend longer alone than you planned and do your truest work in those hours.',
  'The hours no longer act, and the first sentence no longer repeats the chip ("You turn your attention inward").')
e('huagai · arriving.decade.coming', '3 1', 'RA-003 RC-003 RD-001',
  [('The people around you follow less of it, and you mind', 'You share less of it with the people around you and mind')], 'A third person was the subject.')
e('huagai · arriving.year', '2 3', 'RA-004 RC-003 RD-001 RB-001',
  'You lean toward art, belief or a long piece of thinking and care less for the crowd than for the work. You show what you make to fewer people than usual, and you make something nobody else could have.',
  AP + 'rule 2 takes "During that time", rule 3 takes "the crowd matters less" and "Fewer people follow what you make". It no longer says how the time ends ("you come out of it").')

# ── jiangxing · the Banner Captain ──
e('jiangxing · line', '3', 'RC pattern 4',
  'You lead easily and hold a group together once it forms.',
  'The gate chip had "People" as its subject; rule 3 covers every chip.')
e('jiangxing · line.arriving', '3', 'RD-001',
  'You take the lead and set the direction for a group.',
  '"A group forms behind you" had a third person acting.')
e('jiangxing · reading.month.lived', '4', 'RB-035', [('study and first jobs', 'study and early work')], 'Span frame only.')
e('jiangxing · reading.day.coming', '4', 'RA-010 RB-021 RC-042 RD-005', [('late thirties', 'mid-thirties')], 'TWEAK: the Day Gate opens at 35.')
e('jiangxing · reading.day.lived', '4 8', 'RA-010 RB-021 RC-026 RD-005',
  'At home in your mid-thirties and forties you were the one every household plan began with. You took each decision on yourself, the small ones with the large. You learned in those years how much one pair of hands is able to hold.',
  'RC-026\'s rewrite with the reader as the subject of the middle sentence: the close no longer twins the Year Gate reading on the same card.')
e('jiangxing · reading.hour.now', '8 1', 'RB-036',
  [('you still draw a group', 'you draw a group'), (' to lead, and you do it with', ' to lead and do it with')], 'TWEAK: "still" twice. One joint of two dropped.')
e('jiangxing · reading.hour.lived', '4 8', 'RD-006 RD-007',
  [('Once you were past your late forties', 'Once you reached your late forties'), ('You left the people after you able to lead without you.', 'You see them lead now, and you know where they learned it.')],
  'Span, and a lived close in the present ("You left" read as if the reader had died).')
e('jiangxing · arriving.decade.coming', '1 8', 'RC-001 RB-031',
  'In your next decade you speak up first when a group needs a direction and stay at the front once you have. You carry the weight of everyone who follows, holding steady under it.',
  'A double unit; the first sentence no longer repeats the chip.')
e('jiangxing · arriving.year', '2 1', 'RB-001',
  'In any group you step to the front sooner than usual and set the direction. You make the call when nobody else does, feeling responsible for every person who follows it.',
  'No time opener.')

# ── jiesha · the Swift Hunter ──
e('jiesha · reading.year.lived', '5 8', 'RA-019 RB-014 RC-002 RD-019',
  'In class and in your first home you grabbed a chance before anyone else had noticed it. You were on to the next idea before you had claimed the last, leaving your part unsaid. You move first to this day and mind more now whose name is on the work.',
  'One text from three proposals: no event ("went out under other names"), and the close no longer says the cost was solved in childhood (RD-019).')
e('jiesha · reading.month.coming', '4 1', 'RD-011 RC-001',
  [('As study and first jobs begin you', 'Between your late teens and your early thirties you'), (' unmarked, and you feel it', ' unmarked and feel it')],
  'A reader of 8 to 12 is already at school, and the phrase held only for the start of the span.')
e('jiesha · reading.month.lived', '5', 'RA-018 RB-013 RC-006 RC-002',
  [('Some of your best early work went out without your name and came back as someone else\'s.', 'You sent your best early work out quickly and left your name off it.')],
  SM + 'rule 5 names it (an event, and a third person who took the credit). RC-006\'s sentence, which differs from the Year Gate reading on the same card.')
e('jiesha · reading.day.coming', '8', 'RA-039 RC-046', [('less of your watch', 'less of your attention')], 'TWEAK: broken idiom.')
e('jiesha · reading.day.now', '1', 'RC-001', [(' you have decided, and you leave', ' you have decided, leaving')], 'Joint only.')
e('jiesha · reading.day.lived', '1', 'RC-001', [(' for your home, and you settled things', ' for your home, settling things')], 'One joint of two.')
e('jiesha · reading.hour.coming', '1', 'RC-001', [(' quickly, and you move faster', ' quickly and move faster')], 'Joint only.')
e('jiesha · arriving.decade.coming', '3', 'RC-003 RC-031 RD-001',
  [('Work you send out that fast carries no name, and you mind when the credit lands elsewhere.', 'You move too fast to put your name on what you start and mind afterwards that you left it unsigned.')],
  '"Work" was the subject and the credit "landed"; "work you send out" did not hold for a reader of 8 or 90.')
e('jiesha · arriving.year', '2 3', 'RB-001 RC-003 RD-001',
  'You notice a chance and grab it before most people have looked up. You leave what you began open to claim, holding on to more of it when you mark your work early.',
  'No time opener; "What you began stays open for whoever speaks first" had a thing and a third person acting.')

# ── jinyu · the Golden Courtier ──
e('jinyu · reading.year.now', '8', 'RD-025',
  [('As a child you are treated gently, and you already have a good eye', 'As a child you have a gentle way with people and already a good eye'), ('School comes easily when it is pleasant', 'You find school easy when it is pleasant')],
  'The chart cannot know how a household treats a child of ten.')
e('jinyu · reading.month.coming', '4 8', 'RD-009',
  [('You coast on that smoothness, and your drive goes underused through your twenties.', 'You lean on that smoothness and use less of your drive than you have.')],
  '"Through your twenties" misstates a span that ends at 34; "you coast" was a charge.')
e('jinyu · reading.month.lived', '4 5', 'RB-035 RC-002',
  [('Through study and your first jobs you won', 'Between your late teens and your early thirties you won'), ('Colleagues trusted your taste, and the easy welcome softened your urge to push.', 'You earned your colleagues\' trust with your taste and let the easy welcome soften your urge to push.')],
  'Span frame; the middle sentence had colleagues and the welcome as its subjects.')
e('jinyu · reading.day.lived', '8 1', 'RA-030',
  'Across your mid-thirties and forties you kept things gentle and polished at home, choosing almost everything in it by eye. You let some of your drive go slack in the ease of those years. You make any home you walk into feel easier to this day.',
  'RA-030: one "You still" close fewer in the Day Gate lived group, which stood at its cap. The reader is the subject of the middle sentence.')
e('jinyu · reading.hour.coming', '8', 'RA-038', [('a slower pulse', 'a slower pace')], 'TWEAK: "pulse" read as the body.')
e('jinyu · reading.hour.now', '4 1', 'RA-011',
  [('Since your late forties you have chosen good things with a sure eye, and you have kept an easy', 'In your late forties and after, you choose good things with a sure eye and keep an easy')], 'A reader of 48 has no "since".')
e('jinyu · reading.hour.lived', '4', 'RD-006', [('Once you were past your late forties', 'Once you reached your late forties')], 'Span opener only.')
e('jinyu · arriving.decade.now', '1', 'RC-001',
  'This decade you carry yourself with an easy polish and choose well without having to think about it. You enjoy the ease, losing some of your hunger for hard work inside it.',
  'A double unit. Both joints recast.')
e('jinyu · arriving.decade.coming', '8', 'RB-019 RC-044 RD-021',
  'In your next decade you get a sharper eye for things that are well made, and you carry yourself with more ease. You earn trust with your taste in those years and find the easier life hard to push past.',
  'One text from three: "those years" for a decade ahead (the two TWEAKs), and RB-019\'s "slow down" (old age at 81, false at 8) and the passive are gone.')
e('jinyu · arriving.year', '2 3 1', 'RB-001 RC-003',
  'In company you bring more grace than usual to how you dress, speak and greet people. You get further on manner than on effort, noticing how little you have to push.',
  'No time opener; "Manner gets you further" had a thing as its subject.')

# ── kongwang · the Empty Seat ──
e('kongwang · line', '6 3', 'RB-006 RC pattern 4',
  'You wait longer for what you work for and carry hardship more lightly.',
  AP + 'rule 6 names it ("What you push for here arrives late"): a thing arrived, and "here" pointed at nothing on a two-gate card.')
e('kongwang · line.arriving', '3', 'RD-001 RD-031',
  'You work beside an empty seat and take gains and hardships more lightly.',
  SM + 'rule 3 ("gains and hardships both land lighter": things land).')
e('kongwang · reading.year.now', '8', 'RD-028', [('Hard days at school weigh', 'Hard days weigh')], 'TWEAK: "at school" twice in a row.')
e('kongwang · reading.month.coming', '4 8', 'RD-012',
  [('at school and in early jobs', 'in study and at work'), ('You tire in those years of waiting on what has not come.', 'You keep going in those years on less reward than most people need.')],
  'A test guest closed on the cost alone, to children. Closed on what carries the reader; RD-012\'s "what is already in your hands" would be a fourth close of that kind for this guest (the cap is three).')
e('kongwang · reading.month.lived', '5 4', 'RC-005 RC-002',
  [('the results you pushed for in study and first jobs arrived late or smaller than you hoped. The hard knocks of those years landed lightly too.', 'you pushed for results in study and at work and got them late or smaller than you hoped. You took the hard knocks of those years lightly too.')],
  AP + 'rule 5 names it (results and knocks were the subjects) and rule 4 takes "first jobs". The opening span and the close are the approved ones.')
e('kongwang · arriving.decade.now', '3 8', 'RB-003 RD-031 RD-001',
  'This decade you work toward things with an empty seat at your side and get much of it slowly or small. You tire of the waiting, and you take the rough stretches of these years more lightly too.',
  'One text from two proposals: nothing "comes", and the unit closes on the lightening its chip promises, not on tiredness alone. Its label of two decades is REPORT item (c).')
e('kongwang · arriving.decade.coming', '3 8', 'RA-028 RB-005 RC-035 RD-031',
  'In your next decade you reach for things and get them late or thinner than you hope. You feel the rough stretches of those years less too, taking both more calmly than you used to.',
  'One text from four: nothing arrives, the stretches no longer act, and "hope" is in the tense of a decade ahead (RC-035).')
e('kongwang · arriving.year', '2 3', 'RA-027 RB-004 RD-031 RB-001',
  'You chase things and get them later or lighter than you planned. You feel the hard parts less as well, carrying them with less strain than usual.',
  'One text from three: no time opener, nothing arrives, the hard parts no longer act.')

# ── kuigang · the Thunder Champion ──
e('kuigang · reading.day.coming', '1', 'RC-001', [('People at home hand you the hard calls, and you carry them.', 'You carry the hard calls that people at home hand you.')], 'One joint of two; the reader leads the close.')
e('kuigang · reading.day.now', '1', 'RC-001 RA-031',
  [('You want to decide and be right, and you take the hardest choices at home on yourself.', 'You take the hardest choices at home on yourself, because being right matters to you.')],
  AP + 'rule 1 (two sentences with the joint). The close is RA-031\'s, which also takes one "You want X, and you Y" close out of the Day Gate now group.')

# ── lu · the Rice Planter ──
e('lu · reading.month.coming', '4', 'RB-035', [('In study and in your first jobs you learn', 'Once you reach your late teens you learn')], '"First jobs" is false at 30, and a child reader is in study already.')
e('lu · reading.month.lived', '4', 'RB-035', [('study and first jobs', 'study and early work')], 'Span frame only.')
e('lu · reading.day.coming', '4', 'RA-010 RB-021 RD-005', [('late thirties', 'mid-thirties')], 'The Day Gate opens at 35.')
e('lu · reading.hour.coming', '8', 'RA-041 RC-030 RD-024',
  [('The years you spent learning it start to pay you back, and people notice them.', 'You get back the years you spent learning it and see them in everything you finish.')],
  'One text from three: "people notice them" pointed at the years.')
e('lu · reading.hour.now', '8', 'RB-032', [('You want to stand on what you earned, and at this stage you do.', 'You stand on what you earned at this stage and ask for little.')],
  'RB-032: the "you want X, and you have it" close landed twice on a page. Kept on the Swift Hunter, the Bright Scholar and the Blossom Charmer (three auditors name the Charmer\'s close among the best lines).')
e('lu · reading.hour.lived', '4', 'RD-006', [('In the years after your late forties you lived', 'In your late forties and after, you lived')], 'Span opener only.')
e('lu · arriving.decade.now', '8 1', 'RA-017 RB-031',
  'This decade you take on work that stretches what you know and see it through yourself. You prefer to work alone in these years, even when help is offered freely.',
  'RA-017: "You find help hard to accept" contradicted the Noble Helper on one page. RB-031: the first sentence repeated the chip.')
e('lu · arriving.year', '2 1', 'RA-029 RC-036 RD-001 RB-001',
  'In your own work you rely on a skill you already have and ask for less help than usual. You feel steadier each time you finish a piece of work alone.',
  SM + 'rule 2 takes "In a year it visits" (and "it visits" made the guest a subject, rule 3).')

# ── taohua · the Blossom Charmer ──
e('taohua · reading.year.lived', '5 8 1', 'RA-025 RB-029 RC-045 RC-002',
  'Growing up you made friends without trying and were at the middle of things at school and in your first home. You drew notice before you knew what to do with it. You read people fast to this day and know when you are being charmed in return.',
  'One text from three: "drew a fuss" is not English, and the attention no longer "came".')
e('taohua · reading.month.coming', '4', 'RB-035', [('at your first jobs', 'at work')], '"First jobs" is false at 30.')
e('taohua · reading.month.lived', '5', 'RC-007 RC-002',
  [('More attention came your way than you asked for, and not all of it was kind.', 'You drew more attention than you asked for and learned to tell the kind from the rest.')],
  'Attention "came" and unkind people had to exist. The close stays: RB-032 would replace it with "You came out of those years…", which RD-035 files as overused, and three auditors list it among the best lines.')
e('taohua · reading.day.now', '1', 'RC-001',
  [(' outside it, and you still draw notice', ' outside it, still drawing notice'), (' ask for, and you weigh it', ' ask for and weigh it')], 'Two of three joints recast.')
e('taohua · reading.day.lived', '1', 'RC-001', [(' liked to visit, and you kept drawing', ' liked to visit and kept drawing')], 'One joint of two. Its first clause is RB-024\'s blur with the Joyful Herald and is left for the ruling.')
e('taohua · reading.hour.coming', '8', 'RA-024 RB-028 RC-028 RD-026',
  'Once you reach your late forties you stay easy to like and put the people after you at ease. You draw more attention than you ask for and answer less of it than you once did. You are good company in those years for people of every age.',
  'One text from four: "company" once, the cost has a size, the first and last sentences no longer say the same thing.')
e('taohua · reading.hour.now', '8 1', 'RB-027',
  'At this stage you are still sought out and put the younger people around you at ease. You draw some notice you would rather hold at arm\'s length. You are generous with your warmth, and the ones after you learn it from you.',
  'RB-027\'s rewrite ("people" three times, "keep" twice).')
e('taohua · reading.hour.lived', '4', 'RD-006', [('In the years after your late forties you kept', 'In your late forties and after, you kept')], 'Span opener only.')
e('taohua · arriving.decade.now', '1', 'RC-001',
  'This decade you are easy to like and warm up a group within minutes of joining it. You draw more eyes than you want, tiring of the ones you never asked for.',
  'A double unit. Both joints recast.')
e('taohua · arriving.decade.coming', '8 1', 'RA-040 RC-048 RD-023 RC-001',
  'In your next decade you draw people in and make friends with less effort than before. You get more notice than you have time to sort through, and you find it hard to turn a kind face away.',
  'One text from three TWEAKs: "it" had no noun.')
e('taohua · arriving.year', '2 3 1', 'RB-001 RC-001',
  'You win people over more quickly than usual and are wanted in more places than you have evenings for. You draw some notice you never asked for, giving it less time than it wants.',
  'A double unit; no time opener; "Some of the notice you draw" was the subject.')

# ── tiande · the Heavenly Guardian ──
e('tiande · line', '6', 'RC-012',
  'You come through trouble lightly, with less harm than you braced for.',
  '"Trouble reaches you": trouble was the subject and it reached the reader.')
e('tiande · reading.year.lived', '5 8', 'RA-023 RB-011 RC-047 RD pattern 6',
  'As a child you shook off upsets at home and at school faster than other children did. You were back at play before you had thought about what went wrong, without needing to learn why. You grew into someone who trusts that things come right in the end.',
  'One text from three: no presupposed hard childhood, no household "others", "grew" once.')
e('tiande · reading.month.coming', '4', 'RB-035',
  [('In study and in your first jobs you get off lightly from the mistakes you make.', 'From your late teens into your early thirties you get off lightly from the mistakes you make in study and at work.')], '"First jobs" is false at 30.')
e('tiande · reading.day.now', '1', 'RC-001', [(' much harm, and you put it', ' much harm and put it')], 'One joint of two.')
e('tiande · reading.hour.coming', '8', 'RC-037', [('and after you meet', 'and after, you meet')], 'TWEAK: the comma that stops "after you meet".')
e('tiande · reading.hour.now', '4', 'RA-011', [('Since your late forties you have come through', 'In your late forties and after, you come through')], 'A reader of 48 has no "since".')
e('tiande · reading.hour.lived', '4 1', 'RD-006', [('Once you were past your late forties you came through rough patches lightly, and you steadied', 'Once you reached your late forties you came through rough patches lightly and steadied')], 'Span opener; joint dropped.')
e('tiande · arriving.decade.now', '8 1', 'RB-030 RC-032 RB-031',
  'In this decade you find a setback smaller than you feared and are back on your feet quickly. You feel safer in these years than you did before and show it in the risks you accept.',
  'One text from two: the broken comparison ("more lightly than it first looked") is gone, and the first sentence no longer repeats the chip.')
e('tiande · arriving.year', '2 3 1', 'RB-012 RB-001 RC-001',
  'In a tight spot you steady yourself quickly, taking bad news more calmly than you thought you would. You move on without looking back at how close it came.',
  'A double unit. RB-012: it forecast near misses and said one thing twice. No time opener.')

# ── tianxi · the Joyful Herald ──
e('tianxi · line', '6', 'RA-014 RB-034 RC-010 RD-020',
  'You have a gift for occasions and are quick to share good news.',
  'One text from four: the chip had no verb, and good news "found" the reader.')
e('tianxi · reading.month.coming', '4', 'RB-035', [('in study and first jobs', 'in study and at work')], '"First jobs" is false at 30.')
e('tianxi · reading.month.now', '8', 'RA-032',
  [('You find the plain weeks in between thin, and you give them less than they need.', 'You lose interest when there is no occasion in sight and give those weeks less than they need.')],
  'RA-032: the card stated one cost twice in the same words. Its first sentence is one side of RA-001 and is left for the ruling.')
e('tianxi · reading.month.lived', '4', 'RB-035', [('Through study and your first jobs', 'In your years of study and early work')], 'Span frame only. The rest is one side of RA-001 and is left for the ruling.')
e('tianxi · reading.day.now', '1', 'RC-001',
  [(' it comes, and you open', ' it comes and open'), (' to do it, and you keep too few', ' to do it, keeping too few')], 'A unit RC-001 quotes: both joints recast.')
e('tianxi · reading.day.lived', '4', 'RA-010 RB-021', [('late thirties', 'mid-thirties')], 'The Day Gate opens at 35. Its first clause is RB-024\'s blur and is left for the ruling.')
e('tianxi · reading.hour.lived', '4', 'RD-006', [('In the years after your late forties you gave', 'In your late forties and after, you gave')], 'Span opener only.')
e('tianxi · arriving.decade.coming', '3 8', 'RB-041 RC-034 RD-037 RC-003',
  'In your next decade you turn ordinary news into a reason to gather. You look to the next party more than the plain days between, and you are happiest when you share the joy with people you know well.',
  'One text from three: no "carry a knack", and "The pull" no longer leads the second sentence.')

# ── tianyi · the Noble Helper ──
e('tianyi · line', '6', 'RA-015 RC-011',
  'You win the backing of people of standing before you have proved yourself.',
  'Help "reached" the reader; every reading under the chip has the reader ask or win it.')
e('tianyi · reading.year.now', '1', 'RC-001',
  [(' at school, and you turn to them', ' at school and turn to them'), (' from it, and you find it easy', ' from it and find it easy')], 'Both joints dropped.')
e('tianyi · reading.month.coming', '4 8', 'RD-008',
  'From your late teens into your early thirties you win backing from people of standing at work and in study, before you have shown them much. You let them speak for you, and that ease tempts you to put in less. You grow fastest in those years when each favour rests on work you did yourself.',
  'RD-008: the span starts at 16, and "a manager or tutor" is a person the chart cannot know.')
e('tianyi · reading.month.now', '1', 'RC-001', [(' quickly, and you ask for', ' quickly and ask for')], SM + 'rule 1, one joint of two.')
e('tianyi · reading.month.lived', '4 1', 'RB-035 RC-001',
  [('As a student and in your first jobs you', 'As a student and then at work you'), (' with standing, and you let them', ' with standing and let them'), (' not open, and you skipped', ' not open, skipping'), (' helped, and you pass', ' helped and pass')],
  'Span frame; three joints in three sentences recast.')
e('tianyi · reading.day.coming', '1', 'RC-001', [(' for you, and you open doors', ' for you and open doors')], 'Joint only.')
e('tianyi · reading.day.lived', '4 5 8', 'RA-020 RB-017 RC-008 RD-017 RC-002',
  'At home in your mid-thirties and forties you went to people of standing when your household needed help and asked plainly. You settled faster that way than you would have alone, skipping some of the slow building. You are thankful to this day, and you say so.',
  'One text from four proposals: no "back your household", no event ("you were heard when it counted"), no "everyone who vouched for you".')
e('tianyi · reading.hour.coming', '4', 'RA-012 RC-043 RD-010', [('in your fifties', 'in those years')],
  AP + 'rule 4 ("in your fifties" for a gate that opens at 48 and has no end). RB-009 and RD-029 ask for more and wait for the owner.')
e('tianyi · reading.hour.now', '1', 'RC-001', [(' for help, and you make one', ' for help and make one')], 'Joint only.')
e('tianyi · reading.hour.lived', '4 1', 'RD-006 RC-001',
  [('Once you were past your late forties', 'Once you reached your late forties'), ('Their help kept your later work moving, and you leaned on it', 'You kept your later work moving on their help, leaning on it')], 'Span opener; one joint of two, with the reader as subject.')
e('tianyi · arriving.decade.now', '8 1', 'RB-018',
  'In this decade you win backing from well-placed people without much trouble and ask for it sooner than you used to. What you want from them is a fair look at what you do.',
  'RB-018: "with little to show yet" is false at 54 and at 86.')
e('tianyi · arriving.year', '2 3 1', 'RA-029 RC-036 RD-001 RB-001',
  'You ask for backing more easily than usual and go to the people who have the standing to give it. You gain the most when you remember each name and return the favour later.',
  SM + 'rule 2 takes "In a year it visits" (the guest as a subject, rule 3).')

# ── wangshen · the Masked Actor ──
e('wangshen · reading.year.lived', '8', 'RA-035 RC-029',
  [('What you had figured out stayed with you long after you knew it.', 'You kept what you had worked out to yourself long after you knew it.')], 'TWEAK: "stayed with you" read as "you remembered it".')
e('wangshen · reading.month.lived', '4 5 8', 'RB-035 RC-002 RD-035',
  'As a student and then at work you kept your real plans behind a calm face. You told friends and colleagues what you meant to do only once it was done. You have a strategist\'s patience from those years, and you use it daily.',
  'Span frame; the reader tells, where friends "heard"; RD-035\'s close takes one "You came out of those years" out of the Month Gate lived group.')
e('wangshen · reading.day.coming', '4', 'RA-010 RC-041', [('late thirties', 'mid-thirties')], 'TWEAK: the Day Gate opens at 35.')
e('wangshen · reading.day.lived', '8 1', 'RA-034 RB-015 RC-033',
  'Through your mid-thirties and forties you kept your plans close at home. You announced a decision only after you had made it, leaving the household guessing until then. You tell the people at home sooner now, while a plan is still open.',
  'One text from three: "what you thought" no longer ends two sentences, the close is not a charge (RB-015) and no longer twins the Lone Watcher\'s "You know now" (RC-033).')
e('wangshen · reading.hour.coming', '1', 'RC-001', [(' in your work, and you think', ' in your work and think')], 'Joint only.')
e('wangshen · arriving.decade.now', '3 1', 'RA-006 RC-017 RC-003 RD-001',
  'This decade you think much further than you let people hear and keep your real plan to yourself until it is ready. You tell the people nearest you last, and you choose with care the one person you tell first.',
  'A third person was the subject ("hear of it last", "who hears it first").')
e('wangshen · arriving.decade.coming', '3 1', 'RA-005 RC-016 RD-032 RC-003',
  'In your next decade you keep more of your thinking to yourself and plan well beyond what you show. You tell the people close to you late, finding the silence harder on them than on you.',
  '"Your choices reach the people close to you late": the subject and the verb the ruling names.')
e('wangshen · arriving.year', '2 3 1', 'RA-007 RC-013 RD-034 RB-001',
  'You think long and quietly, planning far past anything you say at the table. You keep your reasons back from the people closest to you and feel the distance the wait opens.',
  'One text from three: no time opener, no third person hears, the close is not a charge (RC-013), and it no longer repeats the decade unit\'s sentence.')

# ── wenchang · the Bright Scholar ──
e('wenchang · line', '8', 'RA-016 RB-033',
  'You have a quick mind that works best in words.', '"Lettered" is above B2.')
e('wenchang · reading.year.now', '8', 'RD-027', [('than most games or crowds', 'than most crowds')], 'TWEAK: "games" in two sentences running.')
e('wenchang · reading.year.lived', '5', 'RB-010 RC-004 RD-015 RC-002',
  'Growing up you read early, wrote well and took to school work with ease. You went to a book for company before you went to the people around you. When a problem gets hard, you reach for words first.',
  SM + 'rule 5 names it (school "rewarded" the reader, and "some of the people in your first home" are household members). One text from three proposals; the close is the sample\'s.')
e('wenchang · reading.month.lived', '4 1', 'RB-035 RC-001',
  [('As a student and in your first jobs you', 'As a student and then at work you'), ('Study came easily, and you made it', 'You found study easy and made it')],
  'Span frame. One joint of two; the close three auditors list among the best lines is untouched.')
e('wenchang · reading.hour.coming', '8', 'RC-020',
  [('What you write in these years counts most when the people after you read and use it.', 'You write in those years for the people after you to read and use.')], 'The reader is the subject of the last sentence.')
e('wenchang · reading.hour.now', '4 1', 'RA-011',
  [('Since your late forties you have stayed quick on paper, and you put', 'From your late forties on, you stay quick on paper and put')],
  SM + 'rule 4 (a reader of 48 has no "since"). RC-019 asks for a new close; the owner saw this one, so it waits.')
e('wenchang · reading.hour.lived', '4 8 1', 'RD-006 RD-007',
  'Once you reached your late forties you ran your work on reading and writing and found answers in study that others missed. You took the hours you gave the page out of your hours with people. You see your way of thinking in how the people after you work now.',
  'Span; a lived close in the present ("You left" read as if the reader had died).')
e('wenchang · arriving.decade.now', '8 1', 'RA-016 RB-033',
  [('you think with a lettered edge, and you are at your best with', 'you think best in words and are at your strongest with')], '"A lettered edge" is not a phrase.')
e('wenchang · arriving.decade.coming', '1', 'RC-001', [(' with words, and you read and write', ' with words, reading and writing')], 'One joint of two.')
e('wenchang · arriving.year', '2 3', 'RA-029 RC-036 RD-001 RB-001',
  'In reading and writing you move with more ease than usual, whatever the page is for. You do your clearest thinking with a pen in your hand.',
  SM + 'rule 2 takes "In a year it visits" (the guest as a subject, rule 3). The second sentence is the sample\'s.')

# ── yangren · the Ram Warrior ──
e('yangren · reading.year.lived', '5', 'RC-002',
  [('The adults around you met a stubborn, protective streak that did not give easily.', 'You showed the adults around you a stubborn, protective streak and did not give easily.')], 'The adults were the subject.')
e('yangren · reading.month.now', '8', 'RA-036 RB-040 RD-022',
  [('you defend what is yours and your people before', 'you defend your people and what is yours before'), ('People who wanted a say', 'People who want a say')], 'TWEAK, one text from three: the tangled pair, and "wanted" in a now reading.')
e('yangren · reading.day.coming', '4', 'RA-010 RD-005', [('late thirties', 'mid-thirties')], SM + 'rule 4 (the Day Gate opens at 35).')
e('yangren · arriving.decade.now', '3 1', 'RA-008 RB-020 RD-001',
  [(' give way, and you protect', ' give way and protect'), ('People who push against you find that you do not move, and', 'You do not move when you are pushed, and')], 'A third person was the subject and "found".')
e('yangren · arriving.decade.coming', '3', 'RD-001',
  [('That grip pushes back people who meant to help, and you choose', 'You push away some people who meant to help, and you choose')], '"That grip" was the subject.')
e('yangren · arriving.year', '2 3', 'RA-009 RC-015 RD-033 RB-001',
  'You turn hard and quick whenever something of yours feels at risk. You push back before you have weighed it, holding your ground best on the few things worth guarding.',
  'One text from three: no time opener, no third person feels or gets behind, and the close is the blade held in check, not the Banner Captain\'s rally (RC-015).')

# ── yima · the Post Rider ──
e('yima · reading.year.now', '8 1', 'RD-041',
  [(' streak, and you take to', ' streak and take to'), ('Settling in takes you less time than it takes most.', 'You tire of a place sooner than they do as well.')], 'RD-041: the reading gave the gift twice and no cost.')
e('yima · reading.month.coming', '4 1', 'RB-035', [(' to move, and you pick the study or first jobs that are somewhere new', ' to move and pick the study or work that is somewhere new')], '"First jobs" is false at 30.')
e('yima · reading.day.lived', '4 8 1', 'RA-010 RB-021 RD-005 RD-018',
  'At home in your mid-thirties and forties you stayed restless and changed the rhythm of the household more than you planned. You got the settled years you wanted in shorter pieces. You still pack up and start again more easily than most, and you like that about yourself.',
  'RD-018: "a home that travels well" did not parse, and the years "arrived". The Day Gate lived group stays at six "You still" closes (the Golden Courtier gives one up).')
e('yima · reading.hour.coming', '1', 'RC-001', [(' new ground, and you keep putting', ' new ground and keep putting')], 'Joint only.')
e('yima · reading.hour.lived', '4 1', 'RD-006', [('In the years after your late forties you kept moving, and you took', 'In your late forties and after, you kept moving and took')], 'Span opener; joint dropped.')
e('yima · arriving.decade.coming', '1', 'RC-001', [(' energy, and you say yes', ' energy and say yes')], SM + 'rule 1, one joint of two. RB-031 (the first sentence repeats the chip) waits for the owner.')
e('yima · arriving.year', '2 3 1', 'RD-040 RC-003 RD-001 RB-001',
  'You want to move, whether to a new place or a new way of filling your days. You put off settling a little longer and are happier for the motion than you guessed.',
  'RD-040\'s rewrite without the time opener: "a new address" and "the roots you planned" did not hold at 12 or 82, and the roots were the subject.')

# ── yuede · the Moon Mender ──
e('yuede · reading.month.coming', '4 1', 'RD-011',
  [('When study and first jobs begin you turn false starts into useful lessons, and you get back', 'From your late teens into your early thirties you turn false starts into useful lessons and get back')], 'A reader of 8 to 12 is already at school.')
e('yuede · reading.month.lived', '4 5 1', 'RB-035 RC-002',
  [('study and first jobs', 'study and early work'), ('People brought you their messes, and you mended more than your part.', 'You took on other people\'s messes and mended more than your part.')],
  SM + 'rule 4 takes "first jobs" and rule 5 names the middle sentence (people "brought").')
e('yuede · reading.hour.coming', '8 1', 'RC-038', [('and after you have a gift for salvage in your work, and you make', 'and after, you have a gift for salvage in your work and make')], 'TWEAK: the comma that stops "after you have". Joint dropped.')
e('yuede · reading.hour.now', '4 1', 'RA-011',
  [('Since your late forties you have seen the use', 'In your late forties and after, you see the use'), (' at this stage, and you get it back', ' at this stage and get it back')], 'A reader of 48 has no "since". One joint of two.')
e('yuede · reading.hour.lived', '4 8 1', 'RD-006 RD-007',
  [('Once you were past your late forties you made use of what went wrong, and you turned', 'Once you reached your late forties you made use of what went wrong and turned'), ('You left them a way of seeing value in what breaks.', 'You see them find value in what breaks, the way you do.')],
  'Span; a lived close in the present.')
e('yuede · arriving.decade.coming', '8 1', 'RB-031',
  'In your next decade you put more things right than before and find a use for what goes wrong around you. You come out of each loss with something, though you also carry repairs that belong to others.',
  'RB-031: the first sentence repeated the chip ("You mend what breaks and keep the gain").')
e('yuede · arriving.year', '2 1', 'RB-001 RC-001',
  'You make something of whatever goes wrong and waste little of a bad patch. In kindness you go further than the moment asks, picking up a few repairs that are not yours.',
  'A double unit on RC-001\'s list; no time opener.')
