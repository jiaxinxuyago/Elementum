import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
YH = "'code.ChaptersViews.year_head'"; YL = "'code.ChaptersViews.years_lock'"
apply(J + 'ChaptersViews.jsx', [
  ("const FNI = { Body: 'fn-body', Mind: 'fn-mind', Expression: 'fn-expression', Action: 'fn-action', Order: 'fn-order' };", "const FNI = Object.fromEntries(['body', 'mind', 'expression', 'action', 'order'].map((k) => [fnName(k), `fn-${k}`]));"),
  ('<span className={`lc-ink lc-ink-${size}`} aria-label={el}>', '<span className={`lc-ink lc-ink-${size}`} aria-label={elName(el)}>'),
  ("style={{ '--c': `var(--${el.toLowerCase()}Deep)` }} aria-label={el}>", "style={{ '--c': `var(--${el.toLowerCase()}Deep)` }} aria-label={elName(el)}>"),
  ('<span className="lc-newdec">A new decade begins · {y.newDecade}</span>', f'<span className="lc-newdec">{{nodes(frame({YH}, \'new_decade\'), {{ el: elName(y.newDecade) }})}}</span>'),
  ("<b>{y.year}, {an(y.el)} {y.el} year</b><small>{y.status === 'now' ? 'now · ' : ''}{y.fn}</small>", f"<b>{{nodes(frame({YH}, 'head'), {{ year: y.year, an: an(elName(y.el)), el: elName(y.el) }})}}</b><small>{{y.status === 'now' ? nodes(frame({YH}, 'now'), {{ fn: y.fn }}) : ['', y.fn]}}</small>"),
  ("<b>{s.startAge}</b>{s.el}</span>)}</div>", "<b>{s.startAge}</b>{elName(s.el)}</span>)}</div>"),
  ("<SectionArt kind=\"chapter\" name={(String(c.name).match(/Early|Rising|Home|Late/) || [''])[0]} shape=\"band\" />", "<SectionArt kind=\"chapter\" name={chapterWordIn(c.name) ?? ''} shape=\"band\" />"),
  ('<span className="lc-en">{c.energy.el}{c.energy.ground ? <small> over {c.energy.ground.el}</small> : null}</span>', '<span className="lc-en">{elName(c.energy.el)}{c.energy.ground ? <small> over {elName(c.energy.ground.el)}</small> : null}</span>', 2),
  ('<Sec>Underneath · {c.energy.ground.el}, {c.energy.ground.fn}</Sec>', '<Sec>Underneath · {elName(c.energy.ground.el)}, {c.energy.ground.fn}</Sec>', 2),
  ('<El el={s.el} size="s" Use={Use} ink={false} />{s.el}, {s.fn}</span>', '<El el={s.el} size="s" Use={Use} ink={false} />{elName(s.el)}, {s.fn}</span>'),
  ("what={`${nowYear.year}, ${an(nowYear.el)} ${nowYear.el} year: what it brings you, and each year to ${L.years[L.years.length - 1].year}.`}", f"what={{frame({YL}, '-', {{ year: nowYear.year, an: an(elName(nowYear.el)), el: elName(nowYear.el), last_year: L.years[L.years.length - 1].year }})}}", 2),
  ("const CHAP_ART = (c) => (String(c.name).match(/Early|Rising|Home|Late/) || [''])[0];", "const CHAP_ART = (c) => chapterWordIn(c.name) ?? '';"),
  ("const AGE_SPAN = { year: 'Birth to age 15', month: 'Ages 16 to 34', day: 'Ages 35 to 47', hour: 'From age 48' };", "const AGE_SPAN = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'age_span_head')]));"),
  ('<span className="role-pill cat"><Use id="ar-up" />Grow</span>{c.manual.seek.map((x) => <span key={x.el} className="lc-seekel"><El el={x.el} size="s" Use={Use} ink={false} />{x.el}, {x.fn}</span>)}', '<span className="role-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>{c.manual.seek.map((x) => <span key={x.el} className="lc-seekel"><El el={x.el} size="s" Use={Use} ink={false} />{elName(x.el)}, {x.fn}</span>)}'),
  ('<small>{x.el}</small>', '<small>{elName(x.el)}</small>'),
], imports_line="import { GATE_KEYS, gateWord, chapterWordIn, elName, fnName, roleWord, nodes, frame } from './journeyWords.js';")
