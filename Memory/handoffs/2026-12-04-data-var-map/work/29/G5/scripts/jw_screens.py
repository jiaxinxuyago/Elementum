import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'; R = WT + '/Elementum_App/src/components/reading/'
RW = "'code.EnergyJourney.relation_words'"; AC = "'code.V5Views.AcrossChart'"; RA = "'tpl_relation_row · aria_tail'"
apply(J + 'EnergyJourney.jsx', [
  ("aria-label={`${EL_NAME[el] || 'This energy'} is your own energy`}>", f"aria-label={{frame({RW}, 'own', {{ El: EL_NAME[el] || frame({RW}, 'own_none') }})}}>"),
  ('<span className="rm-own"><b>主</b><em>your own energy</em></span>', '<span className="rm-own"><b>主</b><em>{markWord(\'body\')}</em></span>'),
  ("const said = a === coreEl ? `You ${feeds ? 'feed' : 'shape'} ${EL_NAME[b]}` : `${EL_NAME[a]} ${feeds ? 'feeds' : 'shapes'} ${b === coreEl ? 'you' : EL_NAME[b]}`;",
   f"const said = a === coreEl ? markWord(feeds ? 'expression' : 'action', {{ El: EL_NAME[b] }}) : b === coreEl ? markWord(feeds ? 'mind' : 'order', {{ El: EL_NAME[a] }}) : frame({RW}, feeds ? 'feeds' : 'shapes', {{ El: EL_NAME[a], El2: EL_NAME[b] }});"),
  ("aria-label={`${relationText(s.elName, s.fnLabel)}. Read what it means in you`}", f"aria-label={{`${{relationText(s.elName, s.fnLabel)}}${{frame({RA}, 'read_meaning')}}`}}"),
  ('<span className="ink-lab el-metric-lab">Your chart asks</span>', "<span className=\"ink-lab el-metric-lab\">{frame('code.EnergyJourney.chart_asks')}</span>"),
], imports_line="import { markWord, frame } from './journeyWords.js';")
apply(J + 'MergedViews.jsx', [
  ("<small>{row.isCore ? 'your own energy' : 'its function for you'}</small>", "<small>{row.isCore ? markWord('body') : 'its function for you'}</small>"),
], imports_line="import { markWord } from './journeyWords.js';")
apply(J + 'RunSequence.jsx', [
  ("aria-label={`${relationText(row.name, row.fn)}. Open its page`}", f"aria-label={{`${{relationText(row.name, row.fn)}}${{frame({RA}, 'open_page')}}`}}"),
])
apply(J + 'V5Views.jsx', [
  ("{L.current ? ` · ${/^[AEIOU]/.test(L.current.persona) ? 'an' : 'a'} ${L.current.persona} decade` : ''}", "{L.current ? frame('code.JourneyStage.decade_clause', '-', { an: /^[AEIOU]/.test(L.current.persona) ? 'an' : 'a', persona: L.current.persona }) : ''}"),
  ('<span className="laylab">{name.toUpperCase()} ACROSS YOUR CHART</span>', f'<span className="laylab">{{nodes(frame({AC}, \'head\'), {{ NAME: name.toUpperCase() }})}}</span>'),
  ('<span className="v5-alab">When it comes</span>', f'<span className="v5-alab">{{frame({AC}, \'comes\')}}</span>'),
  ('<em className="v5-aage">Age</em>', f'<em className="v5-aage">{{frame({AC}, \'age\')}}</em>'),
  ('<span className="v5-alab">When it returns</span>', f'<span className="v5-alab">{{frame({AC}, \'returns\')}}</span>'),
])
apply(J + 'DepthViews.jsx', [
  ("{L.current ? <> · {/^[AEIOU]/.test(L.current.persona) ? 'an' : 'a'} <b>{L.current.persona}</b> decade</> : null}", "{L.current ? <>{nodes(frame('code.JourneyStage.decade_clause'), { an: /^[AEIOU]/.test(L.current.persona) ? 'an' : 'a', persona: <b>{L.current.persona}</b> })}</> : null}"),
  ('<p className="dp-locked">Its full reading opens with Seeker.</p>', "<p className=\"dp-locked\">{frame('code.DepthViews.stars_seeker_lock', 'card')}</p>"),
  ('<Lock what="Every guest’s reading, and the guests your decades bring, open with Seeker." onUpgrade={onUpgrade} />', "<Lock what={frame('code.DepthViews.stars_seeker_lock', 'page')} onUpgrade={onUpgrade} />", 2),
  ("aria-label={`This year: ${YEAR_CUE[x.year.dir]}, weight ${x.year.lvl} of 3`}", "aria-label={unit('code.AlmanacViews.CUE', 'label', 'year', '-', { values: { cue: YEAR_CUE[x.year.dir], n: x.year.lvl } })}"),
], imports_line="import { unit } from './journeyWords.js';")
apply(J + 'DomainsViews.jsx', [
  ("const KEY = ['childhood', 'working prime', 'home years', 'late life'];", "const KEY = () => GATE_KEYS.map((g) => devUnit('code.DomainsViews.life_key', g)); // dev only words: read when the hub is drawn"),
  ("<div className=\"dl-key\">{KEY.map((k) => <span key={k}>{k}</span>)}</div>", "<div className=\"dl-key\">{KEY().map((k) => <span key={k}>{k}</span>)}</div>"),
  ("if (tops.length) parts.push(`${NUM[max] || max} seats rule ${tops.length > 1 ? 'each of them' : 'it'}.`);", "if (tops.length) parts.push(devUnit(CL, 'one', tops.length > 1 ? 'rule_each' : 'rule_one', '-', { values: { number: NUM[max] || max } }));"),
  ("if (singles.length) parts.push(`${list(singles)} ${singles.length > 1 ? 'hang on one seat apiece' : 'hangs on one seat'}.`);", "if (singles.length) parts.push(devUnit(CL, 'one', singles.length > 1 ? 'hang_many' : 'hang_one', '-', { values: { names: list(singles) } }));"),
  ("if (empty.length) parts.push(`${list(empty)} ${empty.length > 1 ? 'have' : 'has'} no ruler you can see yet.`);", "if (empty.length) parts.push(devUnit(CL, 'one', empty.length > 1 ? 'none_many' : 'none_one', '-', { values: { names: list(empty) } }));"),
  ("import { GATE_KEYS, gateWord, frame } from './journeyWords.js';", "import { GATE_KEYS, gateWord, frame } from './journeyWords.js'; const CL = 'code.DomainsViews.claim';"),
])
apply(J + 'BlueprintFigures.jsx', [
  ("const CAP = { year: 'Year', month: 'Month', day: 'Day', hour: 'Hour' };", "const CAP = Object.fromEntries(['year', 'month', 'day', 'hour'].map((g) => [g, unit('code.BlueprintFigures.CAP', g)]));"),
  ("const TIE_WORD = { bind: 'binds', frame: 'joins', clash: 'clashes', punish: 'punishes', harm: 'harms', selfpunish: 'repeats' };", "const TIE_WORD = Object.fromEntries(['bind', 'frame', 'clash', 'punish', 'harm', 'selfpunish'].map((k) => [k, unit('code.BlueprintFigures.TIE_WORD', k)]));"),
  ('<span className="bpf-rowlab s">in plain view</span>', "<span className=\"bpf-rowlab s\">{unit('code.BlueprintFigures.row_label', 'one', 'stems')}</span>"),
  ('<span className="bpf-rowlab b">inside</span>', "<span className=\"bpf-rowlab b\">{unit('code.BlueprintFigures.row_label', 'one', 'branches')}</span>"),
])
apply(R + 'depthResolve.js', [
  ("title: `${an(en).replace(/^a/, 'A')} ${en} · ${zh}`, zh, en,", "title: one('code.depthResolve.blueprint_title', NONE, { An: an(en).replace(/^a/, 'A'), name: en, zh }), zh, en,"),
])
apply(R + 'chaptersResolve.js', [
  ("label: `${LAND_VERB[kind]} your ${GATE_NAME[b.g]}`", "label: words('code.chaptersResolve.land_label', 'one', NONE, NONE, { values: { verb: LAND_VERB[kind], gate: GATE_NAME[b.g] } })"),
])
apply(J + 'journeyData.js', [
  ("verdict: 'Keep the mix.', dir: 'keep', verb: 'keep' }", "verdict: unit('code.journeyData.keep_line', 'one'), dir: 'keep', verb: 'keep' }", 2),
])
