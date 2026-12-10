// checker: run the measure engines on real charts and count what they return
const S = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart, getEnergyBand } = await import(S + 'engine/calculator.js');
const { dayMetrics } = await import(S + 'engine/dayMetrics.js');
const { compatMetrics, ringNumber } = await import(S + 'engine/compatMetrics.js');
const fm = await import(S + 'engine/functionMetrics.js');
const mk = (y, m, d, h) => calculateBaziChart({ year: y, month: m, day: d, hour: h, hourUnknown: false, gender: 'male', longitude: null });
const a = mk(1995, 4, 29, 18), b = mk(1996, 12, 14, 9);
const dm = dayMetrics(a, { date: '2026-12-04' }); console.log('day bars', dm.bars.length, dm.bars.map((x) => `${x.key}:${x.kind}:${x.level}`).join(' '), 'stage', dm.stage);
const cm = compatMetrics(a, b); console.log('pair bars', cm.bars.length, cm.bars.map((x) => `${x.key}:${x.kind}:${x.level}`).join(' '), 'ring', cm.number);
console.log('function metrics exports', Object.keys(fm).join(','));
// day and pair level ranges over many charts and days
const lv = {}; const ring = new Set(); let n = 0;
for (let y = 1960; y <= 2005; y += 3) for (let m = 1; m <= 12; m += 2) { const c = mk(y, m, 7 + (y % 13), (y * m) % 24); for (const dt of ['2026-12-04', '2026-06-15', '2027-02-11']) { const r = dayMetrics(c, { date: dt }); for (const x of r.bars) (lv['day.' + x.key] ||= new Set()).add(x.level); }
  const o = mk(1950 + ((y * 7 + m) % 55), 1 + ((m * 5) % 12), 3 + (y % 20), (m * 3) % 24); const r2 = compatMetrics(c, o); for (const x of r2.bars) (lv['pair.' + x.key] ||= new Set()).add(x.level); ring.add(r2.number); n++; }
console.log('charts', n); for (const [k, v] of Object.entries(lv)) console.log(k, [...v].sort().join(''));
console.log('ring values seen', ring.size, Math.min(...ring), Math.max(...ring), 'possible 50..90 step 2 =', (90 - 50) / 2 + 1);
try { const f = fm.functionMetrics ? fm.functionMetrics(a) : null; if (f) console.log('fn metrics', JSON.stringify(f).slice(0, 600)); } catch (e) { console.log('fn err', String(e).slice(0, 150)); }
