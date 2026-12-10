// codex-note-notes.mjs: the notes of code.AlmanacViews.CODEX_NOTE say once that the lock came off on the stack (the
// director, after the check of wave 2, note 5). G4's sentence ended "so the lock stays" and the merger's sentence after
// it said the lock went. Now: G4's sentence without its last clause, one sentence for G5's switch, one for the stack.
// Notes text only: no other field, no word of the station.
import fs from 'node:fs'
const FILE = 'Reading/Database/datamap/variables.json'
const text = fs.readFileSync(FILE, 'utf8'); const j = JSON.parse(text)
if (JSON.stringify(j, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back')
const v = j.variables.find((x) => x.id === 'code.AlmanacViews.CODEX_NOTE')
const OLD = ' The Blueprint still types the door label (DepthViews.jsx), so the lock stays. B26 M2 (9 December 2026, the merge of wave 2): with G4 and G5 in one stack no code place is left in source.also (G4 switched CompatB1.jsx, G5 DepthViews.jsx), so the lock base went with the last place and the words are editable in the md twin.'
const NEW = ' B26 G5 (9 December 2026): the Blueprint reads the door label from the content file (DepthViews.jsx, codexDoorLabel of journeyWords.js). B26 M2 (9 December 2026, the merge of wave 2): with G4 and G5 in one stack no typed copy of these words is left in src, so the lock came off and the words are editable in the md twin.'
if (!v.notes.endsWith(OLD)) throw new Error('the notes are not as the merge left them')
v.notes = v.notes.slice(0, -OLD.length) + NEW
fs.writeFileSync(FILE, JSON.stringify(j, null, 2) + '\n')
console.log('notes of code.AlmanacViews.CODEX_NOTE:', v.notes.slice(-560))
