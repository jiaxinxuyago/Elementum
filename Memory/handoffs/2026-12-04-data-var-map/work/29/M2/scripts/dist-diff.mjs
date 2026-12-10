// dist-diff.mjs <old dist> <new dist>: file by file. A file whose name differs only by its content hash is paired by
// its stem. Each pair is compared raw, then with every hashed file name in both written as its stem, so a file that
// differs only because it names a renamed chunk is told apart from one whose own bytes changed.
import fs from 'node:fs'; import path from 'node:path'
const [A, B] = process.argv.slice(2)
const list = (d) => { const out = []; const walk = (p) => { for (const e of fs.readdirSync(path.join(d, p), { withFileTypes: true })) { const q = path.join(p, e.name); e.isDirectory() ? walk(q) : out.push(q) } }; walk(''); return out.sort() }
const stem = (f) => f.replace(/-[A-Za-z0-9_-]{8}(\.[a-z]+)$/, '$1')
const ra = list(A), rb = list(B)
const names = [...ra, ...rb].map((f) => path.basename(f)).filter((n) => /-[A-Za-z0-9_-]{8}\.[a-z]+$/.test(n))
const norm = (t) => { for (const n of names) t = t.split(n).join(stem(n)); return t }
const rd = (d, f) => fs.readFileSync(path.join(d, f))
// pairs: the same name first, then by stem (two content chunks share one): the new file with the same bytes once the
// hashed names are read as stems, else the one nearest in size
const pairs = [], restA = ra.filter((f) => !rb.includes(f)), restB = rb.filter((f) => !ra.includes(f))
for (const f of ra) if (rb.includes(f)) pairs.push([f, f])
const lone = []
for (const a of restA) {
  const c = restB.filter((b) => stem(b) === stem(a)); if (!c.length) { lone.push(`${a}: only in old`); continue }
  const na = norm(rd(A, a).toString('latin1')), sa = rd(A, a).length
  const b = c.find((b) => norm(rd(B, b).toString('latin1')) === na) || c.sort((x, y) => Math.abs(rd(B, x).length - sa) - Math.abs(rd(B, y).length - sa))[0]
  restB.splice(restB.indexOf(b), 1); pairs.push([a, b])
}
for (const b of restB) lone.push(`${b}: only in new`)
let same = 0, renamedOnly = 0; const own = []
for (const [a, b] of pairs) {
  const x = rd(A, a), y = rd(B, b)
  if (x.equals(y) && a === b) { same++; continue }
  if (norm(x.toString('latin1')) === norm(y.toString('latin1'))) { renamedOnly++; console.log(`  names a renamed file only: ${a} -> ${b}`); continue }
  own.push(`${a} -> ${b} (${x.length} -> ${y.length} bytes)`)
}
const ma = { size: ra.length }, mb = { size: rb.length }
console.log(`${ma.size} old, ${mb.size} new. The same bytes and name: ${same}. Differ only in the hashed names they hold (or carry): ${renamedOnly}. Own bytes changed: ${own.length}. Unpaired: ${lone.length}`)
for (const l of own) console.log('  OWN BYTES ' + l); for (const l of lone) console.log('  ' + l)
