import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'LadderViews.jsx', [
  ('<p className="ld-fn">{row.name} is your {row.fn}.</p>', '<p className="ld-fn">{relationParts(row.name, row.fn)}.</p>'),
], imports_line="import { relationParts } from './journeyWords.js';")
apply(J + 'FunctionReading.jsx', [
  ('<h2 className="paper-h fnp-title">{s.elName} is your {s.fnLabel}.</h2>', '<h2 className="paper-h fnp-title">{relationParts(s.elName, s.fnLabel)}.</h2>'),
], imports_line="import { relationParts } from './journeyWords.js';")
