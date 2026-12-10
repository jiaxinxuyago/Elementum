// G5: before a lock comes off, the whole of src is searched for a typed copy of each word of the variable: the word as a
// string literal ('w', "w", `w`) or as JSX text (>w<), and for a frame each typed piece between its fill-ins of four
// letters or more. Prints every hit with its file and line, to be read by hand (a key the code only compares or looks
// up by is not a copy, owner Q35).   node copies-left.mjs <worktree> <variable id> ...
import fs from 'node:fs'; import path from 'node:path';
const [WT, ...IDS] = process.argv.slice(2); const SRC = path.join(WT, 'Elementum_App/src');
const C = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.dev.json'), 'utf8'));
const leaves = (o) => (typeof o === 'string' ? [o] : Object.values(o || {}).flatMap(leaves));
const files = []; const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(js|jsx)$/.test(f) && !/dataVarMap/.test(f)) files.push(p); } }; walk(SRC);
const text = new Map(files.map((f) => [f, fs.readFileSync(f, 'utf8').split('\n')]));
for (const id of IDS) {
  const words = [...new Set([...leaves(C.variables[id]), ...leaves(D.variables[id])])];
  // a word with no fill-in: the whole word as a literal or a JSX text. A frame: its longest typed piece (8 letters or more) anywhere in a line
  const whole = words.filter((w) => !/\{[^{}]+\}/.test(w));
  const pieces = words.filter((w) => /\{[^{}]+\}/.test(w)).map((w) => w.split(/\{[^{}]+\}/).map((x) => x.trim()).sort((a, b) => b.length - a.length)[0]).filter((x) => x && x.length >= 8);
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tests = [...whole.map((w) => [w, new RegExp(`(['"\`])${esc(w)}\\1|>\\s*${esc(w)}\\s*<`)]), ...pieces.map((p) => [p, new RegExp(esc(p))])];
  const hits = [];
  for (const [f, lines] of text) lines.forEach((l, i) => { if (/^\s*(\/\/|\*)/.test(l)) return; for (const [p, re] of tests) { if (re.test(l)) { hits.push(`${path.relative(SRC, f)}:${i + 1}  [${p}]  ${l.trim().slice(0, 150)}`); break; } } });
  console.log(`== ${id}: ${words.length} words (${whole.length} whole, ${pieces.length} frames by their longest piece), ${hits.length} lines`); for (const h of hits) console.log('   ' + h);
}
