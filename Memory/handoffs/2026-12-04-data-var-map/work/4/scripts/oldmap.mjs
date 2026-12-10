// B2: what the archived old map names. Every backticked name in a table row of the archive, by section.
import fs from 'node:fs'
const ROOT = '/home/user/elementum/'
const md = fs.readFileSync(ROOT + 'Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md', 'utf8').split('\n')
const V = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/datamap/variables.json', 'utf8')).variables
let sec = ''
const names = new Map() // token -> [{ line, sec, row }]
md.forEach((l, i) => {
  const h = /^##+ (§\d+\w?|Appendix \w|[^·]+)/.exec(l); if (h) sec = h[1].trim()
  if (!l.startsWith('|')) return
  for (const m of l.matchAll(/`([^`]+)`/g)) {
    // a cell such as `term`/`term_zh` or `energy_tile_hook/tag` or `adj_*` or `pole_*`
    for (const raw of m[1].split(/[\s/+,]+/)) { const t = raw.replace(/\(.*$/, '').replace(/[^A-Za-z0-9_.*·]/g, ''); if (t.length > 2) (names.get(t) || names.set(t, []).get(t)).push({ line: i + 1, sec, row: l }) }
  }
})
const has = (t) => names.get(t)
const AXTEXT = { CONDITION: /CONDITION|condition|§5c|Folio|Words-note/, POSITION: /POSITION/, STEM: /STEM|Reveal|Hero|Day-Master|Share/, STEM_BAND: /STEM·BAND|STEM_BAND|band/i, ELEMENT: /ELEMENT(?![·_])|Element mini/, ELEMENT_GOD: /ELEMENT·GOD|ELEMENT_GOD|K2/, ELEMENT_PAIR: /ELEMENT_PAIR|ELEMENT·PAIR/, GOD: /GOD|persona|Shelf|Element mini/, FAMILY: /FAMILY|family/, TG_PATTERN: /TG_PATTERN|pairing/i, FUNCTION_METRICS: /FUNCTION_METRICS|metric/i }
const out = []
for (const v of V) {
  let hit = null, how = ''
  const tpl = /^(tpl_[a-z_]+) · (.+)$/.exec(v.id)
  const reg = /^([A-Z_]+)\.([A-Za-z0-9_]+)$/.exec(v.id)
  const home = (v.source.twin || v.source)
  const regKey = home.kind === 'station' && /^candidates\.([A-Za-z0-9_]+)$/.exec(home.key || '')
  if (tpl) { hit = has(tpl[1]); how = 'file ' + tpl[1] }
  else if (reg && regKey) {
    const key = regKey[1]; const folder = home.path.split('/')[0]
    let rows = has(key) || []
    // a cell like `energy_tile_hook/tag` names energy_tile_tag, `adj_*` names adj_catalyst
    for (const [t, r] of names) if (t.endsWith('*') && key.startsWith(t.slice(0, -1))) rows = rows.concat(r)
    if (key === 'energy_tile_tag' && has('energy_tile_hook')) rows = rows.concat(has('energy_tile_hook').filter((r) => /energy_tile_hook\/tag/.test(r.row)))
    const inAxis = rows.filter((r) => (AXTEXT[folder] || /./).test(r.row))
    hit = inAxis.length ? inAxis : null; how = `key ${key} in a row that names ${folder}` + (rows.length && !inAxis.length ? ` (named ${rows.length} times, never beside ${folder}: lines ${rows.map((r) => r.line).join(',')})` : '')
  } else {
    const last = v.id.split('.').pop(); hit = has(last) || has(v.id); how = 'name ' + last
  }
  out.push({ id: v.id, old: Boolean(hit), how, lines: hit ? [...new Set(hit.map((r) => r.line))] : [], secs: hit ? [...new Set(hit.map((r) => r.sec))] : [] })
}
fs.writeFileSync(new URL('./oldmap.json', import.meta.url), JSON.stringify(out, null, 1))
const old = out.filter((x) => x.old)
console.log('tokens', names.size, 'variables', out.length, 'named by the old map', old.length)
for (const x of old) console.log(' ', x.id, '|', x.secs.join(','), '| lines', x.lines.slice(0, 6).join(','))
console.log('near misses:'); for (const x of out.filter((x) => !x.old && /never beside/.test(x.how))) console.log(' ', x.id, x.how)
