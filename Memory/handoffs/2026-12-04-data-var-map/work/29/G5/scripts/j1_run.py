import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'RunSequence.jsx', [
  ("const HAN = { metal: '金', wood: '木', fire: '火', earth: '土', water: '水' };", "const HAN = Object.fromEntries(['metal', 'wood', 'fire', 'earth', 'water'].map((k) => [k, elHan(k)]));"),
  ("aria-label={`${row.name} is your ${row.fn}. Open its page`}", "aria-label={`${relationText(row.name, row.fn)}. Open its page`}"),
  ('<b>{row.name} is your <FnText text={row.fn} size="mark" Use={Use} /></b>', '<b>{relationParts(row.name, <FnText text={row.fn} size="mark" Use={Use} />)}</b>'),
  ("const adds = m.els.filter((r) => ['Body', 'Mind'].includes(fnNoun(r)));", "const adds = m.els.filter((r) => [fnName('body'), fnName('mind')].includes(fnNoun(r)));"),
  ('{g.mind ? <p className="paper-p">For you, Body is <b>{g.body}</b> and Mind is <b>{g.mind}</b>.</p> : null}', '{g.mind ? <p className="paper-p">{nodes(frame(\'code.RunSequence.body_mind_line\'), { body: <b>{g.body}</b>, mind: <b>{g.mind}</b> })}</p> : null}'),
  ('{g.balanced ? null : <span className="role-pill cat"><Use id="ar-up" />Grow</span>}', '{g.balanced ? null : <span className="role-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>}'),
  ('{g.balanced ? null : <span className="role-pill fric"><Use id="ar-down" />Release</span>}', '{g.balanced ? null : <span className="role-pill fric"><Use id="ar-down" />{roleWord(\'release\')}</span>}'),
], imports_line="import { elHan, fnName, roleWord, relationParts, relationText, nodes, frame } from './journeyWords.js';")
