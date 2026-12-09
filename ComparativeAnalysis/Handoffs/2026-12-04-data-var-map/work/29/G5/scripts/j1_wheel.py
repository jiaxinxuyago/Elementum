import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'WheelMotion.jsx', [
  ("const VERB = { friction: 'Release', catalyst: 'Grow', balanced: 'Keep' };", "const VERB = { friction: roleWord('release'), catalyst: roleWord('grow'), balanced: roleWord('keep') };"),
  ('<Use id="ar-down" /><i className="wm-verb">Release</i>', '<Use id="ar-down" /><i className="wm-verb">{VERB.friction}</i>'),
  ('<span className="pip who"><i className="wm-verb">Keep</i>', '<span className="pip who"><i className="wm-verb">{VERB.balanced}</i>'),
  ('<Use id="ar-up" /><i className="wm-verb">Grow</i>', '<Use id="ar-up" /><i className="wm-verb">{VERB.catalyst}</i>'),
], imports_line="import { roleWord } from './journeyWords.js';")
