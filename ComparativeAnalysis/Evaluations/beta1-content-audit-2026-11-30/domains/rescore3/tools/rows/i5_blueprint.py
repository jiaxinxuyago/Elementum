# Item 5 · the Blueprint (QB-030, QB-018, part 3 "You" runs).
# a) Bond openers (QB-030): the chapter stays in every tensed bond line (DOM-P1, DOM-P2, AU-13), but no opener form leads
#    more than half the bond units of one tense. Coming lines: "In your … Chapter, you" kept on 18 of 37; the harm lines
#    open "Once your … Chapter opens, you", the punish lines "Through your … Chapter, you", the self-punish lines "By your
#    … Chapter, you", and four frame lines name the chapter later in the sentence. Lived and past lines: four of each
#    moved to "Through …", "Since your … opened" or a chapter named later. Item 1's household rewrites keep their opener
#    unless this list moves it (the text here then builds on item 1's).
# b) The missing lines (QB-018): each says what the reader does without that character's habit, never a claim about their
#    whole nature, so it holds whatever the structure and the band (B014 Overfueled Water chart, B087 Rival structure).
# c) Part 3: the seen and inside lines and the close no longer open five to eight in a row on "You": three plain lines,
#    one inside line and no close open on it now.
T = 'TEMPLATED tpl_depth · '
G = 'GOD '
O = 'QB-030: opener varied so "In your … Chapter, you" no longer leads every line of this tense; the chapter is still named and the reader acts.'
ROWS = [
# coming: harm
('QB-030', T+'bond.harm.day_hour.coming', "Once your Late Chapter opens, you smooth over a quiet strain between your home life and the younger people you guide, the complaints nobody says out loud.", O),
('QB-030', T+'bond.harm.month_day.coming', "Once your Home Chapter opens, you notice late evenings and calls on days off wearing at your home life and guard one part of every week from your work.", O),
('QB-030', T+'bond.harm.month_hour.coming', "Once your Late Chapter opens, you make up in person for the small ways your work rubs at the people after you, a missed evening or a forgotten promise.", O),
('QB-030', T+'bond.harm.year_day.coming', "Once your Home Chapter opens, you settle an old irritation from your first home one small argument at a time, whenever it follows you into the life you make.", O + ' Builds on QB-014 (item 1).'),
('QB-030', T+'bond.harm.year_hour.coming', "Once your Late Chapter opens, you hear a tone or a rule from your childhood in how you treat anyone you guide, and smooth it over before it grows.", O),
# coming: punish
('QB-030', T+'bond.punish.day_hour.coming', "Through your Late Chapter, you meet the same argument again and again with those who follow you, and break the loop by changing your own rule first.", O + ' Builds on item 1 ("at home" out).'),
('QB-034', T+'bond.punish.month_day.coming', "Through your Home Chapter, you hold the people closest to you to the demands you make at work, and learn to leave the job at the door.", 'QB-034\'s fix (two punish lines on one branch pair closed on "until you …"), with the varied opener. ' + O),
('QB-030', T+'bond.punish.month_hour.coming', "Through your Late Chapter, you pass the pressure you put on yourself at work to the people you train, easing it once you see them repeat your hardest years.", O),
('QB-030', T+'bond.punish.year_day.coming', "Through your Home Chapter, you hear old house rules from your childhood in your own voice and rewrite them one at a time as they come back.", O),
('QB-030', T+'bond.punish.year_hour.coming', "Through your Late Chapter, you hold the people after you to the standards you were raised on, meeting the same pushback until you decide which rules to keep.", O),
# coming: self-punish
('QB-030', T+'bond.selfpunish.day_hour.coming', "By your Late Chapter, you see your own struggles show up again in the people after you, and break the habit in yourself before they take it on.", O + ' Builds on item 1.'),
('QB-030', T+'bond.selfpunish.month_day.coming', "By your Home Chapter, you take on too much at work and at home and resent it later, catching the habit sooner each time it returns.", O),
('QB-030', T+'bond.selfpunish.month_hour.coming', "By your Late Chapter, you meet an old working habit a second time, but this time you see it coming and turn it down.", O),
('QB-030', T+'bond.selfpunish.year_day.coming', "By your Home Chapter, you meet the quarrel you grew up around again in your own adult life and end it by changing your part in it.", O + ' Builds on item 1.'),
('QB-030', T+'bond.selfpunish.year_hour.coming', "By your Late Chapter, you see your childhood play out again around anyone young in your care and give the old scene a different ending by recognising it early.", O),
# coming: four frames name the chapter later
('QB-030', T+'bond.frame.month_hour.coming', "You carry the drive of your working years into your Late Chapter, with the people you train standing beside you as allies.", O),
('QB-030', T+'bond.frame.year_hour.coming', "You add to something your first home started once your Late Chapter opens, with the people after you working beside you.", O),
('QB-030', T+'bond.frame.year_month_hour.coming', "You carry skills learned in your first home through your career and into your Late Chapter, where the people you train take them forward.", O),
('QB-030', T+'bond.frame.year_month_day_hour.coming', "You watch one story gather weight in your Late Chapter, from your first home through work and the life you make to the people after you.", O + ' Builds on item 1 ("the home you make" out).'),
('read', T+'bond.frame.year_month.coming', "In your Rising Chapter, you start your working life at a run, through doors your family opens for you.", 'Item 1 read: "your parents or siblings" stated siblings the chart cannot know (QD-005\'s fault).'),
# lived
('QB-030', T+'bond.frame.month_hour.lived', "Into your Late Chapter, you have carried the drive of your working years, with the people you trained standing beside you as allies.", O),
('QB-030', T+'bond.frame.year_hour.lived', "Since your Late Chapter opened, you have taken up something your first family started and built on it beside the people after you.", O),
('QB-030', T+'bond.bind.month_hour.lived', "Through your Late Chapter, you have kept the colleagues and skills of your rising years close to you.", O),
('QB-030', T+'bond.clash.month_hour.lived', "Since your Late Chapter opened, you have let go of the career your rising years built and turned toward work that fits the life you lead now.", O + ' "your later life" also left (the label names the chapter).'),
('read', T+'bond.frame.year_month.lived', "In your Rising Chapter, you have started your working life at a run, through openings your family made for you.", 'Item 1 read: "your parents or siblings" stated siblings.'),
# lived_past
('QB-030', T+'bond.frame.year_month.lived_past', "You started your working life at a run in your Rising Chapter, through openings your family made for you.", O + ' Item 1 read: "your parents or siblings" stated siblings.'),
('QB-030', T+'bond.bind.year_month.lived_past', "Through your Rising Chapter, you kept your first family tied to your working life, taking a trade or a contact or a loyalty from home into every job you held.", O),
('QB-030', T+'bond.harm.year_month.lived_past', "You answered your family's quiet doubt about the work you chose with results more than with arguments, all through your Rising Chapter.", O),
('QB-030', T+'bond.clash.month_day.lived_past', "Through your Home Chapter, you changed jobs or moved house whenever your work and your home pulled too hard on the same hours.", O),
# b) the missing lines
('QB-018', G+'bijian · missing', "Standing apart from the group is not a reflex of yours. You take on a job alone by choice, and ask for company without feeling smaller for it.",
 'QB-018: "Going it alone is never your first move" contradicted a chart built on its own element (B014, Water over half). Now the habit the reader does without, not a claim about their strength.'),
('QB-018', G+'jiecai · missing', "Keeping score among friends is not a habit of yours. When a colleague wants the same post, you weigh how much you want it before you decide to race.",
 'QB-018: "Winning for its own sake leaves you cold" was a claim about the reader\'s whole nature; now the habit only.'),
('QB-018', G+'qisha · missing', "Bracing for a test before it comes is not how you work. You meet hard demands as they arrive and learn your limit in the moment rather than in advance.",
 'QB-018: "You do not go looking for a fight" contradicted a Rival structure built on the contest (B087). Now the habit the reader does without.'),
('QB-018', G+'shangguan · missing', "Talking back does not come to you by reflex. You make your case through what you do more than what you say, and the sharp reply reaches you after the meeting ends.",
 'QB-018: "Talking back is not where your force goes" was a claim about the reader\'s nature; now the habit only, the rest kept.'),
# c) part 3
('part 3', G+'bijian · seen.plain', "At first sight you seem to carry your own weight and ask for little help.", 'Part 3 "You" run: the opener varied, the claim kept.'),
('part 3', G+'qisha · seen.plain', "Under pressure you look tough and hard to rattle, the person people send in when the stakes are high.", 'Part 3 "You" run: the opener varied, the claim kept.'),
('part 3', G+'shishen · seen.plain', "To friends you seem easygoing and warm, the one who cooks for everyone and makes hard work look light.", 'Part 3 "You" run: the opener varied, the claim kept.'),
('QB-027', G+'zhengguan · seen.plain', "In public you present as reliable and correct, the one people trust to follow the rules and keep a promise.", 'QB-027\'s fix ("their word" read first as the others\' word, and was the third "word" on a Magistrate page), with the opener varied for the part 3 "You" run.'),
('part 3', G+'qisha · seen.inside', "Where nobody sees, you push yourself toward a harder test than anyone sets you.", 'Part 3 "You" run: the opener varied, the claim kept.'),
('part 3', G+'shishen · seen.inside', "Underneath, you want more comfort than you show, good food and an evening with nothing planned.", 'Part 3 "You" run: the opener varied, the claim kept.'),
('part 3', T+'seen.close', "What sits inside you save for the few people who know you best.", 'Part 3 "You" run: the close no longer opens on "You".'),
]
