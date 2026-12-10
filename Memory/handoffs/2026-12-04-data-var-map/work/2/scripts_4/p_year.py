# The year page (AlmanacYearB2.jsx): the catalogue and its three readings. Words by yearResolve.js (REA_20).
from lib import P,F
from p_vars import EL,FN,DOM,PROG,ALSO,AGE
T=lambda k: 'tpl_year · '+k
YN='derived.year_name'; DATE='derived.date'
LIVED='for the year before, read in the past tense (Seeker and Advisor)'
NOW='for this year and the year after'
R='route app-year. '
def sig(reading,part): return R+f'`main.al.yc` holds `.alp-host` and the back row ends "· {reading}". {part}'
KW=[('FUNCTION_METRICS.bars','the first two words: the trait names of the gods of the year stem and of the main hidden stem of the year branch'),(FN,'the third word: the function of the year stem'),('metric.period_keywords.words','the rule that picks the words')]
KWNOTE='Two or three words. periodKeywords (engine/functionMetrics.js:87) takes the bar names of two gods and the name of the function. Read from AlmanacViews.jsx:306 Words.'
LIFTN='liftOf (engine/almanac/index.js) gives one of five steps for the year. Meter, AlmanacViews.jsx:81.'
def back(o=3): return F('Back row: year name','derived',[YN],o,note='`{Fire Horse year} · The energy` and the like. The name drops its leading The (AlmanacYearB2.jsx:106).')
def prog(o=5): return F('Page count and minutes','derived',[PROG],o,note='`k of n · m min` from the card reader. The count changes with the tier and with how many sections the chart draws.')
def lockline(o,frm='seeker'): return F('Lock line: the whole year opens with Advisor','text.template',['code.AlmanacYearB2.lock_whole_year',YN],o,frm=frm,note='Shown to a Seeker on the year after only, which Seeker reads as a portrait. Advisor never sees it. Free sees a fixed line in the same slot.')

# ── the catalogue ──
P('almanac.year',R+'`main.al.yc` holds `div.yc-tile` and no `.alp-host` (page state null in AlmanacYearB2.jsx).',[
 F('Year switch: year names','derived',[YN],[7,8,9],note='×3 tabs: the year before, this year, the year after. Each prints the element and the animal of that year (AlmanacYearB2.jsx:91, YearSwitch in AlmanacViews.jsx:506). Free sees the two outer tabs locked. A paid tier sees the year after from 1 July.'),
 F('Energy tile: scroll strip','image',['image.scroll_strip'],13,note='stripArt(Day Master stem, the element of the year): AlmanacYearB2.jsx:107 and :167. The Day Master beside the energy of the year.'),
 F('Energy tile: year name','derived',[YN],15),
 F('Energy tile: ink dot of the year element','image',['image.dot_sign',('icon.el','the element mark drawn over the dot')],[16,18],note='Dot, AlmanacViews.jsx:65: the ink dot of the element with its mark on it.'),
 F('Energy tile: function line','text.template',['code.AlmanacYearB2.function_line',EL,FN],17,note='`{element} is your {function}`. The Almanac reads the names from STEM_ELEM (engine/calculator.js:30) and FN_OF_FAMILY (engine/almanac/index.js:37), the same five and five as the Reading tab.'),
 F('Energy tile: three keywords','text.vocab',KW,[19,20,21],note=KWNOTE),
 F('Energy tile: lift bead','metric',['metric.lift.step'],[22,24],note=LIFTN+' The bead stands at one of five places on the thread.'),
 F('Energy tile: lift word','text.vocab',['code.almanacResolve.LIFT_WORD'],26),
 F('Zodiac tile: painting of the year','image',[('image.year_sign','when the year sign is painted'),('image.year_element','until then: the painting of the element of the year')],28,
   note='YearArt, AlmanacViews.jsx:301: sectionArt yearsign `{element}_{animal}`, else sectionArt year `{element}`. Planned: one painting a year sign (ASR-3 A). Of the three years the switch shows, the Fire Horse is painted. The Fire Goat is due before 4 February 2027.'),
 F('Zodiac tile: the animal of the year','text.vocab',['code.yearSign.YEAR_ANIMAL'],29,note='Eyebrow `The zodiac · the {Animal}` (AlmanacYearB2.jsx:179). The animal is the year, never the reader.'),
 F('Zodiac tile: headline','text.vocab',[T('title.animal')],30,note='`title.animal.<year sign>` (yearResolve.js:44). Where the unit is missing the tile prints `The {Animal}`.'),
 F('Zodiac tile: dates of the year','derived',[DATE],32,note='From 立春 to the day before the next: periodOf year.'),
 F('Measures tile: part of life name','text.vocab',[DOM],[36,37],note='×6 rows: Career, Wealth, Love, Family, Health, Mind (SIX, AlmanacYearB2.jsx:45), heaviest first. Growth and Social are off the tile (YC2).'),
 F('Measures tile: part of life mark','icon',['icon.dom'],38,note='×6 rows. DOMI, AlmanacViews.jsx:40.'),
 F('Measures tile: weight stroke','metric',['metric.parts_of_life.level'],40,note='×6 rows. BrushLevel level 0 to 3, toned by the direction (readPeriod().domains). A part that is not lit draws the pale wash.'),
 F('Measures tile: state word','text.vocab',['code.AlmanacViews.CUE'],39,note='×6 rows.'),
],fix=[4,6,14,35],labels=['The zodiac · the {Animal}','{Year name}. Read how the year works on you'],
 marks={23:'Lift thread (wash)',41:'Weight stroke (container)'},
 note='A catalogue with no persistent chart data of the reader: every field is read for the picked year, so none is a singleton. The switch offers three years. A year with no written reading falls back to the older layout (ruling 24, obsolete_pages_4.json).')

# ── the energy ──
P('almanac.year.energy.open',sig('The energy','The visible page holds `div.yc-openrow`.'),[
 back(),prog(),
 F('Scroll strip','image',['image.scroll_strip'],6,note='The Day Master beside the element of the year.'),
 F('Dates of the year','derived',[DATE],7),
 F('Headline: year name','derived',[YN],8),
 F('Ink dot of the year element','image',['image.dot_sign',('icon.el','the element mark drawn over the dot')],[9,11],note='Dot, AlmanacViews.jsx:65: the ink dot of the element with its mark on it.'),
 F('Function line','text.template',['code.AlmanacYearB2.function_line',EL,FN],10),
 F('Three keywords','text.vocab',KW,[12,13,14],note=KWNOTE),
 F('Contents: section titles under each part','text.vocab',[T('title.mantra'),T('title.feel'),T('title.makeup'),(T('lived.title.mantra'),LIVED),(T('lived.title.feel'),LIVED),(T('title.react'),'Seeker and up'),(T('lived.title.react'),LIVED),(T('worldname'),'Advisor'),(T('lived.worldname'),'Advisor, the year before'),(T('hexname'),'a reader with a birth hour'),(T('title.hex'),'Advisor with no birth hour')],[19,20,21,22,23,24,25],
   note='×4 rows. Each row joins the titles of its sections with a middle dot (PagedReading, AlmanacDayB1.jsx:139). The part names are fixed labels.'),
],fix=[15,18,26],note='The contents page of the reading. Seeker and Advisor on the year before read the past tense units (prefix lived.).')

P('almanac.year.energy.portrait',sig('The energy','The part guide reads The portrait, or the page holds `div.yc-mantra` or the feel and makeup headings.'),[
 back(),prog(),
 F('Section heading','text.vocab',[T('title.mantra'),T('title.feel'),T('title.makeup'),(T('lived.title.mantra'),LIVED),(T('lived.title.feel'),LIVED)],[9,10,11,12],note='Three sections: the line to keep, how the year feels, what you are made of. The makeup title has no past form.'),
 F('Line to keep','text.reading',[(T('mantra'),NOW),(T('lived.mantra'),LIVED)],[23,24,25,26,27],note='Key `mantra.<year sign>.<function>.<state>` (yearResolve.js:78): the function the year element is to the reader, by its state in the chart.'),
 F('Lift bead','metric',['metric.lift.step'],[28,30],note=LIFTN),
 F('Lift word','text.vocab',['code.almanacResolve.LIFT_WORD'],31),
 F('How the year feels: paragraph','text.reading',[(T('feel'),NOW),(T('lived.feel'),LIVED)],[13,14,15,16,17],note='Key `feel.<year sign>.<function>.<state>` (yearResolve.js:43).'),
 F('What you are made of: paragraph','text.template',[(T('makeup'),NOW),(T('lived.makeup'),LIVED),(EL,'the slots {dm} and {top}')],[18,19,20,21,22],note='Key `makeup.<year sign>.<function>.<state>` (yearResolve.js:40). Slots filled in lower case: {dm} the Day Master element, {top} the largest other energy that is not the year element (line 38).'),
],marks={29:'Lift thread (wash)'},note='Free reads all three sections.')

P('almanac.year.energy.reactions',sig('The energy','The part guide reads The reactions, or the page holds a reaction heading or the reactions lock.'),[
 back(),prog(),
 F('Reaction heading','text.vocab',[(T('title.react'),NOW),(T('lived.title.react'),LIVED+', where a past form is written')],[10,11],frm='seeker',locked=['free'],note='Key `title.react.<reaction>.<function of the year god>` (yearResolve.js:51). At most four reactions a year, one to a page.'),
 F('Reaction heading: classical name','text.vocab',['code.yearReactions.REACTION_ID'],[12,13],frm='seeker',note='Shown small and never explained. The year that feeds a full energy prints none.'),
 F('Reaction paragraph','text.reading',[(T('react'),NOW),(T('lived.react'),LIVED)],list(range(15,28)),frm='seeker',locked=['free'],note='Key `react.<reaction>.<function>.<strong or weak>` (yearResolve.js:50 and 51).'),
 lockline(14),
],labels=['What this year sets off in you opens with Seeker.'],drop_labels=['The whole of the Fire Goat year, with its turning points and its two signs, opens with Advisor.'],
 note='Free sees a lock heading, one line and one button here.')

P('almanac.year.energy.close',sig('The energy','The part guide reads The close, or the page holds `p.yc-close` or `button.yc-codex`.'),[
 back(),prog(),
 F('Closing line','text.reading',[(T('closing'),NOW),(T('lived.closing'),LIVED)],[9,10,11,12],note='Key `closing.<year sign>.<grow, release or even>` (yearResolve.js:78): what the reader does with the element of the year.'),
 F('Next row: headline of the zodiac reading','text.vocab',[T('title.animal')],23,note='The row under the last page that opens the next reading. Free and Seeker see it on this page. Advisor reads the two signs first.'),
])

SIGNBOX='signBox, AlmanacYearB2.jsx:142.'
P('almanac.year.energy.signs',sig('The energy','The part guide reads The two signs or The sign of that year, or the page holds `div.yr-signrow`.'),[
 back(),prog(),
 F('Sign box: hexagram figure','metric',['metric.year_sign.figure'],16,note=SIGNBOX+' Six lines drawn top first, the reader’s own line marked. The reader’s figure comes from yearHexagram (engine/almanac/heluo.js) and needs the birth hour. The world figure is entered by hand for 2024 to 2032 (yearReactions.js:94). Free and Seeker see the reader’s own figure and name, with the reading locked.'),
 F('Sign box: caption','text.vocab',[(T('title.hex'),'the reader’s own sign'),(T('title.world'),'the world’s sign, its part named sign, Advisor')],[17,18]),
 F('Sign box: sign name','text.vocab',[(T('hexname'),'the reader’s own sign'),(T('worldname'),'the world’s sign, Advisor'),(T('lived.worldname'),'the world’s sign of the year before, Advisor')],[19,20,21,22],note='`hexname.<number>` for one of 64. `worldname.<year sign>` for the hand entered world sign of that year.'),
 F('Sign box: Chinese name','text.vocab',['code.heluo.GRID'],23),
 F('World’s sign: part heading','text.vocab',[(T('title.world'),NOW),(T('lived.title.world'),LIVED+', six of the ten parts')],[9,10,12,15],frm='advisor',locked=['seeker'],note='Ten parts, one to a page after the first: sign, mood, light, ends, work, gathers, heard, body, turns, asks (yearResolve.js:62).'),
 F('World’s sign: part paragraph','text.reading',[(T('world'),NOW),(T('lived.world'),LIVED)],[33]+list(range(35,45)),frm='advisor',locked=['seeker'],note='Key `world.<year sign>.<part>`. The same for every reader: it is the sign of the year for everyone.'),
 F('Own sign: heading with no birth hour','text.vocab',[T('title.hex')],13,frm='advisor',note='A reader with no birth hour has no figure. The page prints the title and the one line hex.none.'),
 F('Own sign: paragraphs','text.reading',[T('hex')],list(range(24,33)),frm='advisor',locked=['free','seeker'],note='Two paragraphs on two sections: `hex.<number>` for the sign and `hex.<number>.<line>` for the reader’s line of six. `hex.none` for a reader with no birth hour. Not read for the year before (yearResolve.js:66).'),
 F('Own sign: line heading','text.vocab',[T('title.hexline')],14,frm='advisor'),
 F('Two signs teaser','text.teaser',[T('tease')],34,frm='seeker',note='`tease.advisor.<year sign>`, shown to Seeker only, over the reader’s own figure and one button. Not shown for the year before.'),
 F('Next row: headline of the zodiac reading','text.vocab',[T('title.animal')],53),
],fix=[45],note='Advisor reads both signs. Seeker sees one line, the own figure and a button. Free sees the own figure and a button. The year before shows the world’s sign only.')

# ── the zodiac ──
PAINT=[('image.year_sign','when the year sign is painted'),('image.year_element','until then: the painting of the element of the year')]
P('almanac.year.zodiac.open',sig('The zodiac','The visible page holds `img.yc-art` or `p.yc-lunar`.'),[
 back(),prog(),
 F('Painting of the year','image',PAINT,6,note='useArtSrc(sectionArt yearsign `{element}_{animal}`, sectionArt year `{element}`), AlmanacYearB2.jsx:100. Planned: one painting a year sign (ASR-3 A). One of the three years on the switch is painted today.'),
 F('Dates of the year','derived',[DATE],7),
 F('Headline: year name','derived',[YN],8),
 F('Lunar year line','text.template',[(T('lunar'),NOW),(T('lived.lunar'),LIVED),YN,DATE],[9,10],note='`lunar.before` or `lunar.after`, by whether the Lunar New Year falls before or after 立春 (yearResolve.js:74). Slots: {name}, {start}, {lny}.'),
 F('Contents: section titles under each part','text.vocab',[T('title.animal'),T('title.seasons'),(T('lived.title.seasons'),LIVED),(T('title.star'),'Seeker and up'),(T('lived.title.star'),LIVED+', where a past form is written'),(T('title.meet'),'Seeker and up, a year with a rare meeting'),(T('lived.title.meet'),LIVED)],[12,13,14],note='Up to five rows: the animal and the seasons, the stars, the meetings, the turning points, month by month. Titles joined with a middle dot.'),
],fix=[11,16,19],labels=['The meetings'],note='The contents page of the zodiac reading.')

P('almanac.year.zodiac.animal',sig('The zodiac','The part guide reads The animal and the seasons, or the page holds the animal or the seasons heading.'),[
 back(),prog(),
 F('Section heading','text.vocab',[T('title.animal'),T('title.seasons'),(T('lived.title.seasons'),LIVED)],[9,10,11],note='Two sections. `title.animal.<year sign>` holds its own past form for a year already lived (What the Snake brought).'),
 F('What the animal brings: paragraph','text.reading',[(T('animal'),NOW),(T('lived.animal'),LIVED)],[12,13,14,15,16,17],note='Key `animal.<year sign>.<landing kind>.<gate>` or `.none` (yearResolve.js:39 and :44): the landing that leads the year on the chart, or no landing.'),
 F('The seasons: paragraph','text.reading',[(T('seasons'),NOW),(T('lived.seasons'),LIVED)],[18,19,20,21,22],note='Key `seasons.<year sign>.<function>.<grow, release or even>` (yearResolve.js:44).'),
],fix=[8],marks={8:'Part {k} of {n}'})

STARSEL='div.alp-host > section.alp.paper > div.alp-sec > h2.paper-h2.yc-h2'
P('almanac.year.zodiac.stars',sig('The zodiac','The part guide reads The stars or The meetings, or the page holds a star heading, a meeting heading or the stars lock.'),[
 back(),prog(),
 F('Star heading','text.vocab',[(T('title.star'),NOW),(T('lived.title.star'),LIVED+', where a past form is written')],[9,10],frm='seeker',locked=['free'],note='`title.star.<star>`: a star the year brings that the chart does not hold (arrivingStars, yearResolve.js:56). One star to a page.'),
 F('Star heading: Chinese name','text.vocab',['code.stars.STARS'],11,frm='seeker'),
 F('Star paragraph','text.reading',[(T('star'),NOW),(T('lived.star'),LIVED)],list(range(13,24)),frm='seeker',locked=['free']),
 F('Meeting heading','text.vocab',[(T('title.meet'),NOW),(T('lived.title.meet'),LIVED)],[],frm='seeker',locked=['free'],sel=STARSEL,note='Not met in the walk: a rare meeting of the year with the reader’s own pillars, four kinds (yearSign.js:53 to 56). Drawn by the same topic() call as a star, under the part The meetings (AlmanacYearB2.jsx:256), on a page of its own.'),
 F('Meeting paragraph','text.reading',[(T('meet'),NOW),(T('lived.meet'),LIVED)],[],frm='seeker',locked=['free'],sel='div.alp-host > section.alp.paper > div.alp-sec > p.paper-p',note='Not met in the walk. `meet.<kind>` (yearResolve.js:57).'),
 lockline(12),
],labels=['The stars this year sends you and its turning points, with their dates, open with Seeker.','The stars of that year and its turning points open with Seeker.'],
 drop_labels=['The whole of the Fire Goat year, with its turning points and its two signs, opens with Advisor.'],fix=[6,7],marks={7:'Part {k} of {n}'},
 note='Free sees a lock heading, one line and one button. The lock line written for a lived year (AlmanacYearB2.jsx:270) can never show: Free reads this year only.')

P('almanac.year.zodiac.turns',sig('The zodiac','The page holds `div.yr-turns`.'),[
 back(),prog(),
 F('Turning points heading','text.vocab',[(T('title.turn'),NOW),(T('lived.title.turn'),LIVED)],[9,10],frm='seeker',locked=['free'],note='Free sees one lock line for the stars and the turning points in the place of this section.'),
 F('Turning point: dates','derived',[DATE],[11,16],frm='seeker',note='×3 rows: the first and last day of the month that turns the year (turningPoints, yearReactions.js:84).'),
 F('Turning point: line','text.reading',[(T('turn'),NOW),(T('lived.turn'),LIVED)],[12,13,14,15],frm='seeker',locked=['free'],note='×3 rows. Key `turn.<double, clash or loud>.<grow, release or even>` (yearResolve.js:58).'),
],fix=[8,23],marks={8:'Part {k} of {n}'})

P('almanac.year.zodiac.months',sig('The zodiac','The page holds `div.al-signs` (twelve cells) or `div.yc-decade`.'),[
 back(),prog(),
 F('Month strip: ink dot of each month','image',['image.dot_sign',('icon.el','the element mark drawn over the dot')],[10,15,16],note='×12 cells. Ribbon, AlmanacViews.jsx:217: each month of the year shows the ink dot of its element (m.months, almanacResolve.js:182).'),
 F('Month strip: month letter','derived',[DATE],[12,21,22],note='The first letter of the month a solar month starts in.'),
 F('Month strip: sign of the month','icon',['icon.sign'],23,note='Shown when the month is loud enough (loud 2 or more). Sign, AlmanacViews.jsx:51: the kind of the lead of the month. A month takes six landings or Void, never a star.'),
 F('Decade heading: year of the decade','derived',['metric.decade_strip.position'],9,note='`Your decade, year {k} of 10` (AlmanacYearB2.jsx:266), k from m.decade.yearOf (almanacResolve.js:194).'),
 F('Decade beads','metric',['metric.decade_strip.position'],11,note='BeadCount k of 10.'),
 F('What lies ahead: date','derived',[DATE],[18,19],note='×3 rows at most: a date for next year, a year for a gate or a decade.'),
 F('What lies ahead: ink dot','image',['image.dot_sign',('icon.el','the element mark drawn over the dot')],[13,14],note='Dot, AlmanacViews.jsx:65: the ink dot of the element with its mark on it.'),
 F('What lies ahead: line','text.template',['code.almanacResolve.ahead',EL,'code.positions.GATES',AGE],17),
],fix=[7,8],marks={7:'Part {k} of {n}'},note='Advisor only, and only for this year: the month ribbon and the decade are engine marks with no written unit (REA_20 §7a).')

# ── the measures ──
P('almanac.year.measures.open',sig('The measures','The visible page holds `div.yc-sixbox`.'),[
 back(),prog(),
 F('Dates of the year','derived',[DATE],6),
 F('Six strokes: part of life name','text.vocab',[DOM],[9,10,16,17],note='×6 rows, heaviest first. For Seeker and Advisor a row with a page of its own is a button.'),
 F('Six strokes: part of life mark','icon',['icon.dom'],[11,18]),
 F('Six strokes: weight stroke','metric',['metric.parts_of_life.level'],[15,21],note='×6 rows. Level 0 to 3 and a direction.'),
 F('Six strokes: state word','text.vocab',['code.AlmanacViews.CUE'],[12,19]),
 F('Other parts list: part of life name','text.vocab',[DOM],25,frm='seeker',note='Growth or Social, when the year has a reading for one of them (AlmanacYearB2.jsx:286).'),
 F('Other parts list: part of life mark','icon',['icon.dom'],26,frm='seeker'),
 F('Quiet and also touched line','text.template',[(ALSO,'the year page holds its own copy of the two frames, Quiet first: AlmanacYearB2.jsx:315'),DOM],28,frm='seeker'),
 F('Teaser for the rest of the year','text.teaser',[T('tease')],24,note='`tease.seeker.<year sign>`, shown to Free only, with one button.'),
 lockline(23),
],fix=[7,8],marks={14:'Weight stroke (container)',20:'Weight stroke (container)'},
 note='The six strokes are the contents of this reading. The headline has two fixed forms, for a year in progress and for a year lived.')

P('almanac.year.measures.domain',sig('The measures','The page holds `span.yc-partbar` or a part of life or landing heading.'),[
 back(),prog(),
 F('Part guide: parts of life','text.vocab',[DOM],[6,7],frm='seeker',note='The parts of this reading are the parts of life that have a page, in the order of the strokes.'),
 F('Weight stroke of the part','metric',['metric.parts_of_life.level'],[8,10],frm='seeker',note='PartBar, AlmanacYearB2.jsx:50.'),
 F('State word of the part','text.vocab',['code.AlmanacViews.CUE'],9,frm='seeker'),
 F('Section heading','text.vocab',[(T('title.domain'),'a part of life the year god rules'),(T('title.land'),'a landing on a gate')],[13,14,15,16,17,18],frm='seeker',locked=['free'],note='`title.domain.<part of life>` or `title.land.<gate>`. Neither has a past form.'),
 F('Landing heading: classical name','text.vocab',['code.almanac.BOND_KIND'],12,frm='seeker',note='Shown small beside a landing heading and never explained.'),
 F('Part of life: paragraph','text.reading',[(T('domain'),NOW),(T('lived.domain'),LIVED)],list(range(19,26))+[31],frm='seeker',locked=['free'],note='Key `domain.<god of the year stem>.<part of life>` (yearResolve.js:53): the three parts the god rules.'),
 F('Landing: paragraph','text.reading',[(T('land'),NOW),(T('lived.land'),LIVED)],[26,27,28,29,30,32],frm='seeker',locked=['free'],note='Key `land.<landing kind>.<gate>` (yearResolve.js:55): one for each gate the year branch lands on, read under the part of life of that gate.'),
],fix=[33],marks={11:'Weight stroke (container)'})
