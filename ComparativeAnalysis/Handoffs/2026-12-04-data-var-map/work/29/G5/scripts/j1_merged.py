import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'MergedViews.jsx', [
  ("t: `Release${it ? ' it' : ''}` }\n  : row.pole === 'catalyst' ? { cls: 'cat', icon: 'ar-up', t: `Grow${it ? ' it' : ''}` } : { cls: 'cond', icon: 'ic-balanced', t: 'Keep' });",
   "t: roleWord('release', it) }\n  : row.pole === 'catalyst' ? { cls: 'cat', icon: 'ar-up', t: roleWord('grow', it) } : { cls: 'cond', icon: 'ic-balanced', t: roleWord('keep', it) });"),
  ('<span className="mg-rxh fric"><Use id="ar-down" />Release</span>', '<span className="mg-rxh fric"><Use id="ar-down" />{roleWord(\'release\')}</span>'),
  ('<span className="mg-rxh cat"><Use id="ar-up" />Grow</span>', '<span className="mg-rxh cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>'),
  ('<small>{row.name} is your {focus ? <FnText text={row.fn} size="inline" Use={Use} /> : row.fn}{row.isCore', '<small>{relationParts(row.name, focus ? <FnText text={row.fn} size="inline" Use={Use} /> : row.fn)}{row.isCore'),
  ('<p className="mg-you">For you, Body is <b>{g.body}</b> and Mind is <b>{g.mind}</b>.</p>', '<p className="mg-you">{nodes(frame(\'code.RunSequence.body_mind_line\'), { body: <b>{g.body}</b>, mind: <b>{g.mind}</b> })}</p>'),
  ('<span className="role-pill cat"><Use id="ar-up" />Grow</span><span>{R.grow}</span>', '<span className="role-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span><span>{R.grow}</span>'),
  ('<span className="role-pill fric"><Use id="ar-down" />Release</span><span>{R.release}</span>', '<span className="role-pill fric"><Use id="ar-down" />{roleWord(\'release\')}</span><span>{R.release}</span>'),
  ("const stateOf = (r) => (r.isCore ? g.condition : r.pole === 'friction' ? 'Release' : r.pole === 'catalyst' ? 'Grow' : 'Keep');", "const stateOf = (r) => (r.isCore ? g.condition : r.pole === 'friction' ? roleWord('release') : r.pole === 'catalyst' ? roleWord('grow') : roleWord('keep'));"),
  ("? [{ k: 'keep', label: 'Keep', els: g.order }]", "? [{ k: 'keep', label: roleWord('keep'), els: g.order }]"),
  ("[{ k: 'rel', label: 'Release', els: g.ease }, { k: 'gro', label: 'Grow', els: g.seek }];", "[{ k: 'rel', label: roleWord('release'), els: g.ease }, { k: 'gro', label: roleWord('grow'), els: g.seek }];"),
  ('<h3>{row.name} is your {row.fn} energy.</h3>', '<h3>{relationParts(row.name, row.fn)} energy.</h3>', 2),
], imports_line="import { roleWord, relationParts, nodes, frame } from './journeyWords.js';")
