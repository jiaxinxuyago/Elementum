process.env.TZ = 'UTC';
const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart, STEM_ELEM } = await import(A + 'src/engine/calculator.js');
const { almanacContext, energyState, periodOf, readPeriod } = await import(A + 'src/engine/almanac/index.js');
const ELS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water']; const T = {}; let n = 0; let decadeLead = 0, bdays = 0; const leadMarks = {};
const [Y0, Y1, DSTEP] = [Number(process.argv[2] || 1900), Number(process.argv[3] || 2026), Number(process.argv[4] || 1)];
for (let t = Date.UTC(Y0, 0, 1), k = 0; t <= Date.UTC(Y1, 11, 31); t += 86400000 * DSTEP) { const d = new Date(t); const y = d.getUTCFullYear(), mo = d.getUTCMonth() + 1, day = d.getUTCDate();
  for (let h = 0; h <= 24; h += 2) { const hu = h === 24; let chart; try { chart = calculateBaziChart({ year: y, month: mo, day, hour: hu ? 12 : h, hourUnknown: hu, location: 'Beijing', gender: (k++) % 2 ? 'male' : 'female' }); } catch { continue; }
    n++; const bd = chart.meta.birthDate; const ctx = almanacContext(chart, { hourUnknown: hu, birthDate: bd });
    for (const el of ELS) { const key = `${ctx.fn[el]}|${energyState(ctx, el)}|sign ${ctx.sign[el]}`; T[key] = (T[key] || 0) + 1; }
    // the decade mark: every birthday on which a decade starts
    if (n % 7 === 0) for (const l of ctx.luck) { const dt = `${l.startYear}-${bd.slice(5)}`; if (bd.slice(5) === '02-29') continue; let r; try { r = readPeriod(ctx, periodOf("day", dt)); } catch { continue; } bdays++; const lm = r.lead.kind === 'mark' ? r.lead.mark : r.lead.kind; leadMarks[lm] = (leadMarks[lm] || 0) + 1; if (r.lead.mark === 'decade') decadeLead++; }
  } }
console.log('charts', n); for (const [k, v] of Object.entries(T).sort()) console.log(' ', k, v); console.log('decade-start birthdays read', bdays, 'leads', leadMarks, 'decade leads', decadeLead);
