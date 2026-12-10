// 3-way check of a JSON file: base (main), G4, G5, head. Leaves by path (arrays of objects with id are keyed by id, other arrays are leaves).
import { execSync } from 'node:child_process';
const [file] = process.argv.slice(2);
const get = (c) => { try { return JSON.parse(execSync(`git -C /home/user/elementum show ${c}:${file}`, { maxBuffer: 1 << 30 }).toString()); } catch { return undefined; } };
const [B, A, C, H] = ['008f0eaa', 'a93590a3', '9cd19836', 'b3de6e95'].map(get);
const flat = (o, p, out) => {
  if (Array.isArray(o)) { if (o.length && o.every((x) => x && typeof x === 'object' && typeof x.id === 'string')) { for (const x of o) flat(x, `${p}[id=${x.id}]`, out); } else out.set(p, JSON.stringify(o)); }
  else if (o && typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) out.set(p, '{}'); for (const k of ks) flat(o[k], `${p}.${k}`, out); }
  else out.set(p, JSON.stringify(o)); return out; };
const [b, a, c, h] = [B, A, C, H].map((x) => flat(x, '', new Map()));
const keys = new Set([...b.keys(), ...a.keys(), ...c.keys(), ...h.keys()]);
const n = { same: 0, g4: 0, g5: 0, both_same: 0, both_diff: 0, bad: 0 }; const bad = []; const bothd = [];
for (const k of keys) {
  const [vb, va, vc, vh] = [b.get(k), a.get(k), c.get(k), h.get(k)];
  const dA = va !== vb, dC = vc !== vb;
  let want;
  if (!dA && !dC) { want = vb; if (vh === want) { n.same++; continue; } }
  else if (dA && !dC) { want = va; if (vh === want) { n.g4++; continue; } }
  else if (!dA && dC) { want = vc; if (vh === want) { n.g5++; continue; } }
  else if (va === vc) { want = va; if (vh === want) { n.both_same++; continue; } }
  else { n.both_diff++; bothd.push({ k, vb, va, vc, vh }); continue; }
  n.bad++; bad.push({ k, vb, va, vc, vh });
}
console.log(file, JSON.stringify(n));
for (const x of bothd) console.log('BOTH CHANGED DIFFERENTLY', JSON.stringify(x).slice(0, 1500));
for (const x of bad) console.log('HEAD NOT AS WANTED', JSON.stringify(x).slice(0, 1500));
