import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()
extra = r'''  // ---- round 4 (second builder): the re-check's MF1, MF2, MF3 and SF1, by its own words
  case 'whynote': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk1","value":"","why":"RK whynote a note a person typed beside an empty value"}\n  ]`); break
  case 'duprow': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk2","value":"RK same value","why":"RK first why"},\n    {"slot":"rk2","value":"RK same value","why":"RK second why typed by a person"}\n  ]`); break
  case 'mf1all': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk1","value":"","why":"RK whynote a note a person typed beside an empty value"},\n    {"slot":"rk2","value":"RK same value","why":"RK first why"},\n    {"slot":"rk2","value":"RK same value","why":"RK second why typed by a person"}\n  ]`); break
  case 'linevalue': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', '"value":"RK linevalue the line a writer wrote","note":"RK linevalue a note"')); break
  case 'pyjson': { fillDay(W); const d = JSON.parse(rd(DAY)); wr(DAY, pyEsc(JSON.stringify(d, null, 4)) + '\n'); break }
  case 'pyjsonwords': { fillDay(W); const d = JSON.parse(rd(DAY)); d.slots[1].note = 'RK pyjsonwords a note beside a slot'; wr(DAY, pyEsc(JSON.stringify(d, null, 4)) + '\n'); break }
  case 'twicekey': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', '"value":"RK twicekey the first copy","value":""')); break
  case 'unsealed': setLine(DAY, /"seal": "/, () => `  "writer_notes": "${W}",`); break
  case 'unsealedsame': setLine(DAY, /"seal": "/, () => '  "seal": "",'); break
  case 'noseal': { const t = rd(DAY).split('\n').filter((l) => !/^  "seal(_parts)?": /.test(l)); wr(DAY, t.join('\n')); break }
  case 'dropvarwords': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); fillDay('RK dropvarwords a value'); editJson(V, (d) => { d.variables = d.variables.filter((v) => v.id !== 'MEASURES.day_line') }); editJson(PJ, (d) => { const walk = (o) => { if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) { if (o[i] && o[i].var === 'MEASURES.day_line') o.splice(i, 1); else walk(o[i]) } } else if (o && typeof o === 'object') for (const k in o) walk(o[k]) }; walk(d) }); editJson(A, (d) => { (d.axes || d).find((x) => x.id === 'DAY_MEASURE_BAND').new_axis_tier = 'part_only' }); break
  case 'renamevarall': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); fillDay('RK renamevarall a value'); setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk1","value":"","why":"RK renamevarall a row"}\n  ]`); renameAll('MEASURES.day_line', 'MEASURES.day_line2'); break
  default: throw new Error('no case ' + kase)'''
assert s.count("  default: throw new Error('no case ' + kase)") == 1
s = s.replace("  default: throw new Error('no case ' + kase)", extra, 1)
anchor = "const W = `RK ${kase} words typed by a person`"
assert s.count(anchor) == 1
s = s.replace(anchor, anchor + "\n// JSON text with every character past ASCII written as a \\u escape, as Python's json.dump writes it\nconst pyEsc = (t) => t.replace(/[\\u007f-\\uffff]/g, (c) => '\\\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))", 1)
open(dst, 'w', encoding='utf8').write(s)
