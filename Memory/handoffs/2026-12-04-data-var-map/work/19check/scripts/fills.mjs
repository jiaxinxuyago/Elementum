const A = process.argv[2] + '/Elementum_App';
const { calculateBaziChart } = await import(A + '/src/engine/calculator.js');
const { resolvePositions } = await import(A + '/src/components/reading/positionsResolve.js');
const { resolveEnergyChapters } = await import(A + '/src/components/reading/chaptersResolve.js');
const { resolveStars, resolveBlueprint } = await import(A + '/src/components/reading/depthResolve.js');
const { resolveAlmanac } = await import(A + '/src/components/dashboard/almanac/almanacResolve.js');
const { resolveYear } = await import(A + '/src/components/dashboard/almanac/yearResolve.js');
const L = await import(A + '/src/content/readingContentLoader.js');
const mods = [['year', 'YEAR_UNITS'], ['depthChaptersEnergy', 'ENERGY_CHAPTER_UNITS'], ['almanac', 'ALMANAC_UNITS'], ['depth', 'DEPTH_UNITS'], ['depthStars', 'STAR_UNITS']];
const RAW = {}; for (const [f, n] of mods) for (const [k, v] of Object.entries((await import(A + '/src/content/' + f + '.js'))[n])) (RAW[k] ||= []).push(v);
const words = new Map(); const C = L.readingContent;
for (const id of C.variables()) for (const [m, fs] of Object.entries(C.units(id))) for (const [f, al] of Object.entries(fs)) for (const [a, w] of Object.entries(al)) words.set(w, [id, m, f, a]);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const results = []; const seen = new Set();
const check = (src, key, text) => {
  if (seen.has(key) || !RAW[key]) return; const raws = RAW[key].filter((r) => typeof r === 'string' && /\{[^{}]+\}/.test(r)); if (!raws.length) return; seen.add(key);
  let best = null; for (const raw of raws) { const r = one(src, key, text, raw); if (!best || r.ok) best = r; } results.push(best); };
const one = (src, key, text, raw) => {
  const names = []; let re = ''; let last = 0;
  for (const m of raw.matchAll(/\{([^{}]+)\}/g)) { re += esc(raw.slice(last, m.index)); const i = names.indexOf(m[1]); if (i >= 0) re += `\\${i + 1}`; else { names.push(m[1]); re += '([\\s\\S]*?)'; } last = m.index + m[0].length; }
  re += esc(raw.slice(last));
  const mm = new RegExp('^' + re + '$').exec(text);
  const addr = words.get(raw);
  const values = mm ? Object.fromEntries(names.map((n, i) => [n, mm[i + 1]])) : null;
  const viaLoader = addr && values ? C.unit(addr[0], addr[1], addr[2], addr[3], values) : null;
  return { src, key, addr: addr ? addr.join(' > ') : 'NOT IN FILE', values, ok: !!(addr && viaLoader === text) };
};
const walk = (o, src, depth = 0) => { if (!o || typeof o !== 'object' || depth > 8) return; if (typeof o.key === 'string' && typeof o.text === 'string' && o.draft !== true) check(src, o.key, o.text); for (const v of Object.values(o)) walk(v, src, depth + 1); };
const births = [[1972, 3, 9, 7, 'female'], [1984, 11, 2, 22, 'male'], [1990, 9, 17, 5, 'male'], [2001, 6, 30, 14, 'female'], [1965, 12, 22, 3, 'male'], [1958, 8, 14, 10, 'female'], [1979, 1, 20, 16, 'male']];
for (const [y, mo, d, h, g] of births) {
  const chart = calculateBaziChart({ year: y, month: mo, day: d, hour: h, location: 'Beijing', gender: g });
  const bd = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  let pos = []; try { pos = resolvePositions(chart); } catch {}
  try { walk(resolveEnergyChapters(chart, pos, { year: 2026 }), 'chapters'); } catch (e) { console.log('chapters err', e.message); }
  try { walk(resolveBlueprint(chart, pos, {}), 'depth'); } catch (e) { console.log('blueprint err', e.message); }
  try { walk(resolveStars(chart, {}), 'stars'); } catch (e) { console.log('stars err', e.message); }
  for (const kind of ['day', 'hub', 'month', 'year']) try { walk(resolveAlmanac(chart, { date: '2026-12-07', birthDate: bd, kind }), 'almanac.' + kind); } catch (e) { console.log('almanac err', kind, e.message); }
  for (const [date, lived] of [['2026-06-15', false], ['2027-06-15', false], ['2025-06-15', true]]) try { walk(resolveYear(chart, { date, birthDate: bd, lived }), 'year'); } catch (e) { console.log('year err', e.message); }
}
const bySrc = {}; for (const r of results) { bySrc[r.src] ||= [0, 0]; bySrc[r.src][0]++; if (r.ok) bySrc[r.src][1]++; }
console.log('units with fill-ins checked:', results.length, 'ok:', results.filter((r) => r.ok).length, bySrc);
for (const r of results.filter((r) => !r.ok)) console.log('FAIL', r);
const pick = []; const per = {}; for (const r of results) { if ((per[r.src] = (per[r.src] || 0) + 1) <= 4) pick.push(r); }
for (const r of pick) console.log(r.ok ? 'ok ' : 'BAD', r.src, '|', r.key, '|', JSON.stringify(r.values));
