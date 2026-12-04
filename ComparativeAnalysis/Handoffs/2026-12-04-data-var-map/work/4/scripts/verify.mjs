// Phase 4 proofs. Read-only.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { execSync } from 'node:child_process'
const ROOT = '/home/user/elementum'
const sv = await import(`${ROOT}/Elementum_App/tools/datamap/stationViews.mjs`)
const ld = await import(`${ROOT}/Elementum_App/tools/datamap/load.mjs`)
const git = (cmd) => execSync(`git -C ${ROOT} ${cmd}`, { encoding: 'utf8', maxBuffer: 1 << 28 })

// 1. the loader of Phase 3 and the plain reader give the same files
const a = sv.outputs(ld.loadMap())
const b = sv.outputs(sv.readSource())
const same = a.length === b.length && a.every((x, i) => x.path === b[i].path && x.content === b[i].content)
console.log(`1. outputs with load.mjs and with the plain reader: ${a.length} files, ${same ? 'identical' : 'DIFFERENT'}`)

// 2. every output is on disk as given, and outputs() twice is the same
const again = sv.outputs(ld.loadMap())
const stable = a.every((x, i) => x.content === again[i].content)
const off = a.filter((x) => !fs.existsSync(path.join(ROOT, x.path)) || fs.readFileSync(path.join(ROOT, x.path), 'utf8') !== x.content)
console.log(`2. two calls agree: ${stable}. Files on disk that differ from outputs(): ${off.length}`)
const dup = a.length - new Set(a.map((x) => x.path)).size
console.log(`   paths given twice: ${dup}. Paths outside Reading/Database/templates: ${a.filter((x) => !x.path.startsWith('Reading/Database/templates/')).length}`)

// 3. shown_as equals the loader's display for every variable
const map = ld.loadMap()
const bad = map.variables.filter((v) => v.shown_as !== ld.shownAs(v, map))
console.log(`3. shown_as against load.mjs shownAs: ${bad.length} differ`)

// 4. no station JSON changed, none added, none deleted
const st = git('status --porcelain -- Reading/Database/templates/by_axis/json').split('\n').filter(Boolean)
const jsonTouched = st.filter((l) => /\.json"?$/.test(l))
console.log(`4. git status under by_axis/json: ${st.length} entries, ${jsonTouched.length} of them .json. Non-README entries: ${st.filter((l) => !/README\.md"?$|_AXES\.md|_NEW_AXES\/"?$/.test(l)).length}`)
for (const l of st.filter((l) => !/\?\?/.test(l))) console.log('   ', l)

// 5. no by-variable JSON at HEAD lost a key, and every value it had is unchanged
const headFiles = git('ls-tree -r --name-only HEAD -- Reading/Database/templates/by_variable/json').split('\n').filter(Boolean)
let lost = 0, changed = 0, added = 0, gone = 0
const deep = (x, y) => JSON.stringify(x) === JSON.stringify(y)
for (const f of headFiles) {
  const p = path.join(ROOT, f)
  if (!fs.existsSync(p)) { gone++; continue }
  const was = JSON.parse(execSync(`git -C ${ROOT} show "HEAD:${f}"`, { encoding: 'utf8', maxBuffer: 1 << 28 }))
  const now = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const k of Object.keys(was)) { if (!(k in now)) lost++; else if (!deep(was[k], now[k])) changed++ }
  added += Object.keys(now).filter((k) => !(k in was)).length
}
console.log(`5. by_variable/json at HEAD: ${headFiles.length} files. Missing now: ${gone}. Keys lost: ${lost}. Values changed: ${changed}. Keys added: ${added} (the key "map")`)

// 6. the md pivots at HEAD: every line they had is still there, in order
const headMd = git('ls-tree -r --name-only HEAD -- Reading/Database/templates/by_variable/md').split('\n').filter(Boolean)
let mdBad = 0
for (const f of headMd) {
  const was = execSync(`git -C ${ROOT} show "HEAD:${f}"`, { encoding: 'utf8', maxBuffer: 1 << 28 })
  const now = fs.readFileSync(path.join(ROOT, f), 'utf8')
  const s = now.indexOf('<!-- GENERATED:datamap:variable START -->'); const e = now.indexOf('<!-- GENERATED:datamap:variable END -->')
  const stripped = s >= 0 && e >= 0 ? now.slice(0, s) + now.slice(e + '<!-- GENERATED:datamap:variable END -->'.length).replace(/^\n\n/, '') : now
  if (stripped !== was) mdBad++
}
console.log(`6. by_variable/md at HEAD: ${headMd.length} files. With the block taken out, files that differ from HEAD: ${mdBad}`)

// 7. by_axis/md at HEAD: the twins did not change
const mdSt = git('status --porcelain -- Reading/Database/templates/by_axis/md').split('\n').filter(Boolean)
console.log(`7. git status under by_axis/md: ${mdSt.length} entries. Not a card or the index: ${mdSt.filter((l) => !/README\.md"?$|_AXES\.md|_NEW_AXES\/"?$/.test(l)).length}`)

// 8. a hash of every file under templates, for the run-twice proof
const h = crypto.createHash('sha256'); let n = 0
const walk = (d) => { for (const x of fs.readdirSync(d).sort()) { const p = path.join(d, x); if (fs.statSync(p).isDirectory()) walk(p); else { h.update(p).update('\0').update(fs.readFileSync(p)); n++ } } }
walk(path.join(ROOT, 'Reading/Database/templates'))
console.log(`8. templates/: ${n} files, hash ${h.digest('hex').slice(0, 16)}`)
