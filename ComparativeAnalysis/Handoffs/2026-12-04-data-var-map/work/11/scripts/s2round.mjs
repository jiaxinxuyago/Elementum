process.env.TZ = 'UTC'; const R = '/home/user/elementum/Elementum_App/src/';
const { calculateBaziChart } = await import(R + 'engine/calculator.js'); const { buildEnergyChart } = await import(R + 'engine/buildEnergyChart.js'); const { shares } = await import('./s2new.mjs');
const ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water']; const SEATS = ['year', 'month', 'day', 'hour'];
// every outcome the sentence allows: round down, hand the points left to the largest remainders, any order on a tie
function allowed(v) { const fl = ORDER.map((e) => Math.floor(v[e] + 1e-9)); let left = 100 - fl.reduce((a, b) => a + b, 0); const rem = ORDER.map((e, i) => Math.round((v[e] - fl[i]) * 1e6));
  if (left < 0 || left > 5) return { sure: null, bad: true }; const sorted = [...rem].sort((a, b) => b - a); const cut = sorted[left - 1] ?? Infinity; const must = ORDER.map((_, i) => rem[i] > cut || left === 0 ? (left === 0 ? 0 : 1) : 0); const may = ORDER.map((_, i) => (left > 0 && rem[i] === cut ? 1 : 0));
  return { fl, must, may, left, tie: may.reduce((a, b) => a + b, 0) > left - must.reduce((a, b) => a + b, 0) }; }
const fits = (a, w) => { if (a.bad) return false; let used = 0; for (let i = 0; i < 5; i++) { const d = w[ORDER[i]] - a.fl[i]; if (d < 0 || d > 1) return false; if (d === 1 && !a.must[i] && !a.may[i]) return false; if (d === 0 && a.must[i]) return false; used += d; } return used === a.left; };
let seed = 4242; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const N = 100000; let n = 0; const m = { literalOut: 0, literalTie: 0, scaledOut: 0, scaledTie: 0, sum999: 0, sum1001: 0, sum100: 0 }; const res = []; const egL = [];
while (n < N) { const d = new Date(Date.UTC(1900, 0, 1) + Math.floor(rnd() * 127 * 365.25) * 86400000); const hu = rnd() < 0.08; let c; try { c = calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), hourUnknown: hu, gender: 'male', location: 'Beijing' }); } catch { continue; } n++;
  const et = Object.fromEntries(ORDER.map((e) => [e, Math.round(c.elements[e].score * 1000) / 10])); const ew = Object.fromEntries(buildEnergyChart(c).energies.map((e) => [e.el[0].toUpperCase() + e.el.slice(1), e.presence]));
  const sum = Math.round(ORDER.reduce((s, e) => s + et[e], 0) * 10) / 10; m[sum === 100 ? 'sum100' : sum < 100 ? 'sum999' : 'sum1001']++;
  const lit = allowed(et); if (!fits(lit, ew)) { m.literalOut++; if (egL.length < 3) egL.push(`${JSON.stringify(et)} sum ${sum} engine ${JSON.stringify(ew)}`); } else if (lit.tie) m.literalTie++;
  const sc = allowed(Object.fromEntries(ORDER.map((e) => [e, et[e] / sum * 100]))); if (!fits(sc, ew)) m.scaledOut++; else if (sc.tie) m.scaledTie++;
  const PP = hu ? { ...c.pillars, hour: { stem: null, branch: null } } : c.pillars; const f = shares(PP, 'first'); if (ORDER.some((e) => Math.abs(f.tenth[e] - et[e]) > 1e-6) && res.length < 8) res.push(`${SEATS.map((k) => (PP[k].stem || '-') + (PP[k].branch || '-')).join(' ')} mine ${JSON.stringify(f.tenth)} engine ${JSON.stringify(et)}`); }
console.log('charts', n, JSON.stringify(m)); egL.forEach((x) => console.log('  literal miss:', x)); res.forEach((x) => console.log('  residual:', x));
