// Phase 1B: where does each src/content export's text live in the station? Read-only. Writes tmp/content_map.json.
import fs from 'node:fs'; import path from 'node:path';
const S = '/home/user/elementum/Elementum_App/src/'; const J = '/home/user/elementum/Reading/Database/templates/by_axis/json/';
const W = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/';
const WORD = /[A-Za-z0-9'’%]+/g; const wc = (s) => (s.match(WORD) || []).length + (/[\u3400-\u9fff]/.test(s) && !(s.match(WORD) || []).length ? 1 : 0); const norm = (s) => s.replace(/\s+/g, ' ').trim();
const live = new Map(); const ore = new Map();
const walk = (v, cb, p = []) => { if (typeof v === 'string') cb(v, p); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, cb, p)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, cb, [...p, k]); };
for (const ax of fs.readdirSync(J)) { const d = path.join(J, ax); if (!fs.statSync(d).isDirectory()) continue; for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) { const doc = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); const { __ore: o2, ...cand } = doc.candidates || {};
  for (const [k, v] of Object.entries(cand)) walk(v, (s, p) => { const n = norm(s); if (!live.has(n)) live.set(n, ax === 'TEMPLATED' ? `${f.replace('.json', '')}.${k === 'units' ? 'units' : k}` : `${ax}.${k}`); });
  for (const o of [doc.__ore, o2, doc.retired_gloss]) if (o) walk(o, (s) => { const n = norm(s); if (!ore.has(n)) ore.set(n, `${ax}/${f}`); }); } }
const files = [...fs.readdirSync(S + 'content').filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => 'content/' + f), 'content/reading/facesContent.js', 'content/reading/readingContent.js', 'content/reading/surfaceContent.js', 'components/journey/journeyData.js'];
const out = {}; const loose = {};
for (const f of files) { const m = await import(S + f); for (const [name, v] of Object.entries(m)) { if (typeof v === 'function' || v == null) continue; const r = { units: 0, labels: 0, in_station: 0, in_ore: 0, nowhere: 0, homes: {}, ore_homes: {}, nowhere_sample: [] };
  walk(v, (s) => { const n = norm(s); const k = wc(n); if (k < 1) return; if (k >= 4) r.units++; else r.labels++; if (k < 4) { if (live.has(n)) { r.homes[live.get(n)] = (r.homes[live.get(n)] || 0) + 1; } return; } if (live.has(n)) { r.in_station++; r.homes[live.get(n)] = (r.homes[live.get(n)] || 0) + 1; } else if (ore.has(n)) { r.in_ore++; ((loose[`${f} · ${name}`] ||= { ore: [], none: [] }).ore.length < 400) && loose[`${f} · ${name}`].ore.push(n); const h = ore.get(n).split('/')[0]; r.ore_homes[h] = (r.ore_homes[h] || 0) + 1; } else { r.nowhere++; ((loose[`${f} · ${name}`] ||= { ore: [], none: [] }).none.length < 400) && loose[`${f} · ${name}`].none.push(n); if (r.nowhere_sample.length < 2) r.nowhere_sample.push(n.slice(0, 70)); } });
  if (r.units + r.labels) { r.homes = Object.fromEntries(Object.entries(r.homes).sort((a, b) => b[1] - a[1]).slice(0, 6)); out[`${f} · ${name}`] = r; } } }
fs.writeFileSync(W + 'tmp/content_map.json', JSON.stringify(out)); fs.writeFileSync(W + 'tmp/loose_strings.json', JSON.stringify(loose));
console.log('station live strings', live.size, 'ore strings', ore.size);
for (const [k, r] of Object.entries(out)) console.log(k.padEnd(62), 'u', String(r.units).padStart(5), 'st', String(r.in_station).padStart(5), 'ore', String(r.in_ore).padStart(4), 'none', String(r.nowhere).padStart(4), '|', Object.keys(r.homes).slice(0, 3).join(', '));
