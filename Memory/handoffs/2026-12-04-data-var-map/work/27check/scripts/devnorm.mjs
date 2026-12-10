// two dists with the chunk hashes put aside: which files still differ
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [,, A, B] = process.argv;
const list = (d) => { const out = []; const walk = (x) => { for (const e of fs.readdirSync(x, { withFileTypes: true })) { const f = path.join(x, e.name); if (e.isDirectory()) walk(f); else out.push(path.relative(d, f)); } }; walk(d); return out; };
const stem = (f) => f.replace(/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/, '-HASH$1');
const norm = (d) => { const files = list(d); const hashes = new Set(); for (const f of files) { const m = /-([A-Za-z0-9_-]{8})\.[a-z0-9]+$/.exec(f); if (m && f.startsWith('assets/')) hashes.add(m[1]); }
  const out = new Map(); for (const f of files) { let buf = fs.readFileSync(path.join(d, f)); if (/\.(js|html|css|json|webmanifest|txt)$/.test(f)) { let t = buf.toString('utf8'); for (const h of hashes) t = t.split(h).join('HASH'); t = t.replace(/"?revision"?:"[0-9a-f]{32}"/g, 'revision:"REV"'); buf = Buffer.from(t); } out.set(stem(f), crypto.createHash('sha1').update(buf).digest('hex')); } return out; };
const a = norm(A), b = norm(B); const diff = [];
for (const k of new Set([...a.keys(), ...b.keys()])) if (a.get(k) !== b.get(k)) diff.push(`${k}${!a.has(k) ? ' (only head)' : !b.has(k) ? ' (only base)' : ''}`);
console.log(`files ${a.size} and ${b.size}, differing after the hashes are put aside: ${diff.length}`); console.log(diff.join('\n'));
