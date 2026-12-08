// B26 S7: every src line that holds the words of a unit, against the lines its record lists under source.also.
//   node scan-places.mjs <worktree root>
// A unit with no fill-in: searched as a whole typed string ('words', "words", `words`) or as the whole text of a tag
// (>words<). A frame: each run of its fixed words of seven letters or more, searched as it is in every line.
// The eight domain names are keys of the engine in hundreds of lines (Q35): for them only a line that types six or more
// of the eight is listed (a table of the names).
// A hit is listed when no entry of source.also names its file and a line at most 6 lines above it.
// A listed hit is expected when a rule of KNOWN names why it is not a copy of the variable's word. Exit 1 on any other.
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const SRC = path.join(WT, 'Elementum_App/src');
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'))).variables;
const content = JSON.parse(fs.readFileSync(path.join(SRC, 'content/reading-content.json'))).variables;
const IDS = ['code.chartDepth.STRUCTURE_NAME', 'code.positions.GATES', 'code.MergedViews.pillOf', 'code.AlmanacViews.energy_row', 'code.positions.DOMAIN_TAXONOMY', 'code.domainsResolve.OWN', 'code.depthResolve.statusLabel', 'code.depthResolve.need_label', 'code.depthResolve.bond_label', 'code.BlueprintFigures.TIE_ZH'];
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(jsx?|mjs)$/.test(e.name) && !/generated/.test(e.name)) files.push(f); } }; walk(SRC);
const text = files.map((f) => [path.relative(SRC, f), fs.readFileSync(f, 'utf8').split('\n')]);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let total = 0; let unexpected = 0;
// why a line that types the same letters is not a copy of the variable's word: [variable, test on `file:line  text`, why]
const KNOWN = [
  ['code.chartDepth.STRUCTURE_NAME', /^engine\/calculator\.js:\d+ .*PATTERNS|^engine\/calculator\.js:\d+ +institutional:/, 'the older pattern table of the calculator (PATTERNS), with names of its own'],
  ['code.positions.GATES', /^content\/year\.js:\d+ +"hexname\./, 'a hexagram name'],
  ['code.MergedViews.pillOf', /^content\/year\.js:\d+ +"hexname\./, 'a hexagram name'],
  ['code.MergedViews.pillOf', /^components\/journey\/journeyData\.js:\d+ +verb: 'Keep'/, 'the remedy verb of the Balanced condition, a table of its own'],
  ['code.MergedViews.pillOf', /^[\w./]+:\d+ +\/\//, 'a comment'],
  ['code.positions.DOMAIN_TAXONOMY', /const SIX = |RULING = |HOUR_DOMAINS = /, 'keys: the domains a page or a rule picks by (Q35)'],
  ['code.positions.DOMAIN_TAXONOMY', /^components\/dev\//, 'the dev tools'],
  ['code.domainsResolve.OWN', /GATE_LIFE = /, "a gate's part of life (code.positions.GATES), not the phrase of a domain"],
  ['code.depthResolve.need_label', /cls="need"|'need' : 'grow'|"need" lines|e\.state === 'need'/, 'a key or a class name, not the rank word'],
  ['code.depthResolve.need_label', /mode "inside"|mode === 'inside'|mode="inside"|bpf-rowlab b">inside<|'at' : 'inside'|'in plain view' : 'inside'/, 'a mode key, the row label of the gates figure, or the word of a seat inside a branch (other variables)'],
  ['code.depthResolve.bond_label', /LAND_VERB = /, 'the verb of a landing (code.chaptersResolve.LAND_VERB)'],
  ['code.depthResolve.bond_label', /TIE_WORD = /, 'the pair word of a tie (code.compatMetrics.TIE_WORD)'],
  ['code.BlueprintFigures.TIE_ZH', /^components\/reading\/depthResolve\.js:\d+ +const label = /, 'the sign in the label of a bond (code.depthResolve.bond_label, listed there)'],
  ['code.BlueprintFigures.TIE_ZH', /b\.type === '刑'|type: '刑'|\['六冲', '刑', '六害', '自刑'\]/, 'a key: the classical type of a bond'],
];
for (const id of IDS) {
  const r = vars.find((x) => x.id === id); const also = (r.source.also || []).map((a) => /^([\w./-]+):(\d+)/.exec(a)).filter(Boolean).map((m) => [m[1], +m[2]]);
  const frags = new Map(); // fragment -> { addr, whole }
  for (const [m, fs_] of Object.entries(content[id]['-'])) for (const [f, alts] of Object.entries(fs_)) for (const w of Object.values(alts)) {
    if (!/\{[^{}]+\}/.test(w)) { if (!frags.has(w)) frags.set(w, { addr: `${m}.${f}`, whole: true }); continue; }
    for (const part of w.split(/\{[^{}]+\}/).map((x) => x.replace(/^[\s·,]+|[\s·,]+$/g, '')).filter((x) => x.length >= 7 && /\s/.test(x))) if (!frags.has(part)) frags.set(part, { addr: `${m}.${f}`, whole: false });
  }
  const out = [];
  const listed = (file, i) => also.some(([af, al]) => af === file && i + 1 >= al && i + 1 <= al + 6);
  if (id === 'code.positions.DOMAIN_TAXONOMY') {
    const names = [...frags.keys()];
    for (const [file, lines] of text) lines.forEach((l, i) => { if (names.filter((n) => new RegExp(`(['"\`>])${esc(n)}(['"\`<])`).test(l)).length >= 6 && !listed(file, i)) out.push({ file, line: i + 1, frag: 'six or more of the eight names', addr: 'a table', text: l.trim().slice(0, 150) }); });
  } else for (const [frag, { addr, whole }] of frags) {
    const re = whole ? new RegExp(`(['"\`>])${esc(frag)}(['"\`<])`) : null;
    for (const [file, lines] of text) lines.forEach((l, i) => {
      if (re ? !re.test(l) : !l.includes(frag)) return;
      if (listed(file, i)) return;
      out.push({ file, line: i + 1, frag, addr, text: l.trim().slice(0, 150) });
    });
  }
  for (const o of out) { const k = KNOWN.find(([v, re]) => v === id && re.test(`${o.file}:${o.line}  ${o.text}`)); o.why = k ? k[2] : null; if (!k) unexpected++; }
  total += out.length;
  console.log(`## ${id} (${frags.size} fragments, ${also.length} places listed): ${out.length} lines outside source.also`);
  const byFrag = {}; for (const o of out) (byFrag[o.frag] ||= []).push(o);
  for (const [frag, l] of Object.entries(byFrag)) { console.log(`  "${frag}" [${l[0].addr}]: ${l.length}`); l.forEach((o) => console.log(`     ${o.why ? `expected (${o.why})` : 'NOT EXPECTED'}: ${o.file}:${o.line}  ${o.text}`)); }
}
console.log(`total: ${total} lines outside source.also, ${total - unexpected} expected, ${unexpected} not expected`);
process.exit(unexpected ? 1 : 0);
