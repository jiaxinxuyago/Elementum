# The Guidance hub: GuidanceHub.jsx (the handscroll and the desk). Mounted by JourneyStage.jsx:1630 with depth, v5Next lines, the stem, the archetype name and the seal.
from lib import page, F, V, R
page('guidance.hub', signal={'route': 'app-guidance', 'journey_screen': 'gcat', 'selector': 'div.gh'}, fields=[
    F('Day Master seal', [V('image.stem_seal')], 'image', [6], singleton=True, note='The seal that opens the scroll: sealSrc of the reader\'s Day Master (GuidanceHub.jsx:70).'),
    F('Day Master archetype name', ['STEM.archetype_name'], 'text.vocab', [9], singleton=True, note='"The Vine", "The Oak": m.archetype (GuidanceHub.jsx:72), under "The scroll opens with".'),
    F('Scene painting', [V('image.domain', when='Domains: the painting of the heaviest domain'), V('image.life_chapter', when='Life Chapters: the painting of the chapter the reader is in'),
                         V('image.star_family', when='Stars: the painting of the first guest\'s family'), V('image.dm_painting', when='Blueprint: the Day Master\'s first painting')], 'image', [4], singleton=True,
      note='Each of the four scenes keeps a painting from the reader\'s own chart (lenses, GuidanceHub.jsx:43 to 52). ×4 scenes.'),
    F('Domains scene: marks of the heaviest domains', ['icon.dom'], 'icon', [10], singleton=True, note='The marks of the one or two domains with the most seats (heavy, GuidanceHub.jsx:39 and 45).'),
    F('Life Chapters scene: the chapter you are in', [V('code.positions.GATES')], 'text.vocab', [11], singleton=True, note='Four steps, the reader\'s chapter named: Early, Rising, Home or Late (GuidanceHub.jsx:40 and 47).'),
    F('Stars scene: first guests and how many more', ['code.stars.STARS', V('metric.star_count.number', when='"and {n} more"')], 'text.vocab', [7, 12], singleton=True,
      note='The names of the first two guests, then "and {n} more" (GuidanceHub.jsx:49). Guests on their way count too.'),
    F('Blueprint scene: structure name in Chinese', ['code.chartDepth.STRUCTURE_NAME'], 'text.vocab', [5], singleton=True, note='depth.blueprint.zh, for example 食神格 (GuidanceHub.jsx:51). Free and Seeker see it too. The reading is Advisor.'),
    F('Scene headline', [V('code.JourneyStage.v5Next', when='Domains and Life Chapters'), V('code.positions.DOMAIN_TAXONOMY', when='Domains: the one or two domain names'), V('code.positions.GATES', when='Life Chapters: the chapter name'),
                         V('code.depthResolve.stars_claim', when='Stars'), V('code.chartDepth.STRUCTURE_NAME', when='Blueprint: "A {name} structure"')], 'text.teaser', [21], singleton=True,
      note='One line under each scene, the same line that heads the section (lines = v5Next, JourneyStage.jsx:597 to 602). ×4 scenes.'),
], fixed=[2, 3, 8] + R(13, 20) + R(22, 35), chrome=True,
   notes='A catalogue: the handscroll with four scenes (Domains, Life Chapters, Stars, Blueprint), and the desk under it with the Mentor and the Codex. The Mentor row shows a lock and "Advisor" to Free and Seeker.')
