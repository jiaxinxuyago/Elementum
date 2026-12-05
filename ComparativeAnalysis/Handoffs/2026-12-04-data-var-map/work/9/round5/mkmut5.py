import sys
# round 5: the checker's mut.mjs (48 cases) plus the builder's own cases not in it, plus the stray cases of MF4
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()
extra = r'''  // ---- the builder's cases of round 4 that the checker's script does not hold
  case 'duprow': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk2","value":"RK same value","why":"RK first why"},\n    {"slot":"rk2","value":"RK same value","why":"RK second why typed by a person"}\n  ]`); break
  case 'mf1all': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk1","value":"","why":"RK whynote a note a person typed beside an empty value"},\n    {"slot":"rk2","value":"RK same value","why":"RK first why"},\n    {"slot":"rk2","value":"RK same value","why":"RK second why typed by a person"}\n  ]`); break
  case 'pyjsonwords': { fillDay(W); const d = JSON.parse(rd(DAY)); d.slots[1].note = 'RK pyjsonwords a note beside a slot'; wr(DAY, pyEsc(JSON.stringify(d, null, 4)) + '\n'); break }
  case 'unsealed': setLine(DAY, /"seal": "/, () => `  "writer_notes": "${W}",`); break
  case 'unsealedsame': setLine(DAY, /"seal": "/, () => '  "seal": "",'); break
  case 'noseal': { const t = rd(DAY).split('\n').filter((l) => !/^  "seal(_parts)?": /.test(l)); wr(DAY, t.join('\n')); break }
  // ---- round 5 (MF4): stray copies of a template, in STEM/ where the map places none
  // the checker's second form: the placed file holds the value in its slot, the copy holds it in a row with a why and a field of its own
  case 'straypairwhy': { fillDay('RK pair a value'); const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); setLine(to, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":"RK pair a value"', '"value":""')); setLine(to, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"drive=Drive_low · a","value":"RK pair a value","why":"RK pairwhy a note typed only in the copy","source":"RK pairwhy my own field"}\n  ]`); file = to; break }
  // a stray copy whose value also stands in the same slot of the placed file
  case 'strayvalue': { fillDay('RK strayvalue the same value in both'); const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); file = to; break }
  // a stray copy whose one row is equal in every field to a row of the placed file
  case 'strayroweq': { setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"old","value":"RK strayroweq the same row in both","why":"The map no longer holds this slot. The value a writer put here is kept."}\n  ]`); const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); file = to; break }
  // a clean stray copy of the tool's own (no value, no row, nothing typed): it may go
  case 'strayclean': { const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); file = to; break }
  default: throw new Error('no case ' + kase)'''
assert s.count("  default: throw new Error('no case ' + kase)") == 1
s = s.replace("  default: throw new Error('no case ' + kase)", extra, 1)
anchor = "const W = `RK ${kase} words typed by a person`"
assert s.count(anchor) == 1
if 'const pyEsc' not in s:
    s = s.replace(anchor, anchor + "\nconst pyEsc = (t) => t.replace(/[\\u007f-\\uffff]/g, (c) => '\\\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))", 1)
open(dst, 'w', encoding='utf8').write(s)
