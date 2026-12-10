import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
NL = "'code.depthResolve.need_label'"
apply(J + 'BlueprintFigures.jsx', [
  ("const NAME = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };", "const NAME = Object.fromEntries(ORDER.map((k) => [k, elName(k)]));"),
  ("const TIE_ZH = { bind: '合', frame: '合', clash: '冲', punish: '刑', harm: '害', selfpunish: '刑' };", "const TIE_ZH = Object.fromEntries(['bind', 'frame', 'clash', 'punish', 'harm', 'selfpunish'].map((k) => [k, unit('code.BlueprintFigures.TIE_ZH', k)]));"),
  ("const STATE_WORD = { shown: 'on show', rooted: 'inside', hidden: 'hidden deep' };", f"const STATE_WORD = Object.fromEntries(['shown', 'rooted', 'hidden'].map((k) => [k, unit({NL}, k, 'figure')]));"),
  ("const rank = (a) => (a.rank === 'primary' ? (['first need', 'second need', 'third need'][primary.indexOf(a.stem)] || 'need') : 'support');", f"const rank = (a) => (a.rank === 'primary' ? (['first', 'second', 'third'].map((r) => unit({NL}, 'rank', r))[primary.indexOf(a.stem)] || unit({NL}, 'rank', 'need')) : unit({NL}, 'rank', 'support'));"),
  ("<em>{STATE_WORD[a.state] || (hourUnknown ? 'not in your known gates' : 'not in your chart')}</em>", f"<em>{{STATE_WORD[a.state] || unit({NL}, 'absent', hourUnknown ? 'known_gates' : 'chart')}}</em>"),
  ('<span className="bpf-seside"><span className="role-pill cat"><Use id="ar-up" />Grow</span>', '<span className="bpf-seside"><span className="role-pill cat"><Use id="ar-up" />{roleWord(\'grow\')}</span>'),
  ('<span className="bpf-seside"><span className="role-pill fric"><Use id="ar-down" />Release</span>', '<span className="bpf-seside"><span className="role-pill fric"><Use id="ar-down" />{roleWord(\'release\')}</span>'),
], imports_line="import { elName, roleWord, unit } from './journeyWords.js';")
