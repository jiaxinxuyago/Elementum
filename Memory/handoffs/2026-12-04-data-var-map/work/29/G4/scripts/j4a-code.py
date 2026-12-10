# G4 J4a: ChartResonanceScreen.jsx and ReadingPillarChartCard.jsx read their words through the loader. Every edited
# line keeps its number (the map cites lines). python3 j4a-code.py <worktree>
import sys, re
W = sys.argv[1] + '/Elementum_App/src/'
def edit(rel, fn):
    p = W + rel; s = open(p, encoding='utf8').read().split('\n'); n0 = len(s)
    fn(s); assert len(s) == n0, rel
    open(p, 'w', encoding='utf8').write('\n'.join(s))
def rep(s, n, old, new):
    assert s[n-1] == old, (n, s[n-1]); assert '\n' not in new; s[n-1] = new
def crs(s):
    rep(s, 12, "import { useState } from 'react';", "import { useState } from 'react'; import { unit } from '../../content/readingContentLoader.js'; import { fillParts } from '../shared/fillParts.js';")
    rep(s, 20, "// 12 时辰 — branch · animal · clock window · representative hour · tags.",
        "const H = (br, form) => unit('code.ChartResonanceScreen.HOURS', br, form);   // 12 时辰: the branch (a key, Q35) · its sign, animal and clock window, read from the content file (B26 G4) · representative hour · tags")
    for i in range(21, 33):
        m = re.match(r"^  \{ br: '(.)', animal: '[^']+',\s+win: '[^']+',\s+h: (\d+),\s+tags: (\[[^\]]*\]) \},$", s[i])
        assert m, s[i]
        b = m.group(1)
        s[i] = "  { br: '%s', sign: H('%s', 'sign'), animal: H('%s', 'animal'), win: H('%s', 'window'), h: %s, tags: %s }," % (b, b, b, b, m.group(2), m.group(3))
    rep(s, 36, "// 3 rounds of resonance prompts; each option carries tags that score HOURS.",
        "const R = (n, form) => unit('code.ChartResonanceScreen.ROUNDS', 'one', `${n}.${form}`);   // 3 rounds of resonance prompts, the words read from the content file (B26 G4). Each option carries tags that score HOURS")
    rn = 0; an = 0
    for i in range(36, 55):
        m = re.match(r"^  \{ q: '[^']+', opts: \[$", s[i])
        if m: rn += 1; an = 0; s[i] = "  { q: R(%d, 'question'), opts: [" % rn; continue
        m = re.match(r"^    \{ t: '[^']+', (tags: \[[^\]]*\]) \},$", s[i])
        if m: an += 1; s[i] = "    { t: R(%d, 'answers.%d'), %s }," % (rn, an, m.group(1))
    assert rn == 3
    rep(s, 57, "", "const intro = (form) => unit('code.ChartResonanceScreen.intro', 'one', form); const said = (form) => unit('code.ChartResonanceScreen.result_templates', 'one', form);")
    rep(s, 99, "        <Eyebrow>Chart Resonance</Eyebrow>", "        <Eyebrow>{intro('eyebrow')}</Eyebrow>")
    rep(s, 100, "        <Title>Discover your birth hour</Title>", "        <Title>{intro('title')}</Title>")
    rep(s, 102, "          Traditional readers recover an unknown birth hour by resonance —", "          {intro('body')}")
    rep(s, 103, "          matching a person to the temperament of each 时辰 (two-hour period).", "          {/* one text node, as JSX made it of the four typed lines it held here before (B26 G4):")
    rep(s, 104, "          A few honest answers narrow twelve possibilities to one. Take about", "              the paragraph is TEMPLATED/tpl_hour_finder.json intro.body, read from the content file")
    rep(s, 105, "          two minutes.", "          */}")
    rep(s, 107, "        <button type=\"button\" onClick={() => setPhase('rounds')} style={cta}>Begin →</button>", "        <button type=\"button\" onClick={() => setPhase('rounds')} style={cta}>{intro('begin')}</button>")
    rep(s, 118, "          {round + 1} of {ROUNDS.length}", "          {fillParts(intro('count'), { n: round + 1, N: ROUNDS.length })}")
    rep(s, 136, "  const confNote = {", "  const confNote = unit(")
    rep(s, 137, "    high: 'A clear resonance. Your hour reads with confidence.',", "    'code.ChartResonanceScreen.confNote',")
    rep(s, 138, "    moderate: 'A strong resonance, with a close second. Your hour stem will carry a ~ until confirmed.',", "    'one',")
    rep(s, 139, "    approximate: 'Two periods resonate nearly equally. We’ll use the closest, marked ~ as approximate.',", "    result.confidence,   // high, moderate or approximate")
    rep(s, 140, "  }[result.confidence];", "  );")
    rep(s, 144, "      <Eyebrow>Your hour resonates with</Eyebrow>", "      <Eyebrow>{said('eyebrow')}</Eyebrow>")
    rep(s, 146, "        <div style={{ fontFamily: \"'Noto Serif SC', serif\", fontSize: 56, color: bronzeDark, lineHeight: 1 }}>{top.br}</div>",
        "        <div style={{ fontFamily: \"'Noto Serif SC', serif\", fontSize: 56, color: bronzeDark, lineHeight: 1 }}>{top.sign}</div>")
    rep(s, 148, "          {DP2 ? top.win : <>The {top.animal} Hour</>}", "          {DP2 ? top.win : <>{fillParts(said('hour_title'), { animal: top.animal })}</>}")
    rep(s, 161, "          }}>also resonant · {h.br} {DP2 ? h.win : h.animal}</span>", "          }}>{fillParts(said('runner'), { branch: h.sign, hour: DP2 ? h.win : h.animal })}</span>")
    rep(s, 165, "        Add this hour to my chart {result.confidence !== 'high' ? '(~)' : ''} →", "        {fillParts(said('add'), { mark: result.confidence !== 'high' ? '(~)' : '' })}")
def card(s):
    rep(s, 10, "", "import { unit } from '../../content/readingContentLoader.js';")
    rep(s, 116, "          <div className=\"hour-chip\">Cast without your hour. Close, not exact. <span className=\"go\" style={{ cursor: 'pointer' }} onClick={onDiscoverHour}>Discover it →</span></div>",
        "          <div className=\"hour-chip\">{hourChip()[0]}<span className=\"go\" style={{ cursor: 'pointer' }} onClick={onDiscoverHour}>{hourChip()[1]}</span></div>")
    # the helper: the chip's sentence from the content file, split before its last sentence (the link)
    rep(s, 62, "", "const hourChip = () => { const t = unit('tpl_hour_chip · pattern', 'one') ?? ''; const i = t.lastIndexOf('. ') + 2; return [t.slice(0, i), t.slice(i)]; };   // the chip's sentence, then its last sentence (the link). B26 G4")
edit('components/dashboard/ChartResonanceScreen.jsx', crs)
edit('components/reading/ReadingPillarChartCard.jsx', card)
print('ok')
