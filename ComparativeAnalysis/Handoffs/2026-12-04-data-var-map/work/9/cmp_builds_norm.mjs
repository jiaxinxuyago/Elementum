// Compare two build folders after taking the content hash out of every built file name.
// Vite names a chunk <name>-<hash>.js, and a chunk names the chunks it loads. So one changed asset renames
// every chunk above it, and the bytes of those chunks differ only by those names. This script:
//   1. pairs the files of the two builds by their name without the hash
//   2. replaces, inside every text file, each hashed file name of its own build by the name without the hash
//      (and, in sw.js, the revision of a precache entry, which is a hash of a file's bytes)
//   3. compares what is left, byte for byte
//   node cmp_builds_norm.mjs <before> <after>
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const [A, B] = process.argv.slice(2)
const walk = (dir, rel = '') => fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(dir, path.posix.join(rel, d.name)) : [path.posix.join(rel, d.name)]))
const HASHED = /^(.*)-([A-Za-z0-9_-]{8})\.(js|css|json|png|svg|woff2?|webp|jpg)$/
// only a file under assets/ carries a content hash in its name (icons/icon-512-maskable.png does not)
const plain = (rel) => { const m = rel.startsWith('assets/') ? HASHED.exec(path.posix.basename(rel)) : null; return m ? path.posix.join(path.posix.dirname(rel), `${m[1]}.${m[3]}`) : rel }
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex')
const read = (dir) => {
  const files = walk(dir)
  const names = files.filter((f) => f.startsWith('assets/')).map((f) => path.posix.basename(f)).filter((n) => HASHED.test(n))
  const out = new Map()
  const rows = []
  for (const f of files) {
    let buf = fs.readFileSync(path.join(dir, f))
    const raw = sha(buf)
    if (/\.(js|css|html|json|webmanifest)$/.test(f)) {
      let text = buf.toString('utf8')
      for (const n of names) text = text.split(n).join(n.replace(HASHED, '$1.$3'))
      // a built file that is named and not on disk: the dev map's JSON, which a production build prunes
      text = text.replace(/(dataVarMap\.generated)-[A-Za-z0-9_-]{8}\.json/g, '$1.json')
      if (path.posix.basename(f) === 'sw.js') {
        // the precache list: the revision of an entry is a hash of a file's bytes, and the entries are in the order of the hashed names
        text = text.replace(/revision:\s*"[0-9a-f]{32}"/g, 'revision:"-"')
        const entries = text.match(/\{url:"[^"]+",revision:(?:null|"-")\}/g) || []
        const sorted = [...entries].sort()
        let i = 0
        text = text.replace(/\{url:"[^"]+",revision:(?:null|"-")\}/g, () => sorted[i++])
      }
      buf = Buffer.from(text)
    }
    rows.push({ key: plain(f), file: f, raw, norm: sha(buf), size: buf.length })
  }
  // two chunks with one name without the hash (content-<hash>.js twice): paired in the order of what is left of them
  rows.sort((x, y) => (x.key < y.key ? -1 : x.key > y.key ? 1 : x.norm < y.norm ? -1 : 1))
  for (const r of rows) { let k = r.key; let n = 2; while (out.has(k)) k = `${r.key} (${n++})`; out.set(k, r) }
  return out
}
const a = read(A); const b = read(B)
const keys = [...new Set([...a.keys(), ...b.keys()])].sort()
let same = 0; let renamedOnly = 0; const differ = []; const only = []
for (const k of keys) {
  const x = a.get(k); const y = b.get(k)
  if (!x || !y) { only.push(`${k}: only in the ${x ? 'first' : 'second'} build`); continue }
  if (x.raw === y.raw) same++
  else if (x.norm === y.norm) renamedOnly++
  else differ.push(`${k}: ${x.file} (${x.size} bytes) against ${y.file} (${y.size} bytes)`)
}
const kind = (re) => keys.filter((k) => re.test(k)).length
console.log(`${keys.length} files paired by name (${kind(/\.js$/)} js, ${kind(/\.css$/)} css).`)
console.log(`${same} are byte for byte the same.`)
console.log(`${renamedOnly} differ only by the hashed names of other built files inside them.`)
console.log(`${differ.length} differ in content:`); for (const d of differ) console.log(`  ${d}`)
console.log(`${only.length} are in one build only:`); for (const d of only) console.log(`  ${d}`)
