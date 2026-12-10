import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
CL = "'code.DomainsViews.claim'"
apply(J + 'DomainsViews.jsx', [
  ("const GATE_NAME = { year: 'Year Gate', month: 'Month Gate', day: 'Day Gate', hour: 'Hour Gate' };", "const GATE_NAME = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'name')]));"),
  ("const claim = tops.length >= 2 ? `${list(tops.slice(0, 2))} carry the most weight in your life.` : tops.length ? `${tops[0]} carries the most weight in your life.` : 'Your life is spread evenly across its domains.';",
   f"const claim = tops.length >= 2 ? frame({CL}, 'pair', {{ first: tops[0], second: tops[1] }}) : tops.length ? frame({CL}, 'single', {{ domain: tops[0] }}) : devUnit({CL}, 'one', 'even');"),
], imports_line="import { GATE_KEYS, gateWord, frame } from './journeyWords.js'; import { unit as devUnit } from '../../content/readingContentDev.js';")
