# Domains: DomainScrolls (DepthViews.jsx:166), DomainPaper (DepthViews.jsx:231), models resolveDomains (domainsResolve.js:87) and resolveDomainView (depthResolve.js:339).
from lib import page, F, V, R
SEEK = ['free']; ADV = ['free', 'seeker']
SIG = lambda extra: dict({'route': 'app-guidance', 'route_note': 'the Domains catalogue of the Guidance hub opens it, one reader a domain. The same journey screen also opens under app-reading by __journeyGo', 'journey_screen': 'domain', 'reader': 'domain-{Domain}', 'page_unit': 'div.dpp-domain > .dpp-page'}, **extra)
DOMN = 'code.positions.DOMAIN_TAXONOMY'; FR = 'code.DepthViews.domain_frames'
DNs = V(DOMN, when='fills the slot {domain}')
st = lambda r: (r.get('station') or r.get('station_candidates') or [['']])[0][0]
smp = lambda r: ' '.join(str(x) for x in (r.get('labels') or r['samples']))
HEAD = [V('POSITION.domain_climb', when='a seat leads the domain: its headline'), V('tpl_domains · domain_unruled_headline', when='no seat rules the domain'), V('tpl_domains · domain_waiting_headline', when='its seats all lie in chapters still ahead')]

BACK = F('Back row: the domain name', [FR, DNs], 'text.template', note='"YOUR DOMAINS · {DOMAIN}" in capitals (JourneyStage.jsx:1612). Opened from an energy page, the row starts with that energy\'s name.')
LIFE = [
    F('Seats heading', ['code.DepthViews.seatHead', DNs], 'text.template', note='"The two seats that rule your Family", or "Your Growth" when no seat rules it (DepthViews.jsx:236). It also heads each page the seats run on to.'),
    F('Life line: your age on the four chapters', [V('derived.age')], 'derived', singleton=True, note='LifeLine (DepthViews.jsx:82), boxed: the mark "you · age {n}" along the four chapters.'),
    F('Life line: seat dots, lit for this domain', [V('image.dot_sign'), V('derived.birth_chart', when='which seats each gate holds')], 'image', singleton=True,
      note='One dot a seat under each chapter, in the seat\'s element. The seats that rule this domain stay lit, the others are dimmed (lit={v.lit}, DepthViews.jsx:94).'),
    F('Closing note', ['code.domainsResolve.notes', 'code.domainsResolve.OWN'], 'text.template', note='Zero to two notes after the last seat (v.notes, domainsResolve.js:177 to 182).'),
    F('Door to Life Chapters', [FR, DNs], 'text.template', note='"See your {domain} across your Life Chapters" (DepthViews.jsx:240).'),
]
LRULES = [
    (r'button\.backrow > span\.bl', 'Back row: the domain name'),
    (r'span\.paper-ey(\.dpp-ownhead)?$', 'fixed', lambda r: smp(r).strip() == 'How you are'),
    (r'span\.paper-ey(\.dpp-ownhead)?$', 'Seats heading'),
    (r'span\.dp-you > span[^>]*$|div\.dp-life[^ >]*$', 'Life line: your age on the four chapters'),
    (r'span\.dp-gseats > span\.node', 'Life line: seat dots, lit for this domain'),
    (r'span\.dp-gname|span\.dp-gclosed|span\.dp-gage', 'fixed'),
    (r'p\.paper-p\.dpp-note', 'Closing note'),
    (r'button\.dpp-door > span', 'Door to Life Chapters'),
    (r'button\.dpp-door > svg', 'fixed'),
]

page('guidance.domain.open', signal=SIG({'selector': 'div.dpp-page.dpp-open'}), rules=[(r'button\.backrow > span\.bl', 'Back row: the domain name')], fields=[BACK,
    F('Domain painting', ['image.domain'], 'image', [6], note='sectionArt("dom", domain), DepthViews.jsx:267. One painting a part of life.'),
    F('Domain mark', ['icon.dom'], 'icon', [7], note='The mark of this part of life in the eyebrow (DOM[v.domain]).'),
    F('Eyebrow: the domain name', [FR, DNs], 'text.template', [8], note='"The domains · {domain}" (DepthViews.jsx:268).'),
    F('Headline', HEAD, 'text.reading', [9, 10, 11], note='v.headline (domainsResolve.js:187): the headline of the lead seat\'s reading for this domain, or the domain\'s own headline when no seat rules it or its seats still wait. Free reads it.'),
    F('Intro: how many seats rule it and where', ['code.depthResolve.domain_intro', DNs, V('code.positions.GATES', when='the chapter names')], 'text.template', [12], note='v.intro, built at depthResolve.js:375 to 380.'),
    F('Measures: Weight and This year level marks', [V('metric.domain_measure.level')], 'metric', [14, 17, 18],
      note='DomainMeasure (DepthViews.jsx:219): two brush levels. Weight is 1 to 5, one more than the count of seats that rule the domain. This year is 0 to 3 with a tone, read from the Almanac\'s year for this domain (domMeasure, JourneyStage.jsx:605 to 612).'),
    F('Measures: Weight cue', [V('metric.domain_measure.level')], 'derived', [16], note='"no seat", "1 seat" or "{n} seats" beside the Weight mark.'),
    F('Measures: This year cue', ['code.AlmanacViews.CUE', V('metric.parts_of_life.level', when='the outcome the word names')], 'text.vocab', [15], note='Quiet, Open, Tested or Mixed beside the This year mark. DepthViews.jsx:218 YEAR_CUE holds the same four words as the Almanac\'s CUE.'),
    F('Measures: How it comes thread', [V('metric.domain_measure.level')], 'metric', [20, 21, 22], note='A bead on a thread between "Easily" and "With effort": the share of the domain\'s seats held by energies the chart grows. Not drawn when no seat counts.'),
    F('Measure line (planned)', [V('MEASURES.domain_line')], 'text.reading', [], frm='free', sel='div.dp-measure > div.ink-row',
      note='Ruled and not written (CBR-1 A): a line for each band of each of the three measures. The slot is not built. Today each row ends on a cue word.'),
    F('Measure ask line (planned)', [V('MEASURES.domain_ask')], 'text.reading', [], frm='free', sel='div.dp-measure > div.ink-row > span.ink-lab',
      note='Ruled and not written (CBR-1 A): what each of the three measures measures. The slot is not built. Today the row has its name only.'),
], fixed=[13, 19, 23, 24, 25], keep=('Measure line (planned)', 'Measure ask line (planned)'))

HOW = [
    F('How you are: recognition', [V('POSITION.domain_climb', when='a seat leads the domain: its recognition'), V('tpl_domains · domain_unruled', when='no seat rules the domain'), V('tpl_domains · domain_waiting', when='its seats all lie in chapters still ahead')], 'text.reading',
      note='v.how (domainsResolve.js:124): the lead seat\'s recognition for this domain. The lead is the highest ranked seat whose gate has opened. Free reads it.'),
    F('How you are: pairing line', ['TG_PATTERN.domain_lines', V('TG_PATTERN.fused_line', when='both gods of the pairing sit in one gate: added after the line')], 'text.reading',
      note='v.pattern (domainsResolve.js:112 to 123): the line of the first classical pairing that holds in the chart and targets this domain.'),
]
SEATS = [
    F('Seat: name', [V('POSITION.term', when='one seat in the gate'), V('GOD.persona_name', when='two seats in one gate: both personas named'), V('code.positions.GATES', when='two seats in one gate: the gate name')], 'text.vocab', frm='seeker',
      note='b.name: the seat\'s term, or "{persona} and the {persona} in your {gate}" when two seats of one gate rule the domain (depthResolve.js:356 to 365). The term is built in code, "{persona} at|inside the {gate}" (positionTerm, content/positions.js:47). The station holds the same 70 names under POSITION.term and no code reads them (see disputes_2.md).'),
    F('Seat: chapter, ages and tense', ['code.depthResolve.seat_meta', V('code.positions.GATES', when='the chapter name'), V('derived.date', when='the year a coming chapter starts')], 'text.template', frm='seeker', note='b.meta (depthResolve.js:350).'),
    F('Seat: reading', ['POSITION.domain_climb', V('tpl_depth · TEMPLATED · seat', when='a heavy decade of the same god runs in those years: added after a forward line')], 'text.reading', frm='seeker', locked_for=SEEK,
      note='The seat\'s line for this domain in the form that fits the reader\'s age: lived, ahead or lived_past (depthResolve.js:344 to 354). Two seats to a page.'),
    F('Gap row', ['code.depthResolve.gap_label', 'tpl_domains · domain_gaps', DNs], 'text.reading', frm='seeker', locked_for=SEEK,
      note='When the chapter the reader is in holds no seat for this domain: the label in bold, then the unit "domain_gaps.{domain}.{gate}" (depthResolve.js:369 to 373). Hidden from Advisor when a decade in that chapter rules the domain.'),
]
SRULES = [
    (r'div\.fit-b > p\.paper-p$', 'How you are: pairing line', lambda r: st(r).startswith('TG_PATTERN')),
    (r'div\.fit-b > p\.paper-p$', 'How you are: recognition'),
    (r'div\.dpp-seat > h3', 'Seat: name'),
    (r'div\.dpp-seat > span\.dpp-meta', 'Seat: chapter, ages and tense'),
    (r'div\.dpp-seat > p', 'Seat: reading'),
    (r'p\.paper-p\.dpp-gap', 'Gap row'),
]
page('guidance.domain.how', signal=SIG({'eyebrow': 'How you are', 'tab': 'By position'}), fields=[BACK] + HOW + LIFE + SEATS, rules=SRULES + LRULES, extra_fixed={'labels': ['Home', 'Late']},
     notes='The first page of the By position tab: how the reader is in this domain, the life line, and the first seats when they fit.')
page('guidance.domain.seats', signal=SIG({'eyebrow': 'The seats that rule your {Domain}', 'tab': 'By position'}), fields=[BACK] + LIFE + SEATS, rules=SRULES + LRULES, extra_fixed={'labels': ['Home', 'Late']},
     notes='Seeker and Advisor: a page the seats run on to, two seats to a page.')

LOCK = [
    F('Lock line', [FR, DNs], 'text.template', note='One of three lines with the domain\'s name: the seats open with Seeker (DepthViews.jsx:258), By decade and By year open with Advisor (lines 281 and 282).'),
    F('Seat list: name', [V('POSITION.term', when='one seat in the gate'), V('GOD.persona_name', when='two seats in one gate'), V('code.positions.GATES', when='two seats in one gate: the gate name'), V('code.depthResolve.gap_label', when='a gap row: its label only')], 'text.vocab',
      note='Free reads the names of the seats and not their readings (DepthViews.jsx:252 to 256). A gap row shows its label alone. The term is built in code (positionTerm, content/positions.js:47).'),
    F('Seat list: chapter, ages and tense', ['code.depthResolve.seat_meta', V('code.positions.GATES', when='the chapter name'), V('derived.date', when='the year a coming chapter starts')], 'text.template', note='b.meta beside each name.'),
]
page('guidance.domain.locked', signal=SIG({'selector': '.dpp-page with .dpp-lock'}), fields=[BACK] + LOCK + LIFE, rules=[
    (r'div\.dpp-lock > p', 'Lock line'),
    (r'div\.dpp-seatrow > b', 'Seat list: name'),
    (r'div\.dpp-seatrow > span\.dpp-meta', 'Seat list: chapter, ages and tense'),
] + LRULES, extra_fixed={'labels': ['Home', 'Late']},
     notes='Free: the seats as a list of names under the life line, then the Seeker lock. Free and Seeker: the By decade and By year tabs as one lock page each.')

page('guidance.domain.decade', signal=SIG({'tab': 'By decade'}), rules=[(r'button\.backrow > span\.bl', 'Back row: the domain name')], fields=[BACK,
    F('Empty tab line', [FR, DNs], 'text.template', [6], frm='advisor', locked_for=ADV, note='"No decade in your reading window rules your {domain}." (DepthViews.jsx:281). The walk met it on Love only. Every domain can read it.'),
    F('Decade heading', ['code.depthResolve.period_label', V('GOD.persona_name', when='fills the slot for the decade\'s persona'), V('derived.date', when='the years of the decade')], 'text.template', [7], frm='advisor', locked_for=ADV,
      note='"An Artisan decade · 2007 to 2016", with " · now" for the decade the reader is in (depthResolve.js:93 and 384). One a decade that rules this domain.'),
    F('Decade line', ['GOD.decade_lines'], 'text.reading', [8], frm='advisor', locked_for=ADV,
      note='D[god][domain][helping|heavy][lived|ahead] (depthResolve.js:384): the god of the decade, the domain, the side the decade takes for this chart, and whether it is lived. Decades from age 10 to 75.'),
], notes='Advisor. Free and Seeker see the lock page (guidance.domain.locked).')
page('guidance.domain.year', signal=SIG({'tab': 'By year'}), rules=[(r'button\.backrow > span\.bl', 'Back row: the domain name')], fields=[BACK,
    F('Empty tab line', [FR, DNs], 'text.template', [6], frm='advisor', locked_for=ADV, note='"No year left in this decade touches your {domain} directly." (DepthViews.jsx:282).'),
    F('Year heading', ['code.depthResolve.period_label', V('GOD.persona_name', when='fills the slot for the year\'s persona'), V('derived.date', when='the year')], 'text.template', [7], frm='advisor', locked_for=ADV,
      note='"2026 · a Virtuoso year" (depthResolve.js:387). One a year left in the current decade whose god rules this domain.'),
    F('Year line', ['tpl_depth · GOD · year_domain'], 'text.reading', [11], frm='advisor', locked_for=ADV, note='The unit "GOD {god} · year_domain.{domain}" (depthResolve.js:387).'),
], notes='Advisor. Free and Seeker see the lock page (guidance.domain.locked).')

# the catalogue of eight
page('guidance.domains', signal={'route': 'app-guidance', 'route_note': 'the Domains catalogue of the Guidance hub opens it, one reader a domain. The same journey screen also opens under app-reading by __journeyGo', 'journey_screen': 'domains', 'reader': 'domains', 'selector': 'div.dp-scrolls'}, fields=[
    F('Scroll: domain painting', ['image.domain'], 'image', [6], note='×8 scrolls, heaviest domain first (DomainScrolls, DepthViews.jsx:166 to 192). SectionArt kind "dom", shape "scroll".'),
    F('Scroll: domain name', [DOMN], 'text.vocab', [8, 9], note='The name on each scroll. "Mind" here is the part of life, not the function.'),
    F('Scroll: domain mark', ['icon.dom'], 'icon', [10], note='The mark beside the name.'),
    F('Scroll: seat pips', [V('derived.birth_chart', when='the seats that rule this domain'), V('derived.element_colour', when='each pip in its seat\'s element colour')], 'derived', [], frm='free', singleton=True, sel='span.dp-scrollname > span.dp-pips > i',
      note='One small pip a seat that rules the domain, coloured by the seat\'s element (DepthViews.jsx:180). Drawn by a style colour, so the census did not record it.'),
    F('Scroll: headline', HEAD, 'text.teaser', [11, 12, 13], singleton=True,
      note='p.headline, the same line that heads the domain\'s page (domainsResolve.js:187). Here it is the teaser of the scroll. The code falls back to a count line ("2 seats · Year, Month", domainsResolve.js:188) if a headline is missing, and none is.'),
    F('Scroll: read button', [FR, DNs], 'text.template', [14, 15], note='"Read {domain}" (DepthViews.jsx:182).'),
    F('Index of the eight domains', ['icon.dom'], 'icon', [17, 18], note='The eight marks under the scrolls, in the same order (DepthViews.jsx:187). The one in view is lit.'),
    F('Next card: headline of Your life chapters', ['code.JourneyStage.v5Next', V('code.positions.GATES', when='the chapter name')], 'text.template', [22], note='"You are in your {chapter}" (v5Next.chapters, JourneyStage.jsx:597).'),
], fixed=[4, 5, 7, 16, 19], notes='A catalogue: eight painted scrolls side by side, one in view at a time. The order follows the count of seats.')
