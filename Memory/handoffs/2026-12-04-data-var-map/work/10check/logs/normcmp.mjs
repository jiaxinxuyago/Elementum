import fs from 'fs'; import path from 'path';
const [a, b] = process.argv.slice(2);
const walk = (d, r = '') => fs.readdirSync(path.join(d, r), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(d, path.join(r, e.name)) : [path.join(r, e.name)]);
const strip = (f) => f.replace(/-[A-Za-z0-9_-]{8}(\.\w+)$/, '$1');
const load = (d) => { const m = {}; for (const f of walk(d)) { const k = strip(f); m[k] = m[k] ? [...m[k], f] : [f]; } return m; };
const A = load(a), B = load(b);
const norm = (s) => s.replace(/-[A-Za-z0-9_-]{8}\.(js|css|png|jpg|webp|svg|woff2?)/g, '-HASH.$1').replace(/"[0-9a-f]{8,}"/g, '"H"');
let same = 0, diff = [];
for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
  if (!A[k] || !B[k]) { diff.push(['only-' + (A[k] ? 'A' : 'B'), k]); continue; }
  if (A[k].length !== B[k].length) { diff.push(['count', k]); continue; }
  const ta = A[k].map((f) => fs.readFileSync(path.join(a, f))).map((x) => /\.(js|css|html|json|txt|webmanifest|xml)$/.test(k) ? norm(x.toString()) : x.toString('base64')).sort();
  const tb = B[k].map((f) => fs.readFileSync(path.join(b, f))).map((x) => /\.(js|css|html|json|txt|webmanifest|xml)$/.test(k) ? norm(x.toString()) : x.toString('base64')).sort();
  if (ta.join('\0') === tb.join('\0')) same++; else diff.push(['content', k, ta.join('').length, tb.join('').length]);
}
console.log('same', same); for (const d of diff) console.log(d.join(' '));
