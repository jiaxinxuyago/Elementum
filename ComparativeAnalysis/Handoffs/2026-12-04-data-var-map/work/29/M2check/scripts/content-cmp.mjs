// Unit by unit: main, G4, G5, head, for each of the three content files. Then: is each added/changed unit's text in main's src code?
import fs from 'node:fs'; import path from 'node:path';
const S = process.argv[2];
const T = { main: S + '/wtM2chkmain', g4: S + '/wtG4', g5: S + '/wtG5', head: S + '/wtM2chk' };
const flat = (o, p, out) => { if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) flat(v, p ? p + ' > ' + k : k, out); } else out.set(p, o); return out; };
const load = (t, f) => { const j = JSON.parse(fs.readFileSync(`${T[t]}/Elementum_App/src/content/${f}`)); return flat(j.variables, '', new Map()); };
const mainSrc = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jsx?)$/.test(e.name)) mainSrc.push([p.replace(T.main + '/', ''), fs.readFileSync(p, 'utf8')]); } };
walk(T.main + '/Elementum_App/src');
const all = mainSrc.map(([, s]) => s).join('\n');
const report = [];
for (const f of ['reading-content.json', 'reading-content.dev.json', 'reading-content.eager.json']) {
  const M = load('main', f), A = load('g4', f), B = load('g5', f), H = load('head', f);
  const keys = new Set([...M.keys(), ...A.keys(), ...B.keys(), ...H.keys()]);
  const c = { g4only: 0, g5only: 0, both: 0, other: 0, missingFromHead: 0, same: 0 }; const odd = []; const changed = [];
  for (const k of keys) {
    const m = M.get(k), a = A.get(k), b = B.get(k), h = H.get(k);
    const dA = a !== m, dB = b !== m, dH = h !== m;
    if (!dA && !dB && !dH) { c.same++; continue; }
    if (dA && dB && a !== b) odd.push(['clash', k, m, a, b, h]);
    if (dH) {
      if (dA && h === a && !dB) c.g4only++; else if (dB && h === b && !dA) c.g5only++; else if (dA && dB && h === a && h === b) c.both++; else { c.other++; odd.push(['other', k, m, a, b, h]); }
      changed.push([k, m, h]);
    } else { c.missingFromHead++; odd.push(['dropped', k, m, a, b, h]); }
  }
  report.push(`${f}: units main ${M.size} head ${H.size}; ${JSON.stringify(c)}`);
  for (const o of odd) report.push('  ODD ' + JSON.stringify(o));
  // moves: each changed unit text against main's code
  for (const [k, m, h] of changed) {
    if (m !== undefined && h !== undefined) report.push(`  CHANGED TEXT ${k}: ${JSON.stringify(m)} -> ${JSON.stringify(h)}`);
    if (h === undefined) { report.push(`  REMOVED ${k}: ${JSON.stringify(m)}`); continue; }
    if (typeof h !== 'string') continue;
    const pieces = h.split(/\{[^{}]+\}/).filter((x) => x.trim().length);
    const miss = pieces.filter((p) => !all.includes(p) && !all.includes(p.replace(/’/g, '\\u2019')) && !all.includes(p.trim()));
    report.push(`  ${miss.length ? 'NOT-IN-MAIN-CODE' : 'in-main-code'} ${f.replace('reading-content', 'rc')} ${k}: ${JSON.stringify(h)}${miss.length ? '  missing: ' + JSON.stringify(miss) : ''}`);
  }
}
console.log(report.join('\n'));
