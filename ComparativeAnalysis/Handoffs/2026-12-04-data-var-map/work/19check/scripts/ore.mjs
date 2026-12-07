import fs from 'fs'; import path from 'path';
const W = process.argv[2]; const J = W + '/Reading/Database/templates/by_axis/json';
const C = JSON.parse(fs.readFileSync(W + '/Elementum_App/src/content/reading-content.json', 'utf8'));
const vals = new Map(); for (const [id, mem] of Object.entries(C.variables)) for (const [m, fs_] of Object.entries(mem)) for (const [f, al] of Object.entries(fs_)) for (const [a, w] of Object.entries(al)) vals.set(w, `${id} > ${m} > ${f} > ${a}`);
const strs = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') for (const v of Object.values(o)) strs(v, out); return out; };
const ore = [], prov = [], drafts = [], cand = new Set();
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.template.json')) { const t = JSON.parse(fs.readFileSync(p, 'utf8')); for (const s of t.slots || []) if (s.state !== 'pointer' && typeof s.value === 'string' && s.value.trim()) drafts.push([p, s.value]); } else if (e.name.endsWith('.json')) { let j; try { j = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; }
  const rel = path.relative(J, p);
  for (const s of strs(j.__ore)) ore.push([rel, s]); for (const s of strs(j.candidates && j.candidates.__ore)) ore.push([rel, s]);
  for (const s of strs(j.provenance)) prov.push([rel, s]); for (const s of strs(j.$provenance)) prov.push([rel, s]);
  const c = { ...(j.candidates || {}) }; delete c.__ore; for (const s of strs(c)) cand.add(s);
} } }; walk(J);
const hit = (list, label) => { const h = list.filter(([, s]) => s.length > 12 && vals.has(s)); const real = h.filter(([, s]) => !cand.has(s)); console.log(label, 'strings', list.length, 'found in file', h.length, 'of which not also current words in some candidates', real.length); for (const [f, s] of real.slice(0, 5)) console.log('   ', f, JSON.stringify(s.slice(0, 70)), '->', vals.get(s)); return h; };
const ho = hit(ore, '__ore'); for (const [f,s] of ho.slice(0,3)) console.log('   (dup also live)', f, JSON.stringify(s.slice(0,60)), '->', vals.get(s));
hit(prov, 'provenance'); hit(drafts, 'template drafts');
// keys
const txt = fs.readFileSync(W + '/Elementum_App/src/content/reading-content.json', 'utf8'); for (const k of ['__ore', '__to_write', 'provenance', 'retired_', 'unreachable']) console.log(k, (txt.match(new RegExp(k, 'g')) || []).length);
