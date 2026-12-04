# Stars final corrective pass (2026-12-04), after re-score 2 (rescore2/audit/group-SA.md, group-SC.md): the texts, by guest.
# Each entry: (key without "STAR ", items, findings, new, note). `items` are the numbers of the task's seven items
# (1 phrases a friend would not say · 2 "than usual" in at most three year units · 3 a guest's signature phrase said in one
# place only · 4 no forecasts in decade and year units, and lived Day readings that need nobody to have existed · 5 openers
# within one gate and tense, and span slips · 6 the named Empty Seat, Red Matchmaker, Rice Planter, Heavenly Guardian,
# Swift Hunter, close and hard-news units · 7 a filed TWEAK with an exact replacement).
# `new` is the whole text, or a list of (old fragment, new fragment) pairs applied to the live station text.
# Left as they are (owner's decisions): the fixed decade openers, year rows, guests that contradict each other in one slot,
# the page title and the page note.
E = []
def e(key, items, findings, new, note=''): E.append((key, items, findings, new, note))
AP = 'Owner-approved line. Changed only where the item requires it: '
SM = 'Sample line the owner saw. Changed only where the item requires it: '

# ── the Empty Seat notes (item 6) ──
e('TEMPLATED tpl_stars · star_void.own', '6', 'QC-007',
  'You feel every other gift and cost in this part of your life run lighter.',
  'The auditor\'s text. The note now says size ("run lighter"), not an attitude, and no longer repeats the chip\'s "more lightly" on the Empty Seat\'s own card.')
e('TEMPLATED tpl_stars · star_void.own.lived', '6', 'QC-008',
  'You felt the other gifts and costs of those years run lighter as well.',
  'The auditor\'s "You felt every other gift and cost" shares a five-word run with the present form, which the gate refuses (both notes sit on one gate page), so the lived form says "the other gifts and costs".')

# ── guasu · the Quiet Hermit ──
e('guasu · arriving.year', '4', 'QC-003',
  'You keep more to yourself than usual and find that the calm suits you. Most evenings you are content to hear the house stay still.',
  SM + 'item 4. "You let some invitations go unanswered" has other people inviting; the reader now clears the evenings. "Than usual" is kept: this is one of the three year units allowed it.')
e('guasu · arriving.decade.now', '4', 'QC-018 QC-003',
  'In this decade you spend long stretches alone and stand firmer inside yourself. On the quiet evenings you feel the cost, and you would choose them again.',
  '"When nobody calls" had a third person (nobody) act. The first joint is dropped so the unit keeps one ", and you".')
e('guasu · arriving.decade.coming', '4', 'item 4 read',
  'In your next decade you spend long spells by yourself and come out of them steadier. In those years you make fewer plans with others and get to know your own mind in the hours you keep free.',
  '"You answer fewer invitations" presupposed invitations arriving; the reader now makes fewer plans.')
e('guasu · reading.day.lived', '4', 'QC-002',
  'From your mid-thirties into your forties you kept long spells at home to yourself, choosing each one. You spent most evenings without company in a quiet house. You still carry a calm that does not need a crowd around you.',
  'Invitations and "visitors" had to have existed; the reader\'s own repeated act now.')
e('guasu · reading.month.now', '5', 'QC-001',
  'Much of your time in study and at work goes by alone, and you hold steady through it. Colleagues and classmates stop asking after a few refusals, and your evenings go quiet. You do your steadiest work in the weeks you have to yourself.',
  'Off the "Where you study or work" opener (month.now). "Long seasons" was the chip\'s phrase (item 3); "long stretches" here.')
e('guasu · reading.hour.coming', '5 3', 'QC-001',
  'Long spells of your own suit you once you reach your late forties. The people after you call less when they find you so self-contained. You are content in those years with a day that has nobody else in it.',
  'Off the "From your late forties" opener (hour.coming). "These years" in a coming reading is now "those years"; "long seasons" left to the chip.')

# ── guchen · the Lone Watcher ──
e('guchen · arriving.decade.coming', '4 1', 'item 4 read',
  'In your next decade you feel a stronger pull to step back and watch, even with the people you love most. When you go quiet, you make a point of saying it is not about them.',
  '"You need the people near you to know" made the outcome theirs, and "Without giving a reason you go quiet" was fronted. The reader acts in both sentences.')
e('guchen · reading.day.now', '6', 'QA-011 QC-024',
  'At home these years you watch the people you love closely, needing some quiet even on a good evening. When nothing is wrong you still go silent and leave it unexplained. You feel closest to the people you love after an hour on your own.',
  'QA-011\'s text: the close no longer rests on "the one who lets you slip away" (a partner in all but name).')
e('guchen · reading.day.lived', '6', 'QA-012',
  'Through your mid-thirties and forties you kept part of yourself apart, even inside the home you had made. You watched from the edge and let it pass for coolness, which cost you some of the warmth you wanted. You know now that your quiet hours made you warmer, not colder.',
  AP + 'item 6 (a close that depends on someone else, QA-012): "the right person lets you be quiet" is now what the reader carries. QA-012\'s text.')

# ── hongluan · the Red Matchmaker ──
e('hongluan · arriving.year', '6 1 2 3', 'QA-021 QC-011 QA-001 QA-003',
  'You care deeply for one person and give that feeling everything you have. That person is on your mind all day, but you take a long time to say so.',
  'Any age: "In love" made it romance for a reader of eight, and was a fronted phrase. "Than usual" dropped. "More of that love than you ever tell" restated the chip ("say less than you feel"); the cost is now said as the time it takes to tell.')
e('hongluan · arriving.decade.now', '1 3', 'QA-003',
  'This decade you give your whole heart to a single person and stay with that feeling for a long time. Each time you put it into words, you feel lighter.',
  '"Most of it you leave unspoken" was fronted and "more love inside than you show" restated the chip. The unsaid cost now shows in the close.')
e('hongluan · arriving.decade.coming', '6', 'QA-009',
  'In your next decade you feel love strongly and give all of it to a single person. You keep most of it unspoken at first and are happiest in those years once you have told the person it is for.',
  SM + 'item 6 (QA-009): "more than to a crowd" let some of the feeling go to many people. QA-009\'s text, with "all of it to a single person" for "the whole of it to one person", which shares a five-word run with the Day now reading.')
e('hongluan · reading.day.now', '6 3', 'QA-010 QA-003',
  'Since your mid-thirties you have felt love strongly at home, and when you give your heart you give it to one person. You hold the tender part back longer than you mean to. You want to be loved, and you come nearest to it on the days you say so.',
  SM + 'items 6 and 3: "whoever is closest to you" was a partner stand-in as the subject of a fact (QA-010), and "less of it than you feel" was the chip\'s phrase a second time on the card.')
e('hongluan · reading.day.lived', '4', 'item 4 read',
  'From your mid-thirties into your forties you felt love strongly and saved your heart for one person. You kept tender feelings to yourself more than you needed to, letting good moments to say them go by. You still love deeply, and you know now what the silence cost.',
  '"Your heart stayed with one person" needed a beloved to have existed; now the reader\'s own way of loving. The second and third sentences are as they were.')
e('hongluan · reading.hour.now', '6 3 5', 'QA-007 QC-025 QC-001',
  'Love still runs warm in you at this stage of life, and you keep it for one person. Your care for that person shows in what you do more than in what you say, which the people after you see plainly. You are open to being loved in these years and no longer wait for the right moment to say so.',
  SM + 'item 6 (QA-007, QC-025): the unsaid love went to "the people after you" (the wrong people) and the last "it" had no antecedent. Also off "From your late forties on," (item 5) and without the chip\'s "less than you feel" (item 3).')
e('hongluan · reading.hour.coming', '6 3', 'QA-008',
  'In your late forties and after, you keep romance alive in yourself and save it for a single person. That person hears little of it in words, though the people after you learn from how you love. You are as ready to be loved in those years as you ever were.',
  'QA-008: the unspoken love now goes to the one person, not the people after you. "By example you show" was fronted; QA-008\'s "less of it than you feel" is the chip\'s phrase, so "little of it in words".')
e('hongluan · reading.month.now', '7 1', 'QA-040',
  'Among friends and at work you feel the pull of romance strongly, and it settles on one person and stays there. You keep your strongest feelings quiet, and the person they are for is the last to hear. You love with nothing held back once you have said so.',
  'QA-040\'s exact TWEAK ("Between study and work" read as a gap between the two).')

# ── huagai · the Temple Poet ──
e('huagai · arriving.year', '2 3', 'QA-001 QC-022',
  'You go deeper than usual into one long question of art or faith and care less for the crowd than for the work. You show it to fewer people, and you make something nobody else could have.',
  AP + 'items 2 and 3: "than usual" twice in one unit, and "art, belief or" opened both decade units and this one. QC-022\'s text, which keeps "than usual" once (one of the three year units allowed it).')
e('huagai · arriving.decade.now', '1 3', 'QC-022',
  'This decade you follow art, faith or one hard question further than anyone near you does. Your truest work happens in the hours you spend alone, and there are more of them than you planned.',
  '"Alone for longer than you planned" was a fronted phrase, and "art, belief or" said the coming unit\'s words again.')
e('huagai · reading.day.coming', '6', 'QA-014',
  'From your mid-thirties you keep a corner of your home for art, belief or long hours of thought. A partner shares the house with you easily and shares the solitude less easily. You are most at home in those years when your quiet hours have a place of their own.',
  'QA-014\'s text: the close hung on the partner\'s view ("when they see").')

# ── jiangxing · the Banner Captain ──
e('jiangxing · arriving.year', '2 4 3', 'QA-001 QC-014',
  'In any group you step to the front early and draw up the first plan. Whatever the call, you make it yourself and feel responsible for everyone you lead.',
  '"Than usual" dropped; "Where nobody else makes the call … every person who follows" had third persons act; "set the direction" was the decade chip\'s words. QC-014\'s text with "early" for "sooner than usual".')
e('jiangxing · arriving.decade.coming', '4 1 3', 'QC-003 QC-014',
  'In your next decade you speak up first in a group without a plan and stay at the front once you have. Even with the whole group\'s weight on you, you hold steady.',
  '"Everyone who follows" acted, "Carrying the weight … you hold steady" was fronted, and "a direction" repeated the chip.')
e('jiangxing · reading.day.lived', '4', 'item 4 read',
  'At home in your mid-thirties and forties you started every plan and saw it through. You took each decision on yourself, the small ones with the large. You learned in those years how much one pair of hands is able to hold.',
  '"Every household plan began with" you presupposed a household of others; the reader\'s own act now. The close is an auditor\'s best line and is kept.')

# ── jiesha · the Swift Hunter (signature "before anyone else" stays in the chip) ──
e('jiesha · arriving.decade.now', '4', 'QC-003',
  'This decade you spot a chance quickly and take it without a second look. You leave your own work open for anyone to claim, because what you want most is the next chance before it shuts.',
  AP + 'item 4 (QC-003): "while others are still weighing it up" let third persons act in a decade unit. Only that clause changes.')
e('jiesha · arriving.decade.coming', '1', 'item 1 read',
  'In your next decade you see a good chance early and act on it the same day. In your hurry you leave your name off what you start and mind it afterwards.',
  '"Too fast to put your name on what you start, you mind" was a fronted phrase.')
e('jiesha · arriving.year', '1 4', 'QC-013 QC-003',
  'You take each chance the moment you see it and move on before you have signed what you started. Your work stays yours longer when you mark it early.',
  '"Through sheer speed" was fronted, "before most people have looked up" let others act, and the participle said two opposite things in one sentence.')
e('jiesha · reading.day.coming', '5 3', 'QA-004 QA-003',
  'In the home you build from your mid-thirties you spot good chances for your household early and move on them at once. While you chase the next thing, you give the home you already have less of your attention. You keep more of what you win when you tell a partner the plan first.',
  'Span: "after your mid-thirties" is false at thirty-five. "Before anyone else has made up their mind" was the chip\'s phrase; the close now rests on the reader telling, not on a partner hearing.')
e('jiesha · reading.day.lived', '6', 'QA-006',
  'Through your mid-thirties and forties you moved fast on every good chance for your home, settling things in a day. While you chased the next one, some of what you already had went unguarded. You know now that a chance pays most when you keep hold of what it brings.',
  'QA-006\'s text: deciding alone is the Thunder Champion\'s cost; the Swift Hunter\'s is leaving what is yours unguarded.')
e('jiesha · reading.day.now', '1', 'item 1 read',
  'Under your own roof you act on a good chance for the household the day it turns up. Your mind is made up before anyone at home has caught on, which leaves what you already have unwatched. You do your best at home when the plan is spoken before the move is made.',
  '"Before anyone at home has caught up you have decided" was fronted.')
e('jiesha · reading.hour.now', '3 5', 'QA-003 QC-001',
  'A chance catches your eye first at this stage of life, and you act on it while it is fresh. You hand much of what you start to the people after you, and your part in it goes unnamed unless you name it yourself. You still want to be the first to move.',
  '"Before anyone else has thought it through" was the chip\'s phrase; off the "At this stage of life" opener (hour.now).')
e('jiesha · reading.hour.coming', '6', 'QA-016 QC-027',
  'When you come to your late forties you spot a good chance quickly and move faster than most people around you. Much of the work you begin passes to others to finish, and the credit goes with it. You want your ideas to travel with your name still on them.',
  '"Half your age" pointed at ageing (hard news, QC-027); "still" assumed the trait for a coming reader, and the pride close hung on what others know (QA-016). QA-016\'s close, QC-027\'s first sentence.')
e('jiesha · reading.year.lived', '7 3', 'QC-035 QA-003',
  'In class and in your first home you grabbed a chance the moment you saw it. Racing on to the next idea before you had claimed the last, you left your part unsaid. You move first to this day and mind more now whose name is on the work.',
  'QC-035\'s exact TWEAK for the second sentence; the first no longer says the chip\'s "before anyone else".')
e('jiesha · reading.year.now', '3', 'QA-003',
  'At school and at home you see a chance and grab it at once. Classmates who speak first end up with credit for your ideas, and that stings. You are the first to move in your class, and that speed belongs to you.',
  '"Before the others have decided" was the chip line nearly word for word.')

# ── jinyu · the Golden Courtier ──
e('jinyu · arriving.decade.now', '7', 'QA-038 QC-034',
  'This decade you carry yourself with an easy polish and choose well without having to think about it. Enjoying the ease, you lose some of your hunger for hard work.',
  'The exact TWEAK (QA-038, QC-034): "inside it" dropped.')
e('jinyu · arriving.decade.coming', '3', 'QC-020',
  'In your next decade you notice well-made things first and choose them for every part of your day. You earn trust with your taste in those years and push yourself less the more you enjoy the ease.',
  'QC-020\'s text: the first sentence restated the chip ("Surer of eye and easier in manner") and "hard to push past" was unclear.')
e('jinyu · arriving.year', '1 2', 'QA-001',
  'You bring an easy grace to how you dress, speak and greet people. Your manner carries you further than effort does.',
  '"In company" was fronted, "than usual" dropped, and "Relying on manner more than effort" was a second fronted phrase.')
e('jinyu · reading.month.now', '5', 'QC-001',
  'You dress well at work and in study, keep good company and have a manner people trust. You find it easy to coast on that when you could be climbing. You want grace and ease, and you have more of both than most people your age.',
  'Off the "Where you study or work" opener (month.now).')

# ── kongwang · the Empty Seat (lightness as size, said once a card) ──
e('kongwang · line.arriving', '6', 'QC-004',
  'You work beside an empty seat and feel both gains and hardships run lighter.',
  SM + 'item 6 (QC-004): "take gains and hardships more lightly" turned a size into an attitude.')
e('kongwang · arriving.decade.now', '6', 'QC-005 QA-026',
  'This decade you work toward what you want and get much of it late or small. With the rough stretches lighter too, you build on what is already in your hands.',
  '"Tired of the waiting" credited the lightness to weariness, "it" had no referent, "slowly or small" did not match, and the seat image repeated its chip on one card.')
e('kongwang · arriving.decade.coming', '6', 'QC-006 QA-034',
  'In your next decade you reach for things and get them later or smaller than you hope. You find the rough stretches of those years lighter too, and you lean on what you already have.',
  'QC-006: "late or thinner" broke the parallel, and "taking both more calmly" made the void an attitude. "Find … lighter" for the auditor\'s "feel … lighter".')
e('kongwang · arriving.year', '1 2', 'QA-001',
  'You chase what you want with steady effort and get it in smaller pieces than you planned. Hard times cost you less as well.',
  '"Through all your chasing" and "The hard parts you feel less" were fronted; "than usual" dropped. "Later or lighter" would share a five-word run with the coming decade unit.')
e('kongwang · reading.hour.now', '6 5', 'QC-009 QC-001',
  'What you push hardest to give the people after you lands late or light, with an empty seat beside you. The hard weights of this stage press on you less as well. You want something solid to leave them, and you look for it among the things you have made.',
  'QC-009: the seat and the weights were the subjects of two of three sentences, and "sit more lightly" was the third "more lightly" on the card. Off "From your late forties on," (item 5).')
e('kongwang · reading.hour.coming', '6 5', 'QC-010 QC-001',
  'In the years from your late forties you work with an empty seat at your side, and what you hope to hand on pays you back slowly. You wait longer than you planned for the people after you to take up your work, and the waiting wears on you. What you want in those years is one finished thing they keep using.',
  'QC-010\'s text, off the "From your late forties" opener (item 5): the seat and "the reward" no longer act.')
e('kongwang · reading.month.now', '6 5', 'QC-007 QC-001',
  'You push for results in study and at work that arrive late or light. You get little back for the hours you spend waiting on them. The knocks of these years feel smaller as well, and you keep going.',
  'Off "In study and at work" (QC-001\'s own example). "You take the knocks … more lightly" was an attitude and a third "more lightly" on the Empty Seat\'s own card; now a size.')
e('kongwang · reading.year.lived', '6', 'QC-007',
  'In your first home and at school you reached for things that came late or came small. The hard days of those years weighed less on you too. You grew up wanting something solid to hold, and you still look for it first.',
  '"Got through the hard days … more lightly" was a third "more lightly" beside the chip and the note; now a size.')

# ── lu · the Rice Planter ──
e('lu · line', '6', 'QA-022',
  'You make your way with a skill that is yours.',
  'The chip is shared by every gate, including the Year now reading for a child, who earns no living. QA-022\'s "You trust what you earn" keeps "earn", so the chip says "make your way".')
e('lu · arriving.decade.now', '4', 'QA-029 QC-015',
  'This decade you take on work that stretches what you know and see it through yourself. In these years you prefer to work alone and trust your own hands most.',
  '"Even when help is offered freely" had a third party offer help; both auditors\' fixes still turn down offered help, so the help is left out.')
e('lu · arriving.decade.coming', '4', 'item 4 read',
  'In your next decade you lean on what your own hands know how to do and ask for little help. You come to trust that skill in those years more than any shortcut.',
  '"Turn down more help than you take" presupposed help being offered.')
e('lu · arriving.year', '2 1', 'QA-001',
  'You rely on a skill you already have and do more of your work alone. Each time you finish a piece of it on your own, you feel steadier.',
  SM + 'item 2: "than usual" dropped (this is not one of the three kept), and "In your own work" was a fronted phrase.')
e('lu · reading.day.coming', '7', 'QA-037',
  [('What you build in these years holds', 'What you build in those years holds')], 'The exact TWEAK (QA-037): a coming reading says "those years".')
e('lu · reading.day.lived', '4', 'QC-002',
  'From your mid-thirties into your forties you ran the household on what you earned, using skill nobody had handed you. You carried the whole load yourself and found it harder to ask for help than to do the work. You judge a good week even now by what your hands made.',
  '"Even when the offer was made" needed someone to have offered.')
e('lu · reading.day.now', '6', 'QA-015 QC-033',
  'Since your mid-thirties you have run your home on a living you built yourself. That independence steadies you, and it makes asking anyone at home for help feel like losing ground. You do best at home in the evenings when work and the household each get their own hours.',
  AP + 'item 6 (QA-015, a close whose subject was "your evenings"). QC-033\'s exact TWEAK. The line is also a sample line the owner saw.')
e('lu · reading.hour.coming', '6 5', 'QA-025 QC-001',
  'You live by the craft you know best from your late forties, more than by any employer. The years you spent learning it show in everything you finish, and handing any of it to others comes hard. You do best in those years at the work you already know.',
  'QA-025\'s text ("get back the years" read as recovering lost time), off the "From your late forties" opener.')
e('lu · reading.hour.now', '6 5', 'QA-027 QC-001',
  'Skill you spent decades sharpening still carries you, and people come to you for it. The people after you watch how you work more than they listen to what you say. You stand on what you built at this stage and ask for little.',
  'QA-027\'s text ("you earn" is not true from forty-eight to past eighty), off "From your late forties on,".')

# ── taohua · the Blossom Charmer ──
e('taohua · arriving.year', '1 2 4', 'QA-031 QC-012 QA-001',
  'In every circle you join, you win people over quickly and say yes to more places than you have evenings for. Your time goes less to notice you never asked for and more to the people you chose.',
  'QC-012\'s text without "than usual": "To notice you never asked for" was fronted and "are wanted" had others act.')
e('taohua · arriving.decade.now', '1', 'item 1 read',
  'This decade you are easy to like and warm up a group within minutes of joining it. You draw more eyes than you want and tire of the ones you never asked for.',
  '"Drawing more eyes than you want, you tire" was fronted.')
e('taohua · arriving.decade.coming', '1', 'item 1 read',
  'In your next decade you draw people in and make friends with less effort than before. Even with no time left, you find it hard to turn a kind face away.',
  '"With more notice than you have time for, you find" was fronted.')
e('taohua · reading.day.coming', '5', 'QA-004',
  [('In the home you build after your mid-thirties', 'In the home you build from your mid-thirties')], 'Span (QA-004): the rest as it stands.')
e('taohua · reading.day.lived', '4', 'QC-002',
  'Across your mid-thirties and forties you kept the same easy charm at home and drew people in wherever you went. Keeping that extra attention outside your door took more care than you had planned. You still know how to be liked, and you know now where that belongs.',
  '"A home people liked to visit" needed visitors to have existed.')
e('taohua · reading.hour.lived', '4', 'item 4 read',
  'In your late forties and after, you kept your charm and made new friends easily, and the people after you sought your company. You drew more notice than you wanted. You still start conversations with ease wherever you go.',
  '"The friends you made late in life sought" had them act and leaned on "late in life".')
e('taohua · reading.year.lived', '7', 'QA-036',
  [('were at the middle of things', 'were in the middle of things')], 'The exact TWEAK (QA-036).')

# ── tiande · the Heavenly Guardian ──
e('tiande · arriving.decade.now', '4', 'QC-003',
  'In this decade you stay steady when things get hard and are back on your feet quickly. You feel safer in these years than you did before and show it in the risks you accept.',
  '"You find a setback smaller than you feared" presupposed a setback arriving.')
e('tiande · arriving.decade.coming', '4', 'QA-019',
  'In your next decade you take hard turns more lightly than you brace for, and you stay calm while they pass. You learn the most in those years when you name what each one asked of you.',
  SM + 'item 4 (QA-019): "each narrow escape" forecast near misses. QA-019\'s text.')
e('tiande · arriving.year', '4 1', 'QA-018 QC-017 QC-003',
  'You keep steady when something goes wrong and stay calmer than you thought you would. Once it is over, you move on without dwelling on the cause.',
  '"Through a tight spot … taking bad news" presupposed a tight spot and news arriving, and was fronted. QC-017\'s shape without "bad news" (an incoming event).')
e('tiande · reading.day.lived', '4 1', 'QC-002',
  'Across your mid-thirties and forties you weathered the hard seasons at home better than you had reason to. You let trouble under your roof pass quickly and never looked closely at some of it. You came away with the calm of knowing your home held through it.',
  SM + 'item 4 (QC-002): "quarrels under your roof" needed someone to quarrel with. QC-002\'s "trouble", with its fronted "some of it you never looked at" put in plain order (item 1).')
e('tiande · reading.hour.coming', '6', 'QA-005',
  'Hard turns in your work leave barely a mark on you once you reach your late forties. Because each one passes you so lightly, you say little to the people after you about how near it came. You pass the most on when you tell them.',
  'QA-005\'s text with its opener varied (item 5, Hour coming): trouble that had "lost its edge" could not then come "near", and two images sat in a row.')
e('tiande · reading.year.lived', '1', 'item 1 read',
  'As a child you shook off upsets at home and at school faster than other children did. In no time you were back at play and felt no need to learn what went wrong. You grew into someone who trusts that things come right in the end.',
  '"Back at play before you had thought … you felt" was fronted.')

# ── tianxi · the Joyful Herald ──
e('tianxi · arriving.decade.now', '4', 'QA-030 QC-016',
  'This decade you give your days a festive edge and find a reason to celebrate in the smallest win. Some quiet weeks go to it, and you gather people around every occasion.',
  '"A circle that knows how to celebrate" gave the gain to others; "a friend\'s good news" had a third person bring news. One ", and you" a unit.')
e('tianxi · reading.day.lived', '4', 'QC-002 (read)',
  'At home in your mid-thirties and forties you were quick to mark any good news and threw your door open for it. Quiet evenings you needed for yourself went to planning the next occasion. You learned in those years how to make anyone feel welcome.',
  '"Where people gathered" and "went to the visitors" needed a household and visitors to have existed.')
e('tianxi · reading.hour.lived', '4', 'item 4 read',
  'In your late forties and after, you gave the people after you a reason to come back and hosted every gathering yourself. Planning the next one filled the time between more than you meant it to. You still know how to turn a plain day into an occasion.',
  '"The family gatherings centred on you" presupposed a family; the reader hosts now.')

# ── tianyi · the Noble Helper ──
e('tianyi · arriving.decade.coming', '4', 'QA-028 QC-019',
  'In your next decade you are readier to approach people of standing, and you lean on their word more than on your record. In those years you are tempted to let that backing stand in for work of your own.',
  'QA-028\'s text: "a word from one of them carry you" had a third person\'s word act.')
e('tianyi · reading.day.coming', '5', 'QA-004',
  [('In the home you build after your mid-thirties', 'In the home you build from your mid-thirties')], 'Span (QA-004): the rest as it stands.')
e('tianyi · reading.day.lived', '4', 'QC-002',
  'At home in your mid-thirties and forties you asked plainly for help from people of standing whenever you needed it. You settled faster that way than you would have alone, skipping some of the slow building. You are thankful to this day, and you say so.',
  '"Whenever your household needed help" needed a household of others.')
e('tianyi · reading.hour.now', '7 5', 'QC-036',
  [('From your late forties on, you still ask', 'Even now you ask'), ('If you lean on it too long', 'If you lean on that help too long')], 'The exact TWEAK (QC-036), and the opener off "From your late forties on," (item 5, Hour now).')

# ── wangshen · the Masked Actor ("further than you show" stays in the decade chip and the approved Month now reading) ──
e('wangshen · line', '3', 'QA-003 QC-021',
  'A quiet strategist, you keep your deepest plans to yourself.',
  'The gate chip said "further than you show", which the approved Month now reading says too ("three moves further than you let on") and the decade chip says again. The approved reading is left as it is, so the chip takes another angle.')
e('wangshen · arriving.decade.now', '3', 'QA-003',
  'This decade you keep your real plan to yourself until it is ready. You tell the people nearest you last, and you choose with care the one person you tell first.',
  '"Think much further than you let people hear" restated the decade chip.')
e('wangshen · arriving.decade.coming', '3 1', 'QC-021',
  'In your next decade you keep more of your thinking to yourself and settle each plan long before you mention it. You let the people close to you in on your plans late and find the silence harder on them than on you.',
  'QC-021\'s first sentence; "Late in telling the people close to you, you find" was fronted.')
e('wangshen · arriving.year', '1 3', 'QA-003 QC-021',
  'You do your thinking alone and say little at the table until your plans are ready. With the people closest to you, you hold your reasons back and feel the distance the wait opens.',
  '"Through long, quiet thinking" was fronted, and "plan far past anything you say" was the chip\'s phrase a third time.')
e('wangshen · reading.day.coming', '3', 'QA-003',
  'In your mid-thirties and forties you weigh every household choice on your own before you say a word. A partner hears your thinking only once the choice is made, and the gap feels like distance to them. You plan best for a home when you have had time to think alone first.',
  '"Work out far more … than you ever say" was the chip\'s frame.')
e('wangshen · reading.day.lived', '4 1', 'QC-002',
  'Through your mid-thirties and forties you kept your plans close at home. You announced each decision only after you had made it, with all the weighing done alone. You share a plan sooner now, while it is still open.',
  'QC-002\'s text: "leaving the household guessing" needed a household; "Each decision you announced" was fronted.')
e('wangshen · reading.hour.now', '3', 'QC-029 QA-003',
  'With the people after you, you work out the long plan and keep most of it to yourself. You give your reasons last, once the plan is already under way. You have a mind built for the long view, and at this stage you trust it.',
  'QC-029\'s second sentence; "think further on than any of them guesses" was the chip\'s phrase.')
e('wangshen · reading.hour.coming', '3', 'QA-017 QC-030',
  'You play a long game in your work once you reach your late forties and keep your plans close. The people after you hear your reasons late, and some of what you know stays unshared. You choose in those years which of them hears the whole plan.',
  'Opener varied (item 5, Hour coming). QA-017\'s first two sentences (no chip restatement) and QC-030\'s close (the reader chooses; the old close was circular).')
e('wangshen · reading.hour.lived', '3', 'QA-003',
  'From your late forties you thought further ahead than you ever had and kept much of it from view. The people after you learned your reasons late or pieced them together alone. What you hold from those years is a long-range mind and a careful choice about who sees it.',
  '"Planned well past what you showed" was the chip\'s phrase.')
e('wangshen · reading.month.coming', '3', 'QA-003',
  'Between your late teens and your early thirties you work out your next moves at work and in study long before you share them. Your colleagues learn what you were thinking only after you have moved. You do your sharpest work in those years when a plan needs to stay quiet for a long time.',
  '"Plan well past what you show" was the chip\'s phrase.')
e('wangshen · reading.month.lived', '1', 'item 1 read',
  'As a student and then at work you kept your real plans behind a calm face. Friends and colleagues heard what you meant to do only once it was done. You have a strategist\'s patience from those years, and you use it daily.',
  '"Only once it was done did you tell" was an inverted, fronted phrase.')
e('wangshen · reading.year.lived', '3', 'QA-003',
  'In your first home you worked things out quietly and said little about them. You kept what you knew to yourself long after you knew it. You grew up with a private depth, and it is the part of you that plans.',
  '"Thought much further than you said" was the chip\'s phrase.')
e('wangshen · reading.year.now', '3', 'QA-003',
  'At school and at home you have plans of your own, and you keep them quiet until they are ready. The adults around you hear about them late. You feel safest when not everything about you is on view.',
  '"Your mind runs further than what you say" was the chip\'s phrase.')

# ── wenchang · the Bright Scholar ──
e('wenchang · arriving.year', '2 1', 'QA-001',
  'You read and write with ease, whatever the page is for. Your clearest thinking happens with a pen in your hand.',
  SM + 'item 2: "than usual" dropped (not one of the three kept), and "In reading and writing you move" was a fronted phrase.')
e('wenchang · reading.day.coming', '5', 'QA-004',
  [('In the home you build after your mid-thirties', 'In the home you build from your mid-thirties')], 'Span (QA-004): the rest as it stands.')
e('wenchang · reading.day.lived', '4', 'QC-002',
  [('and you gave the page hours the household wanted', 'and you gave the page hours you had meant for home')],
  '"The household wanted" needed household members to have existed.')
e('wenchang · reading.day.now', '3', 'item 3 read',
  [('and you keep your mind sharp on paper', 'and you keep notes on every question')],
  '"Sharp on paper" said the chip\'s "on paper" again on the card.')
e('wenchang · reading.hour.now', '6', 'QC-026',
  'From your late forties on, you stay quick on paper and put hard questions into words before anyone else does. You keep some company at arm\'s length because study pulls at you. What you write now is how the people after you come to know your thinking.',
  SM + 'item 6 (hard news): "remember your thinking" read as being remembered after death. QC-026\'s text.')
e('wenchang · reading.month.now', '5', 'QC-001',
  'You get through exams and reports faster than most people around you. You trust what is written more than what colleagues tell you, and you miss what they know. You want to understand things, and language is how you get there.',
  'Off "In study and at work" (QC-001\'s own example).')

# ── yangren · the Ram Warrior ──
e('yangren · arriving.decade.now', '4 3', 'item 4 read',
  'This decade you hold your ground and protect what matters to you with a fierce will. You do not give way, and underneath it you want your own people kept safe.',
  '"Where others give way" and "when you are pushed" had others act.')
e('yangren · arriving.decade.coming', '4', 'item 4 read',
  'In your next decade you dig in hard once you decide something is yours to protect. You push back harder than you mean to, and you choose which stands are worth taking.',
  '"Some people who meant to help" had third persons act.')
e('yangren · arriving.year', '1 3', 'QA-032',
  'You push back fast whenever something of yours feels at risk. Your stand is strongest on the few things truly worth guarding.',
  'QA-032\'s TWEAK opens "With a fierce will", which the gate\'s year opener rule refuses; "fierce will" is also the decade unit\'s phrase. The first sentence is the TWEAK\'s; its close is said as "Your stand is strongest" so the unit does not open both sentences on "You".')
e('yangren · reading.day.lived', '4', 'item 4 read',
  'Through your mid-thirties and forties you were the one who stood guard over the household. You held firm over the large things and were just as firm over small things at your own table. You are prouder of the home you guarded than of any single stand.',
  '"When your home was pushed" needed someone to have pushed.')

# ── yima · the Post Rider ──
e('yima · arriving.year', '1', 'QA-033',
  'You look for a new place or a new way of filling your days. Settling down waits a little longer, and you are happier for the motion than you guessed.',
  'QA-033\'s TWEAK opens "With a restless streak", which the gate\'s year opener rule refuses, so the unit opens on the reader. The second sentence keeps the TWEAK\'s words with "Settling down" as its head, so both sentences do not open on "You".')
e('yima · reading.hour.now', '5', 'QA-024 QC-001',
  'New places and new kinds of work keep drawing you at this stage of life, while others your age stay put. The people after you get less of your time than they would like, because you are seldom in one place for long. You pass on a readiness for new ground at any age.',
  'Off the "At this stage of life" opener; QA-024\'s plain cost for "the gaps between one move and the next" (a riddle), worded apart from the lived reading.')
e('yima · reading.year.lived', '4', 'QA-023 QC-023',
  'As a child you were the restless one in your first home, and you took to new places and new faces faster than other children did. You found staying put harder than starting again. You still have an ease with change that others have to work for.',
  SM + 'item 4 (QA-023): "a new street" assumed a house move. QA-023\'s text.')
e('yima · reading.year.now', '4', 'QA-023 (read)',
  [('a new class or a new street', 'a new class or a new game')], '"A new street" assumed a house move here too.')

# ── yuede · the Moon Mender ──
e('yuede · arriving.decade.coming', '4', 'QA-020',
  'In your next decade you put more things right than before and find a use in whatever goes wrong around you. You come away from a bad turn with something gained, though you also carry repairs that belong to others.',
  'QA-020\'s text: "From each loss" forecast losses.')
e('yuede · arriving.year', '1', 'item 1 read',
  'You make something of whatever goes wrong and waste little of a bad patch. Your kindness goes further than the moment asks, and you pick up a few repairs that are not yours.',
  '"In kindness you go further" was fronted.')
e('yuede · reading.hour.coming', '6', 'QA-013 QC-028',
  'By your late forties you have a gift for salvage in your work and make failed plans the ground for new ones. The people after you bring you what they broke, and the load gets heavy. You give them the most in those years by showing them how you mend.',
  'QA-013\'s text with its opener varied (item 5, Hour coming), its close reworded so it shares no five-word run with the Month coming reading: the old close waited on others learning to mend.')
e('yuede · reading.day.lived', '1', 'item 1 read',
  [('Most of the mending you took on yourself', 'Most of the mending fell to you')], 'The fronted object ("Most of the mending you took on yourself") said plainly.')
e('yuede · reading.month.now', '5', 'QC-001',
  [('At work and in study you turn each setback into your next step.', 'Each setback at work and in study becomes your next step.')],
  'Off the "In study and at work" opener family (month.now).')

# ── kuigang · the Thunder Champion ──
e('kuigang · reading.day.lived', '4', 'QC-002',
  'From your mid-thirties into your forties you made choices at home fast and whole, all or nothing. You settled each question the moment it came up and seldom changed course after. You still have the nerve to make the hard call yourself.',
  '"You ended most arguments" and "when others hold back" needed others to have existed.')

# ── item 5, more Hour and Month openers varied so fewer pages stack two cards on one opener ──
e('taohua · reading.hour.coming', '5', 'QC-001',
  [('Once you reach your late forties you stay easy to like and', 'You stay easy to like once you reach your late forties and')], 'Opener varied (Hour coming): the rest as it stands.')
e('jiangxing · reading.hour.now', '5', 'QC-001',
  [('At this stage of life you draw a group together when you lead.', 'When you lead at this stage of life, you draw a group together.')], 'Opener varied (Hour now): the rest as it stands.')
e('wenchang · reading.hour.coming', '5', 'QC-001',
  [('From your late forties you start handing on your gift for words.', 'You start handing on your gift for words in your late forties.')], 'Opener varied (Hour coming): the rest as it stands.')
e('lu · reading.month.now', '5', 'QC-001',
  [('In class or at work you run on skill, and', 'You run on skill in class and at work, and')], 'Opener varied (Month now): the rest as it stands.')
