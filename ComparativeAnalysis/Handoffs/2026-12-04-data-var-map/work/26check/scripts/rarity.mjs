process.env.TZ = 'UTC';
const A = process.argv[2] + '/Elementum_App/src/';
const { calculateBaziChart } = await import(A + 'engine/calculator.js'); const ALM = await import(A + 'engine/almanac/index.js');
let seed = 20261209; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const iso = (d) => d.toISOString().slice(0, 10); const seen = {}; let n = 0;
for (let c = 0; c < 400; c++) { const d = new Date(Date.UTC(1940, 0, 1) + Math.floor(rnd() * 25900) * 86400000); if (iso(d) === '1995-04-29') continue;
  let chart; try { chart = calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }); } catch { continue; }
  for (const hu of [false, true]) { const ctx = ALM.almanacContext(chart, { hourUnknown: hu, birthDate: iso(d) });
    for (let y = 2020; y < 2044; y++) { const r = ALM.readPeriod(ctx, ALM.periodOf('year', new Date(Date.UTC(y, 5, 15, 4)))); n++; const k = `year|${r.lead.kind}|${r.rarity}`; seen[k] = (seen[k] || 0) + 1; }
    for (let m = 0; m < 60; m++) { const r = ALM.readPeriod(ctx, ALM.periodOf('month', new Date(Date.UTC(2024, m, 15, 4)))); n++; const k = `month|${r.lead.kind}|${r.rarity}`; seen[k] = (seen[k] || 0) + 1; } } }
console.log('readings', n); for (const k of Object.keys(seen).sort()) console.log(k, seen[k]);
