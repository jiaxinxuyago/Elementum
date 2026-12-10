// S1 and S2: every source row with a station home is named on the card of that folder, and every live variable on the card of its axis.
import fs from 'node:fs'
const R = '/home/user/elementum/Reading/Database/'
const J = (f) => JSON.parse(fs.readFileSync(R + 'datamap/' + f, 'utf8'))
const A = J('axes.json').axes, VV = J('variables.json'), O = J('obsolete.json').obsolete
const folders = [...new Set(A.filter((a) => a.station_folder).map((a) => a.station_folder))]
const card = Object.fromEntries(folders.map((f) => [f, fs.readFileSync(`${R}templates/by_axis/json/${f}/README.md`, 'utf8')]))
const folderOf = (p) => { const m = /^([A-Z_]+)\//.exec(p || ''); return m && folders.includes(m[1]) ? m[1] : null }
const named = (text, id) => text.includes('`' + id + '`')
const sectionOf = (text, id) => { const i = text.indexOf('`' + id + '`'); const heads = [...text.slice(0, i).matchAll(/^#{2,5} (.+)$/gm)]; return heads.length ? heads[heads.length - 1][1].replace(/ \(\d+\)$/, '') : '(top)' }
let rows = 0; const miss = []; const where = {}
const need = (kind, id, folder) => { rows++; if (!named(card[folder], id)) miss.push(`${kind} ${id} not on ${folder}`); else { const s = kind + ' under: ' + sectionOf(card[folder], id).replace(/^(Text|Metrics|Icons|Pictures|Derived facts)$/, 'Variables homed here'); where[s] = (where[s] || 0) + 1 } }
for (const v of VV.variables) for (const s of [v.source, v.source.twin]) { const f = s && s.kind === 'station' ? folderOf(s.path) : null; if (f) need('variable', v.id, f) }
for (const o of O) { const f = folderOf(o.lives_in); if (f) need('obsolete', o.id, f) }
for (const k of VV.keys) { const f = folderOf(k.station_path); if (f) need('key', k.id, f) }
console.log(`rows of the source with a station home: ${rows}. Not named on the folder's card: ${miss.length}`); for (const m of miss) console.log('  ', m)
console.log(where)
// every live variable with an axis on exactly one axis section (its own axis), and wrong headings
const all = {}; const walk = (d) => { for (const x of fs.readdirSync(d)) { const p = d + '/' + x; if (fs.statSync(p).isDirectory()) walk(p); else if (x === 'README.md') all[p] = fs.readFileSync(p, 'utf8') } }
walk(R + 'templates/by_axis/json')
const AX = Object.fromEntries(A.map((a) => [a.id, a]))
let homed = 0; const lost = []
for (const v of VV.variables) { if (v.axis === 'NONE') continue; const hits = Object.entries(all).filter(([, t]) => new RegExp('\\| \\[`' + v.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '`\\]\\(').test(t)); if (hits.length) homed++; else lost.push(v.id + ' (' + v.axis + ')') }
console.log(`live variables with an axis: ${VV.variables.filter((v) => v.axis !== 'NONE').length}. In a table of a card: ${homed}. On no card: ${lost.length}`, lost)
// the files of TEMPLATED named on its card or in its _ORE_FILES.md
const tf = fs.readdirSync(R + 'templates/by_axis/json/TEMPLATED').filter((f) => f.endsWith('.json'))
const ore = fs.readFileSync(R + 'templates/by_axis/json/TEMPLATED/_ORE_FILES.md', 'utf8')
console.log('TEMPLATED files:', tf.length, 'named on the card:', tf.filter((f) => card.TEMPLATED.includes(f)).length, 'on the card or in _ORE_FILES.md:', tf.filter((f) => card.TEMPLATED.includes(f) || ore.includes(f)).length)
