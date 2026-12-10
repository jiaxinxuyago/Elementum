// mutate the scratch worktree for one case. Prints the file touched and the marker words.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'
const [root, kase] = process.argv.slice(2)
const J = 'Reading/Database/templates/by_axis/json'
const find = (name) => { let hit = null; const walk = (d) => { for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) { const p = `${d}/${e.name}`; if (e.isDirectory()) walk(p); else if (e.name === name) hit = p } }; walk(J); return hit }
const DAY = find('MEASURES.day_line.template.json'), MAN = find('STEM.manifesto.template.json'), CLO = find('tpl_year.closing.template.json')
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8'); const wr = (p, t) => fs.writeFileSync(path.join(root, p), t)
const setLine = (p, re, fn) => { const t = rd(p).split('\n'); const i = t.findIndex((l) => re.test(l)); if (i < 0) throw new Error('no line ' + re); t[i] = fn(t[i]); wr(p, t.join('\n')) }
const fillDay = (w) => setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":"${w}"`))
const V = 'Reading/Database/datamap/variables.json', A = 'Reading/Database/datamap/axes.json'
const editJson = (p, fn) => { const d = JSON.parse(rd(p)); fn(d); wr(p, JSON.stringify(d, null, 2) + '\n') }
const PJ = 'Reading/Database/datamap/pages.json'
const renameAll = (from, to) => { for (const p of [V, PJ]) wr(p, rd(p).split(`"${from}"`).join(`"${to}"`)) }
const W = `RK ${kase} words typed by a person`
const pyEsc = (t) => t.replace(/[\u007f-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
let file = DAY
switch (kase) {
  case 'value': fillDay(W); break
  case 'beside': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":"","note":"${W}"`)); break
  case 'textkey': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"text":"${W}"`)); break
  case 'written': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"state":"empty","value":""', `"state":"written","line":"${W}"`)); break
  case 'inpointer': file = MAN; setLine(MAN, /"state":"pointer"/, (l) => l.replace(/"key":"([^"]*)"\}/, `"key":"$1","copy":"${W}"}`)); break
  case 'pointerkey': file = MAN; setLine(MAN, /"state":"pointer"/, (l) => l.replace(/"key":"candidates\.manifesto"/, `"key":"candidates.manifesto ${W}"`)); break
  case 'header': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); break
  case 'newkey': setLine(DAY, /"\$template"/, (l) => `${l}\n  "writer_notes": "${W}",`); break
  case 'nestedkey': setLine(DAY, /"writer": "/, (l) => `${l}\n    "mine": "${W}",`); break
  case 'dupslot': { fillDay('RK dupslot first copy value'); setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => `${l}\n    {"slot":"drive=Drive_low · a","member":"drive=Drive_low","state":"empty","value":"${W}"},`); break }
  case 'looserow': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"x","value":"${W}","from":"me"}\n  ]`); break
  case 'escaped': fillDay('RK escaped caf\\u00e9 words typed by a person'); break
  case 'bom': fillDay(W); wr(DAY, '﻿' + rd(DAY)); break
  case 'trailing': fillDay(W); setLine(DAY, /"slot":"drive=Drive_low · b"/, (l) => l.replace('"value":""}', '"value":"",}')); break
  case 'sorted': { fillDay(W); const d = JSON.parse(rd(DAY)); const s = (o) => Array.isArray(o) ? o.map(s) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, s(o[k])])) : o; wr(DAY, JSON.stringify(s(d), null, 2) + '\n'); break }
  case 'pretty': { fillDay(W); const d = JSON.parse(rd(DAY)); wr(DAY, JSON.stringify(d, null, 4) + '\n'); break }
  case 'objvalue': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":{"a":"${W}","b":"second"}`)); break
  case 'valueonpointer': file = MAN; setLine(MAN, /"state":"pointer"/, (l) => l.replace('"state":"pointer"', `"state":"pointer","value":"${W}"`)); break
  case 'seal': fillDay(W); setLine(DAY, /"seal": "/, (l) => l.replace(/sha256:[0-9a-f]{6}/, 'sha256:000000')); break
  case 'renameslot': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"slot":"drive=Drive_low · a"', '"slot":"drive=Drive_low · a2"').replace('"value":""', `"value":"${W}"`)); break
  case 'moved': { fillDay(W); const to = `${J}/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/${path.basename(DAY)}`; fs.renameSync(path.join(root, DAY), path.join(root, to)); file = to; break }
  case 'movedwords': { fillDay(W); setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', 'RK movedwords header words. A placeholder')); const to = `${J}/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/${path.basename(DAY)}`; fs.renameSync(path.join(root, DAY), path.join(root, to)); file = to; break }
  case 'copied': { fillDay('RK copied original value'); const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); setLine(to, /"slot":"drive=Drive_low · b"/, (l) => l.replace('"value":""', `"value":"${W}"`)); file = to; break }
  case 'dropvar': fillDay(W); editJson(V, (d) => { d.variables = d.variables.filter((v) => v.id !== 'MEASURES.day_line') }); editJson(PJ, (d) => { const walk = (o) => { if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) { if (o[i] && o[i].var === 'MEASURES.day_line') o.splice(i, 1); else walk(o[i]) } } else if (o && typeof o === 'object') for (const k in o) walk(o[k]) }; walk(d) }); editJson(A, (d) => { (d.axes || d).find((x) => x.id === 'DAY_MEASURE_BAND').new_axis_tier = 'part_only' }); break
  case 'renamevar': fillDay(W); renameAll('MEASURES.day_line', 'MEASURES.day_line2'); break
  case 'renamevarwords': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); renameAll('MEASURES.day_line', 'MEASURES.day_line2'); break
  case 'member': fillDay(W); editJson(A, (d) => { const ax = (d.axes || d).find((x) => x.id === 'DAY_MEASURE_BAND'); ax.members[0] = 'drive=Drive_lo' }); break
  case 'memberwords': fillDay(W); setLine(DAY, /"slot":"drive=Drive_low · b"/, (l) => l.replace('"value":""', '"value":"","why":"RK memberwords beside"')); editJson(A, (d) => { const ax = (d.axes || d).find((x) => x.id === 'DAY_MEASURE_BAND'); ax.members[0] = 'drive=Drive_lo' }); break
  case 'forms': fillDay('RK forms value a'); setLine(DAY, /"slot":"drive=Drive_low · b"/, (l) => l.replace('"value":""', `"value":"${W}"`)); editJson(V, (d) => { const v = d.variables.find((v) => v.id === 'MEASURES.day_line'); v.alternates = 1; v.units = 15 }); break
  case 'nextsign': file = CLO; setLine(CLO, /"slot":"closing.戊申.grow"/, (l) => l.replace('"value":""', `"value":"${W}"`)); editJson(V, (d) => { for (const v of d.variables) if (v.per_next_sign === '戊申') v.per_next_sign = '己酉' }); break
  case 'stationgains': { file = CLO; setLine(CLO, /"slot":"closing.戊申.grow"/, (l) => l.replace('"value":""', `"value":"${W}"`)); const p = `${J}/TEMPLATED/tpl_year.json`; const d = JSON.parse(rd(p)); d.candidates.units['closing.戊申.grow'] = 'RK station line for the new sign'; wr(p, JSON.stringify(d, null, 2) + '\n'); break }
  case 'behindvalue': { file = CLO; setLine(CLO, /"slot":"closing.戊申.grow"/, (l) => l.replace('"value":""', `"value":"${W}"`)); const p = `${J}/TEMPLATED/tpl_year.json`; const d = JSON.parse(rd(p)); delete d.candidates.units['closing.丙午.grow']; wr(p, JSON.stringify(d, null, 2) + '\n'); break }
  case 'whynote': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"rk1","value":"","why":"RK whynote a note beside an empty value"},\n    {"slot":"rk2","value":"RK whynote same value","why":"RK whynote first why"},\n    {"slot":"rk2","value":"RK whynote same value","why":"RK whynote second why"}\n  ]`); break
  case 'loosestring': setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    "RK loosestring a bare note",\n    {"why":"RK loosestring only a why"}\n  ]`); break
  case 'pyjson': fillDay(W); execFileSync('python3', ['-I', '-c', 'import json,sys\np=sys.argv[1]\nd=json.load(open(p,encoding="utf8"))\njson.dump(d,open(p,"w",encoding="utf8"),indent=2)', path.join(root, DAY)]); break
  case 'pyjsonnote': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":"${W} value","note":"${W} note"`)); execFileSync('python3', ['-I', '-c', 'import json,sys\np=sys.argv[1]\nd=json.load(open(p,encoding="utf8"))\njson.dump(d,open(p,"w",encoding="utf8"),indent=4,sort_keys=True)', path.join(root, DAY)]); break
  case 'linevalue': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":"${W} value","note":"${W} note"`)); break
  case 'twicekey': setLine(DAY, /"slot":"drive=Drive_low · a"/, (l) => l.replace('"value":""', `"value":"${W} first copy","value":"RK twicekey second copy"`)); break
  case 'twicehead': setLine(DAY, /"made": /, (l) => `${l}\n  "made": "RK twicehead words over made",`); break
  case 'dropvarwords': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); fillDay('RK dropvarwords a value'); editJson(V, (d) => { d.variables = d.variables.filter((v) => v.id !== 'MEASURES.day_line') }); editJson(PJ, (d) => { const walk = (o) => { if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) { if (o[i] && o[i].var === 'MEASURES.day_line') o.splice(i, 1); else walk(o[i]) } } else if (o && typeof o === 'object') for (const k in o) walk(o[k]) }; walk(d) }); editJson(A, (d) => { (d.axes || d).find((x) => x.id === 'DAY_MEASURE_BAND').new_axis_tier = 'part_only' }); break
  case 'renamevarall': setLine(DAY, /"what_this_is"/, (l) => l.replace('A placeholder', `${W}. A placeholder`)); fillDay('RK renamevarall a value'); setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"old","value":"RK renamevarall a row"}\n  ]`); renameAll('MEASURES.day_line', 'MEASURES.day_line2'); break
  case 'renamevarslots': fillDay(W); setLine(DAY, /"slot":"drive=Drive_low · b"/, (l) => l.replace('"value":""', '"value":"","note":"RK renamevarslots a note"')); renameAll('MEASURES.day_line', 'MEASURES.day_line2'); editJson(V, (d) => { const v = d.variables.find((v) => v.id === 'MEASURES.day_line2'); v.alternates = 1; v.units = 15 }); break
  case 'strayrowwhy': { setLine(DAY, /^  \]$/, () => `  ],\n  "values_with_no_slot": [\n    {"slot":"old","value":"RK strayrowwhy same value","why":"tool why"}\n  ]`); const to = `${J}/STEM/${path.basename(DAY)}`; fs.copyFileSync(path.join(root, DAY), path.join(root, to)); setLine(to, /"slot":"old"/, (l) => l.replace('"why":"tool why"', '"why":"RK strayrowwhy a why typed only in the copy"')); file = to; break }
  case 'r3seal': case 'r3sealhead': case 'r3sealrow': { const r3 = path.join(process.env.R3DIR, path.basename(DAY)); let t = fs.readFileSync(r3, 'utf8'); if (kase === 'r3sealhead') t = t.replace('A placeholder', `${W}. A placeholder`); if (kase === 'r3sealrow') t = t.replace(/\n  \]\n\}\n$/, `\n  ],\n  "values_with_no_slot": [\n    {"slot":"old","value":"","why":"${W}","mine":"RK r3sealrow extra field"}\n  ]\n}\n`); t = t.replace('"slot":"drive=Drive_low · a","member":"drive=Drive_low","state":"empty","value":""', `"slot":"drive=Drive_low · a","member":"drive=Drive_low","state":"empty","value":"RK ${kase} value"`); wr(DAY, t); break }
  // ---- the builder's cases of round 4 that the checker's script does not hold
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
  default: throw new Error('no case ' + kase)
}
console.log(file)
