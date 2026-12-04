// Builds the string index of the built content in src/content (every exported string, with its export path).
import fs from 'node:fs'; import path from 'node:path';
const A = '/home/user/elementum/Elementum_App/src/content'; const out = process.argv[2];
const files = []; const rec = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) rec(p); else if (/\.js$/.test(f.name)) files.push(p); } }; rec(A);
const rows = []; const fail = [];
for (const f of files) {
  let m; try { m = await import(f); } catch (e) { fail.push(`${path.relative(A, f)}: ${String(e).slice(0, 100)}`); continue; }
  const rel = 'src/content/' + path.relative(A, f); const seen = new Set();
  const walk = (v, kp, d) => { if (v == null || d > 14) return; if (typeof v === 'string') { if (v.trim().length > 1) rows.push([rel, kp, v]); return; } if (typeof v !== 'object') return; if (seen.has(v)) return; seen.add(v); if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${kp}[${i}]`, d + 1)); return; } for (const k of Object.keys(v)) walk(v[k], kp ? `${kp}.${k}` : k, d + 1); };
  for (const [k, v] of Object.entries(m)) walk(v, k, 0);
}
fs.writeFileSync(out, JSON.stringify(rows));
console.log('content files', files.length, 'strings', rows.length, 'import failures', fail.length, fail.slice(0, 5).join(' | '));
