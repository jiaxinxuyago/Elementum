import fs from 'fs'; import path from 'path';
const W = process.argv[2]; const J = W + '/Reading/Database/templates/by_axis/json';
const V = JSON.parse(fs.readFileSync(W + '/Reading/Database/datamap/variables.json', 'utf8')); const vars = Array.isArray(V) ? V : (V.variables || Object.values(V));
const VAR = Object.fromEntries(vars.map(v => [v.id, v]));
const C = JSON.parse(fs.readFileSync(W + '/Elementum_App/src/content/reading-content.json', 'utf8'));
const stations = [], tpls = [];
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.template.json')) tpls.push(JSON.parse(fs.readFileSync(p, 'utf8'))); else if (e.name.endsWith('.json')) { try { stations.push([path.relative(J, p), JSON.parse(fs.readFileSync(p, 'utf8'))]); } catch {} } } }; walk(J);
const rows = []; for (const [f, j] of stations) for (const r of (j.__to_write?.slots || [])) rows.push({ ...r, file: f, st: j });
console.log('station json files', stations.length, 'files with rows', new Set(rows.map(r => r.file)).size, 'rows', rows.length, 'states', [...new Set(rows.map(r => r.state))]);
// 1. no row names a cell that holds words
const has = (o, k) => { const x = o?.[k]; return typeof x === 'string' ? x.trim() !== '' : Array.isArray(x) ? x.length > 0 : x && typeof x === 'object' ? Object.keys(x).length > 0 : false; };
let bad = 0; const how = {};
for (const r of rows) {
  const c = r.st.candidates || {}; let words = false;
  if (r.file.startsWith('TEMPLATED/')) { words = has(c.units, r.slot) || has(c, r.slot); how.templ = (how.templ || 0) + 1; }
  else { const key = (VAR[r.variable]?.source?.key || '').match(/candidates\.([\w$]+)/)?.[1]; words = key ? has(c, key) : false; how[key || 'nokey:' + r.variable] = (how[key || 'nokey:' + r.variable] || 0) + 1; }
  // content file: the cell's variable+member present?
  const mem = (r.year_sign ? r.year_sign + ' ' : '') + r.member; const inFile = !!C.variables[r.variable]?.[mem] && (!r.file.startsWith('TEMPLATED/') || true);
  if (words) { bad++; if (bad < 5) console.log('ROW ON WORDS', r.file, r.variable, r.slot); }
  if (inFile && r.file.startsWith('TEMPLATED/')) { const forms = C.variables[r.variable][mem]; const s = JSON.stringify(forms); if (s.includes(r.slot) || Object.keys(forms).includes('-')) { console.log('ROW CELL IN CONTENT FILE', r.variable, mem, r.slot); bad++; } }
}
console.log('rows naming a cell with words:', bad, 'how checked:', how);
// 2. the 12 cells
const twelve = VAR['tpl_year · lived.animal'].written_unreachable_cells || [];
const yst = stations.find(([f]) => f === 'TEMPLATED/tpl_year.json')[1];
const tl = tpls.find(t => t.variable.id === 'tpl_year · lived.animal');
const inRows = twelve.filter(k => yst.__to_write.slots.some(s => s.slot === k)).length;
const inFile = twelve.filter(k => { const [, , sg, kind, gate] = k.split('.'); return typeof C.variables['tpl_year · lived.animal']?.[`${sg} ${kind}_${gate}`]?.['-']?.['-'] === 'string' && C.variables['tpl_year · lived.animal'][`${sg} ${kind}_${gate}`]['-']['-'] === yst.candidates.units[k]; }).length;
const tplOut = twelve.filter(k => tl.slots.some(s => s.slot === k && s.state === 'pointer' && s.out_of_reach)).length;
console.log('12 cells: named in map', twelve.length, 'in __to_write', inRows, 'in content file with station words', inFile, 'template pointer out_of_reach', tplOut, 'other out_of_reach slots in all templates', tpls.reduce((n, t) => n + (t.slots || []).filter(s => s.out_of_reach).length, 0));
// 3. counts
let mapTW = 0, mapND = 0;
for (const v of vars) { if (v.type === 'metric' || v.type === 'derived') continue; if (v.per) { mapTW += v.per_next_sign ? v.units : 0; continue; } const miss = Math.max(0, v.units - v.written); const nd = v.member_due_next ? miss - v.units / v.count : 0; mapTW += miss - nd; mapND += nd; }
let tTW = 0, tND = 0, tTWh = 0, tNDh = 0; for (const t of tpls) for (const s of t.slots || []) { const w = Number.isInteger(s.cells) ? s.cells : 1; if (s.state === 'empty') tTW += w; if (s.state === 'not_due') tND += w; }
for (const t of tpls) { tTWh += t.numbers_of_the_map?.to_write || 0; tNDh += t.numbers_of_the_map?.not_due_yet || 0; }
const empt = rows.filter(r => r.state === 'empty').length;
console.log('to write: map', mapTW, 'template empty slots', tTW, 'template headers', tTWh, 'station rows', empt);
console.log('not due: map', mapND, 'template not_due slots', tND, 'template headers', tNDh);
// rows vs template empty slots, both ways
const E = new Set(); for (const t of tpls) for (const s of t.slots || []) if (s.state === 'empty') E.add(t.variable.id + '|' + s.slot);
const R = new Set(rows.filter(r => r.state === 'empty').map(r => r.variable + '|' + r.slot));
console.log('rows not template-empty', [...R].filter(k => !E.has(k)).length, 'template-empty not rows', [...E].filter(k => !R.has(k)).length, [...E].filter(k => !R.has(k)).slice(0, 5));
let mT = 0; for (const v of vars) { if (!String(v.type).startsWith('text')) continue; if (v.per) { mT += v.per_next_sign ? v.units : 0; continue; } const miss = Math.max(0, v.units - v.written); mT += miss - (v.member_due_next ? miss - v.units / v.count : 0); }
let tT = 0; for (const t of tpls) if (String(t.variable.type).startsWith('text')) for (const s of t.slots || []) if (s.state === 'empty') tT += Number.isInteger(s.cells) ? s.cells : 1;
console.log('text only to write: map', mT, 'templates', tT, 'rows', empt);
let inC = 0; for (const r of rows) { const m = C.variables[r.variable]; if (!m) continue; const mem = (r.year_sign ? r.year_sign + ' ' : '') + r.member; if (m[mem]) { const f = m[mem]; if (Object.keys(f).some(k => k === '-' || k === r.slot || r.slot.endsWith(k))) { inC++; console.log('row cell has words in content file', r.variable, mem, r.slot, Object.keys(f)); } } }
console.log('rows whose cell is in the content file', inC, 'rows of variables in content file', rows.filter(r => C.variables[r.variable]).length);
