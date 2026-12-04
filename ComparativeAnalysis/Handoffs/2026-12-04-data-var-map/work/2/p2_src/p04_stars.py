# Your stars: StarsPaper (DepthViews.jsx:386), StarPassage (DepthViews.jsx:374), model resolveStars (depthResolve.js:117).
from lib import page, F, V, R
SEEK = ['free']; ADV = ['free', 'seeker']
SIG = lambda extra: dict({'route': 'app-guidance', 'route_note': 'the Guidance hub opens it. The same journey screen also opens under app-reading by __journeyGo, where the back row reads YOUR READING', 'journey_screen': 'stars', 'reader': 'stars', 'page_unit': 'div.dpp-stars > .dpp-page'}, **extra)
STAR = 'code.stars.STARS'
st = lambda r: (r.get('station') or [['']])[0][0]
smp = lambda r: ' '.join(str(x) for x in (r.get('labels') or r['samples']))
NEXT = F('Next card: headline of Your energy blueprint', ['code.chartDepth.STRUCTURE_NAME'], 'text.vocab', note='"A {name} structure": the card that hands Your stars on to the Blueprint carries the structure\'s name (v5Next.blueprint, JourneyStage.jsx:599).')
YLOCK = F('Lock line of the guests your years bring', ['code.DepthViews.stars_years_lock', V('derived.date', when='the first and the last year')], 'text.template', frm='free',
          note='"The guests your years bring, from 2026 to 2030, open with Advisor." (DepthViews.jsx:403). A lock line with year slots, so a field.')

page('guidance.stars.open', signal=SIG({'selector': 'div.dpp-stars > div.dpp-page.dpp-open'}), fields=[
    F('Claim headline', ['code.depthResolve.stars_claim', V('metric.star_count.number', when='the count in words')], 'text.template', singleton=True,
      note='"{N} guests sit in your chart, and a helper is on the way." Built at depthResolve.js:182 and labelled with a key no station file holds. The second half shows when a helping star arrives with this decade or the next.'),
    F('Who is here: star names', [STAR, V('derived.date', when='a guest on its way: the years of its decade')], 'text.vocab', singleton=True,
      note='One chip a star under "Guests who help", "Guests who test" and "Guests on their way" (DepthViews.jsx:415 to 420). A guest on its way adds " · {start} to {end}".'),
    YLOCK,
], rules=[
    (r'h2\.paper-h', 'Claim headline'),
    (r'div\.dpp-chips > span\.dp-star', 'Who is here: star names'),
    (r'div\.dpp-lock > p', 'Lock line of the guests your years bring', lambda r: 'from' in smp(r)),
    (r'span\.paper-ey|div\.dpp-lock > p', 'fixed'),
], extra_fixed={'labels': ['Guests on their way']}, notes='When the chart holds no star and none is on its way, this page also carries the locks and the door to the Codex.')

GUEST = [
    F('Star family painting', ['image.star_family'], 'image', note='The painting of the star\'s family, over the first guest of each family (sectionArt("star", STAR_FAMILY[id]), DepthViews.jsx:425). Eight families for nineteen stars.'),
    F('Guest: name and Chinese name', [STAR], 'text.vocab', singleton=True, note='The chip with the star\'s name, then "a star · {Chinese name}" (DepthViews.jsx:378). The Empty Seat is named in depthResolve.js:53.'),
    F('Guest: where it sits or when it comes', ['code.depthResolve.star_where', V('code.positions.GATES', when='the gate and chapter names'), V('GOD.persona_name', when='the persona of the decade it comes with'), V('derived.date', when='a year')], 'text.template', singleton=True,
      note='s.where: "Year Gate · Early Chapter", "Month Gate · Rising Chapter · now", or "With your Horizon decade, 2017 to 2026" (depthResolve.js:106, 125, 152).'),
    F('Guest: one line', ['tpl_stars · STAR · line'], 'text.reading', note='The unit "STAR {id} · line", or "line.arriving" for a guest on its way (depthResolve.js:126 and 152). Free reads it for the stars in the chart.'),
    F('Guest reading: gate label', ['code.depthResolve.star_where', V('code.positions.GATES', when='the gate and chapter names')], 'text.template', frm='seeker', locked_for=SEEK, note='Over each reading when a star sits at more than one gate (r.label, depthResolve.js:130).'),
    F('Guest reading: at a gate', ['tpl_stars · STAR · reading'], 'text.reading', frm='seeker', locked_for=SEEK,
      note='The unit "STAR {id} · reading.{gate}.{lived|now|coming}" (depthResolve.js:131). One a gate the star sits at.'),
    F('Guest reading: arriving with a decade', ['tpl_stars · STAR · arriving'], 'text.reading', frm='seeker', locked_for=SEEK,
      note='The unit "STAR {id} · arriving.decade.{now|coming}" for a star the current or the next decade brings (depthResolve.js:153).'),
    F('Empty Seat note', ['tpl_stars · TEMPLATED · star_void'], 'text.reading', frm='seeker', locked_for=SEEK,
      note='Under a star whose branch sits on the Empty Seat: the unit "star_void.{help|test}", in its lived form under a lived reading (depthResolve.js:109 and 132 to 141). Once a card.'),
    YLOCK, NEXT,
]
GRULES = [
    (r'img\.paper-art', 'Star family painting'),
    (r'fit-top > span\.paper-ey', 'fixed'),
    (r'div\.dpp-starhead > span', 'Guest: name and Chinese name'),
    (r'div\.dpp-star > span\.dpp-meta', 'Guest: where it sits or when it comes'),
    (r'p\.paper-lead\.dpp-one', 'Guest: one line'),
    (r'div\.dpp-reading > span\.dpp-meta', 'Guest reading: gate label'),
    (r'div\.dpp-reading > p', 'Guest reading: arriving with a decade', lambda r: st(r).endswith(':arriving')),
    (r'div\.dpp-reading > p', 'Empty Seat note', lambda r: st(r).endswith(':star_void')),
    (r'div\.dpp-reading > p', 'Guest reading: at a gate'),
    (r'div\.dpp-lock > p', 'Lock line of the guests your years bring', lambda r: 'from' in smp(r)),
    (r'div\.dpp-lock > p', 'fixed'),
    (r'span\.lf-ntx > b', 'Next card: headline of Your energy blueprint'),
]
page('guidance.stars.guests', signal=SIG({'selector': 'div.dpp-page.dpp-starpage.help, .test, .come'}), fields=GUEST, rules=GRULES, extra_fixed={'labels': ['Guests who help', 'Guests who test', 'Guests on their way', 'a star']},
     notes='One template for the three groups: guests who help, guests who test, guests on their way. Free reads each star\'s name, place and one line. A guest on its way shows Free its name and decade only.')
page('guidance.stars.years', signal=SIG({'selector': 'div.dpp-page.dpp-starpage.years'}), fields=[
    F('Year guest: the years it visits', [V('derived.date')], 'derived', frm='advisor', locked_for=ADV, note='x.when: "2030", or "2026 and 2029" (depthResolve.js:179). One row a guest, with every year of the next five it visits.'),
    F('Year guest: name and Chinese name', [STAR], 'text.vocab', frm='advisor', locked_for=ADV, note='"{name} · {Chinese name}" (DepthViews.jsx:400).'),
    F('Year guest: reading', ['tpl_stars · STAR · arriving'], 'text.reading', frm='advisor', locked_for=ADV, note='The unit "STAR {id} · arriving.year" (depthResolve.js:173).'),
    NEXT,
], rules=[
    (r'fit-top > span\.paper-ey', 'fixed'),
    (r'div\.dpp-star > h3', 'Year guest: the years it visits'),
    (r'div\.dpp-star > span\.dpp-meta', 'Year guest: name and Chinese name'),
    (r'div\.dpp-star > p', 'Year guest: reading'),
    (r'span\.lf-ntx > b', 'Next card: headline of Your energy blueprint'),
], notes='Advisor: the guests this year and the next four bring.')
page('guidance.stars.close', signal=SIG({'selector': 'last .dpp-page with .dpp-lock and no star block'}), fields=[YLOCK, NEXT], rules=GRULES,
     notes='Free and Seeker: the last page when the locks do not fit under the last guest.')
