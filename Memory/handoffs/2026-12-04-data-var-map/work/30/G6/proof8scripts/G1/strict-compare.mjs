// strict-compare.mjs <A> <B> [<control>] : the words of two walks, read strictly (the L0 check's M1: the tool's own
// compare can set a real difference aside as noise). Every screen that differs between A and B, or is in one only, is
// named here with what the control holds. Nothing is forgiven: a screen is "the walk's own" only when B's words are
// byte for byte the control's words. No browser. Reads <dir>/screens.json and meta.json.
import fs from 'node:fs'; import path from 'node:path';
const [a, b, c] = process.argv.slice(2);
const load = (d) => JSON.parse(fs.readFileSync(path.join(d, 'screens.json'), 'utf8'));
const meta = (d) => { try { return JSON.parse(fs.readFileSync(path.join(d, 'meta.json'), 'utf8')); } catch { return {}; } };
const A = load(a), B = load(b), C = c ? load(c) : null; const ma = meta(a), mb = meta(b);
const tiers = new Set((ma.tiers || []).filter((t) => (mb.tiers || []).includes(t)));
const inScope = (k) => tiers.has(k.split('|')[1]);
const w = (S, k) => { const r = S[k]; if (!r) return null; const f = r.same_as ? S[r.same_as] : r; return f ? `${f.text}\u0000${f.labels}` : null; };
const ka = Object.keys(A).filter(inScope), kb = Object.keys(B).filter(inScope);
const both = ka.filter((k) => k in B); const onlyA = ka.filter((k) => !(k in B)); const onlyB = kb.filter((k) => !(k in A));
const diff = both.filter((k) => w(A, k) !== w(B, k));
const cut = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return [JSON.stringify(x.slice(Math.max(0, i - 50), i + 70)), JSON.stringify(y.slice(Math.max(0, i - 50), i + 70))]; };
console.log(`A ${a}: ${ka.length} screens of the tiers ${[...tiers].join(', ')} (tool ${String(ma.tool_sha1).slice(0, 8)}, dist ${String(ma.dist).split('/').slice(-2).join('/')})`);
console.log(`B ${b}: ${kb.length} screens (tool ${String(mb.tool_sha1).slice(0, 8)}, dist ${String(mb.dist).split('/').slice(-2).join('/')})`);
console.log(`text: ${both.length} screens in both, ${both.length - diff.length} the same byte for byte, ${diff.length} differ. ${onlyA.length} only in A, ${onlyB.length} only in B.`);
if (C) { const kc = Object.keys(C).filter(inScope); const cd = ka.filter((k) => k in C && w(A, k) !== w(C, k)); console.log(`control ${c}: ${kc.length} screens, ${cd.length} differ from A in words (main against main)`); }
let own = 0; let open = 0;
for (const k of diff) {
  const sameAsControl = C && k in C && w(B, k) === w(C, k); const controlDiffers = C && k in C && w(A, k) !== w(C, k);
  if (sameAsControl) own++; else open++;
  const [x, y] = cut(w(A, k), w(B, k));
  console.log(`  ${sameAsControl ? 'B equals the control (the walk\'s own)' : controlDiffers ? 'B equals neither A nor the control, and the control differs from A here too' : C ? 'B differs, the control equals A' : 'B differs'}: ${k}`);
  console.log(`      A ${x}`); console.log(`      B ${y}`);
  if (C && k in C && !sameAsControl && controlDiffers) console.log(`      C ${cut(w(A, k), w(C, k))[1]}`);
  { // how much differs: the lines of A that B lacks and the lines of B that A lacks
    const la = w(A, k).split('\n'), lb = w(B, k).split('\n'); const sa = new Set(la), sb = new Set(lb);
    const da = la.filter((l) => !sb.has(l)), db = lb.filter((l) => !sa.has(l));
    console.log(`      ${la.length} and ${lb.length} lines. Lines of A not in B: ${da.length}${da.length <= 2 ? ' ' + JSON.stringify(da) : ''}. Lines of B not in A: ${db.length}${db.length <= 2 ? ' ' + JSON.stringify(db) : ''}.`);
  }
}
for (const k of onlyA) console.log(`  only in A${C ? (k in C ? ' (the control holds it)' : ' (the control lacks it too)') : ''}: ${k}`);
for (const k of onlyB) console.log(`  only in B${C ? (k in C ? ' (the control holds it)' : ' (the control lacks it)') : ''}: ${k}`);
const routes = (S, ks) => { const r = {}; for (const k of ks) r[k.split('|')[2]] = (r[k.split('|')[2]] || 0) + 1; return r; };
const ra = routes(A, ka), rb = routes(B, kb); const all = [...new Set([...(ma.routes || []), ...Object.keys(ra), ...Object.keys(rb)])];
console.log(`routes with no screen: A ${all.filter((r) => !ra[r]).join(', ') || 'none'}. B ${all.filter((r) => !rb[r]).join(', ') || 'none'}.`);
console.log(`routes at the cap of 120 screens in a tier: ${all.filter((r) => [...tiers].some((t) => ka.filter((k) => k.startsWith(`c08|${t}|${r}|`)).length >= 120)).join(', ') || 'none'}`);
console.log(`Read strictly: ${diff.length} screens differ (${own} of them hold exactly the control's words, ${open} do not), ${onlyA.length + onlyB.length} are in one walk only.`);
