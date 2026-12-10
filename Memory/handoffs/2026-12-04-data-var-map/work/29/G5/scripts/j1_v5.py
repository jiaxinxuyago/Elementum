import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
AC = "'code.V5Views.AcrossChart'"
apply(J + 'V5Views.jsx', [
  ('<span className="v5-rxl keep">Keep</span>', '<span className="v5-rxl keep">{roleWord(\'keep\')}</span>'),
  ('<span className="v5-rxg"><span className="v5-rxl fric"><Use id="ar-down" />Release</span>', '<span className="v5-rxg"><span className="v5-rxl fric"><Use id="ar-down" />{roleWord(\'release\')}</span>', 2),
  ('<span className="v5-rxg"><span className="v5-rxl cat"><Use id="ar-up" />Grow</span>', '<span className="v5-rxg"><span className="v5-rxl cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>', 2),
  ("{first.pole === 'friction' ? 'Release it' : 'Grow it'}</span>", "{roleWord(first.pole === 'friction' ? 'release' : 'grow', true)}</span>"),
  ("<b className=\"v5-cl\">{tie ? `${top[0].domain} and ${top[1].domain} carry the most weight in your life` : `${top[0]?.domain} carries the most weight in your life`}</b>",
   "<b className=\"v5-cl\">{(tie ? frame('code.DomainsViews.claim', 'pair', { first: `${top[0].domain}`, second: `${top[1].domain}` }) : frame('code.DomainsViews.claim', 'single', { domain: `${top[0]?.domain}` })).replace(/\\.$/, '')}</b>"),
  ('<b className="v5-cl">You are in your {chapName}{L.current ?', "<b className=\"v5-cl\">{nodes(frame('code.JourneyStage.v5Next'), { chapter: chapName })}{L.current ?"),
  ("const adds = m.els.filter((r) => ['Body', 'Mind'].includes(fnNoun(r)));", "const adds = m.els.filter((r) => [fnName('body'), fnName('mind')].includes(fnNoun(r)));"),
  ("const hits = [['day', 'Today', t.day], ['month', 'This month', t.month], ['year', 'This year', t.year]]", f"const hits = [['day', frame({AC}, 'period_day'), t.day], ['month', frame({AC}, 'period_month'), t.month], ['year', frame({AC}, 'period_year'), t.year]]"),
  ("? (dec.length === 1 ? `Your ten years from age ${dec[0].startAge} carry ${name}.` : `Your decades from ages ${dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1')} carry ${name}.`)",
   f"? (dec.length === 1 ? frame({AC}, 'decade_one_aged', {{ age: dec[0].startAge, element: name }}) : frame({AC}, 'decade_many_aged', {{ ages: dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }}))"),
  (": (dec.length === 1 ? `Your decade from ${dec[0].startAge} carries ${name}.` : `Your decades from ${dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1')} carry ${name}.`)}</span>",
   f": (dec.length === 1 ? frame({AC}, 'decade_one', {{ age: dec[0].startAge, element: name }}) : frame({AC}, 'decade_many', {{ ages: dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }})))}}</span>"),
  ("<span className=\"v5-anote\">{hits.map(([, l]) => l).join(', ').replace(/, ([^,]*)$/, ' and $1')} {hits.length > 1 ? 'carry' : 'carries'} {name}. Open your Almanac.</span>",
   f"<span className=\"v5-anote\">{{loose(nodes(frame({AC}, hits.length > 1 ? 'returns_many' : 'returns_one'), {{ periods: hits.map(([, l]) => l).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }}))}}</span>"),
], imports_line="import { fnName, roleWord, nodes, frame, loose } from './journeyWords.js';")
