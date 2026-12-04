# Variables and one axis that builder 3 met and the base does not hold. Ids of other builders are reused, not coined again.
from lib3 import N, AX
code = lambda path, key: {'kind': 'code', 'path': path, 'key': key}
eng = lambda path, key: {'kind': 'engine', 'path': path, 'key': key}
NIS = {'NOT_IN_STATION': 'A reader sees this text and it lives in code, with no station file.'}
A = 'components/dashboard/almanac/'

AX('DOMAIN_STATE', 'How a period touches a part of life', 'computed', 4, ['quiet', 'open', 'tested', 'mixed'],
   'What a day, a month or a year does to one of the eight parts of life: nothing (quiet), a helping touch (open), a hard touch (tested), or both at once (mixed). The engine sums the period\'s energy, its landings and its star days on each part and reads the sign of the sum.',
   'src/engine/almanac/index.js · readPeriod:230 (r.dir). The words are CUE in components/dashboard/almanac/AlmanacViews.jsx:171',
   ['NEW_AXIS', 'SPECIAL_FAMILY'], {'NEW_AXIS': 'No folder in the station and no name in REA_01. The cue word of a part of life is keyed by it.', 'SPECIAL_FAMILY': 'Computed from a period against the chart.'})

# ── names out of a set, held in code ──
N('code.dayMetrics.labels', 'text.vocab', 'Name of a day measure (Drive, Mood, Stamina, Intimacy, Instinct vs Intellect) and the two ends of the thread', 'DAY_MEASURE',
  eng('engine/dayMetrics.js', 'dayMetrics · bars[].label and ends'), 'engine/dayMetrics.js:153 to 157 writes the five labels and the ends Instinct and Intellect. AlmanacDayB1.jsx:316 prints the label over each measure and line 311 sets two of them into the headline.',
  units=7, flags=['NOT_IN_STATION'], flag_note=NIS, notes='Units as counted: 5 names and the 2 ends of the one thread. Owner ruling AD4 named the five.')
N('code.compatMetrics.labels', 'text.vocab', 'Name of a pair measure (Chemistry, Comfort, Trust, Growth, Lasting, Who gives, Who leads) and the two ends of a thread', 'PAIR_MEASURE',
  eng('engine/compatMetrics.js', 'compatMetrics · bars[].label and ends'), 'engine/compatMetrics.js:157 to 163 writes the seven labels and the ends You and Them. CompatB1.jsx:307 prints a label over each measure and measuresHead (line 78) sets one or two into the headline.',
  units=9, flags=['NOT_IN_STATION'], flag_note=NIS, notes='Units as counted: 7 names and the 2 ends of a thread. Owner ruling CM3 named the seven.')
N('code.almanac.RARITY', 'text.vocab', 'How often a lead comes round (every 12 days, once a year, once in 12 years)', 'LEAD_KIND',
  eng('engine/almanac/index.js', 'RARITY and RARITY_EXACT'), 'engine/almanac/index.js:47 RARITY holds a phrase for each lead of a day (11), a month (7) and a year (7). Line 54 RARITY_EXACT holds 2 more for an exact pillar repeat. Line 223 picks one. Workings prints it beside "Where it lands" (AlmanacViews.jsx:382).',
  forms=3, form_axis='PERIOD', units=27, flags=['NOT_IN_STATION'], flag_note=NIS, notes='Units as counted: 27 cells that hold a phrase, 7 distinct phrases. A quiet period has none.')
N('code.AlmanacViews.CODEX_NOTE', 'text.vocab', 'Topic line of the Codex door behind a reading', 'CODEX_ENTRY',
  code(A + 'AlmanacViews.jsx', 'CODEX_NOTE'), 'AlmanacViews.jsx:328 CODEX_NOTE holds four topics. Behind (line 366) prints the one for the key the page hands it: a Void day gives voidbranch, a period with a landing gives clashescombos, any other gives fiveelements (AlmanacDayB1.jsx:250, AlmanacMonthB1.jsx:113).',
  units=4, written=4, flags=['NOT_IN_STATION'], flag_note=NIS, notes='Units 4, not 8: four of the eight Codex entries are named here. Three can show on a day, two on a month. The condition page and the pair page print a fixed topic in a literal.')
N('code.CompatB1.TIE', 'text.vocab', 'The tie between two Day Masters in words and as a sign (You feed them 生, They shape you 克, You match 比)', 'PAIR_RELATION',
  code('components/dashboard/tabs/CompatB1.jsx', 'TIE'), 'CompatB1.jsx:94 TIE holds, for each of the five relations, the sentence said under the mark and its Chinese sign. PairMark prints both in span.rm-cap (lines 121 and 137). The relation comes from computeCompatibility, engine/compatibility.js:42 to 47.',
  forms=2, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Two forms a relation: the sentence and the sign.')
# ── sentences built in code ──
N('code.AlmanacDayB1.condition_head', 'text.template', 'Headline of the day condition (which measure runs highest and which lowest)', 'TEMPLATED',
  code(A + 'AlmanacDayB1.jsx', 'the headline of the condition tile and page'), 'AlmanacDayB1.jsx:311 and 371: "{top.label} runs highest, {low.label} lowest", or "Even on every measure" when the four levels are equal.',
  forms=2, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: two day measure names (code.dayMetrics.labels). Two frames.')
N('code.CompatB1.measuresHead', 'text.template', 'Headline of the pair measures (who gives, who leads, which measure runs highest)', 'TEMPLATED',
  code('components/dashboard/tabs/CompatB1.jsx', 'measuresHead, say, FORM'), 'CompatB1.jsx:74 to 88: "You give more." or "They give more.", "You lead." or "They lead.", "{label} runs highest.", "{top} runs highest, {low} lowest", "Even on every measure", "Even between you".',
  forms=6, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: pair measure names (code.compatMetrics.labels). Six frames, picked by how the two threads lean.')
N('code.almanacResolve.landing_clause', 'text.template', 'Landing clause of a period (whose energy does what to which gate)', 'EVENT_KIND',
  code(A + 'almanacResolve.js', 'landing · clause, VERB'), 'almanacResolve.js:86: "{The day\'s} {ground element} {VERB[kind]} the {seat element} in your {gate name}, which stands for {gate life}." VERB (line 32) holds one verb for each of the six landing kinds.',
  flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: the period (day, month, year), two element names, the gate name and the life of the gate (code.positions.GATES and GATE_LIFE). Drawn by Workings for Advisor only (AlmanacViews.jsx:384).')
N('code.AlmanacViews.energy_row', 'text.template', 'Energy row of a period (the element, the element under it, the function, and what the reader does with it)', 'POLE',
  code(A + 'AlmanacViews.jsx', 'Workings · the two rows'), 'AlmanacViews.jsx:379 and 380: "{El}" or "{El}, over {El}", "{Fn} · you grow it", "you release it" or "you hold it even", and "{El} underneath" with its function.',
  flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: element names and function names. Three phrases, one a pole: grow, release, keep.')
N('code.AlmanacViews.also_touched', 'text.template', 'The line that names the other parts of life (Also touched, Quiet)', 'TEMPLATED',
  code(A + 'AlmanacViews.jsx', 'TopAreas · p.al-also'), 'AlmanacViews.jsx:348: "Also touched: {names}. " and "Quiet: {names}.". Line 339: "All eight parts of your life are quiet {today}." AlmanacMonthB1.jsx:141 holds the same two frames for the month (p.amb-rest).',
  forms=3, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: names of parts of life (code.positions.DOMAIN_TAXONOMY). The census matched one row of it to tpl_year · title.domain, which is wrong (QA2 note 1).')
N('code.AlmanacMonthB1.landHead', 'text.template', 'Headline of where the month lands (the one or two parts of life that carry the most weight)', 'TEMPLATED',
  code(A + 'AlmanacMonthB1.jsx', 'landHead'), 'AlmanacMonthB1.jsx:86: "{A} and {B} carry the most weight", "{A} carries the most weight", or "A quiet month in every part".',
  forms=3, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: one or two names of parts of life, out of the six the month measures (SIX, line 39).')
N('code.AlmanacViews.season_month_line', 'text.template', 'Birth season line of a month (which elements the season asks for, and whether the month brings them)', 'TEMPLATED',
  code(A + 'AlmanacViews.jsx', 'Workings · the season card'), 'AlmanacViews.jsx:388: "{El} and {El}. This month brings it.", "This month holds a trace." or "This month brings none.". The states come from seasonSlots, almanacResolve.js:126.',
  forms=3, form_axis='PART', flags=['NOT_IN_STATION'], flag_note=NIS, notes='Slots: element names of the stems the birth season asks for first.')
N('code.AlmanacDayB1.void_line', 'text.reading', 'Void day line', 'TEMPLATED',
  code(A + 'AlmanacDayB1.jsx', 'voidRow'), 'AlmanacDayB1.jsx:251: "A Void day: what starts today arrives late or light." It is drawn when m.isVoid (the day\'s branch is the reader\'s 空亡), with the sign-void icon.',
  flags=['NOT_IN_STATION'], flag_note=NIS, notes='One line, shown on a Void day only. The station holds the Void lead line as tpl_almanac · TEMPLATED · land (land.void). This second line is written in JSX.')
# ── marks ──
N('metric.period_landing.gates', 'metric', 'Where a period lands on the four gates (a line and a sign to each gate it touches)', 'GATE',
  eng('engine/almanac/index.js', 'readPeriod · bonds'), 'readPeriod (engine/almanac/index.js:185 to 205) reads the bonds between the period\'s branch and the branch of each gate. LandMap (AlmanacViews.jsx:127) draws a line to each gate that is hit, with the sign of the kind, and lights the gate.',
  written=0, outcomes={'axis': 'EVENT_KIND', 'count': 6, 'note': 'for each gate: not touched, or one of the six landing kinds'},
  flags=['SPECIAL_FAMILY'], flag_note={'SPECIAL_FAMILY': 'Computed from a period\'s sign against the chart.'}, notes='One mark a gate. A chart with no hour has three gates.')
N('metric.period_mix.adds', 'metric', 'What a period adds to the five energies (a plus on each element its sign carries)', 'ELEMENT',
  eng('engine/almanac/index.js', 'energyMix'), 'energyMix (engine/almanac/index.js:131) gives half to the stem\'s element and half to the hidden stems of the branch. almanacResolve.js:132 turns it into add, and ChartToday (AlmanacViews.jsx:105) draws a plus where add is above zero.',
  written=0, outcomes={'range': 'a plus or none for each element', 'count': 2},
  flags=['SPECIAL_FAMILY'], flag_note={'SPECIAL_FAMILY': 'Keyed by the sign of a date (one of the sixty), not by the chart.'}, notes='One mark an element.')
N('metric.season_month.state', 'metric', 'Whether a month brings what the birth season asks for (met, a trace, none)', 'TEMPLATED',
  code(A + 'almanacResolve.js', 'seasonSlots'), 'seasonSlots (almanacResolve.js:126) takes the primary asks of the season (seasonOf, engine/depth) and marks each met when the month\'s stem is that stem, trace when a hidden stem of its branch is, none otherwise. Workings draws one washed slot a stem (AlmanacViews.jsx:387).',
  written=0, outcomes={'range': 'met, trace or none for each stem the season asks for first', 'count': 3},
  flags=['SPECIAL_FAMILY'], flag_note={'SPECIAL_FAMILY': 'Computed from a month\'s sign against the chart\'s season (調候).'}, notes='One to a few slots a chart. Advisor only, on the month.')
# ── derived facts ──
N('derived.pillar_sign', 'derived', 'The sign of a pillar, of the chart or of a date (its stem and branch)', 'JIAZI',
  eng('engine/almanac/index.js', 'periodOf'), 'periodOf (engine/almanac/index.js:80) gives the stem and branch of a day, a month or a year. AlmanacDayB1.jsx:342 prints the day\'s two signs after "What each measure was read from".',
  units=0, written=0, notes='One of the sixty stem and branch signs. Worked out, never written.')
N('derived.circle_seat', 'derived', 'The reader\'s circle: the stems that fuel, bond with and mirror the Day Master, and the seat another person takes in it', 'NONE',
  code('components/journey/journeyData.js', 'buildMergedModel · type.circle'), 'journeyData.js:1035 builds type.circle (fuel, bond, mirror). useCircle and seatOf (CompatCircle.jsx:27 and 40) read it: the door draws the seats, and the person tile ends "your Fuel", "your Bond" or "your Mirror" when their stem sits in one (CompatB1.jsx:211).',
  written=0, notes='Fuel is the stems of the element the chart needs (none for a Balanced chart), Bond the classical stem pair (天干五合), Mirror the reader\'s own stem. Each stem is one of STEM 10.')
N('metric.pair_relation.tie', 'metric', 'The tie between two Day Masters, drawn as a mark (one sign bleeds into the other, cuts a crescent from it, or the two stand side by side)', 'TEMPLATED',
  eng('engine/compatibility.js', 'computeCompatibility · relation'), 'computeCompatibility (engine/compatibility.js:42 to 47) reads the relation of the two Day Master elements. PairMark (CompatB1.jsx:101) draws it with the two stem seals: feeds (the bleed), shapes (the cut) or matches, with the one who acts on the left.',
  written=0, outcomes={'axis': 'PAIR_RELATION', 'count': 5},
  flags=['SPECIAL_FAMILY'], flag_note={'SPECIAL_FAMILY': 'Its home is two charts at once (ruling 8). One outcome a pair, out of the five relations.'}, notes='One mark a pair. Its caption is code.CompatB1.TIE.')
