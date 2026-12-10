// B26 R4 (S8's script, with the changed records of the dev map data listed at the end): the dev build (VITE_DEVTOOLS=1) of the head against the same build of the base, with the chunk hashes put
// aside. A chunk's name carries a hash of its content, and a chunk that imports a changed chunk changes its own name,
// so the two builds are paired by the name without the hash, and inside every text file each hashed name is read as
// its name without the hash. What is left is a real difference.
//   node dev-dist-compare.mjs <base dist> <head dist>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const acorn = createRequire('/home/user/elementum/Elementum_App/package.json')('acorn');
const [A, B] = process.argv.slice(2);
// The service worker is one minified file. Its cache list is sorted by the hashed names, and the minifier picks the
// short names of local variables by how often each letter occurs in the file, so both move with the hashes. Its
// shape: the syntax tree with each short local name read by the order it first appears, the entries of the cache
// list sorted, and each revision left out.
const swShape = (text) => {
  const ast = acorn.parse(text, { ecmaVersion: 'latest', sourceType: 'script' });
  const names = new Map(); const entries = [];
  const walk = (n, parentProp) => {
    if (Array.isArray(n)) return n.map((x) => walk(x));
    if (!n || typeof n.type !== 'string') return n;
    if (n.type === 'Identifier') { if (n.name.length > 2 || parentProp) return `id:${n.name}`; if (!names.has(n.name)) names.set(n.name, names.size); return `local:${names.get(n.name)}`; }
    if (n.type === 'ArrayExpression' && n.elements.length && n.elements.every((e) => e && e.type === 'ObjectExpression' && e.properties.length === 2 && e.properties[0].key.name === 'url' && e.properties[1].key.name === 'revision')) {
      for (const e of n.elements) entries.push(e.properties[0].value.value);
      return ['cache list', n.elements.map((e) => e.properties[0].value.value).sort()];
    }
    const o = { type: n.type };
    for (const k of Object.keys(n)) { if (['start', 'end', 'loc', 'raw', 'type'].includes(k)) continue; o[k] = walk(n[k], (n.type === 'MemberExpression' && k === 'property' && !n.computed) || (n.type === 'Property' && k === 'key' && !n.computed)); }
    return o;
  };
  return { shape: JSON.stringify(walk(ast)), entries };
};
const list = (d) => { const out = []; const walk = (r) => { for (const e of fs.readdirSync(path.join(d, r), { withFileTypes: true })) { const p = r ? `${r}/${e.name}` : e.name; if (e.isDirectory()) walk(p); else out.push(p); } }; walk(''); return out.sort(); };
const HASHED = /^(.*)-([A-Za-z0-9_-]{8})(\.[a-z0-9]+)$/;
const plain = (p) => { const b = path.basename(p); const m = HASHED.exec(b); return m ? path.join(path.dirname(p), `${m[1]}${m[3]}`) : p; };
const TEXT = /\.(js|json|html|css|txt|webmanifest|xml|svg|map)$/;
const read = (d) => {
  const files = list(d);
  const names = files.map((f) => path.basename(f)).filter((b) => HASHED.test(b)).sort((x, y) => y.length - x.length);
  const norm = (t) => { let s = t; for (const b of names) s = s.split(b).join(path.basename(plain(b))); return s; };
  // two chunks can share a name without its hash (content): they are set in the order of their size, then their text
  const groups = new Map();
  for (const f of files) { const raw = fs.readFileSync(path.join(d, f)); const k = plain(f); groups.set(k, [...(groups.get(k) || []), { f, raw, text: TEXT.test(f) ? norm(raw.toString('utf8')) : null }]); }
  const by = new Map();
  for (const [k, g] of groups) g.sort((x, y) => x.raw.length - y.raw.length || (String(x.text) < String(y.text) ? -1 : 1)).forEach((x, i) => by.set(g.length > 1 ? `${k} #${i + 1}` : k, x));
  return by;
};
const a = read(A); const b = read(B);
const out = []; const say = (s) => { out.push(s); console.log(s); };
say(`base: ${a.size} files, head: ${b.size} files`);
const onlyA = [...a.keys()].filter((k) => !b.has(k)); const onlyB = [...b.keys()].filter((k) => !a.has(k));
say(`files only in the base: ${onlyA.length}${onlyA.length ? ` (${onlyA.join(', ')})` : ''}. Only in the head: ${onlyB.length}${onlyB.length ? ` (${onlyB.join(', ')})` : ''}.`);
let same = 0; let renamed = 0; const differ = []; let swSame = true;
for (const [k, x] of a) {
  const y = b.get(k); if (!y) continue;
  if (x.f !== y.f) renamed++;
  const eq = x.text !== null ? x.text === y.text : Buffer.compare(x.raw, y.raw) === 0;
  if (eq) same++; else differ.push(k);
}
say(`paired by the name without its hash: ${same + differ.length}. The hash in the name differs on ${renamed}. The same content once each hashed name is read without its hash: ${same}. Different: ${differ.length}.`);
for (const k of differ) {
  const x = a.get(k); const y = b.get(k);
  if (k === 'sw.js') {
    // the cache list of the service worker: { url, revision } for each file. A revision is a hash of the file.
    const rev = (t) => new Map([...t.matchAll(/\{url:"([^"]+)",revision:("[^"]*"|null)\}/g)].map((m) => [m[1], m[2]]));
    const ra = rev(x.text); const rb = rev(y.text);
    const urls = [...ra.keys()].filter((u) => ra.get(u) !== rb.get(u));
    const sa = swShape(x.text); const sb = swShape(y.text);
    swSame = sa.shape === sb.shape;
    say(`  sw.js: the cache list holds ${sa.entries.length} entries in the base and ${sb.entries.length} in the head, the same files once each hashed name is read without its hash: ${JSON.stringify([...sa.entries].sort()) === JSON.stringify([...sb.entries].sort())}. The revision differs on ${urls.length}: ${urls.join(', ')} (the page names the hashed chunks). The rest of the file, read as its syntax tree with the list sorted and the minifier's short local names read by their order: ${swSame ? 'the same' : 'DIFFERENT'}.`);
  } else say(`  ${k}: ${x.f} (${x.raw.length} bytes) against ${y.f} (${y.raw.length} bytes)`);
}
// the dev map data: which records changed
{
  const f = (d) => JSON.parse(fs.readFileSync(path.join(d, 'assets', fs.readdirSync(path.join(d, 'assets')).find((x) => x.startsWith('dataVarMap.generated'))), 'utf8'));
  const x = f(A); const y = f(B);
  const get = (v, id) => (Array.isArray(v) ? v.find((o) => (o.id || o[0]) === id) : v[id]);
  const ids = Array.isArray(y.variables) ? y.variables.map((o) => o.id || o[0]) : Object.keys(y.variables);
  const ch = ids.filter((id) => JSON.stringify(get(x.variables, id)) !== JSON.stringify(get(y.variables, id)));
  const keys = Object.keys(y).filter((k) => JSON.stringify(x[k]) !== JSON.stringify(y[k]));
  say(`  the dev map data: the keys ${keys.join(', ')} differ. ${ch.length} of ${ids.length} records changed: ${ch.join(', ')}.`);
}
const expected = swSame && differ.every((k) => k === 'sw.js' || /^assets\/dataVarMap\.generated\.json$/.test(k));
say(expected && !onlyA.length && !onlyB.length ? 'PASS: the only differences are the dev map data and the cache list of the service worker.' : 'FAIL: another file differs.');
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '../logs/dev-dist-compare.txt'), out.join('\n') + '\n');
process.exit(expected && !onlyA.length && !onlyB.length ? 0 : 1);
