// One-off: bring the 15 moved citations of the map source to the line that holds the name today. Numbers only.
import fs from 'node:fs'
import path from 'node:path'
const APP = process.argv[2]
const { loadMap, SOURCE_DIR, SOURCE_FILES } = await import(path.join(APP, 'tools/datamap/load.mjs'))
const { citedLines } = await import(path.join(APP, 'tools/datamap/recount.mjs'))
const moved = citedLines(loadMap({})).moved
const edits = []
for (const f of SOURCE_FILES) {
  const p = path.join(SOURCE_DIR, f)
  let s = fs.readFileSync(p, 'utf8')
  for (const x of moved) {
    if (!x.now || x.cites.includes(' to ')) { console.log('skip', x); continue }
    const [file, n] = [x.cites.slice(0, x.cites.lastIndexOf(':')), x.cites.slice(x.cites.lastIndexOf(':') + 1)]
    for (const sep of [' ', '` ', ' `', '` `']) {
      const from = `${file}:${n}${sep}${x.name}`
      const to = `${file}:${x.now}${sep}${x.name}`
      const k = s.split(from).length - 1
      if (k) { s = s.split(from).join(to); edits.push(`${f}: ${from} -> ${to} (${k})`) }
    }
  }
  fs.writeFileSync(p, s)
}
console.log(edits.join('\n'))
