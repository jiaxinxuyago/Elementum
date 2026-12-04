process.env.TZ = 'UTC';
const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart } = await import(R + 'engine/calculator.js');
const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js');
const { dayMetrics } = await import(R + 'engine/dayMetrics.js');
const { compatMetrics } = await import(R + 'engine/compatMetrics.js');
const { almanacContext } = await import(R + 'engine/almanac/index.js');
const NC = Number(process.argv[2] || 3000), ND = Number(process.argv[3] || 24), NP = Number(process.argv[4] || 30000);
let seed = Number(process.argv[5] || 12345); const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10);
const charts = []; const start = Date.UTC(1940, 0, 1); const span = Date.UTC(2010, 11, 31) - start;
while (charts.length < NC) { const d = new Date(start + Math.floor(rnd() * span)); try { charts.push({ chart: calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }), bd: iso(d) }); } catch {} }
const D = {}; const hit = (m, k) => { ((D[m] ||= {})[k] = (D[m][k] || 0) + 1); };
let ally = 0, half = 0, nonint = 0; const bands = {};
for (const { chart, bd } of charts) {
  const ec = buildEnergyChart(chart); bands[ec.band] = (bands[ec.band] || 0) + 1;
  if (ec.energies.some((e) => e.roles.includes('ally'))) ally++;
  const ctx = almanacContext(chart, { birthDate: bd }); if (Object.values(ctx.sign).some((s) => s === 0.5)) half++;
  for (let k = 0; k < ND; k++) { const date = new Date(Date.UTC(2025, 0, 1) + Math.floor(rnd() * 3 * 365) * 86400000); const dm = dayMetrics(chart, { date, birthDate: bd }); for (const b of dm.bars) hit('DAY ' + b.label, b.level); }
}
let n = 0, trustNone = 0, trustNone3 = 0;
for (let i = 0; i < NP; i++) { const a = charts[Math.floor(rnd() * NC)].chart, b = charts[Math.floor(rnd() * NC)].chart; if (a === b) continue; n++; const cm = compatMetrics(a, b); for (const x of cm.bars) hit('PAIR ' + x.label, x.level); hit('RING', cm.number); }
console.log('charts', NC, 'days', NC * ND, 'pairs', n, 'bands', bands, 'ally charts', ally, 'sign 0.5 charts', half);
for (const [m, d] of Object.entries(D)) { const tot = Object.values(d).reduce((a, b) => a + b, 0); const keys = Object.keys(d).sort((x, y) => x - y); if (m === 'RING') console.log(m, keys[0], keys[keys.length - 1], keys.length); else console.log(m.padEnd(28), keys.map((k) => `${(d[k] * 100 / tot).toFixed(1)}`).join('  ')); }
