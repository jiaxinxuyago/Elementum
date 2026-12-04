# Variables the base does not hold, met on the pages of 2P4. Shared ids of the other builders are reused, not written again.
from lib import N
EL='code.journeyData.EL_NAME'          # coined by 2P1: the five element names
FN='code.k2.K2_FUNCTIONS'              # coined by 2P1: the five function names
DOM='code.positions.DOMAIN_TAXONOMY'   # coined by 2P2: the eight parts of life
PROG='derived.reader_progress'         # coined by 2P2
INPUT='derived.reader_input'           # coined by 2P1
AY='components/dashboard/almanac/AlmanacYearB2.jsx'; AV='components/dashboard/almanac/AlmanacViews.jsx'
YR='components/dashboard/almanac/yearResolve.js'; AR='components/dashboard/almanac/almanacResolve.js'
code=lambda p,k: {'kind':'code','path':p,'key':k}
NIS={'NOT_IN_STATION':'The words live in code and have no station file (ruling 12).'}

N('derived.year_name','derived','Name of a year by its sign (The Fire Horse year, Fire Horse)','JIAZI',60,
  {'kind':'engine','path':'engine/almanac/yearSign.js','key':'yearSign().element and .animal'},
  'yearResolve.js:78 builds `The ${sign.element} ${sign.animal} year`. AlmanacYearB2.jsx:91 builds the switch label `${STEM_ELEM[p.stem]} ${YEAR_ANIMAL[p.branch]}`. Both read the year pillar (periodOf year), so the name ranges over the sixty signs.',
  units=0,written=0,
  notes='Never written: the element name of the year stem joined to the animal name of the year branch (code.yearSign.YEAR_ANIMAL). One name a year sign. The year page shows three at a time (the year before, this year, the year after).')
N('code.yearSign.YEAR_ANIMAL','text.vocab','Name of the year animal (Rat to Pig)','ANIMAL',12,
  code('engine/almanac/yearSign.js','YEAR_ANIMAL'),
  'engine/almanac/yearSign.js:19 YEAR_ANIMAL holds twelve names keyed by the year branch. AlmanacViews.jsx:299 holds a second copy, handed to the year page in its kit. AlmanacYearB2.jsx:179 prints `The zodiac · the {S.animal}`.',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='The animal is the sign of the year, never of the reader (BIZ_07 pillar 1). The hour finder holds its own copy of the twelve names for the twelve hours (code.ChartResonanceScreen.HOURS).')
N('derived.date','derived','A date or a span of dates (3 Feb 2026 to 3 Feb 2027, 5 Jun, 2030)','NONE',0,
  {'kind':'engine','path':'engine/almanac/index.js','key':'periodOf'},
  'AlmanacYearB2.jsx:105 builds the span from S.start and S.end with fmt (AlmanacViews.jsx:45). Line 259 prints the dates of a turning month, line 268 the date or year of what lies ahead.',
  notes='Worked from the calendar and the birth date. Never written.')
N('derived.age','derived','An age of the reader worked from the birth date','NONE',0,
  code(AR,'resolveAlmanac: ahead'),
  'almanacResolve.js:189 prints the age a gate opens at (16, 35, 48) and line 190 the age a new decade starts at (nextDec.startAge).',
  notes='A free number. Never written.')
N('code.AlmanacYearB2.function_line','text.template','Function line of a year (Fire is your Expression)','TEMPLATED',1,
  code(AY,'line 171 and 216: `{e.el} is your {e.fn}`'),
  'AlmanacYearB2.jsx:171 (the energy tile) and :216 (the head of the energy reading) print `{e.el} is your {e.fn}`. e.el is the element of the year stem and e.fn the function that element is to the Day Master (engine/almanac/index.js:114, FN_OF_FAMILY).',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='One pattern. Slots: the element name (ELEMENT 5) and the function name (FAMILY 5). For one reader the pair is fixed by the Day Master, so 25 pairs can show.')
N('code.AlmanacViews.CUE','text.vocab','Word of a part of life in a period (Quiet, Open, Tested, Mixed)','TEMPLATED',1,
  code(AV,'CUE'),
  'AlmanacViews.jsx:171 CUE = { quiet, open, tested, mixed }. AlmanacYearB2.jsx:53 and :69 print CUE[r.dir], or the word Quiet when the part is not lit. The direction comes from readPeriod().domains[d].dir (engine/almanac/index.js).',
  forms=4,flags=['NOT_IN_STATION','SPECIAL_FAMILY'],
  flag_note={**NIS,'SPECIAL_FAMILY':'Keyed by a computed outcome: the direction the engine gives a part of life in a period.'},
  notes='Four words for the four outcomes of metric.parts_of_life.level. The base holds no axis for this set. It is filed here as one variable in four forms. A computed axis of four (quiet, open, tested, mixed) is the other home: see disputes_4.md.')
N('code.yearReactions.REACTION_ID','text.vocab','Classical name of a year reaction, printed small beside its heading (食神制杀)','YEAR_REACTION',14,
  code('engine/almanac/yearReactions.js','REACTION_ID keys, TABLE names'),
  'yearResolve.js:53 sets mark = x.name for every reaction but feeds_heavy. x.name is the Chinese name from TABLE (yearReactions.js:39) or from the 羊刃驾杀 and 比劫帮身 lines (:62, :68). AlmanacYearB2.jsx:124 prints it in span.yc-mark.',
  units=13,flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='Units 13, not 14: the year that feeds an energy already too strong (feeds_heavy) has no classical name and prints no mark. Seven of the names are also names of the nine pairings (TG_PATTERN.name_zh), which is why the census matched that key. The code reads the engine table, not the station.')
N('code.almanac.BOND_KIND','text.vocab','Classical name of a landing, printed small beside its heading (六冲, 半合)','EVENT_KIND',6,
  code('engine/almanac/index.js','BOND_KIND keys, and 伏吟 at line 196'),
  'yearResolve.js:57 sets mark = b.type on a landing section. b.type is the bond name from branchBonds (engine/almanac/index.js:188) or 伏吟 (:196). AlmanacYearB2.jsx:124 and :296 print it.',
  units=8,flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='Units 8 over 6 kinds: frame holds 半合 and 三合, punish holds 刑 and 伏吟. The others are 六合, 六冲, 六害, 自刑.')
N('code.heluo.GRID','text.vocab','Chinese name of a hexagram (同人, 大过)','HEXAGRAM',64,
  code('engine/almanac/heluo.js','GRID'),
  'heluo.js:40 GRID holds the 64 names, eight trigrams by eight (TRI, line 30). yearSign.js:65 passes h.hex.zh to the page, and yearReactions.js:94 WORLD repeats the name of the world sign of each entered year. AlmanacYearB2.jsx:141 prints it in the sign box.',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='Shown beside the English name (tpl_year · hexname, tpl_year · worldname). The figure itself is two trigrams (TRIGRAM 8) stacked. No trigram is named on the page.')
N('code.almanacResolve.ahead','text.template','What lies ahead in the decade box (a new year, a gate that opens, a new decade)','TEMPLATED',1,
  code(AR,'resolveAlmanac: ahead'),
  'almanacResolve.js:187 `A {el} year begins`, :189 `Your {Gate} opens, at {age}`, :190 `A new decade, at {age}`. AlmanacYearB2.jsx:268 prints up to three rows.',
  forms=3,flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='Three patterns. Slots: the element name of next year, the gate name (code.positions.GATES), an age.')
N('code.AlmanacYearB2.lock_whole_year','text.template','Lock line with the year name (the whole year opens with Advisor)','TEMPLATED',1,
  code(AY,'line 140'),
  'AlmanacYearB2.jsx:140: `The whole of the {year name}, with its turning points and its two signs, opens with Advisor.` Shown to a Seeker on the year after, which Seeker reads as a portrait only (yearResolve.js:102).',
  flags=['NOT_IN_STATION'],flag_note=NIS,notes='One pattern. Slot: the year name (derived.year_name). Ruling 25 names it as data.')
N('code.AlmanacYearB2.rest_line','text.template','Closing line of the six strokes (Quiet: ... Also touched: ...)','TEMPLATED',1,
  code(AY,'line 315'),
  'AlmanacYearB2.jsx:315 builds `Quiet: {parts}.` and ` Also touched: {parts}.` from the six rows of readPeriod().domains.',
  forms=2,flags=['NOT_IN_STATION'],flag_note=NIS,notes='Two clauses. Slots: names of the parts of life (DOMAIN).')
