// Humanized-language pass, steps 1–2 for Your Almanac: sort every shown unit into pass / fail / locked by the
// checklist's net (§5.1) plus a "who acts" check (test 1), and count per field. A net, not a verdict.
//   node sort.mjs            → sort.json + a table on stdout
import fs from 'fs';
const S = JSON.parse(fs.readFileSync(new URL('../../../../Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json', import.meta.url), 'utf8')).candidates.units;
const field = (k) => {
  if (k.startsWith('ENERGY')) return 'energy.' + k.split(' · ')[1].split('.')[0];
  if (k.startsWith('STAR')) return 'star';
  if (k.startsWith('GOD')) return 'favours';
  if (k.startsWith('PUSH')) return 'push';
  const s = k.split(' · ')[1];
  if (s.startsWith('head.energy')) return 'head.energy';
  if (s.startsWith('head.')) return 'head.land';
  if (s.startsWith('favours_land')) return 'favours';
  for (const f of ['ground', 'echo', 'mark', 'pillar']) if (s.startsWith(f)) return f;
  if (s.startsWith('land.day')) return 'land.day';
  if (s.startsWith('land.month')) return 'land.month';
  if (s.startsWith('land.year')) return 'land.year';
  if (s === 'land.void') return 'void'; if (s === 'land.quiet') return 'quiet';
  return 'other';
};
const SHORT = new Set(['head.energy', 'head.land', 'favours', 'push']); // §6: judged on tests 2, 5, 7 only
const SYS = /\b(gates?|seats?|bonds?|pillars?|branch(es)?|stems?|roots?|guests?|structure|Void|sixty-day count|solar month)\b/i;
const out = {}; const rows = [];
for (const [k, t] of Object.entries(S)) {
  const f = field(k); const why = [];
  const txt = t.replace(/\{\w+\}/g, 'Fire');
  if (/\w: [a-z]/.test(txt)) why.push('colon');
  if (SYS.test(txt)) why.push('system word: ' + txt.match(SYS)[0]);
  if (!SHORT.has(f)) {
    const sents = txt.split(/(?<=[.!?])\s+/).filter(Boolean);
    if (sents.some((s) => s.split(/\s+/).length <= 4)) why.push('sentence of four words or fewer');
    if (/^(Run|Kept|Left|Held|Late|Early|Under|With) \w+,/.test(txt)) why.push('opener with no subject');
    if (/\b(reads as|is the|becomes the)\b/.test(txt)) why.push('noun "is the / reads as"');
    const youSubj = sents.filter((s) => /(^|, |\b(while|as|though|and|until|when) )(you|your own)\b/i.test(s) || /^You\b/.test(s)).length;
    if (youSubj * 2 < sents.length) why.push(`who acts: "you" leads ${youSubj} of ${sents.length} sentences`);
  }
  (out[f] ||= { shown: 0, pass: 0, fail: 0, locked: 0, fails: [] }).shown++;
  if (why.length) { out[f].fail++; out[f].fails.push({ key: k, text: t, why }); } else out[f].pass++;
}
fs.writeFileSync(new URL('./sort.json', import.meta.url), JSON.stringify(out, null, 1));
let T = [0, 0, 0];
for (const [f, v] of Object.entries(out).sort()) { console.log(`${f.padEnd(14)} shown ${String(v.shown).padStart(3)}  pass ${String(v.pass).padStart(3)}  fail ${String(v.fail).padStart(3)}`); T[0] += v.shown; T[1] += v.pass; T[2] += v.fail; }
console.log(`TOTAL          shown ${T[0]}  pass ${T[1]}  fail ${T[2]}  locked 0`);
