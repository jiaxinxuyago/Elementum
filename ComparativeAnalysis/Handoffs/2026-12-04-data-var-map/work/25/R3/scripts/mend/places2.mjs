// R3 mend: every code line that holds words of a unit of the 36 round records, set against source.also.
// usage: node places2.mjs <worktree> <ids.json> [minLen]
// For each unit word of a record (read from the content file): the word is cut at its {slots}, and at JSX breaks
// nothing is assumed: every fixed piece of minLen letters or more (default 4, Chinese 2) is searched on every line of
// Elementum_App/src, workers and supabase (js, jsx, mjs, ts), generated files left out. A hit is "listed" when it
// sits on a line source.also names, "in table" when it sits inside the block that opens on a named line (the table or
// the function the entry names), and "OUTSIDE" otherwise. OUTSIDE lines are the ones to judge by eye.
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const ids = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')); const MIN = +(process.argv[4] || 4);
const APP = path.join(WT, 'Elementum_App'); const SRC = path.join(APP, 'src');
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'), 'utf8')).variables;
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8')).variables;
const files = [];
const walk = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name === 'node_modules') continue; const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(jsx?|mjs|ts|tsx)$/.test(e.name) && !/generated/.test(e.name)) files.push(f); } };
walk(SRC); walk(path.join(APP, 'workers')); walk(path.join(APP, 'supabase'));
const text = files.map((f) => [f.startsWith(SRC + path.sep) ? path.relative(SRC, f) : '../' + path.relative(APP, f), fs.readFileSync(f, 'utf8').split('\n')]);
const byFile = new Map(text);
// the block that opens on a line: the last line of it (brackets counted outside strings, roughly)
function extent(lines, at) {
  let depth = 0; let opened = false;
  for (let i = at - 1; i < lines.length && i < at + 400; i++) {
    const l = lines[i].replace(/\/\/.*$/, '').replace(/'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/g, '');
    for (const c of l) { if ('([{'.includes(c)) { depth++; opened = true; } else if (')]}'.includes(c)) depth--; }
    if (opened && depth <= 0) return i + 1;
    if (!opened && /;\s*$/.test(l)) return i + 1;
  }
  return at;
}
const isCjk = (s) => /[一-鿿]/.test(s);
let total = 0; const outLines = [];
for (const id of ids) {
  const r = vars.find((x) => x.id === id); const u = content[id];
  if (!r || !u) { outLines.push(`## ${id}: NO RECORD OR NO UNITS`); continue; }
  const also = (r.source.also || []).map((a) => /^([\w./-]+):(\d+)(?:\s+([A-Za-z_$][\w$]*))?/.exec(a)).filter(Boolean).map((m) => ({ file: m[1], line: +m[2], name: m[3] || '' }));
  for (const a of also) { const ls = byFile.get(a.file); a.end = ls && a.name ? extent(ls, a.line) : a.line; }
  const frags = new Map();
  for (const ms of Object.values(u)) for (const [m, fo] of Object.entries(ms)) for (const [f, alts] of Object.entries(fo)) for (const w of Object.values(alts)) {
    if (typeof w !== 'string') continue;
    for (const p0 of w.split(/\{[^{}]+\}/)) { const p = p0.trim().replace(/^[.,:;]\s*/, '').trim(); if (!p) continue; if (p.length < (isCjk(p) ? 2 : MIN)) continue; if (!frags.has(p)) frags.set(p, `${m}|${f}`); }
  }
  const hits = { listed: 0, table: 0 }; const outside = new Map();
  for (const [frag, addr] of frags) for (const [file, lines] of text) lines.forEach((l, i) => {
    if (!l.includes(frag)) return; const n = i + 1;
    if (also.some((a) => a.file === file && a.line === n)) { hits.listed++; return; }
    if (also.some((a) => a.file === file && n > a.line && n <= a.end)) { hits.table++; return; }
    const k = `${file}:${n}`; if (!outside.has(k)) outside.set(k, { addrs: new Set(), frags: new Set(), l: l.trim() }); const o = outside.get(k); o.addrs.add(addr); o.frags.add(frag);
  });
  total += outside.size;
  outLines.push(`## ${id} (${frags.size} pieces searched, ${also.length} places listed): ${hits.listed} hits on listed lines, ${hits.table} in a named block, ${outside.size} lines OUTSIDE`);
  for (const [k, o] of [...outside].sort()) outLines.push(`   ${k} [${[...o.addrs].slice(0, 3).join(', ')}${o.addrs.size > 3 ? ', +' + (o.addrs.size - 3) : ''}] «${[...o.frags].slice(0, 2).join('» «')}» :: ${o.l.slice(0, 150)}`);
}
outLines.push(`TOTAL lines outside: ${total} (${text.length} files read)`);
console.log(outLines.join('\n'));
