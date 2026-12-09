// station-words-same.mjs <worktree> <base rev> <head rev>
// Every word under Reading/Database/templates of the base is in the head: the files that differ are read leaf by leaf
// (JSON) and row by row (md), and each difference is put in a kind. A difference of no known kind is NAMED and exit 1.
// Known kinds, none of them a reading word:
//   record       a leaf of the map's record copied into a template or a view (source.also, notes, lock_base, proof ...)
//   seal         the seal of a template (a hash of the record and the words) and the tool's own hashes
//   lock note    a row of an md twin with the same key and the same word, where only the read-only note differs
//   count line   a line of a README or an index that counts editable and read-only words
//   (record also covers the row of a variable in the table of an axis card: its name, type, counts and homes)
import { execFileSync } from 'node:child_process'
const [wt, base, head] = process.argv.slice(2)
const git = (...a) => execFileSync('git', ['-C', wt, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 })
const DIR = 'Reading/Database/templates'
const files = git('diff', '--name-status', base, head, '--', DIR).trim().split('\n').filter(Boolean).map((l) => l.split('\t'))
const leaves = (v, p = '', out = new Map()) => { if (v !== null && typeof v === 'object') for (const [k, x] of Object.entries(v)) leaves(x, `${p}/${k}`, out); else out.set(p, v); return out }
const kinds = {}; const named = []
const count = (k) => { kinds[k] = (kinds[k] || 0) + 1 }
const RECORD = /\/(source\/also\/\d+|notes|proof|lock_base\/[^/]+|engine_keys\/\d+|dev_only|dev_only_units\/[^/]+)$/
const SEAL = /\/(seal|seal_parts|hash|sha1|sha256|base|written_at|digest)$|_sync_base|_written_files/
const rowOf = (l) => { const m = /^\| `([^`]+)`(?: · read-only: [^|]*)? \| (.*) \|$/.exec(l); return m ? `${m[1]}\u0000${m[2]}` : null }
for (const [st, f] of files) {
  if (st !== 'M') { named.push(`${st} ${f}`); continue }
  const a = git('show', `${base}:${f}`), b = git('show', `${head}:${f}`)
  if (f.endsWith('.json')) {
    const A = leaves(JSON.parse(a)), B = leaves(JSON.parse(b))
    for (const k of new Set([...A.keys(), ...B.keys()])) {
      if (A.get(k) === B.get(k)) continue
      if (SEAL.test(k) || SEAL.test(f)) count('seal'); else if (RECORD.test(k)) count('record'); else named.push(`${f} :: ${k}: ${JSON.stringify(A.get(k))?.slice(0, 80)} -> ${JSON.stringify(B.get(k))?.slice(0, 80)}`)
    }
  } else {
    const la = a.split('\n'), lb = b.split('\n')
    const onlyA = la.filter((l) => !lb.includes(l)), onlyB = lb.filter((l) => !la.includes(l))
    const rowsB = new Set(onlyB.map(rowOf).filter(Boolean)); const rowsAll = new Set(lb.map(rowOf).filter(Boolean))
    for (const l of onlyA) {
      const r = rowOf(l)
      const v = /^\| \[`([^`]+)`\]\(/.exec(l) // the row of a variable in a card's table: the map's record, in words of the map
      if (r && (rowsB.has(r) || rowsAll.has(r))) count('lock note')
      else if (v && lb.some((x) => x.startsWith(`| [\`${v[1]}\`](`))) count('record')
      else if (/editable|read-only|locked|words?\b.*\d/.test(l) && !r) count('count line')
      else if (/also|Also in|source|notes|lock|S1|B26/.test(l) && !r) count('record')
      else named.push(`${f} :: - ${l.slice(0, 160)}`)
    }
    for (const l of onlyB) { const r = rowOf(l); if (!r && !/^\| \[`[^`]+`\]\(/.test(l) && !/editable|read-only|locked|also|Also in|source|notes|lock|S1|B26|words?\b.*\d/.test(l)) named.push(`${f} :: + ${l.slice(0, 160)}`) }
  }
}
console.log(`${DIR}: ${files.length} files differ between ${base} and ${head}`)
console.log(`differences by kind: ${JSON.stringify(kinds)}`)
console.log(`NAMED (no known kind): ${named.length}`)
for (const n of named.slice(0, 60)) console.log('  ' + n)
process.exit(named.length ? 1 : 0)
