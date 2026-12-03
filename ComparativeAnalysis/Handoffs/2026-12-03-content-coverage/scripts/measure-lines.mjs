// CB · what words a reader meets under each day measure and each compatibility measure today. Read-only.
const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { dayMetrics } = await import(A + 'src/engine/dayMetrics.js');
const { compatMetrics } = await import(A + 'src/engine/compatMetrics.js');
const { resolveAlmanac } = await import(A + 'src/components/dashboard/almanac/almanacResolve.js');
let seed = 20261203; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10);
const charts = []; const start = Date.UTC(1940, 0, 1); const span = Date.UTC(2010, 11, 31) - start;
while (charts.length < 400) { const d = new Date(start + Math.floor(rnd() * span)); let c; try { c = calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: 'female' }); } catch { continue; } charts.push({ c, bd: iso(d) }); }
const BORROW = { stamina: 'Health', closeness: 'Love', mind: 'Mind' };
const pastFirst = (t) => { const s = String(t || '').match(/[^.!?]+[.!?]+/g) || []; return s.length > 1 ? s.slice(1).join(' ').trim() : ''; };
const day = {}; const dayFacts = new Set(); let nd = 0; const mdoms = { n: 0, lvl2: 0, line: 0, fav: 0, none: 0 }; const ddoms = { n: 0, lvl2: 0, line: 0, fav: 0, none: 0 };
for (const { c, bd } of charts) for (let k = 0; k < 5; k++) {
  const date = iso(new Date(Date.UTC(2025, 0, 1) + Math.floor(rnd() * 3 * 365) * 86400000));
  const dx = dayMetrics(c, { date, birthDate: bd }); const m = resolveAlmanac(c, { kind: 'day', date, hourUnknown: false, birthDate: bd }); nd++;
  for (const b of dx.bars) {
    b.facts.forEach((f) => dayFacts.add(f.replace(/\(.*?\)/g, '()')));
    let kind = 'nothing';
    if (b.key === 'drive') kind = pastFirst(m.line?.text) ? 'borrowed: the day line past its first sentence' : 'nothing';
    else if (BORROW[b.key]) { const r = m.domains.find((x) => x.domain === BORROW[b.key]); kind = r?.line?.text ? 'borrowed: a part of life line' : r?.fav && !r.fav.draft ? 'borrowed: a lean over pair' : 'nothing'; }
    ((day[b.label] ||= {})[kind] = (day[b.label][kind] || 0) + 1);
  }
  for (const r of m.domains) { ddoms.n++; if (r.lvl >= 2) ddoms.lvl2++; if (r.line?.text) ddoms.line++; else if (r.fav && !r.fav.draft) ddoms.fav++; else if (r.lvl >= 2) ddoms.none++; }
  if (k < 2) { const mo = resolveAlmanac(c, { kind: 'month', date, hourUnknown: false, birthDate: bd }); for (const r of mo.domains) { mdoms.n++; if (r.lvl >= 2) mdoms.lvl2++; if (r.line?.text) mdoms.line++; else if (r.fav && !r.fav.draft) mdoms.fav++; else if (r.lvl >= 2) mdoms.none++; } }
}
console.log('DAY measures, days read', nd);
for (const [k, v] of Object.entries(day)) console.log('  ', k, Object.entries(v).map(([a, n]) => `${a}: ${(n * 100 / nd).toFixed(1)}%`).join(' | '));
console.log('  distinct fact sentences built in code (day):', dayFacts.size);
console.log('DAY parts of life', JSON.stringify(ddoms)); console.log('MONTH parts of life', JSON.stringify(mdoms));
const SYSTEM = /branch|stem|element|polarit|seats?\b|peach|sign\b/i;
const pair = {}; const pf = new Set(); const af = new Set(); let np = 0;
for (let i = 0; i < 1800; i++) { const a = charts[Math.floor(rnd() * 400)].c; const b = charts[Math.floor(rnd() * 400)].c; if (a === b) continue; np++;
  for (const x of compatMetrics(a, b).bars) { x.facts.forEach((f) => af.add(f.replace(/\(.*?\)/g, '()').replace(/\d+/g, 'N'))); const p = x.facts.find((f) => !SYSTEM.test(f)); if (p) pf.add(p.replace(/\d+/g, 'N')); ((pair[x.label] ||= { line: 0 }).line += p ? 1 : 0); } }
console.log('PAIR measures, pairs read', np);
for (const [k, v] of Object.entries(pair)) console.log('  ', k, `a plain fact shows: ${(v.line * 100 / np).toFixed(1)}%`);
console.log('  distinct fact sentences built in code (pair):', af.size, '| shown on the page as the line:', pf.size); console.log([...pf].join(' || '));
