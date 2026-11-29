// The humanized-language pass, steps 1 and 2 for the Domains session (owner H1 A, H2 A, 2026-11-29; CHECKLIST.md §5).
// Sorts every shown line in Domains, the Energy Blueprint and the seat readings into passes, fails and locked, and
// counts them per field. The checklist's patterns are the net (§5.1); the flags are candidates, not verdicts.
//   node .../domains/scan.mjs [--json out.json]
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ST = path.resolve(HERE, '../../../../Reading/Database/templates/by_axis/json') + '/';
const rd = (f) => JSON.parse(fs.readFileSync(ST + f, 'utf8'));
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || [t]).map((s) => s.trim()).filter(Boolean);
const SYS = /\b(gates?|seats?|the (Twin|Rival|Artisan|Virtuoso|Horizon|Steward|General|Magistrate|Alchemist|Sage)s?|structure|bonds?|guests?|pillars?|branch(es)?|roots?|stems?)\b/i;
// An imperative's subject is the reader ("Take charge of one difficult job this quarter."), the same list as the batch gate.
const IMPERATIVE = /^(Take|Give|Keep|Let|Ask|Say|Tell|Choose|Pick|Name|Write|Set|Put|Hold|Leave|Make|Build|Start|Stop|Finish|Spend|Save|Share|Trust|Rest|Plan|Check|Learn|Teach|Watch|Listen|Wait|Slow|Speak|Bring|Call|Offer|Accept|Treat|Skip|Drop|Add|Find|Show|Lead|Follow|Join|Try|Turn|Open|Close|Count|Mark|Note|Book|Protect|Guard|Match|Answer|Return|Agree|Decide|Commit|Sleep|Eat|Walk|Move|Breathe|Look|Read|Use|Do|Go|Come|Sit|Stand|Stay|Send|Hand|Pay|Notice|Remember|Practise|Practice|Honor|Honour|Aim|Invest|Earn|Guard|Refuse|Welcome|Visit|Celebrate|Thank|Forgive|Name|Mend|Repair|Clear|Schedule|Budget|Teach|Train|Reach|Pause|Let)\b/;
const TESTS = [
  ['colon in a sentence (T3)', (t) => /\w: [a-z]/.test(t)],
  ['sentence of four words or fewer (T2, T3)', (t) => sents(t).some((s) => (s.match(/[A-Za-z’']+/g) || []).length <= 4)],
  ['opener with no subject (T2)', (t) => sents(t).some((s) => /^(Run|Kept|Left|Held|Late|Early|Under|With) \w+,/.test(s))],
  // "It is the hardest move you make" keeps the reader in the sentence: flag only a sentence with no you at all (2026-11-29).
  ['noun subject with "reads as / is the / becomes the" (T1)', (t) => sents(t).some((s) => /\b(reads as|is the|becomes the)\b/.test(s) && !/\b(you|your)\b/i.test(s))],
  // Plain senses pass (2026-11-29): a board or committee seat; a tree's roots in a season reading; a bond or a guest
  // outside the Blueprint, where they mean a relationship and a visitor. On the Blueprint (a decoding page) its
  // labels explain the chart words, so test 5 passes there (the coordinator's decoding-page rule).
  ['system word (T5)', (t, r) => {
    if (r && r.surface === 'Blueprint') return false;
    let x = t.replace(/\b(board|committee|council|window|front|back|driver’s|driver's) seats?\b/gi, '');
    if (r && /^SEASON /.test(r.key)) x = x.replace(/\broots?\b/gi, '');
    x = x.replace(/\b(bonds?|guests?)\b/gi, '');
    return SYS.test(x); }],
  ['reader not the subject of most sentences (T1)', (t) => { const s = sents(t); if (s.length < 2) return false; const r = s.filter((x) => /^(You|Your|What you)\b/.test(x) || /^[^,]{0,50},\s+you\b/.test(x) || /\b(you|your)\b/i.test(x.split(/\s+/).slice(0, 8).join(' ')) || IMPERATIVE.test(x)).length; return r * 2 < s.length; }],
];
const SHORT = 6; // checklist §6: chips, labels and headlines of six words or fewer are judged on tests 2, 5 and 7 only
const rows = []; // { surface, field, key, text, locked }
const push = (surface, field, key, text, locked = false) => { if (typeof text === 'string' && text.trim()) rows.push({ surface, field, key, text, locked }); };
// Domains: the seat beats (domain_climb), the decade lines, the pairing lines, the section templates
for (const f of fs.readdirSync(ST + 'POSITION')) {
  const id = f.replace('.json', ''); const c = rd('POSITION/' + f).candidates;
  for (const [d, t] of Object.entries(c.domain_climb || {})) for (const [k, v] of Object.entries(t)) push('Domains', `seat ${k}`, `POSITION ${id} · domain_climb.${d}.${k}`, v);
  // the seat readings on the element pages (life_chapter is not shown on either site)
  for (const k of ['defline', 'reading', 'teaser', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line']) push('Seat readings', k, `POSITION ${id} · ${k}`, c[k], k === 'defline');
  for (const [d, v] of Object.entries(c.domain_readings || {})) push('Seat readings', 'domain_readings', `POSITION ${id} · domain_readings.${d}`, v);
  push('Seat readings', 'term', `POSITION ${id} · term`, c.term, true);
}
for (const f of fs.readdirSync(ST + 'GOD')) { const id = f.replace('.json', ''); const c = rd('GOD/' + f).candidates;
  const walk = (o, p) => { if (typeof o === 'string') push('Domains', 'decade line', `GOD ${id} · decade_lines.${p}`, o); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, p ? `${p}.${k}` : k); };
  walk(c.decade_lines, ''); }
for (const f of fs.readdirSync(ST + 'TG_PATTERN')) { const id = f.replace('.json', ''); const c = rd('TG_PATTERN/' + f).candidates;
  for (const [d, v] of Object.entries(c.domain_lines || {})) push('Domains', 'pairing line', `TG_PATTERN ${id} · domain_lines.${d}`, v);
  push('Blueprint', 'pairing fused line', `TG_PATTERN ${id} · fused_line`, c.fused_line); }
{ const c = rd('TEMPLATED/tpl_domains.json').candidates;
  const walk = (o, p) => { if (typeof o === 'string') push('Domains', 'section template ' + p.split('.')[0], `TEMPLATED tpl_domains · ${p}`, o, /headline|^label|^chip/.test(p)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (k !== '__ore') walk(v, p ? `${p}.${k}` : k); };
  walk(c, ''); }
// the Energy Blueprint and the By-year lines (tpl_depth); the star units belong to Stars, the old chapter units are not shown
{ const u = rd('TEMPLATED/tpl_depth.json').candidates.units;
  for (const [k, v] of Object.entries(u)) { if (/^STAR /.test(k) || /^POSITION \w+ · chapter\./.test(k)) continue;
    const fam = /^STRUCTURE/.test(k) ? 'structure' : /year_domain/.test(k) ? 'By-year line' : (k.match(/tpl_depth · ([a-z_]+)/) || [, 'other'])[1];
    push('Blueprint', fam, k, v); } }
// classify
for (const r of rows) { if (r.locked) { r.pile = 'locked'; continue; }
  const short = (r.text.match(/[A-Za-z’']+/g) || []).length <= SHORT; const flags = [];
  for (const [name, fn] of TESTS) { if (short && !/T2|T5/.test(name)) continue; if (fn(r.text.replace(/\{(\w+)\}/g, 'Wood'), r)) flags.push(name); }
  r.flags = flags; r.pile = flags.length ? 'fails' : 'passes'; }
const T = {}; for (const r of rows) { const k = `${r.surface} | ${r.field}`; (T[k] ||= { shown: 0, passes: 0, fails: 0, locked: 0 }); T[k].shown++; T[k][r.pile]++; }
const S = {}; for (const r of rows) { (S[r.surface] ||= { shown: 0, passes: 0, fails: 0, locked: 0 }); S[r.surface].shown++; S[r.surface][r.pile]++; }
const F = {}; for (const r of rows) for (const x of r.flags || []) F[x] = (F[x] || 0) + 1;
console.log('By surface:'); for (const [k, v] of Object.entries(S)) console.log(`  ${k.padEnd(14)} shown ${String(v.shown).padStart(5)}  passes ${String(v.passes).padStart(5)}  fails ${String(v.fails).padStart(5)}  locked ${v.locked}`);
console.log('\nBy field:'); for (const [k, v] of Object.entries(T).sort()) console.log(`  ${k.padEnd(52)} ${String(v.shown).padStart(5)} shown  ${String(v.fails).padStart(4)} fail  ${v.locked ? v.locked + ' locked' : ''}`);
console.log('\nBy test:'); for (const [k, v] of Object.entries(F).sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(5)}  ${k}`);
const ji = process.argv.indexOf('--json'); if (ji > 0) fs.writeFileSync(process.argv[ji + 1], JSON.stringify({ surfaces: S, fields: T, tests: F, rows }, null, 1));
