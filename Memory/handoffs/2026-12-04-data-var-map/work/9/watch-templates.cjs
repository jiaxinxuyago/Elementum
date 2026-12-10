// Preload: records every read of a *.template.json file, and the first file of the stack outside node and this probe.
const fs = require('fs'); const path = require('path')
const LOG = process.env.TPL_PROBE_LOG
const hits = new Map()
const who = () => { const st = new Error().stack.split('\n').slice(2); for (const l of st) { const m = /(?:file:\/\/)?(\/[^():]+\.(?:m?js|cjs)):\d+/.exec(l); if (m && !m[1].includes('watch-templates') && !m[1].includes('node_modules')) return m[1] } return '?' }
const note = (p) => { const s = String(p); if (s.endsWith('.template.json')) { const k = who(); hits.set(k, (hits.get(k) || 0) + 1) } }
for (const name of ['readFileSync', 'readFile', 'createReadStream', 'openSync']) { const orig = fs[name]; fs[name] = function (p, ...a) { note(p); return orig.call(this, p, ...a) } }
const pr = fs.promises.readFile; fs.promises.readFile = function (p, ...a) { note(p); return pr.call(this, p, ...a) }
process.on('exit', () => { const main = process.argv[1] || '?'; const line = `${path.basename(main)}\t${[...hits].map(([k, n]) => `${k.replace(/.*\/wtG\//, '')} ${n}`).join(', ') || '-'}\n`; try { fs.appendFileSync(LOG, line) } catch {} })
