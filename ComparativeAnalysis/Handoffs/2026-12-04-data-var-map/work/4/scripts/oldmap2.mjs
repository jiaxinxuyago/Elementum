// B2, final: the old map's names with the renames, against what the generated files say today.
import fs from 'node:fs'
const ROOT = '/home/user/elementum/'
const out = JSON.parse(fs.readFileSync(new URL('./oldmap.json', import.meta.url), 'utf8'))
const md = fs.readFileSync(ROOT + 'Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md', 'utf8').split('\n')
const lineOf = (re) => md.findIndex((l) => l.startsWith('|') && re.test(l)) + 1
// a name the old map uses for a variable the map holds under another id (each is in a table row of the archive)
const RENAMED = [
  ['CONDITION.term', /`condition_term`/], ['REMEDY.term', /`approach_verb`/], ['image.stem_medallion', /`stem_painting`/],
  ['code.journeyData.words_sheet', /`glossary_body`/], ['code.archetypeSource.STEM_CARD_DATA.elementIntro', /`elementIntro\.punch/],
  ['derived.birth_chart', /`pillars`/], ['derived.dm_name', /stem-literacy line/], ['TG_PATTERN.name_zh', /`TG_PATTERN` axis.*name\/trigger metadata/], ['TG_PATTERN.name_en', /`TG_PATTERN` axis.*name\/trigger metadata/],
]
const FALSE_HIT = { 'CONDITION.reading': 'line 142 is the TG_PATTERN row: the word is CONDITIONAL' }
const old = new Map()
for (const x of out) if (x.old && !FALSE_HIT[x.id]) old.set(x.id, 'line ' + x.lines.slice(0, 3).join(', '))
for (const [id, re] of RENAMED) { const n = lineOf(re); if (!n) throw new Error('no row for ' + id); old.set(id, `line ${n}, as ${re.source.replace(/[`\\]/g, '').slice(0, 30)}`) }
// what the generated files say today
const V = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/datamap/variables.json', 'utf8')).variables
const said = new Map()
const dir = ROOT + 'Reading/Database/templates/by_variable/json/'
for (const f of fs.readdirSync(dir)) { const j = JSON.parse(fs.readFileSync(dir + f, 'utf8')); if (j.axes) { for (const r of j.map.records) if (r.kind === 'variable') said.set(r.id, r.new_since_beta1) } else said.set(j.$variable, j.map.new_since_beta1) }
const wrong = V.filter((v) => said.has(v.id) && said.get(v.id) !== !old.has(v.id) && !(/^tpl_/.test(v.id) && v.status === 'planned'))
console.log('named by the old map:', old.size, 'of', V.length, '| called new today:', [...said.values()].filter(Boolean).length, '| right number:', V.length - old.size)
console.log('wrong today:', wrong.length); for (const v of wrong) console.log('  ', v.id, '| card says', said.get(v.id) ? 'new' : 'not new', '| old map:', old.get(v.id) || FALSE_HIT[v.id] || 'not named')
const ids = [...old.keys()]
console.log(JSON.stringify(ids.filter((i) => !/^tpl_/.test(i))))
console.log(JSON.stringify([...new Set(ids.filter((i) => /^tpl_/.test(i)).map((i) => i.split(' · ')[0]))]))
fs.writeFileSync(new URL('./oldmap_final.json', import.meta.url), JSON.stringify([...old], null, 1))
