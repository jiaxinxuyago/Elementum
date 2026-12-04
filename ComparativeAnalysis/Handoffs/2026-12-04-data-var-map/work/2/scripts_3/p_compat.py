# Compatibility: the door, adding a person, the reveal, how you two fit, how you two measure.
from lib3 import P, F, FX, R
EL = 'code.archetypeSchema.ELEMENTS'
CB = 'CompatB1.jsx'; CF = 'CompatFriendB1.jsx'
PAIRS = 'tpl_compat · pairs'
def progress():
    return F('Reader progress (page k of n, minutes)', 'derived', ['derived.reader_progress'], [R('lf-prog'), R('lf-meta')],
             note='The dots and the line "k of n · m min" of the card reader (V5Reader.jsx:141 and 142). How you fit has 2 pages. How you measure has 5.')
HINT = FX(R('lf-hint', notcls=('LABEL',), opt=True), 'labels', ['Tap to go on', 'The end of this section'])
def back():
    return F('Back row: the name of the bond', 'text.vocab', [{'var': PAIRS, 'part': 'the archetype form: the name of the bond'}], R('button.cmp-back$', cls=('STATION', 'CODE-BUILT', 'DERIVED', 'CODE-DRAWN')),
             note='"{r.archetype} · How you fit" or "· The measures" (' + CB + ':250 and 286). The name is the archetype of the element pair.')
def pair_mark(size):
    return [
        F('Tie mark: how the two Day Masters stand', 'metric', ['metric.pair_relation.tie'], R('span.rm.rmB.rm-' + size + '$'),
          note='PairMark in ' + CB + ':102: the one who acts stands on the left. Feeding runs its colour into the other, shaping takes a crescent out of it, a match sets the two side by side.'),
        F('Tie mark: the two Day Master seals', 'image', ['image.stem_seal'], R('rm-sign.you > img'), note='×2: the reader\'s stem seal and the other person\'s (stemSealSrc, ' + CB + ':110).'),
        F('Tie mark: caption (the sign and the sentence)', 'text.vocab', ['code.CompatB1.TIE'], [R('rm-cap > b'), R('rm-cap > em')], note='TIE[r.relation]: 生 You feed them, 生 They feed you, 克 You shape them, 克 They shape you, 比 You match (' + CB + ':94).'),
    ]
def pair_bars(prefix):
    return [
        F(prefix + 'level stroke of each of the five measures', 'metric', ['metric.pair_measure.level'], [R('ink-rows > div.ink-row$'), R('ink-row > span.ink-level > svg')],
          note='×5 rows: Chemistry, Comfort, Trust, Growth, Lasting, each a brush stroke at level 1 to 5 (PairBars, ' + CB + ':145, from compatMetrics).'),
        F(prefix + 'bead on each of the two threads', 'metric', ['metric.pair_measure.level'], [R('ink-rows > div.ink-row.style'), R('ink-thread > svg.ink-bead')],
          note='×2 rows: Who gives and Who leads, each a bead between You and Them at step 1 to 5.'),
    ]
GROWTH = FX(R('span.ink-lab$', cls='DERIVED'), 'labels', 'Growth')

# ───────────────────────── the door ─────────────────────────
P('compat.door', {'route': 'app-compat', 'view': 'door', 'selector': 'main.cmp.cmp-door'}, [
    F('Door headline', 'text.teaser', [{'var': 'tpl_type · circle', 'part': 'the cta form: "Who completes your chart?"'}], R('cmp-doorhead > h1'), flags=['NOT_IN_STATION'],
      note='NOT_IN_STATION: the sentence is written in JSX (' + CB + ':206). Its station twin is the cta unit of tpl_type circle, which the Reading tab reads through TYPE_LINE. The code must come to read it here too (ruling 21). It does not change with the chart.'),
    F('Person tile: their Day Master seal', 'image', ['image.stem_seal'], R('cmp-person > img'), note='StemSeal of the added person\'s Day Master (' + CB + ':210). Their own chart data. The tile shows once someone was added.'),
    F('Person tile: eyebrow (their name, their sign, their seat in the circle)', 'text.template', [
        {'var': 'derived.reader_input', 'part': 'the name typed, or "Them"'},
        {'var': 'derived.dm_name', 'part': 'their Day Master as polarity and element (Yang Fire)'},
        {'var': 'derived.circle_seat', 'part': 'the ending "your Fuel", "your Bond" or "your Mirror", when their stem sits in the reader\'s circle'}],
      R('cmp-person > span.cmp-ptxt > span.cmp-ey'), note='"{r.name} · {r.other.label}{ · your {seat}}" (' + CB + ':211).'),
    F('Person tile: their archetype name', 'text.vocab', ['STEM.archetype_name'], R('cmp-ptxt > b'), note='r.other.archetype: the archetype of their Day Master (archetypeOf, ' + CF + ':66).'),
    F('Person tile: the name of the bond', 'text.vocab', [{'var': PAIRS, 'part': 'the archetype form'}], R('cmp-ptxt > small'), note='r.archetype of the element pair (COMPAT_PAIR_TEXT, content/compatContent.js:3).'),
    F('Person tile: the pair\'s number in the ring', 'metric', ['metric.pair_ring.number'], [R('cmp-person > span.ink-ring'), R('cmp-num.sm > b')],
      note='ringOf(r) in ' + CB + ':64: the number worked from the five level measures (ringNumber), or the older table\'s number when there are no measures.'),
    F('Add tile: who the reader\'s chart looks for', 'text.template', [{'var': 'tpl_type · circle', 'part': 'the head form, or the balanced form for a chart that needs no element'},
        {'var': 'STEM.archetype_name', 'part': 'slots {Fuel} and {Bond}'}, {'var': EL, 'part': 'slot {El}: the element the chart needs'}],
      R('cmp-add.seats > b.cmp-thead'), singleton=True, note='circle.head from the reading model (journeyData.js:1042), read through useCircle (CompatCircle.jsx:27). Shown until someone is added.'),
    F('Circle seats: the Day Master seals', 'image', ['image.stem_seal', {'var': 'derived.circle_seat', 'part': 'which stems sit in the Fuel, Bond and Mirror seats'}], R('cmp-seat > span.seals > img'), singleton=True,
      note='CircleSeats in CompatCircle.jsx:48: the two stems of the element the chart needs (no Fuel seat when it needs none), the stem the Day Master bonds with, and the reader\'s own stem.'),
    F('Circle seats: the archetype names', 'text.vocab', ['STEM.archetype_name', {'var': 'derived.circle_seat', 'part': 'which stems'}], R('cmp-seat > b'), singleton=True,
      note='The names of those stems, set in the plural in code ("Suns & Candles", "Blades").'),
], fx=[FX(R('cmp-seat > span.lab', cls='CODE-BUILT'), 'labels', 'Fuel'), FX(R('cmp-seat > small', cls='CODE-BUILT'), 'labels', 'bring what you lack')],
   labels_extra=['Add someone', 'Begin the joining', '我', 'Your eight characters', '彼', 'Their birth, offered', '缘', 'The reading of two'],
   note='A hub of tiles. Before anyone is added: the lede, and one tile with the reader\'s three seats as the hook. After: the person as a tile and a slim tile to add someone else. The three rite circles (我 彼 缘) are drawn only while the chart is not ready.')

# ───────────────────────── adding a person ─────────────────────────
FLOW = {'route': 'compat-friends'}
QNOTE = {'date': '"When was {name} born?" or "When were they born?" (' + CF + ':187)', 'hour': '"Do you know {name}’s hour of birth?" (' + CF + ':201)',
         'gender': '"What is {name}’s gender?" and "It sets which way {name}’s life chapters run." (' + CF + ':236 and 237)',
         'current': '"Which current moves through {name}?" and "Either choice only sets which way {name}’s life chapters run." (' + CF + ':251 and 252)'}
def add_page(phase, name, dated, note, extra=(), labels_extra=()):
    fs = []
    if dated:
        fs.append(F('Painting: the element of their Day Master', 'image', ['image.energy_hero'], R('img.paper-art.cfb-art$'),
                    note='energyHero(other.element, other.stem) (' + CF + ':160): the painting of their Day Master\'s element and polarity. Before the date is in, the door painting stands here.'))
    fs += [
        F('Your seat: Day Master seal', 'image', ['image.stem_seal'], R('cfb-seat > span.cfb-ring > img'), singleton=True, note='StemSeal of the reader\'s Day Master (Seats, ' + CF + ':111).'),
        F('Your seat: archetype name', 'text.vocab', ['STEM.archetype_name'], [R('cfb-pair > div.cfb-seat > b'), R('div.cfb-pair$', 'mark')], singleton=True,
          note='archetypeOf(user.stem) (' + CF + ':66). The two seats also carry one spoken label for a screen reader, "You, {archetype}. {name}, {archetype}." (line 107), which the census took as a mark.'),
        F('Your seat: sign in words', 'derived', ['derived.dm_name'], R('cfb-pair > div.cfb-seat > small'), singleton=True, note='Polarity and element of the reader\'s Day Master (' + CF + ':151).'),
        F('Their seat: name', 'derived', ['derived.reader_input'], R('cfb-seat.them > span.cfb-lab'), note='The name typed on the first step, or "Them" (' + CF + ':105).'),
    ]
    if dated:
        fs += [
            F('Their seat: Day Master seal', 'image', ['image.stem_seal'], R('cfb-seat.them > span.cfb-ring > img.cfb-seal'), note='The seal of the added person\'s Day Master, worked from the date just entered (pairOf, ' + CF + ':69). Their own chart data: one of STEM 10.'),
            F('Their seat: archetype name', 'text.vocab', ['STEM.archetype_name'], R('cfb-seat.them > b'), note='The archetype of their Day Master.'),
            F('Their seat: birth date', 'derived', ['derived.reader_input'], R('cfb-seat.them > small~10'), note='The date entered, "1 Jan 1991" (knownDate, ' + CF + ':156).'),
            F('Their seat: birth hour', 'derived', ['derived.reader_input'], R('small.cfb-hr', opt=True), note='The hour entered, the part of the day picked, or "Hour not known" (knownHour, ' + CF + ':157).'),
        ]
    if phase in QNOTE:
        fs.append(F('Question' + (' and help line' if phase in ('gender', 'current') else '') + ': their name set in', 'text.template', [{'var': 'derived.reader_input', 'part': 'slot: the name typed. Without a name the line says "they" or "their"'}],
                    [R('form.cfb-body.paper > h1.paper-h', notcls='LABEL')] + ([R('form.cfb-body.paper > p.paper-p', notcls='LABEL')] if phase in ('gender', 'current') else []),
                    note=QNOTE[phase] + '. An interface sentence with one slot.'))
    fs += list(extra)
    P('compat.add.' + phase, dict(FLOW, phase=phase, selector='div.cfb[data-phase="' + phase + '"]'), fs,
      fx=[FX(R('svg.cfb-ringsvg'), 'marks', 'Seat ring of the person being added (it fills as the steps are done)')],
      note=note, labels_extra=labels_extra, name=name)
add_page('current', None, True, 'Shown only when the gender step was answered "Prefer not to specify". The answer sets which way their life chapters run.', labels_extra=['See the two of you'])
add_page('date', None, False, 'The second step. Their sign takes its seat when the date is confirmed.', extra=[
    F('Date wheels: the day, month and year picked', 'derived', ['derived.reader_input'], R('cfb-wheels.three > div~30'), note='Three scroll pickers (' + CF + ':191 to 193). The values are every day, month and year from 1900. What is picked is the reader\'s input.')])
add_page('gender', None, True, 'The fourth step.', labels_extra=['See the two of you'])
add_page('hour', None, True, 'The third step.', extra=[
    F('Hour wheel: the hour picked', 'derived', ['derived.reader_input'], R('cfb-wheels.one > div~30'), note='One scroll picker, 00:00 to 23:00 (' + CF + ':204).')])
add_page('hourwindow', None, True, 'Opened from the hour step by "I only know the general time": six parts of the day.')
P('compat.add.leave', dict(FLOW, selector='div.cfb-ask[role="dialog"]'), [], note='The question asked when the reader leaves the flow part way. Nothing on it changes.')
add_page('name', None, False, 'The first step. The other seat is empty: "Their sign", "comes with the date".', extra=[
    F('Name field: what the reader typed', 'derived', ['derived.reader_input'], R('input.*::value'), note='Up to 14 characters (cleanName, ' + CF + ':68). The walk typed "Mara".')])

# ───────────────────────── how you two fit ─────────────────────────
FIT = {'route': 'app-compat', 'view': 'fit', 'reader': 'compat-fit', 'page_unit': 'section.cmp-leaf'}
MEAS = {'route': 'app-compat', 'view': 'meas', 'reader': 'compat-meas', 'page_unit': 'section.cmp-leaf'}
def pair_eyebrow():
    return F('Eyebrow: the two of you and the two elements', 'text.template', [{'var': 'derived.reader_input', 'part': 'their name in lower case, or "them"'}, {'var': EL, 'part': 'the elements of the two Day Masters'}],
             R('cmp-leaf.paper > span.paper-ey'), note='"You and {name} · {El} meets {El}" (' + CB + ':244 and 257).')
def painting(sel, name='Painting of the pair'):
    return F(name, 'image', ['image.compat'], R(sel), note='compatArt(user.element, other.element) (inkArt.jsx:80): one painting for a match and one for each of the ten pairs of unlike elements, 11 in all.')
P('compat.fit.open', dict(FIT, selector='section.cmp-leaf:not(.cmp-leaf-read)'), [
    back(), progress(), painting('cmp-leaf.paper > img.paper-art$'), pair_eyebrow(),
    F('Name of the bond', 'text.vocab', [{'var': PAIRS, 'part': 'the archetype form'}], R('cmp-leaf.paper > h1.paper-h'), note='r.archetype (' + CB + ':258): COMPAT_PAIR_TEXT of the unordered element pair, 15 in all (CBR-4 A).'),
    F('Headline of the bond', 'text.reading', [{'var': PAIRS, 'part': 'the headline form'}], R('cmp-leaf.paper > p.paper-lead'), note='r.headline (' + CB + ':259).'),
] + pair_mark('lg'), fx=[HINT], note='The first page of "How you two fit".')
P('compat.fit.reading', dict(FIT, selector='section.cmp-leaf.cmp-leaf-read'), [
    back(), progress(),
    F('Teaser of the pair (Free)', 'text.teaser', ['tpl_compat · teaser', {'var': EL, 'part': 'slots {You} and {They}: the two elements'}], R('cmp-leaf-read > p.paper-lead', st='teaser'),
      note='r.teaser (' + CB + ':273): COMPAT_TEASER by the relation of the two Day Master elements, 5 in all. Free reads it with a lock line. Seeker and Advisor read the full reading in its place.'),
    F('The reading of the pair', 'text.reading', [{'var': PAIRS, 'part': 'the reading form'}], [R('cmp-leaf-read > p.paper-lead'), R('cmp-leaf-read > p.paper-p$')], frm='seeker', locked=['free'],
      note='r.reading, its first sentence set as the lead line (' + CB + ':267 and 268).'),
    painting('img.paper-art.cmp-footart', 'Painting of the pair, at the foot'),
], fx=[HINT], note='The second page of "How you two fit". The door at its foot leads to the measures.')

# ───────────────────────── how you two measure ─────────────────────────
P('compat.meas.behind', dict(MEAS, selector='section.cmp-leaf div.cmp-behind'), [
    back(), progress(), painting('img.paper-art.cmp-footart', 'Painting of the pair, at the foot'),
    F('Eyebrow of the facts: the two Day Master stems', 'derived', ['derived.dm_name'], R('cmp-why > span.paper-ey'), frm='advisor', locked=['free', 'seeker'], note='"Read from {stem} and {stem}" (' + CB + ':350): the reader\'s stem and the other person\'s.'),
    F('Facts each measure was read from', 'text.template', ['code.compatMetrics.facts', {'var': 'code.compatMetrics.TIE_WORD', 'part': 'slot: the tie between two branches'}, {'var': 'derived.percent_of_chart', 'part': 'slot: the shares in the Who leads fact'}],
      R('cmp-whyrow > li'), frm='advisor', locked=['free', 'seeker'], note='b.facts of each of the seven measures (engine/compatMetrics.js:104 to 163), one to three sentences a measure. The Advisor layer only (UX-R1).'),
], fx=[HINT, FX(R('cmp-why > div.cmp-whyrow$', cls='DERIVED'), 'labels', 'Growth')],
   note='The closing page of the measures: the Advisor door "How each measure was read from your two charts" (a lock for Free and Seeker) and the Codex door, whose topic is fixed here. With the door open the page lists the facts under each measure name.')
P('compat.meas.measure', dict(MEAS, selector='section.cmp-leaf div.cmp-measures'), [
    back(), progress(),
    F('Measure: name', 'text.vocab', ['code.compatMetrics.labels'], R('cmp-mhead > h2.paper-h2$'), note='Three pages of this shape: the five levels three and two to a page, then the two threads (' + CB + ':284 and 300 to 328). The census matched "Growth" to the name of a part of life by chance.'),
    F('Measure: icon', 'icon', ['icon.cm'], R('cmp-mhead > h2.paper-h2 > svg'), note='CmIcon by the measure key (compatMeasureIcons.jsx).'),
    F('Measure: where the two stand, in words', 'text.template', [{'var': 'code.MetricBars.stand_words', 'when': 'a level: "{level} of 5"'}, {'var': 'code.CompatB1.WHERE', 'when': 'a thread: You, clearly to Them, clearly'}], R('cmp-mhead > small'), note='stand() in ' + CB + ':72.'),
    F('Measure: level stroke', 'metric', ['metric.pair_measure.level'], R('cmp-mmark > span.ink-level > svg'), note='BrushLevel at 1 to 5 for the five levels.'),
    F('Measure: bead on the thread between You and Them', 'metric', ['metric.pair_measure.level'], R('ink-thread > svg.ink-bead'), note='ThreadEnds at step 1 to 5 for Who gives and Who leads.'),
    F('Measure: its line', 'text.reading', [{'var': 'code.compatMetrics.facts', 'when': 'today: the first fact of the measure that speaks of the two lives and not of the system (plainFact, ' + CB + ':90). A level only'},
                                         {'var': 'MEASURES.pair_line', 'when': 'planned (CBR-1 A): a line of its own for each band of each measure and each stand of a thread, 21 units. Not written'}],
      R('cmp-m > p.paper-p'), note='No line is written for a pair measure yet. A level shows one plain fact when it has one. A thread shows none.'),
], fx=[HINT, FX(R('cmp-leaf.paper > span.paper-ey'), 'labels')], note='One block a measure: its name, where the two stand, its mark and one line.', labels_extra=['Each measure', 'Between the two of you'])
P('compat.meas.open', dict(MEAS, selector='section.cmp-leaf div.cmp-bars'), [
    back(), progress(), pair_eyebrow(),
    F('Headline of the measures', 'text.template', ['code.CompatB1.measuresHead', {'var': 'code.compatMetrics.labels', 'part': 'slots: the measure that runs highest and the one that runs lowest'}], R('cmp-leaf.paper > p.paper-lead'), note='measuresHead(bars) in ' + CB + ':78.'),
] + pair_bars('Panel: '), fx=[HINT, GROWTH], note='The opening of "How you two measure": the seven marks in one box. The note "Read without the Hour, since one birth hour is not known." is drawn when either hour is unknown.')

# ───────────────────────── the reveal ─────────────────────────
P('compat.reveal', {'route': 'app-compat', 'view': 'reveal', 'selector': 'main.cmp.cmp-cat'}, [
    F('You: Day Master seal', 'image', ['image.stem_seal'], R('cmp-pair > div.cmp-who > img'), singleton=True, note='StemSeal of the reader\'s Day Master (who(), ' + CB + ':363). The census holds the two seats in one row.'),
    F('You: archetype name', 'text.vocab', ['STEM.archetype_name'], R('cmp-who > b'), singleton=True, note='r.user.archetype.'),
    F('You: sign in words', 'derived', ['derived.dm_name'], R('cmp-who > small'), singleton=True, note='r.user.label: polarity and element (STEM_PINYIN_POLARITY, engine/compatibility.js:25).'),
    F('The pair\'s number in the ring', 'metric', ['metric.pair_ring.number'], [R('cmp-pair > span.ink-ring'), R('cmp-num > b')], note='ringOf(r): 50 to 90, worked from the five level measures (MMR-3 A).'),
    F('Them: name', 'derived', ['derived.reader_input'], R('cmp-who > span.cmp-lab'), note='r.name: the name typed when the person was added, or "Them". The label over the reader\'s seat is "You".'),
    F('Them: Day Master seal', 'image', ['image.stem_seal'], R('cmp-pair > div.cmp-who > img'), share=True, note='StemSeal of the added person\'s Day Master. Their own chart data: one of STEM 10.'),
    F('Them: archetype name', 'text.vocab', ['STEM.archetype_name'], R('cmp-who > b'), share=True, note='r.other.archetype.'),
    F('Them: sign in words', 'derived', ['derived.dm_name'], R('cmp-who > small'), share=True, note='r.other.label: polarity and element of their Day Master.'),
    F('Bond: the two elements', 'text.template', [{'var': EL, 'part': 'the elements of the two Day Masters'}], R('div.cmp-bond$'), note='"{El} meets {El}" (' + CB + ':244).'),
    F('Bond: name', 'text.vocab', [{'var': PAIRS, 'part': 'the archetype form'}], R('cmp-bond > h1'), note='r.archetype.'),
    painting('cmp-tile-fit > span.cmp-thumb', 'Tile "How you two fit": painting of the pair'),
    F('Tile "How you two fit": headline of the bond', 'text.teaser', [{'var': PAIRS, 'part': 'the headline form'}], R('span.cmp-tbody > b.cmp-thead'), note='r.headline (' + CB + ':376).'),
] + [dict(f, name='Tile "How you two fit": ' + f['name'][0].lower() + f['name'][1:]) for f in pair_mark('sm')] + [
    F('Tile "How you two measure": headline', 'text.template', ['code.CompatB1.measuresHead', {'var': 'code.compatMetrics.labels', 'part': 'slots: the measure that runs highest and the one that runs lowest'}], R('cmp-tile-meas > b.cmp-thead'), note='measuresHead(bars) in ' + CB + ':78.'),
] + pair_bars('Tile "How you two measure": '), fx=[GROWTH], labels_extra=['You'],
  note='A catalogue: the two seats and the number, the name of the bond, then two tiles.')
