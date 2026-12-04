# The Almanac: the hub, the day (catalogue, how it sits, the condition, the Advisor pages) and the month.
from lib3 import P, F, FX, R, ROUTE, FOLD
HEAD = 'tpl_almanac · TEMPLATED · head'
EL = 'code.archetypeSchema.ELEMENTS'; FN = 'code.k2.K2_FUNCTIONS'; DOM = 'code.positions.DOMAIN_TAXONOMY'
AD = 'AlmanacDayB1.jsx'; AV = 'AlmanacViews.jsx'; AM = 'AlmanacMonthB1.jsx'; AR = 'almanacResolve.js'

def head_vars():
    return [{'var': HEAD, 'axis': 'FAMILY_PERIOD_POLE', 'part': 'first half: head.energy.{function}.{grow, release or even}, with the element name set in'},
            {'var': HEAD, 'part': 'second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none'},
            {'var': EL, 'part': 'slot {el}: the element of the period'}]
HEADNOTE = 'headline() in ' + AR + ':47 joins two units of TEMPLATED/tpl_almanac.json with ", and" (line 56). The census gave ELEMENT_PAIR.head on some rows of this slot, which is wrong (QA2 note 1). The base holds both halves as one variable keyed by the lead: the first half is keyed by FAMILY·POLE (see disputes_3.md).'
def words_vars():
    return [{'var': 'FUNCTION_METRICS.bars', 'part': 'the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures)'},
            {'var': FN, 'part': 'the last word: the function the period stem belongs to'},
            {'var': 'metric.period_keywords.words', 'part': 'the rule that picks the two or three words'}]
WORDSNOTE = 'Words in ' + AV + ':306 calls periodKeywords(dm, stem, branch) (engine/functionMetrics.js:87). Two or three words, never written for the period: the reader\'s own bar names. "Mind" here is the function name.'
def dot(name, img, ico, note, frm='free', locked=None, singleton=False, extra=None, first=False):
    return F(name, 'image', ['image.dot_sign', 'icon.el'] + (extra or []), [img, ico], frm=frm, locked=locked, singleton=singleton, note=note, first=first)
def progress(frm='free'):
    return F('Reader progress (page k of n, minutes)', 'derived', ['derived.reader_progress'], [R('lf-prog'), R('lf-meta')], frm=frm,
             note='The dots and the line "k of n · m min" of the card reader (V5Reader.jsx:141 and 142). The page count changes with the tier and with how the sections pack (PagedReading, ' + AD + ':62).')
HINT = FX(R('lf-hint', notcls=('LABEL',), opt=True), 'labels', ['Tap to go on', 'The end of this section'])
def eyebrow(kind, frm='free', sel='alp-sec > span.paper-ey', cls='DERIVED'):
    what = {'day': 'the weekday, the date and "a {Element} day"', 'month': 'the first and last day of the solar month and "a {Element} month"'}[kind]
    return F('Eyebrow: the date and the element of the ' + kind, 'derived', ['derived.date', {'var': EL, 'part': 'the element of the ' + kind + '\'s stem'}], R(sel, cls=cls), frm=frm,
             note='Built in code: ' + what + ' (' + (AD + ':242' if kind == 'day' else AM + ':74') + '). The element is the period\'s own, picked by the calendar.')

# ───────────────────────── the hub ─────────────────────────
P('almanac.hub', {'route': 'app-today', 'selector': 'main.al.ahb'}, [
    F('Day tile: painting', 'image', ['image.energy_hero'], R('ahb-day > span.ahb-band'), note='periodArt("day", el) in periodArt.js:31: the yin painting of the day\'s element (hero_{el}_yin). Five of the ten paintings can show here.'),
    dot('Day tile: element ink dot', R('ahb-day.*span.al-dot.al-inkdot$', 'image'), R('ahb-top > span.al-dot.al-inkdot > svg'), 'The element of the day\'s stem.'),
    F('Day tile: eyebrow (the date and the element of the day)', 'derived', ['derived.date', {'var': EL, 'part': 'the element of the day\'s stem'}], R('ahb-day.*span.ahb-ey'), note='"Today · Fri 4 Dec · a Water day", built in AlmanacHubB1.jsx:61.'),
    F('Day tile: headline', 'text.teaser', head_vars(), R('ahb-day > span.ahb-body > b.ahb-head'), note=HEADNOTE),
    F('Day tile: three keywords', 'text.vocab', words_vars(), R('ahb-day.*al-words'), note=WORDSNOTE),
    dot('Month tile: element ink dot', R('ahb-month.*span.al-dot.al-inkdot$', 'image'), R('ahb-month.*al-inkdot > svg'), 'The element of the month\'s stem (Dot, ' + AV + ':65).', first=True),
    F('Month tile: painting', 'image', ['image.energy_hero'], R('ahb-month > span.ahb-thumb$'), note='periodArt("month", el): the yang painting of the month\'s element (hero_{el}_yang).'),
    F('Month tile: eyebrow (the dates of the month)', 'derived', ['derived.date'], R('ahb-month.*span.ahb-ey'), note='"This month · 7 Nov to 6 Dec": the first and last day of the solar month (AlmanacHubB1.jsx:66).'),
    F('Month tile: headline', 'text.teaser', head_vars(), R('ahb-month > span.ahb-body > b.ahb-head'), note=HEADNOTE),
    F('Month tile: three keywords', 'text.vocab', words_vars(), R('ahb-month.*al-words'), note=WORDSNOTE),
    dot('Year tile: element ink dot', R('ahb-year.*span.al-dot.al-inkdot$', 'image'), R('ahb-year.*al-inkdot > svg'), 'The element of the year\'s stem.', first=True),
    F('Year tile: painting', 'image', [{'var': 'image.year_sign', 'when': 'the year\'s animal is painted (yearsign_{element}_{animal})'}, {'var': 'image.year_element', 'when': 'it is not painted yet: the element\'s season'}],
      R('ahb-year > span.ahb-thumb$'), note='AlmanacHubB1.jsx:38: useArtSrc(sectionArt("yearsign", ...), periodArt("year", el)). The same rule as the Year page.'),
    F('Year tile: eyebrow (the element of the year)', 'text.vocab', [{'var': EL, 'part': 'the element of the year\'s stem'}], R('ahb-year.*span.ahb-ey'), note='"This year · a Fire year" (AlmanacHubB1.jsx:67).'),
    F('Year tile: headline', 'text.teaser', head_vars(), R('ahb-year > span.ahb-body > b.ahb-head'), note=HEADNOTE + ' The year\'s tile reads the same head units as a day and a month.'),
    F('Year tile: three keywords', 'text.vocab', words_vars(), R('ahb-year.*al-words'), note=WORDSNOTE),
    dot('Decade tile: element ink dot', R('ahb-decade.*span.al-dot.al-inkdot$', 'image'), R('ahb-decade.*al-inkdot > svg'), 'The element of the stem of the decade the reader is in (' + AR + ':165).', first=True),
    F('Decade tile: the years of the decade', 'derived', ['derived.date'], R('ahb-decade.*span.ahb-ey'), note='"Life chapter · 2017 to 2026": the first and last year of the decade the reader is in, from the chart\'s decades (AlmanacHubB1.jsx:70, ' + AR + ':165).'),
    F('Decade tile: year of the decade, in words and as beads', 'metric', ['metric.decade_strip.position'], [R('ahb-drow > b.ahb-head'), R('ahb-drow > span.ink-count')],
      note='"Year k of 10" and BeadCount k of 10 (AlmanacHubB1.jsx:71). The census read the beads as a count of seats or stars, which is wrong (QA2 note 6).'),
], note='Four tiles: the day, the month, the year and the decade. Under them the hub draws one more row when a reading is in progress (ContinueCard, V5Reader.jsx:172): "Continue reading", the title of that section, "Card k of n · d of t sections read" and a progress line. The census did not meet it, so it has no raw row. It is reading progress, not chart content.',
   labels_extra=['Continue reading'])

# ───────────────────────── the day: catalogue ─────────────────────────
def lead_vars(hor, portrait=True):
    v = [{'var': 'tpl_almanac · TEMPLATED · land', 'when': 'a landing leads (land.' + hor + '.{kind}.{gate})' + (', a Void day (land.void) or a quiet day (land.quiet)' if hor == 'day' else ' or the month is quiet (land.quiet)')}]
    if hor == 'day':
        v += [{'var': 'tpl_almanac · TEMPLATED · mark', 'when': 'a calendar mark leads: a new month, a new year, the birthday, a new gate'},
              {'var': 'tpl_almanac · TEMPLATED · pillar', 'axis': 'LEAD_KIND', 'when': 'the reader\'s own day returns or turns over'},
              {'var': 'tpl_almanac · STAR · day', 'when': 'a star day leads'}]
    if portrait:
        v.append({'var': 'tpl_almanac · ENERGY · ' + hor + '_portrait', 'when': 'planned (UX7 A): the two personal paragraphs Free is to read here. Not written'})
    return v
LEADNOTE = 'landing() in ' + AR + ':82 picks one unit by what leads the period. '
def catalogue(hor, pid, sel_main):
    per = {'day': 'day', 'month': 'month'}[hor]
    fs = [
        dot('Header: element ink dot', R('al-hero > span.al-dot.al-inkdot$', 'image'), R('al-hero > span.al-dot.al-inkdot > svg'), 'Hero in ' + AV + ':312 draws Dot for the element of the ' + per + '\'s stem.'),
        F('Header: grow or release arrow on the dot', 'icon', ['icon.ar', {'var': 'metric.role.pole', 'part': 'which arrow: the role of that element in the reader\'s chart'}], R('al-badge > svg'),
          note='Dot draws ar-up when the reader grows the element of the ' + per + ', ar-down when the reader releases it, none when it is held even (' + AV + ':70, sign from almanacContext).'),
        F('Header: eyebrow (the date and the element of the ' + per + ')', 'derived', ['derived.date', {'var': EL, 'part': 'the element of the ' + per + '\'s stem'}], R('al-hero > div.e'),
          note='Built in code (' + (AD + ':242' if hor == 'day' else AM + ':74') + ').'),
        F('Header: headline', 'text.teaser', head_vars(), R('al-hero > h1'), note=HEADNOTE),
        F('Header: three keywords', 'text.vocab', words_vars(), R('al-hero > div.al-words'), note=WORDSNOTE),
        F('Tile "How it sits with you": the lift in words', 'text.vocab', ['code.almanacResolve.LIFT_WORD'], R('adb-tile-sits > b.adb-thead'), note='m.lift.word: LIFT_WORD[step] (' + AR + ':35 and 135).'),
        F('Tile "How it sits with you": bead on the weighs to lifts thread', 'metric', ['metric.lift.step'], R('adb-tile-sits.*ink-bead'), note='ThreadEnds at step + 1 of 5 (liftOf, engine/almanac/index.js:138).'),
        F('Tile "How it sits with you": first sentence of the reading', 'text.teaser', lead_vars(hor, portrait=False), R('adb-tile-sits > span.adb-tline'),
          frm='free' if hor == 'day' else 'seeker',
          note=LEADNOTE + 'The tile shows its first sentence (firstSentence).' + ('' if hor == 'day' else ' Free sees no line on this tile (' + AM + ':153: tease only for Seeker).')),
    ]
    return fs
P('almanac.day', {'route': 'app-day', 'view': 'cat', 'selector': 'main.al.adb.adb-cat:not(.amb)'}, catalogue('day', 'almanac.day', 'adb-cat') + [
    F('Tile "Your condition": headline', 'text.template', ['code.AlmanacDayB1.condition_head', {'var': 'code.dayMetrics.labels', 'part': 'slots: the measure that runs highest and the one that runs lowest'}],
      R('adb-tile-cond > b.adb-thead'), note=AD + ':371. Built from the four level measures.'),
    F('Tile "Your condition": level stroke of each measure', 'metric', ['metric.day_measure.level'], [R('ink-rows > div.ink-row$'), R('ink-row > span.ink-level > svg')],
      note='×4 rows: Drive, Mood, Stamina, Intimacy, each a brush stroke at level 1 to 5 (DayBars, ' + AD + ':202, from dayMetrics).'),
    F('Tile "Your condition": bead on the Instinct to Intellect thread', 'metric', ['metric.day_measure.level'], [R('ink-rows > div.ink-row.style$'), R('ink-row.style.*ink-bead')],
      note='The fifth measure is a thread with two plain ends, at step 1 to 5 (' + AD + ':206).'),
], note='The day\'s header and two tiles. A tap on a day of the week or on a day to plan around opens this page for that date, with one more button "Back to today".', labels_extra=['Back to today', 'How this day sits with you', 'Your condition this day', 'Even on every measure'])

# ───────────────────────── the day: how it sits with you ─────────────────────────
READER_DAY_SITS = {'route': 'app-day', 'view': 'sits', 'reader': 'almanac-day-sits-{date}', 'page_unit': 'section.alp'}
def sig(base, **kw): d = dict(base); d.update(kw); return d
def lift_fields():
    return [F('Weighs to lifts thread: where the bead sits', 'metric', ['metric.lift.step'], [R('alp-sec > div.al-lift$'), R('al-lift.*ink-bead')], note='Meter in ' + AV + ':81: ThreadBead at step + 1 of 5.'),
            F('Weighs to lifts thread: the lift in words', 'text.vocab', ['code.almanacResolve.LIFT_WORD'], R('al-meterl > b'), note='LIFT_WORD[step] (' + AR + ':35).')]
def advice():
    return F('Advice line', 'text.reading', ['tpl_almanac · TEMPLATED · rule', {'var': FN, 'part': 'slot {fn}: the function of the period\'s energy'}], R('al-advice > p.al-t'),
             note='ruleLine() in ' + AR + ':73: rule.{function}.{grow or release}, or rule.even. One action rule a period (ALM-AR1 A).')
P('almanac.day.sits.open', sig(READER_DAY_SITS, section='read', selector='section.alp div.adb-flow'), [
    progress(), eyebrow('day')] + lift_fields() + [
    F('Painting strip: the Day Master meets the day\'s energy', 'image', ['image.scroll_strip'], R('img.paper-strip'), note='stripArt(dayMaster.stem, energy.el) (' + AD + ':226): the reader\'s Day Master with the element of the day.'),
    F('Echo line (the month presses the same gate)', 'text.reading', ['tpl_almanac · TEMPLATED · echo'], R('adb-flow > p.paper-p', st='echo'), note='L.echo: echo.{gate}, drawn when the day hits, hard, a gate the month already hits hard (' + AR + ':93). Every tier reads it. The walk met it at Advisor only.'),
    F('Day reading: what leads the day', 'text.reading', lead_vars('day'), [R('adb-flow > p.paper-lead'), R('adb-flow > p.paper-p$')],
      note=LEADNOTE + 'Its first sentence is set as the lead line and the rest as the paragraph (' + AD + ':264 and 265). Every tier reads it. The walk met landings and marks. The pillar and star day lines are read by the same code.'),
    F('Void day line', 'text.reading', ['code.AlmanacDayB1.void_line'], R('adb-flow > div.al-row > span.al-t'), note='Drawn only when the day falls in the reader\'s Void (m.isVoid), with the sign-void icon (' + AD + ':251).'),
    advice(),
], note='The first section of the Day reading. At Free a lock line for the next two sections closes the page.', labels_extra=['How this day sits with you'])
P('almanac.day.sits.lands', sig(READER_DAY_SITS, section='lands', selector='section.alp div.al-top2, section.alp p.al-also'), [
    progress('seeker'), eyebrow('day', 'seeker'),
    F('Top two parts of life: name', 'text.vocab', [DOM], R('al-areahead > b'), frm='seeker', locked=['free'], note='×2: the two parts of life the day touches most (TopAreas, ' + AV + ':336), out of the eight.'),
    F('Top two parts of life: icon', 'icon', ['icon.dom'], R('al-areahead > svg'), frm='seeker', locked=['free'], note='×2.'),
    F('Top two parts of life: cue word', 'text.vocab', [{'var': 'code.AlmanacViews.CUE', 'axis': 'DOMAIN_STATE'}], R('al-areahead > em'), frm='seeker', locked=['free'], note='×2: Open, Tested or Mixed (CUE[r.dir]).'),
    F('Top two parts of life: weight stroke', 'metric', ['metric.parts_of_life.level'], R('al-area.*ink-level > svg'), frm='seeker', locked=['free'], note='×2: BrushLevel at weight 1 to 3, toned by the direction (' + AV + ':345).'),
    F('Top two parts of life: what the day favours', 'text.reading', [{'var': 'tpl_almanac · GOD · favours', 'when': 'the part reads as the day\'s energy alone marks it (favours.day.{part}.{helping or heavy} of the day\'s god)'},
                                                                 {'var': 'tpl_almanac · TEMPLATED · favours_land', 'when': 'a landing turned the part (favours_land.{kind}.{gate})'}],
      R('al-favline'), frm='seeker', locked=['free'], note='×2: "{lean} over {ease off}", the two halves of one unit split at "|" (domainBoard, ' + AR + ':101 to 123). A reader under sixteen is not shown the Career and Wealth pairs, and an even energy shows no god pair.'),
    F('The other parts of life, named in a line', 'text.template', ['code.AlmanacViews.also_touched', {'var': DOM, 'part': 'slots: the names of the parts of life'}], R('p.al-also'), frm='seeker', locked=['free'],
      note='"Also touched: ... Quiet: ..." (' + AV + ':348). One census row of it was matched to tpl_year · title.domain, which is wrong (QA2 note 1).'),
], note='Free reads a lock line in its place: "The two parts of your life today touches most, and your week, open with Seeker."', labels_extra=['Where this day lands in your life'])
FOLD('almanac.day.sits.days', 'almanac.day.sits.week', 'The section "Days to plan around" has no page start. It sits under "Your week" when it fits and takes a page of its own when it does not (AlmanacDayB1.jsx:282). It is bound once, on almanac.day.sits.week (QA2 section 5 and note 10).')
ROUTE('almanac.day.sits.week', R('al-behind|al-door'), 'almanac.day.sits.behind')
WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
P('almanac.day.sits.week', sig(READER_DAY_SITS, section='week, then ahead', selector='section.alp div.al-signs (the week) and section.alp div.al-list (the days to plan around)'), [
    progress('seeker'), eyebrow('day', 'seeker'),
    dot('Week: element ink dot of each day', R('al-sc > span.al-dot.al-inkdot$', 'image'), R('al-sc > span.al-dot.al-inkdot > svg'), '×7: the element of each day\'s stem, Monday to Sunday (Ribbon, ' + AV + ':217). A tap opens that day.', frm='seeker', locked=['free']),
    F('Week: sign of each day\'s lead', 'icon', ['icon.sign'], [R('al-sc > span.sg > svg'), R('alp-sec > div.al-signs$')], frm='seeker', locked=['free'],
      note='×7: Sign in ' + AV + ':51, id sign-{kind} from signOf (line 49), drawn when the day\'s loudness is 2 or more. A return, a turned day and a mark draw sign-repeat. The census recorded it as a mark (QA2 note 7).'),
    F('Days to plan around: date', 'derived', ['derived.date'], R('al-li > span.d'), frm='advisor', locked=['seeker'], note='×up to 6 rows: the loud days of the next five weeks (m.ahead, ' + AR + ':158: loudness 4 or 5). A tap opens that day.'),
    dot('Days to plan around: element ink dot', R('al-li > span.al-dot.al-inkdot$', 'image'), R('al-li > span.al-dot.al-inkdot > svg'), '×up to 6 rows: the element of that day\'s stem.', frm='advisor', locked=['seeker']),
    F('Days to plan around: headline of the day', 'text.reading', head_vars(), R('al-li > span~15'), frm='advisor', locked=['seeker'], note='×up to 6 rows. ' + HEADNOTE),
], fx=[FX(R('al-sc > small'), 'labels', WEEKDAYS), HINT, FX(R(src='almanac.day.sits.days', cls='UNPROVEN'))],
   note='Two sections: "Your week" (Seeker and Advisor) and "Days to plan around · the next five weeks" (Advisor). The second sits under the first or takes the next page (the census id almanac.day.sits.days, folded here). Seeker reads a lock line in its place.', labels_extra=['Days to plan around · the next five weeks'])
P('almanac.day.sits.behind', sig(READER_DAY_SITS, section='behind', selector='section.alp div.al-card.al-behind'), [
    progress(),
    F('Codex door: the topic it names', 'text.vocab', ['code.AlmanacViews.CODEX_NOTE'], R('al-doortxt > small', cls=('CODE-BUILT', 'CODE-DRAWN')),
      note='Void days on a Void day, Clashes and combinations when the day lands on a gate, The five elements otherwise (' + AD + ':250).'),
], fx=[HINT], tiers=['free', 'seeker', 'advisor'],
   note='The closing section of the Day reading at every tier: the Advisor door "How today was read from your chart" (a lock for Free and Seeker) and the Codex door. It shares a page with the section before it when both fit, so the census saw it as a page of its own at Free and Advisor only.')

# ───────────────────────── the Advisor pages behind a reading (day and month) ─────────────────────────
def work_pages(hor):
    base = 'almanac.' + hor + '.sits.work.'
    rd = {'route': 'app-' + hor, 'view': 'sits', 'reader': 'almanac-' + hor + '-sits-{date}', 'page_unit': 'section.alp', 'door': 'the Advisor door "How ' + ('today' if hor == 'day' else 'this month') + ' was read from your chart", open'}
    L = ['free', 'seeker']; per = 'day' if hor == 'day' else 'month'
    P(base + 'energy', sig(rd, section='work-1', selector='section.alp div.alp-work.w1'), [
        progress('advisor'),
        F('Loudness ripples', 'metric', ['metric.loudness.level'], R('al-ripple'), frm='advisor', locked=L, note='Loud in ' + AV + ':80: 1 to 5 ripples from the score of the lead (engine/almanac/index.js:222).'),
        dot('Energy rows: element ink dots', R('al-row > span.al-dot.al-inkdot$', 'image'), R('al-row > span.al-dot.al-inkdot > svg'), 'The element of the ' + per + '\'s stem, and under it the element of its branch when the two differ (Workings, ' + AV + ':379 and 380).', frm='advisor', locked=L),
        F('Energy rows: grow or release arrow on each dot', 'icon', ['icon.ar', {'var': 'metric.role.pole', 'part': 'which arrow: the role of that element in the reader\'s chart'}], R('al-badge > svg'), frm='advisor', locked=L, note='ar-up for an element the reader grows, ar-down for one the reader releases.'),
        F('Energy rows: element names', 'text.template', ['code.AlmanacViews.energy_row', {'var': EL, 'part': 'slots: the element of the stem and of the branch'}], R('al-fx > b'), frm='advisor', locked=L, note='"{El}", "{El}, over {El}" when the branch matches, and "{El} underneath" (' + AV + ':379 and 380).'),
        F('Energy rows: function and what the reader does with it', 'text.template', ['code.AlmanacViews.energy_row', {'var': FN, 'part': 'slot: the function the element is to the Day Master'}], R('al-fx > span~11'), frm='advisor', locked=L, note='"{Function} · you grow it", "you release it" or "you hold it even".'),
        F('Energy rows: function icon', 'icon', ['icon.fn'], R('al-fx > svg'), frm='advisor', locked=L, note='FNI[e.fn] and FNI[e.fnGround] (' + AV + ':41).'),
        F('Energy line of the ' + per, 'text.reading', ['tpl_almanac · ENERGY · ' + hor, {'var': EL, 'part': 'slot {el}'}], R('al-work > p.al-t', st='ENERGY'), frm='advisor', locked=L,
          note='energyLine() in ' + AR + ':59: "ENERGY {function} · ' + hor + '.{state}", ' + ('alternate a or b by the ten day cycle.' if hor == 'day' else 'with the b line for a yin month.') + ' Keyed by the function and the state of the energy for this chart.'),
        F('Ground line (the energy under it)', 'text.reading', ['tpl_almanac · TEMPLATED · ground', {'var': EL, 'part': 'slots {g} and {e}'}], R('al-work > p.al-t', st='ground'), frm='advisor', locked=L, note='groundLine() in ' + AR + ':78: ground.{relation of the branch element to the stem element}.'),
    ], fx=[HINT], note='The first of three pages the Advisor door adds: the first box of Workings (' + AV + ':374). One box a page (almanacDayB1.css:153).')
    P(base + 'five', sig(rd, section='work-3', selector='section.alp div.alp-work.w3'), [
        progress('advisor'),
        F('Five energies: share of each element (dot size and percent)', 'metric', ['metric.element_share.percent', {'var': 'derived.percent_of_chart', 'part': 'the percent under each dot'}], [R('al-card.al-work > div.al-five$'), R('al-fivecell > small')], frm='advisor', locked=L, singleton=True,
          note='×5: ChartToday in ' + AV + ':97 sizes each ink dot by the element\'s share of the chart and prints the percent.'),
        F('Five energies: grow or release arrow', 'icon', ['icon.ar', {'var': 'metric.role.pole', 'part': 'which arrow'}], R('al-fivecell > svg'), frm='advisor', locked=L, singleton=True, note='×5: the arrow of each element the reader grows or releases, none for one held even.'),
        F('Five energies: plus on what the ' + per + ' adds', 'metric', ['metric.period_mix.adds'], R('al-fivedot > b'), frm='advisor', locked=L, note='A plus beside each element the ' + per + '\'s sign carries (' + AV + ':105).'),
    ] + ([
        F('Birth season slots: the elements the season asks for', 'icon', ['icon.el', {'var': 'metric.season_month.state', 'part': 'the wash of each slot: full when the month brings it, a quarter for a trace, empty for none'}], R('al-slot.*> svg'), frm='advisor', locked=L,
          note='One slot for each stem the reader\'s birth season asks for first (seasonSlots, ' + AR + ':126, from the season table of the Blueprint). Drawn on the month only (' + AV + ':386).'),
        F('Birth season line', 'text.template', ['code.AlmanacViews.season_month_line', {'var': EL, 'part': 'slots: the elements asked for'}], R('al-slots > span.al-t'), frm='advisor', locked=L, note=AV + ':388.'),
    ] if hor == 'month' else []), fx=[HINT],
      note='The third page the Advisor door adds: the reader\'s five energies with what the ' + per + ' adds' + ('. On the month it also holds the box "What your birth season asks for".' if hor == 'month' else '.'))
    P(base + 'land', sig(rd, section='work-2', selector='section.alp div.alp-work.w2'), [
        progress('advisor'),
        F('How often this lead comes round', 'text.vocab', ['code.almanac.RARITY'], R('al-l > span.r'), frm='advisor', locked=L, note='m.rarity (engine/almanac/index.js:223).' + (' The walk met one value for a month, so the census calls it a label. It is data.' if hor == 'month' else '')),
        F('Landing map: the lines to the gates the ' + per + ' touches', 'metric', ['metric.period_landing.gates'], [R('al-card.al-work > div.al-land$'), R('al-landlines > svg')], frm='advisor', locked=L, note='LandMap in ' + AV + ':127: a line from the ' + per + '\'s branch to each gate it bonds with.'),
        F('Landing map: sign on each line', 'icon', ['icon.sign'], R('al-landsign'), frm='advisor', locked=L, note='Sign of the landing kind, one of the six (sign-bind, sign-clash, sign-frame, sign-harm, sign-punish, sign-repeat). The census recorded it as a mark.'),
        dot('Landing map: ink dot of the ' + per + '\'s branch element', R('al-landtop > span.al-dot.al-inkdot$', 'image'), R('al-landtop > span.al-dot.al-inkdot > svg'), 'The element of the ' + per + '\'s branch (gel).', frm='advisor', locked=L),
        dot('Landing map: ink dot of each gate', R('al-landgate.*span.al-dot.al-inkdot$', 'image'), R('al-landgate.*al-inkdot > svg'), '×4 (3 with no hour): the element of the branch of each of the reader\'s gates. A gate that is hit stays lit.', frm='advisor', locked=L, singleton=True,
            extra=[{'var': 'derived.birth_chart', 'part': 'the branch of each gate'}]),
        F('Landing map: the reader\'s age on the gate they live in', 'derived', ['derived.age'], R('al-landgate.* > em'), frm='advisor', locked=L, note='"you · 31" on the live gate (liveGateAt, engine/almanac/index.js:123).'),
        F('Landing clause', 'text.template', ['code.almanacResolve.landing_clause', {'var': EL, 'part': 'slots: the two elements'}, {'var': 'code.positions.GATES', 'part': 'slots: the gate name and what the gate stands for'}], R('al-work > p.al-t', notcls=('LABEL',)), frm='advisor', locked=L,
          note=AR + ':86, drawn when the lead is a landing on a gate.'),
    ], fx=[FX(R('al-landgate.* > small', cls='STATION'), 'labels', ['Year Gate', 'Month Gate', 'Day Gate', 'Hour Gate']), HINT],
      note='The second page the Advisor door adds: where the ' + per + ' lands on the four gates. The four gate names are always drawn in the same order, so they are labels here.')
work_pages('day')

# ───────────────────────── the day: your condition ─────────────────────────
READER_DAY_COND = {'route': 'app-day', 'view': 'cond', 'reader': 'almanac-day-cond-{date}', 'page_unit': 'section.alp'}
ROUTE('almanac.day.cond.measures', R('al-behind|al-door'), 'almanac.day.cond.behind')
P('almanac.day.cond.behind', sig(READER_DAY_COND, section='behind', selector='section.alp div.al-behind:not(.al-card)'), [progress()], fx=[HINT], tiers=['free', 'seeker', 'advisor'],
  note='The closing section of the condition reading at every tier: the Advisor door "How each measure was read from your chart" (a lock for Free and Seeker) and the Codex door, whose topic is fixed here (The ten gods). Nothing on it changes with the chart. At Seeker and Advisor it shares the last page of the measures.')
P('almanac.day.cond.measures', sig(READER_DAY_COND, section='m-{measure}', selector='section.alp div.adb-m'), [
    progress(),
    F('Measure: name', 'text.vocab', ['code.dayMetrics.labels'], R('adb-mhead > h2.paper-h2$'), note='×5 sections, one a measure, in the engine\'s order: Drive, Mood, Stamina, Intimacy, Instinct vs Intellect (' + AD + ':316). The census matched "Drive" to a station name by chance.'),
    F('Measure: icon', 'icon', ['icon.dm-measure'], R('adb-mhead > h2.paper-h2 > svg'), note='DM_ICON[b.key] (dayMeasureIcons.js:33).'),
    F('Measure: where it stands, in words', 'text.template', ['code.MetricBars.stand_words', {'var': 'code.dayMetrics.labels', 'part': 'slot: the end the thread leans to'}], R('adb-mhead > small'),
      note='stand() in ' + AD + ':194: "{level} of 5" for a level, "Leans {end}" or "Between the two" for the thread. The same pattern as the energy pages, written again in this file.'),
    F('Measure: level stroke', 'metric', ['metric.day_measure.level'], R('adb-m > span.ink-level > svg'), note='BrushLevel at 1 to 5 for Drive, Mood, Stamina and Intimacy.'),
    F('Measure: bead on the Instinct to Intellect thread', 'metric', ['metric.day_measure.level'], R('adb-m.*ink-bead'), note='ThreadEnds at step 1 to 5.'),
    F('Measure: its line (Drive)', 'text.reading', [
        {'var': 'tpl_almanac · ENERGY · day', 'when': 'today: the day\'s energy line past its first sentence (pastFirst, ' + AD + ':192)'},
        {'var': 'MEASURES.day_line', 'when': 'planned (CBR-1 A): a line of its own for each band of each measure. Not written'}],
      R('adb-m > p.paper-p$'),
      note='text() in ' + AD + ':301: no line is written for a day measure yet, so a measure borrows the nearest line the day has. Drive borrows the energy line and every tier reads it. Mood has no line.'),
    F('Measure: its line (Stamina, Intimacy, Instinct vs Intellect)', 'text.reading', [
        {'var': 'tpl_almanac · GOD · favours', 'when': 'today: the pair of the part of life the measure borrows (Health, Love, Mind) when the day\'s energy marks that part'},
        {'var': 'tpl_almanac · TEMPLATED · favours_land', 'when': 'today: the same, when a landing turned that part of life'},
        {'var': 'MEASURES.day_line', 'when': 'planned (CBR-1 A): a line of its own for each band of each measure. Not written'}],
      R('adb-m > p.paper-p.adb-pair'), frm='seeker', locked=['free'],
      note='BORROW in ' + AD + ':196: Stamina reads the Health pair, Intimacy the Love pair, Instinct vs Intellect the Mind pair, when the day touches that part with weight 2 or more. Free reads "A line for this measure, with Seeker" in its place.'),
], fx=[HINT], note='One section a measure, laid one to three to a page. Free reads "A line for this measure, with Seeker" under a measure that has a borrowed line.')
P('almanac.day.cond.open', sig(READER_DAY_COND, section='panel', selector='section.alp div.adb-bars'), [
    progress(), eyebrow('day'),
    F('Headline of the condition', 'text.template', ['code.AlmanacDayB1.condition_head', {'var': 'code.dayMetrics.labels', 'part': 'slots: the measure that runs highest and the one that runs lowest'}], R('alp-sec > p.paper-lead'), note=AD + ':311.'),
    F('Panel: level stroke of each measure', 'metric', ['metric.day_measure.level'], [R('ink-rows > div.ink-row$'), R('ink-row > span.ink-level > svg')], note='×4 rows: Drive, Mood, Stamina, Intimacy (DayBars, ' + AD + ':202).'),
    F('Panel: bead on the Instinct to Intellect thread', 'metric', ['metric.day_measure.level'], [R('ink-rows > div.ink-row.style$'), R('ink-thread > svg.ink-bead')], note='The fifth measure, a thread at step 1 to 5.'),
], note='The opening of the condition reading: the five marks together.', labels_extra=['Your condition this day', 'Even on every measure'])
def why_page(n):
    fs = [progress('advisor')]
    if n == 1:
        fs.append(F('Eyebrow: the sign of the day', 'derived', ['derived.pillar_sign'], R('adb-why > span.paper-ey'), frm='advisor', locked=['free', 'seeker'], note='"What each measure was read from · {stem}{branch}" of the day (' + AD + ':342).'))
    fs.append(F('Facts each measure was read from', 'text.template', ['code.dayMetrics.facts',
        {'var': 'code.dayMetrics.STAGE_EN', 'part': 'slot: the stage of the Day Master on the day\'s branch'},
        {'var': 'FUNCTION_METRICS.bars', 'part': 'slot: the persona of the day\'s god (bars[].persona, through GOD_EN)'},
        {'var': 'code.compatMetrics.TIE_WORD', 'part': 'slot: the tie between the day\'s branch and a branch of the chart (dayMetrics.js keeps its own copy of the seven words, line 65)'},
        {'var': EL, 'part': 'slot: the Day Master\'s element'}],
        R('adb-whyrow > li'), frm='advisor', locked=['free', 'seeker'],
        note='b.facts of each measure (engine/dayMetrics.js:112 to 147), two to five sentences a measure. The Advisor layer only (UX-R1). The condition word in one of them is the engine\'s own spelling of Overfueled, Balanced, Underfueled.'))
    return fs
P('almanac.day.cond.why.1', sig(READER_DAY_COND, section='why-0 and the rows glued to it', selector='section.alp div.adb-why (the page that holds span.paper-ey)', door='the Advisor door "How each measure was read from your chart", open'), why_page(1), fx=[HINT],
  note='The page the Advisor door adds: for each of the five measures, its name and the facts it was read from. The measure names and icons are drawn in a fixed order, so they are labels here.')
P('almanac.day.cond.why.2', sig(READER_DAY_COND, section='the rows that did not fit the first page', selector='section.alp div.adb-why (a page with no span.paper-ey)', door='the Advisor door, open'), why_page(2), fx=[HINT],
  note='The second page of the same list, drawn when five measures do not fit one page.')

# ───────────────────────── the month ─────────────────────────
def six_bars(prefix, frm='free'):
    return [
        F(prefix + 'name of each part of life', 'text.vocab', [DOM], R('amb-bar.*span.amb-barlab$'), frm=frm, note='×6 rows: Career, Wealth, Love, Family, Health, Mind (SIX, ' + AM + ':39), sorted by weight, so the order changes with the month. "Mind" here is the part of life.'),
        F(prefix + 'icon of each part of life', 'icon', ['icon.dom'], R('amb-barlab > svg'), frm=frm, note='×6 rows.'),
        F(prefix + 'cue word', 'text.vocab', [{'var': 'code.AlmanacViews.CUE', 'axis': 'DOMAIN_STATE'}], R('amb-bar.* > em'), frm=frm, note='×6 rows: Open, Tested, Mixed, or Quiet for a part the month does not touch.'),
        F(prefix + 'weight stroke', 'metric', ['metric.parts_of_life.level'], R('amb-bar.*ink-level > svg'), frm=frm, note='×6 rows: BrushLevel at weight 0 to 3, toned by the direction (SixBars, ' + AM + ':47).'),
    ]
P('almanac.month', {'route': 'app-month', 'view': 'cat', 'selector': 'main.al.adb.amb.adb-cat'}, catalogue('month', 'almanac.month', 'amb') + [
    F('Tile "Where it lands": headline', 'text.template', ['code.AlmanacMonthB1.landHead', {'var': DOM, 'part': 'slots: the one or two parts of life that carry the most weight'}], R('amb-tile-lands > b.adb-thead'), note=AM + ':86 and 165.'),
] + six_bars('Tile "Where it lands": '), note='The month\'s header and two tiles.', labels_extra=['A quiet month in every part'])
READER_MONTH_LANDS = {'route': 'app-month', 'view': 'lands', 'reader': 'almanac-month-lands-{start}', 'page_unit': 'section.alp'}
P('almanac.month.lands.domains', sig(READER_MONTH_LANDS, section='part-{part of life}, then rest', selector='section.alp div.amb-part'), [
    progress('seeker'),
    F('Part of life: name', 'text.vocab', [DOM], R('amb-parthead > h2.paper-h2$'), frm='seeker', locked=['free'], note='One section for each part the month touches and has a line for, strongest first: the six, then Growth and Social (' + AM + ':79 to 81).'),
    F('Part of life: icon', 'icon', ['icon.dom'], R('amb-parthead > h2.paper-h2 > svg'), frm='seeker', locked=['free'], note='One a section.'),
    F('Part of life: cue word', 'text.vocab', [{'var': 'code.AlmanacViews.CUE', 'axis': 'DOMAIN_STATE'}], R('amb-parthead > small'), frm='seeker', locked=['free'], note='Open, Tested or Mixed.'),
    F('Part of life: weight stroke', 'metric', ['metric.parts_of_life.level'], R('amb-part.*ink-level > svg'), frm='seeker', locked=['free'], note='BrushLevel at weight 1 to 3.'),
    F('Part of life: what the month favours', 'text.reading', [
        {'var': 'tpl_almanac · GOD · favours', 'when': 'the part reads as the month\'s energy alone marks it (favours.month.{part}.{helping or heavy} of the month\'s god)'},
        {'var': 'tpl_almanac · TEMPLATED · favours_land', 'when': 'a landing turned the part (favours_land.{kind}.{gate})'},
        {'var': 'tpl_almanac · GOD · month_line', 'when': 'planned (CBR-2 A): the fuller line for a part of life in a month, 60 units. Not written. The slot r.line is built (' + AM + ':138) and shows the short pair until then'}],
      R('p.paper-p.amb-pair'), frm='seeker', locked=['free'], note='"{lean} over {ease off}" (domainBoard, ' + AR + ':101).'),
    F('The other parts of life, named in a line', 'text.template', ['code.AlmanacViews.also_touched', {'var': DOM, 'part': 'slots: the names of the parts of life'}], R('p.amb-rest'), frm='seeker', locked=['free'],
      note='"Also touched: ... Quiet: ..." for the six (' + AM + ':141). One census row of it was matched to tpl_year · title.domain, which is wrong (QA2 note 1).'),
], fx=[HINT], note='One section a part of life, laid on pages as they fit. Free reads a lock line in their place: "What the month asks of each part it touches opens with Seeker."')
P('almanac.month.lands.open', sig(READER_MONTH_LANDS, section='panel', selector='section.alp div.amb-bars'), [
    progress(), eyebrow('month'),
    F('Headline of where the month lands', 'text.template', ['code.AlmanacMonthB1.landHead', {'var': DOM, 'part': 'slots: the one or two parts of life that carry the most weight'}], R('alp-sec > p.paper-lead'), note=AM + ':86 and 131.'),
] + six_bars('Six parts of life: '), fx=[HINT], note='The opening of "Where this month lands": the six strokes together.', labels_extra=['A quiet month in every part'])
READER_MONTH_SITS = {'route': 'app-month', 'view': 'sits', 'reader': 'almanac-month-sits-{start}', 'page_unit': 'section.alp'}
P('almanac.month.sits.behind', sig(READER_MONTH_SITS, section='ahead, then behind', selector='section.alp div.al-card.al-behind (with section.alp div.al-list for Seeker and Advisor)'), [
    progress(), eyebrow('month', 'seeker'),
    F('Days to plan around this month: date', 'derived', ['derived.date'], R('al-li > span.d'), frm='seeker', note='×up to 5 rows: the loud days still ahead in the month (m.marked, ' + AR + ':176, and ' + AM + ':95). Not tappable here.'),
    dot('Days to plan around this month: element ink dot', R('al-li > span.al-dot.al-inkdot$', 'image'), R('al-li > span.al-dot.al-inkdot > svg'), '×up to 5 rows: the element of that day\'s stem.', frm='seeker'),
    F('Days to plan around this month: headline of the day', 'text.reading', head_vars(), R('al-li > span~15'), frm='seeker', note='×up to 5 rows. ' + HEADNOTE),
    F('Codex door: the topic it names', 'text.vocab', ['code.AlmanacViews.CODEX_NOTE'], R('al-doortxt > small', smp='Clashes and combinations|The five elements'),
      note='Clashes and combinations when the month lands on a gate, The five elements otherwise (' + AM + ':117). The walk met one of the two on every month it saw, so the census calls it a label. It is data.'),
], fx=[HINT], labels_extra=['The gates it touches, the energy under it and what it adds to your five energies. With Advisor', 'The gates it touches, the energy under it and what it adds to your five energies'],
   note='Two sections on one page: "Days to plan around this month" (Seeker and Advisor, when a loud day is still ahead) and the closing "Behind this reading" with its two doors (every tier). At Free a lock line for Seeker stands above the doors.')
P('almanac.month.sits.open', sig(READER_MONTH_SITS, section='read, with advice glued to it', selector='section.alp img.paper-art.amb-art'), [
    progress(),
    F('Painting of the month', 'image', ['image.energy_hero'], R('img.paper-art.amb-art'), note='periodArt("month", el): the yang painting of the month\'s element (' + AM + ':87).'),
    eyebrow('month')] + lift_fields() + [
    F('Month reading: what leads the month', 'text.reading', lead_vars('month'), [R('alp-sec > p.paper-lead'), R('alp-sec > p.paper-p$')], frm='seeker', locked=['free'],
      note=LEADNOTE + 'Seeker and Advisor read it (' + AM + ':104). Free reads the thread and the advice, then a lock line. The planned portrait is what Free is to read in this place.'),
    advice(),
], fx=[HINT], note='The first section of the Month reading.')
work_pages('month')
