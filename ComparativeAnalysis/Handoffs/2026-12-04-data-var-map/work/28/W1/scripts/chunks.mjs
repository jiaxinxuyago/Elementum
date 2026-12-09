// chunks.mjs <main dist> <stack dist>: every file of the two live builds by name (the hash taken out), raw and gzip
// size, and which differ. Files with the same bytes are counted, not listed.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'
const [A, B] = process.argv.slice(2)
const walk = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else out.push(p) } return out }
const read = (root) => { const m = new Map(); for (const p of walk(root)) { const rel = path.relative(root, p); const buf = fs.readFileSync(p); const name = rel.replace(/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/, '$1'); const row = { rel, raw: buf.length, gz: zlib.gzipSync(buf).length, sha: crypto.createHash('sha1').update(buf).digest('hex') }; (m.get(name) || m.set(name, []).get(name)).push(row) } return m }
const a = read(A), b = read(B)
const kb = (n) => (n / 1024).toFixed(2).padStart(9)
let same = 0, tot = { a: 0, b: 0, ag: 0, bg: 0, ja: 0, jb: 0 }
const rows = []
for (const name of new Set([...a.keys(), ...b.keys()])) {
  const x = (a.get(name) || []).sort((p, q) => q.raw - p.raw), y = (b.get(name) || []).sort((p, q) => q.raw - p.raw)
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const p = x[i], q = y[i]
    if (p) { tot.a += p.raw; tot.ag += p.gz; if (p.rel.endsWith('.js')) tot.ja += p.raw } if (q) { tot.b += q.raw; tot.bg += q.gz; if (q.rel.endsWith('.js')) tot.jb += q.raw }
    if (p && q && p.sha === q.sha) { same++; continue }
    rows.push([name + (i ? ` (${i + 1})` : ''), p, q])
  }
}
console.log(`files: main ${[...a.values()].flat().length}, the stack ${[...b.values()].flat().length}. The same bytes: ${same}. Differ or in one build only: ${rows.length}`)
console.log(`${'file (hash taken out)'.padEnd(44)} ${'main raw KB'.padStart(12)} ${'gzip'.padStart(9)} ${'stack raw KB'.padStart(13)} ${'gzip'.padStart(9)} ${'raw change'.padStart(11)}`)
for (const [name, p, q] of rows.sort((r, s) => Math.abs((s[2]?.raw || 0) - (s[1]?.raw || 0)) - Math.abs((r[2]?.raw || 0) - (r[1]?.raw || 0))))
  console.log(`${name.padEnd(44)} ${p ? kb(p.raw).padStart(12) : '           -'} ${p ? kb(p.gz) : '        -'} ${q ? kb(q.raw).padStart(13) : '            -'} ${q ? kb(q.gz) : '        -'} ${kb((q?.raw || 0) - (p?.raw || 0)).padStart(11)}`)
console.log(`whole dist: main ${kb(tot.a)} KB raw, ${kb(tot.ag)} KB gzip (file by file). The stack ${kb(tot.b)} KB raw, ${kb(tot.bg)} KB gzip. All .js: main ${kb(tot.ja)} KB, the stack ${kb(tot.jb)} KB (${kb(tot.jb - tot.ja)} KB)`)
