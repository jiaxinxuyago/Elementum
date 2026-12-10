import fs from 'node:fs';
const [,, A, B] = process.argv;
const a = JSON.parse(fs.readFileSync(A, 'utf8')), b = JSON.parse(fs.readFileSync(B, 'utf8'));
console.log('format', a.format, b.format, 'counts', JSON.stringify(a.counts), JSON.stringify(b.counts));
const units = (vars, depth) => { const out = []; const rec = (o, path) => { if (typeof o === 'string') out.push([path, o]); else for (const [k, v] of Object.entries(o)) rec(v, [...path, k]); }; for (const [id, v] of Object.entries(vars)) rec(v, [id]); return out; };
const ua = units(a.variables), ub = units(b.variables);
console.log('units', ua.length, ub.length);
// per variable multiset of words
const bag = (u) => { const m = new Map(); for (const [p, w] of u) { const k = p[0] + '\u0000' + w; m.set(k, (m.get(k) || 0) + 1); } return m; };
const ba = bag(ua), bb = bag(ub); let diff = 0;
for (const [k, n] of ba) if (bb.get(k) !== n) { diff++; if (diff < 5) console.log('diff', k.slice(0, 120), n, bb.get(k)); }
for (const [k, n] of bb) if (!ba.has(k)) { diff++; if (diff < 8) console.log('new', k.slice(0, 120)); }
console.log('word-bag differences', diff);
// depth check: every leaf in b at depth 5 (id, sign, member, form, alt)
const depths = new Map(); for (const [p] of ub) depths.set(p.length, (depths.get(p.length) || 0) + 1); console.log('depths', [...depths]);
// members '-' and slot-name-like forms
let dashMember = 0, longForm = 0; const signs = new Set(); const dashM = [];
for (const [p] of ub) { if (p[2] === '-') { dashMember++; dashM.push(p.join(' > ')); } if (p[3].includes(' · ')) longForm++; if (p[1] !== '-') signs.add(p[1]); }
console.log({ dashMember, longForm, signs: [...signs] });
console.log(dashM.slice(0, 15));
