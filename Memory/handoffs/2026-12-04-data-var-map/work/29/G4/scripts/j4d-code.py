# G4 J4d: MetricBars.jsx (live, the loader) and CompatB1.jsx (the design pass only: the dev door, read inside functions).
# Every edited line keeps its number. python3 j4d-code.py <worktree>
import sys
W = sys.argv[1] + '/Elementum_App/src/'
def edit(rel, pairs):
    p = W + rel; s = open(p, encoding='utf8').read().split('\n'); n0 = len(s)
    for n, old, new in pairs:
        assert s[n-1] == old, (rel, n, s[n-1]); assert '\n' not in new; s[n-1] = new
    assert len(s) == n0; open(p, 'w', encoding='utf8').write('\n'.join(s))
edit('components/journey/MetricBars.jsx', [
  (3, "import { FUNCTION_METRICS } from '../../content/metrics.js';", "import { FUNCTION_METRICS } from '../../content/metrics.js'; import { unit } from '../../content/readingContentLoader.js'; import { fillParts } from '../shared/fillParts.js';"),
  (18, "        <div key={b.key} className=\"ink-row style\" role=\"listitem\" aria-label={`${b.label}: step ${b.level} of 5`}>", "        <div key={b.key} className=\"ink-row style\" role=\"listitem\" aria-label={S('frame', 'aria.step', { label: b.label, n: b.level })}>"),
  (22, "        <div key={b.key} className=\"ink-row\" role=\"listitem\" aria-label={`${b.label}: level ${b.level} of 5`}>", "        <div key={b.key} className=\"ink-row\" role=\"listitem\" aria-label={S('frame', 'aria.level', { label: b.label, n: b.level })}>"),
  (36, "              <span className=\"el-metric-track\" aria-label={`${b.label}: level ${b.level} of 5`}>", "              <span className=\"el-metric-track\" aria-label={S('frame', 'aria.level', { label: b.label, n: b.level })}>"),
  (51, "", "const S = (member, form, values) => unit('code.MetricBars.stand_words', member, form, '-', values ? { values } : undefined);   // B26 G4: the words of a level and around the measures, from the content file"),
  (62, "      <span className=\"laylab\">HOW YOUR {String(fnLabel || mt.functionLabel || '').toUpperCase()} MEASURES</span>", "      <span className=\"laylab\">{fillParts(S('frame', 'deep.head'), { FN: String(fnLabel || mt.functionLabel || '').toUpperCase() })}</span>"),
  (66, "            <b>{b.kind === 'style' ? b.ends.join(' or ') : b.label}</b>", "            <b>{b.kind === 'style' ? S('frame', 'deep.or', { first: b.ends[0], second: b.ends[1] }) : b.label}</b>"),
  (67, "            <small>{b.kind === 'style' ? (b.level < 3 ? `Leans ${b.ends[0]}` : b.level > 3 ? `Leans ${b.ends[1]}` : 'Between the two') : `${b.level} of 5`}</small>", "            <small>{b.kind === 'style' ? S(String(b.level), 'style', { end: b.ends[b.level < 3 ? 0 : 1] }) : S(String(b.level), 'trait')}</small>"),
])
C = 'components/dashboard/tabs/CompatB1.jsx'
edit(C, [
  (59, "import { viewTurn } from '../../shared/viewTurn.js';", "import { viewTurn } from '../../shared/viewTurn.js'; import { unit as dev } from '../../../content/readingContentDev.js';   // B26 G4: this page is the design pass's only, so its words come through the door of the dev part, read inside functions only"),
  (71, "const WHERE = ['', 'You, clearly', 'You, a little', 'Even', 'Them, a little', 'Them, clearly'];", "const WHERE = ['', 'You, clearly', 'You, a little', 'Even', 'Them, a little', 'Them, clearly'];   // the stand of each level of a thread: the member of THREAD_STAND (a key, Q35), its words read from the content file"),
  (72, "const stand = (b) => (b.kind === 'style' ? (WHERE[b.level] || 'Even') : `${b.level} of 5`);", "const stand = (b) => (b.kind === 'style' ? dev('code.CompatB1.WHERE', WHERE[b.level] || 'Even') : dev('code.MetricBars.stand_words', String(b.level), 'trait'));"),
  (74, "const FORM = { gives: 'give more', leads: 'lead' };", "const FORM = { gives: 'give', leads: 'lead' };   // the two threads the headline can say (keys of the frames you_give, they_give, you_lead, they_lead)"),
  (75, "const say = (b) => `${b.level < 3 ? 'You' : 'They'} ${FORM[b.key]}.`;", "const head = (form, values) => dev('code.CompatB1.measuresHead', 'one', form, '-', values ? { values } : undefined); const say = (b) => head(`${b.level < 3 ? 'you' : 'they'}_${FORM[b.key]}`);"),
  (81, "  if (!levels.length) return lean.length ? lean.map(say).join(' ') : 'Even between you';", "  if (!levels.length) return lean.length ? lean.map(say).join(' ') : head('even_between');"),
  (85, "  if (lean.length === 1) return `${say(lean[0])} ${top.label} runs highest.`;", "  if (lean.length === 1) return `${say(lean[0])} ${head('highest', { label: top.label })}`;"),
  (86, "  return top.level === low.level ? 'Even on every measure' : `${top.label} runs highest, ${low.label} lowest`;", "  return top.level === low.level ? head('even') : head('top_low', { top: top.label, low: low.label });"),
  (95, "  'you-generate': { left: 'user', verb: 'feeds', zh: '生', said: 'You feed them' },", "  'you-generate': { left: 'user', verb: 'feeds' },   // the keys of the tie (Q35). Its sign and its words are read from the content file by the relation"),
  (96, "  'they-generate': { left: 'other', verb: 'feeds', zh: '生', said: 'They feed you' },", "  'they-generate': { left: 'other', verb: 'feeds' },"),
  (97, "  'you-control': { left: 'user', verb: 'shapes', zh: '克', said: 'You shape them' },", "  'you-control': { left: 'user', verb: 'shapes' },"),
  (98, "  'they-control': { left: 'other', verb: 'shapes', zh: '克', said: 'They shape you' },", "  'they-control': { left: 'other', verb: 'shapes' },"),
  (99, "  same: { left: 'user', verb: 'matches', zh: '比', said: 'You match' },", "  same: { left: 'user', verb: 'matches' },"),
  (102, "  const t = TIE[r.relation] || TIE.same;", "  const rel = TIE[r.relation] ? r.relation : 'same'; const t = TIE[rel]; const said = dev('code.CompatB1.TIE', rel, 'said'); const zh = dev('code.CompatB1.TIE', rel, 'sign');"),
  (115, "      <span className={`rm rmB rm-${size} same`} role=\"img\" aria-label={t.said} style={{ '--rm-k': `${k}px` }}>", "      <span className={`rm rmB rm-${size} same`} role=\"img\" aria-label={said} style={{ '--rm-k': `${k}px` }}>"),
  (121, "        <span className=\"rm-cap\"><b aria-hidden=\"true\">{t.zh}</b><em>{t.said}</em></span>", "        <span className=\"rm-cap\"><b aria-hidden=\"true\">{zh}</b><em>{said}</em></span>"),
  (127, "    <span className={`rm rmB rm-${size} ${feeds ? 'feeds' : 'shapes'} by-${String(a.element).toLowerCase()}`} role=\"img\" aria-label={t.said} style={{ '--rm-k': `${k}px` }}>", "    <span className={`rm rmB rm-${size} ${feeds ? 'feeds' : 'shapes'} by-${String(a.element).toLowerCase()}`} role=\"img\" aria-label={said} style={{ '--rm-k': `${k}px` }}>"),
  (137, "      <span className=\"rm-cap\"><b aria-hidden=\"true\">{t.zh}</b><em>{t.said}</em></span>", "      <span className=\"rm-cap\"><b aria-hidden=\"true\">{zh}</b><em>{said}</em></span>"),
  (157, "        <div key={b.key} className=\"ink-row\" role=\"listitem\" aria-label={`${b.label}: level ${b.level} of 5`}>", "        <div key={b.key} className=\"ink-row\" role=\"listitem\" aria-label={dev('code.MetricBars.stand_words', 'frame', 'aria.level', '-', { values: { label: b.label, n: b.level } })}>"),
  (206, "          <h1>Who completes<br />your chart?</h1>", "          <h1>{cta()[0]}<br />{cta()[1]}</h1>"),
  (342, "                  <span className=\"cmp-rowtxt\"><b>The terms, in the Codex</b><small>Clashes and combinations</small></span>", "                  <span className=\"cmp-rowtxt\"><b>{dev('code.AlmanacViews.CODEX_NOTE', 'door', 'label')}</b><small>{dev('code.AlmanacViews.CODEX_NOTE', 'Clashes & Combinations')}</small></span>"),
])
# the headline of the door, broken where it was: after its second word
p = W + C; s = open(p, encoding='utf8').read().split('\n')
assert s[176] == "const Go = () => <span className=\"cmp-go\" aria-hidden=\"true\"><Icon id=\"ico-arrow-r\" size={14} color=\"currentColor\" /></span>;", s[176]
s[176] += " const cta = () => { const w = String(dev('tpl_type · circle', 'one', 'cta') ?? '').split(' '); return [w.slice(0, 2).join(' '), w.slice(2).join(' ')]; };   // the door's headline, broken after its second word as before"
open(p, 'w', encoding='utf8').write('\n'.join(s))
print('ok')
