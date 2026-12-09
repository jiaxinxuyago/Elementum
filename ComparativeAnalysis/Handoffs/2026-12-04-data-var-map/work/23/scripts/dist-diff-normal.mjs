// dist-diff-normal.mjs <dist a> <dist b> : two builds file by file, with the hash in every asset name taken out of the
// names and out of the text of each file (a chunk that imports another names its hash, so one changed chunk renames
// all that reach it). What still differs after that is a real difference of content. sw.js also holds a revision
// hash for each file it precaches: those are taken out too and counted.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [A, B] = process.argv.slice(2);
const files = (d) => { const out = []; const walk = (x) => { for (const e of fs.readdirSync(x, { withFileTypes: true })) { const f = path.join(x, e.name); if (e.isDirectory()) walk(f); else out.push(path.relative(d, f)); } }; walk(d); return out.sort(); };
const HASHED = /^(assets\/.+)-([A-Za-z0-9_-]{8})(\.(?:js|css))$/;
const names = (d) => { const m = new Map(); for (const f of files(d)) { const h = HASHED.exec(f); m.set(f, h ? { base: h[1] + h[3], hash: h[2] } : { base: f, hash: null }); } return m; };
const na = names(A), nb = names(B);
const strip = (text, m) => { let t = text; for (const [f, v] of m) if (v.hash) { const file = path.basename(f); t = t.split(file).join(path.basename(v.base)); } return t.replace(/"?revision"?:"[0-9a-f]{32}"/g, 'revision:"-"'); };
const isText = (f) => /\.(js|css|html|json|webmanifest|txt|svg|map)$/.test(f);
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex');
const read = (d, f, m) => { const b = fs.readFileSync(path.join(d, f)); return isText(f) ? strip(b.toString('utf8'), m) : b; };
// two chunks can share a name but for the hash (content-*.js): they are paired by their size, the larger with the larger
const byBase = (d, m) => { const g = new Map(); for (const [f, v] of m) (g.get(v.base) || g.set(v.base, []).get(v.base)).push(f); const o = new Map(); for (const [base, l] of g) { l.sort((x, y) => fs.statSync(path.join(d, y)).size - fs.statSync(path.join(d, x)).size); l.forEach((f, i) => o.set(i ? `${base} #${i + 1}` : base, f)); } return o; };
const ba = byBase(A, na), bb = byBase(B, nb);
const onlyA = [...ba.keys()].filter((k) => !bb.has(k)), onlyB = [...bb.keys()].filter((k) => !ba.has(k));
let same = 0, renamed = 0; const differ = []; let swNote = null; let swSame = false;
for (const [base, fa] of ba) { const fb = bb.get(base); if (!fb) continue; const ta = read(A, fa, na), tb = read(B, fb, nb); let eq = Buffer.isBuffer(ta) ? ta.equals(tb) : ta === tb;
  // the service worker: its precache list is in the order of the hashed names and its short variable names follow, so it is held by what it lists
  if (!eq && base === 'sw.js') { const list = (t) => [...t.matchAll(/\{url:"([^"]+)",revision:(null|"-")\}/g)].map((m) => m[1] + ' ' + m[2]).sort(); const la = list(ta), lb = list(tb); swNote = `sw.js: the precache list holds ${la.length} and ${lb.length} files, ${la.join('|') === lb.join('|') ? 'the same files once the hashes are out' : 'NOT the same files'}. The text differs in the order of the list and in the short names the minifier gave (${ta.length} and ${tb.length} characters)`; if (la.join('|') === lb.join('|') && ta.length === tb.length) { swSame = true; eq = true; } } if (fa !== fb) renamed++; if (eq) same++; else differ.push([base, fa, fb, Buffer.byteLength(ta), Buffer.byteLength(tb), isText(base) ? [ta, tb] : null]); }
console.log(`${A}: ${na.size} files. ${B}: ${nb.size} files.`);
console.log(`files whose name changed (the hash in it): ${renamed}. Files only in the first: ${onlyA.length}${onlyA.length ? ' ' + onlyA.join(', ') : ''}. Only in the second: ${onlyB.length}${onlyB.length ? ' ' + onlyB.join(', ') : ''}`);
console.log(`the same after the hashes are taken out: ${same}. STILL DIFFERENT: ${differ.length}`);
if (swNote) console.log(`  ${swNote}`);
for (const [base, fa, fb, sa, sb, t] of differ) { console.log(`  ${base}: ${fa} (${sa} bytes) | ${fb} (${sb} bytes)`); if (t) { const [x, y] = t; let i = 0; while (i < x.length && x[i] === y[i]) i++; let j = 0; while (j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++; console.log(`      the first: ${JSON.stringify(x.slice(Math.max(0, i - 60), Math.min(x.length - j + 60, i + 200)))}\n      the second: ${JSON.stringify(y.slice(Math.max(0, i - 60), Math.min(y.length - j + 60, i + 200)))}`); } }
