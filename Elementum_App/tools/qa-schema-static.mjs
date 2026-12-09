// ===================================================================
// ELEMENTUM · the Schema tab's static guard (dev tooling, not shipped)
// ===================================================================
// The dev bar's Schema tab names the page on screen from each page's `signal.test` of the data
// variable map, and lights a field by its `sel` path. Both are made of names the app's screens
// carry: classes, tags, attributes, routes, journey screens, reader ids and a few words. A session
// that renames one of them blinds the tab on that page. The sweep (tools/qa-schema-sweep.mjs) sees
// that, but it needs a dev server. This test needs no server and no browser: it reads the source.
//
// What it checks, for every page of Reading/Database/datamap/pages.json:
//   signal.test                                          a missing piece FAILS the test (exit 1)
//     hash      the route is in the app's route list. The list is FLOW of src/App.jsx, worked out
//               by running that one expression of the app's source (never a copied list)
//     screen    a .jscreen element carries data-screen with that name
//     reader    a component gives its reader an id of that form. The reader is the component that
//               draws data-leaf, and every component that hands its own id on to it counts
//     visible, absent, text.sel, no_text.sel
//               every class, id, tag with a class and attribute of the selector, also inside :not()
//     text.re, no_text.re, guide, tab, no_tab
//               the words are a string of the source (the page's own file first), or of the
//               station's JSON (Reading/Database/templates/by_axis/json)
//     and once, for the tab itself: the selectors and window names that schemaPage.js reads the
//     page with (the reader, the part guide, the chosen tab, what counts as on screen). They are
//     read out of schemaPage.js, so this guard follows the tab
//
// Where a signal's own pieces are looked for: in the code that draws that page, not in any file
// (buddy check of 2026-12-04, S2: 21 of the 107 classes of the signals are set in more than one
// file, so a rename in the file of one page left the guard green). The map names the file and
// the component of each page. A file is cut into units, one for each name declared at its top
// level. The code that draws a page is: its component, every unit that component reaches through
// the names it uses and its imports (what it draws), every unit that reaches it (what holds it),
// and what a holder wraps it in or hands to it (the reader around a page, a kit of pieces). A
// `visible` selector, a `text` selector and a reader id must be set there. What a page names of
// other pages (`absent`, `no_text`, a class inside :not()) is looked for in the whole source.
// Three rules go with it:
//   together  the classes of one compound (.dpp-page.dpp-bpopen) sit on one element: a class set
//             whole must share a className with another of them, or sit in a className that is
//             put together from parts, where the others can come in
//   not       .al-behind:not(.al-card): the class must be set on some element that does not
//             always carry the class inside :not()
//   default   a class that is only the default of a prop (pageClass = 'paper dpp-page') counts
//             for the callers that leave that prop out
// A page whose file or component is not in the source is held against the whole source, and the
// run names it in a line "note". Today all 135 pages are tied to their code.
//
//   every field's `sel` path                             a missing piece is a WARNING (exit 0)
//     the fixed part of each step, as schemaPage.js stepCss reads it on its looser second try:
//     the tag, the first class of the step, and the stem of a class written with {..} or #
//     (two letters or more). The later classes of a step may change with the chart, so they
//     are counted and never warned about (--verbose lists them). A path written by hand as a
//     selector is checked as a selector. A step named by its font holds no name to check.
//     A field is held against the whole source: its path runs through the app's shell and the
//     reader around the page, and through pieces a holder draws beside the page's component.
//     The total says how many fields the page's own code does not cover (--verbose lists them).
//
// When is a class "found"? When a component still sets it. A css rule alone sets nothing, so a
// class that only a css file names is missing, and the line says which css file still names it.
//   set      a whole token of a string in a className (or class) of a JSX element, in a
//            classList call, in a prop, a property or a variable whose name says class
//            (pageClass, centerCls), or in a variable the className reads
// The table below lists the ways the app builds a name from parts. Each is allowed by its
// pattern, never by the page, and each still has to show its parts in the source. The column
// "today" is what passes by the pattern on the tree of 2026-12-04 (--verbose prints it afresh).
//
//   pattern    what the code does                     allowed when                         today, in a signal
//   --------   ------------------------------------   ----------------------------------   ---------------------
//   mapped     `alp-work w${n}` inside                the values of the slot are a list    w1 w2 w3 (the workings
//              [1, 2, 3].map((n) => ...), and         in the same file. The names are      pages), the screens
//              data-screen={name} inside              worked out and count as written,     domains chapters stars
//              DEPTH_SCREENS.map((name) => ...)       so nothing is listed for them        blueprint, the readers
//                                                                                          chapters stars blueprint
//   prefix     `mg-fr t-${c.k}`: a fixed start        the start is in a className, and     t-who t-cond t-rx
//              glued to a value from a table or       the rest of the name is a string     t-model (the story
//              the chart                              the source gives to the name the     cards. t-energy is
//                                                     value goes by ({ k: 'who' } for      written out in
//                                                     c.k, size="s" for size)              LadderViews.jsx)
//   slot       `dpp-page dpp-starpage ${b0.group}`:   the selector names another class     years (the Stars page
//              a whole class from a value, beside     of the same element, a className     of year stars. help,
//              fixed classes                          with that class has an open slot,    test and come are set
//                                                     and the name is given to the name    whole elsewhere)
//                                                     the value goes by (group: 'years')
//   string     a class kept in a table or handed      the name is a whole token of some    none
//              on as a prop under another name        string of the source and looks
//                                                     like a class (it holds a hyphen or
//                                                     a digit). A plain word is not enough
//   tag        <Use className="elmark">,              the class is given to a component    none in a signal. In
//              <PaperImg className="dmr-ground">      or set outside JSX, so its tag is    field paths: svg.elmark
//                                                     not in the source to read. A class   img.dmr-ground
//                                                     seen only on other plain tags is     svg.dpp-eyic
//                                                     a miss. <motion.div> and const       img.cfb-seal
//                                                     Tag = go ? 'button' : 'div' are
//                                                     read as their tags
//   value      data-phase={phase}                     the attribute is set from a value    div.cfb[data-phase=..]
//                                                     on that element, and the wanted      for name, date, hour,
//                                                     value is a whole string of the       hourwindow, gender,
//                                                     same file                            current
//   idslot     <LeafReader id={`fn-${el}`}>,          the fixed parts of the id match.     fn- and en- (five
//              <PagedReading id={`almanac-day-        A value the map names for a slot     each), domain- (eight),
//              sits-${date}`}>                        (wood, Career, zodiac) must be a     almanac-day-, -month-
//                                                     string or a key in the source.       (four), almanac-year-
//                                                     A date in a slot is not checked      (nine): 31 ids
//   pieces     {round + 1} of {ROUNDS.length}         no single string of the page's       /[123] of 3/ (the hour
//                                                     file matches the regex. Each run     finder)
//                                                     of plain words of the regex must
//                                                     be in a string of that file, or
//                                                     lie over the fixed words that
//                                                     stand beside a value there
//   elsewhere  a label moved out of the page's file   a short string (60 letters or        none. When it happens
//                                                     fewer) of another file, or of the    the run prints a line
//                                                     station's JSON, matches the regex    "note" and stays green
//
// What the patterns cost: a class that passes by prefix or slot is not pinned to one element, so
// a rename of the table value and of the class together is seen, a rename of the class alone on
// its element is not. The attributes of one compound ([role="dialog"][aria-label="Sign in"])
// must sit together on one element. And what no static test can see: a class kept alive by a
// component that nothing draws, and the order of elements on the page. The sweep sees those.
//
// What it prints: one line for each page with a missing piece (the page id, the test key or the
// field, the name not found), then a total. With --blame each missing class is looked up with
// `git log -S` and the line names the file it was last in (slow, so off by default).
// With --verbose: the later classes not found, and every piece that passed by a pattern.
//
//   node tools/qa-schema-static.mjs              exit 0 when no signal piece is missing
//   node tools/qa-schema-static.mjs --blame      also name the file a missing class was last in
//   node tools/qa-schema-static.mjs --verbose
//
// The parser is espree, which eslint brings (npm run check runs eslint first).
// The dev bar's own folder (src/components/dev) is left out: it holds copies of these names.
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const T0 = Date.now();
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.join(HERE, '..');
const REPO = path.join(APP, '..');
const SRC = path.join(APP, 'src');
const PAGES_FILE = path.join(REPO, 'Reading', 'Database', 'datamap', 'pages.json');
const STATION = path.join(REPO, 'Reading', 'Database', 'templates', 'by_axis', 'json');
const TAB_FILE = 'src/components/dev/schemaPage.js';
const ARGS = new Set(process.argv.slice(2));
const BLAME = ARGS.has('--blame');
const VERBOSE = ARGS.has('--verbose');
// The map describes the new design. With it on, designPass.js gives DRAW_ON = DRAW_LIVE && !DP2 = false.
const FLAGS = { DRAW_ON: false };

let espree;
try { espree = await import('espree'); } catch { console.error('qa-schema-static: the parser espree is not installed (it comes with eslint: run npm install).'); process.exit(2); }

// ── small helpers ───────────────────────────────────────────────────
const rel = (f) => path.relative(APP, f).split(path.sep).join('/');
const words = (s) => String(s).split(/\s+/).filter(Boolean);
const put = (map, k, v) => { let s = map.get(k); if (!s) map.set(k, s = new Set()); s.add(v); };
const push = (map, k, v) => { let s = map.get(k); if (!s) map.set(k, s = []); s.push(v); };
const isFn = (n) => n && (n.type === 'ArrowFunctionExpression' || n.type === 'FunctionExpression' || n.type === 'FunctionDeclaration');
const classy = (c) => /[-_\d]/.test(c);                     // looks like a class, not a plain word
const CLASS_NAME = /^(class(Name|es)?|cls)$|(Class(Name|es)?|Cls)$/;   // a prop, property or variable that holds classes
const squash = (s) => String(s).replace(/\s+/g, ' ').trim();
const flat = (s) => String(s).replace(/\s+/g, ' ');
const wordsOf = (s) => String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const filesUnder = (dir, out = []) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) filesUnder(p, out); else out.push(p); } return out; };

// ── the index of the source ─────────────────────────────────────────
const IDX = {
  sites: [],              // every place that sets classes: { file, tags:Set|null, toks:Set, prefixes:[], slot }
  siteOf: new Map(),      // class -> [site]
  anyTok: new Map(),      // a whole token of any string -> Set(file)
  exact: new Map(),       // a whole string -> Set(file)
  keys: new Set(),        // every property name
  given: new Map(),       // a name -> the strings given to a property, an attribute, a parameter or a variable of that name
  css: new Map(),         // class -> Set(css file)
  attrs: new Map(),       // attribute name -> [element], an element is { file, tags, attrs: Map(name -> { vals, open }) }
  ids: [],                // id given to a component: { file, comp, parts }
  passes: [],             // a component hands its own id on: { from, to }
  leafComps: new Set(),   // the components that draw data-leaf
  texts: new Map(),       // file -> [string]
  chunks: new Map(),      // file -> Set(the fixed words beside a value: "of" in {n} of {all})
  winSet: new Set(),      // window.NAME that the app sets
  fileToks: new Map(),    // file -> Set(token of any string)
  fileExact: new Map(),   // file -> Set(whole string)
  unitTok: new Map(),     // a whole token of any string -> Set(file#unit)
};
const AST = new Map();    // file -> { ast, decl: Map(name -> [init]), src }
const NOT_READ = [];      // files that do not parse: what they set cannot be read

// ── the code that draws a page ──────────────────────────────────────
// A file is cut into units: each name declared at its top level (a component, a helper, a table) is one, and
// what is left is the unit "(module)". A unit points to the units it names: in its own file, or through an import.
// The map says which component of which file draws a page. The code that draws the page is then that unit, every
// unit it reaches (what it draws), every unit that reaches it (what holds it: the screen, the shell), and what a
// holder puts around it or hands to it: in <LeafReader><RunSequence Use={Use} /></LeafReader> the reader wraps
// the page and Use is handed down, so both count, with all they reach.
const MODS = new Map();   // file -> { tops:Set, imports: Map(local -> { from, name }), exports: Map(name -> local | { from, name }), stars:[from], edges: Map(unit -> Set) }
function readModule(file, ast) {
  const mod = { tops: new Set(['(module)']), imports: new Map(), exports: new Map(), stars: [], edges: new Map(), near: new Map(), uses: [] };
  MODS.set(file, mod);
  const unitsOf = (st) => {
    const d = (st.type === 'ExportNamedDeclaration' || st.type === 'ExportDefaultDeclaration') && st.declaration ? st.declaration : st;
    if (d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') return [[d.id ? d.id.name : 'default', d]];
    if (d.type === 'VariableDeclaration') return d.declarations.map((x) => [x.id.type === 'Identifier' ? x.id.name : '(module)', x]);
    return [[st.type === 'ExportDefaultDeclaration' ? 'default' : '(module)', d]];
  };
  const body = [];
  const rawOf = (ref) => { if (mod.tops.has(ref)) return ref; const i = mod.imports.get(ref); return i ? `>${i.from}>${i.name}` : null; };
  for (const st of ast.body) {
    if (st.type === 'ImportDeclaration') { for (const x of st.specifiers) mod.imports.set(x.local.name, { from: st.source.value, name: x.type === 'ImportDefaultSpecifier' ? 'default' : x.type === 'ImportNamespaceSpecifier' ? '*' : x.imported.name }); continue; }
    if (st.type === 'ExportAllDeclaration') { mod.stars.push(st.source.value); continue; }
    if (st.type === 'ExportNamedDeclaration' && !st.declaration) { for (const x of st.specifiers) mod.exports.set(x.exported.name, st.source ? { from: st.source.value, name: x.local.name } : x.local.name); continue; }
    for (const [name, node] of unitsOf(st)) {
      mod.tops.add(name); node.unit = name; body.push([name, node]);
      if (st.type === 'ExportNamedDeclaration') mod.exports.set(name, name);
      if (st.type === 'ExportDefaultDeclaration') mod.exports.set('default', name);
    }
  }
  for (const [name, node] of body) each(node, (n) => {
    let ref = null;
    if (n.type === 'Identifier') { if ((n.up.type === 'MemberExpression' && n.up.property === n && !n.up.computed) || (n.up.type === 'Property' && n.up.key === n && !n.up.computed && !n.up.shorthand)) return; ref = n.name; }
    else if (n.type === 'JSXIdentifier') { if (n.up.type === 'JSXAttribute' || (n.up.type === 'JSXMemberExpression' && n.up.property === n)) return; ref = n.name; }
    else if (n.type === 'ImportExpression' && n.source.type === 'Literal') { put(mod.edges, name, `>${n.source.value}>*`); return; }
    // <PhoneFrame>{rendered}</PhoneFrame>: the frame wraps whatever the holder puts in that name.
    if (n.type === 'JSXExpressionContainer' && n.up.type === 'JSXElement' && n.expression.type === 'Identifier') {
      for (let a = n.up; a && a !== node.up; a = a.up) { const tag = a.type === 'JSXElement' ? a.openingElement.name : null; const c = tag && tag.type === 'JSXIdentifier' && /^[A-Z]/.test(tag.name) ? rawOf(tag.name) : null; if (c) put(mod.near, `${name}|*`, c); }
      return;
    }
    if (!ref || ref === name || n.up.type === 'JSXClosingElement') return;
    const raw = rawOf(ref); if (!raw) return;
    put(mod.edges, name, raw);
    // The component elements this name sits in: it is handed to them. When it is an element itself, they wrap it.
    const isTag = n.type === 'JSXIdentifier' && n.up.type === 'JSXOpeningElement';
    if (isTag) mod.uses.push({ unit: name, c: raw, attrs: new Set(n.up.attributes.filter((a) => a.type === 'JSXAttribute').map((a) => a.name.name)), spread: n.up.attributes.some((a) => a.type === 'JSXSpreadAttribute') });
    for (let a = isTag ? n.up.up.up : n.up; a && a !== node.up; a = a.up) {
      if (a.type !== 'JSXElement') continue;
      const tag = a.openingElement.name; const tn = tag.type === 'JSXIdentifier' ? tag.name : null;
      const c = tn && /^[A-Z]/.test(tn) ? rawOf(tn) : null;
      if (!c || c === raw) continue;
      put(mod.near, `${name}|${c}`, raw);
      if (isTag) put(mod.near, `${name}|${raw}`, c);
    }
  });
}
// The unit a node sits in.
const unitOf = (node) => { for (let n = node; n; n = n.up) if (n.unit !== undefined) return n.unit; return '(module)'; };
const USES = new Map();   // a component -> how it is used: [{ by, attrs, spread }]
const FWD = new Map(); const REV = new Map(); const NEAR = new Map();   // NEAR: holder -> Map(component -> what the holder wraps it in or hands it)
function linkUnits() {
  const fileOf = (from, spec) => { if (!/^\.{1,2}\//.test(spec)) return null; const base = path.posix.join(path.posix.dirname(from), spec); return [base, `${base}.jsx`, `${base}.js`, `${base}/index.js`, `${base}/index.jsx`].find((c) => MODS.has(c)) || null; };
  const every = (file) => [...MODS.get(file).tops].map((t) => `${file}#${t}`);
  const exported = (file, name, depth = 0) => {
    const mod = MODS.get(file); if (!mod || depth > 6) return [];
    if (name === '*') return every(file);
    const x = mod.exports.get(name);
    if (typeof x === 'string') return [`${file}#${x}`];
    if (x) { const f = fileOf(file, x.from); return f ? exported(f, x.name, depth + 1) : []; }
    for (const st of mod.stars) { const f = fileOf(file, st); const got = f ? exported(f, name, depth + 1) : []; if (got.length && !(got.length > 1 && MODS.get(f).exports.get(name) === undefined && !MODS.get(f).stars.length)) return got; }
    return mod.tops.has(name) ? [`${file}#${name}`] : every(file);   // an export this reader cannot follow: the whole file
  };
  const keysOf = (file, e) => { if (e[0] !== '>') return [`${file}#${e}`]; const [, spec, name] = e.split('>'); const f = fileOf(file, spec); return f ? exported(f, name) : []; };
  for (const [file, mod] of MODS) {
    for (const t of mod.tops) {
      const u = `${file}#${t}`; const to = new Set([`${file}#(module)`]);
      for (const e of mod.edges.get(t) || []) for (const x of keysOf(file, e)) to.add(x);
      to.delete(u); FWD.set(u, to);
      for (const v of to) put(REV, v, u);
    }
    for (const x of mod.uses) for (const ck of keysOf(file, x.c)) push(USES, ck, { by: `${file}#${x.unit}`, attrs: x.attrs, spread: x.spread });
    for (const [k, set] of mod.near) {
      const [t, c] = k.split('|'); const u = `${file}#${t}`; let m = NEAR.get(u); if (!m) NEAR.set(u, m = new Map());
      for (const ck of c === '*' ? ['*'] : keysOf(file, c)) for (const e of set) for (const x of keysOf(file, e)) put(m, ck, x);
    }
  }
}
// The code that draws a page: { id, units, files }, or null when the map's file or component cannot be found.
const reachMemo = new Map();
function reachOf(p) {
  const mod = MODS.get(p.file); if (!mod) return null;
  const names = [...String(p.component || '').matchAll(/[A-Z][A-Za-z0-9_]*/g)].map((m) => m[0]).filter((x) => mod.tops.has(x));
  if (!names.length) return null;
  const id = `${p.file}#${names.join('+')}`;
  if (reachMemo.has(id)) return reachMemo.get(id);
  const roots = names.map((x) => `${p.file}#${x}`);
  const walk = (g, from) => { const seen = new Set(from); const todo = [...from]; while (todo.length) for (const v of g.get(todo.pop()) || []) if (!seen.has(v)) { seen.add(v); todo.push(v); } return seen; };
  const draws = walk(FWD, roots); const holds = walk(REV, roots);
  const near = []; for (const u of holds) for (const [c, set] of NEAR.get(u) || []) if (c === '*' || holds.has(c)) near.push(...set);
  const units = new Set([...draws, ...holds, ...walk(FWD, near)]);
  const r = { id, units, files: new Set([...units].map((u) => u.slice(0, u.indexOf('#')))) };
  reachMemo.set(id, r);
  return r;
}
let REACH = null;         // the code that draws the page being checked, null for the whole source
// A class that is only the default of a prop (pageClass = 'paper dpp-page') is set for the callers that leave the prop out.
const inReach = (x) => {
  if (!REACH) return true;
  const u = `${x.file}#${x.unit}`;
  if (!REACH.units.has(u)) return false;
  return !x.dflt || (USES.get(u) || []).some((use) => REACH.units.has(use.by) && (use.spread || !use.attrs.has(x.dflt)));
};

function parse(file, src) {
  const ast = espree.parse(src, { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true }, range: true });
  const decl = new Map();
  (function link(node, parent) {
    node.up = parent;
    if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier' && node.init) push(decl, node.id.name, node.init);
    for (const k of Object.keys(node)) {
      if (k === 'up') continue;
      const v = node[k];
      if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') link(c, node); }
      else if (v && typeof v.type === 'string') link(v, node);
    }
  })(ast, null);
  return { ast, decl, src };
}
function each(node, fn) {
  fn(node);
  for (const k of Object.keys(node)) {
    if (k === 'up') continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') each(c, fn); }
    else if (v && typeof v.type === 'string') each(v, fn);
  }
}

// The values a small expression can take, when the source says so: { vals:Set, open }.
// `open` is true when a value comes from somewhere this reader cannot see (the chart, a prop).
function valuesOf(node, ctx, depth = 0) {
  const out = { vals: new Set(), open: false };
  const take = (o) => { for (const v of o.vals) out.vals.add(v); if (o.open) out.open = true; };
  if (!node || depth > 4) { out.open = true; return out; }
  switch (node.type) {
    case 'Literal': if (typeof node.value === 'string' || typeof node.value === 'number') out.vals.add(String(node.value)); else if (node.value !== null && node.value !== false) out.open = true; else out.vals.add(''); break;
    case 'TemplateLiteral': if (!node.expressions.length) out.vals.add(node.quasis[0].value.cooked || ''); else out.open = true; break;
    case 'ConditionalExpression': take(valuesOf(node.consequent, ctx, depth + 1)); take(valuesOf(node.alternate, ctx, depth + 1)); break;
    case 'LogicalExpression': if (node.operator === '&&') { out.vals.add(''); take(valuesOf(node.right, ctx, depth + 1)); } else { take(valuesOf(node.left, ctx, depth + 1)); take(valuesOf(node.right, ctx, depth + 1)); } break;
    case 'Identifier': {
      const fromList = paramValues(node, ctx);
      if (fromList) { take(fromList); break; }
      const inits = ctx.decl.get(node.name);
      if (inits && inits.length <= 3) for (const i of inits) take(valuesOf(i, ctx, depth + 1)); else out.open = true;
      break;
    }
    default: out.open = true;
  }
  return out;
}
// A name that is the parameter of a callback of LIST.map(...) takes the members of LIST.
function paramValues(id, ctx) {
  for (let f = id.up; f; f = f.up) {
    if (!isFn(f)) continue;
    let at = null;
    f.params.forEach((p, i) => {
      if (p.type === 'Identifier' && p.name === id.name) at = { i, pick: null };
      if (p.type === 'ArrayPattern') p.elements.forEach((e, j) => { if (e && e.type === 'Identifier' && e.name === id.name) at = { i, pick: j }; });
      if (p.type === 'ObjectPattern') for (const q of p.properties) if (q.type === 'Property' && q.value.type === 'Identifier' && q.value.name === id.name && q.key.type === 'Identifier') at = { i, pick: q.key.name };
    });
    if (!at) continue;
    const call = f.up;
    if (at.i !== 0 || !call || call.type !== 'CallExpression' || call.arguments[0] !== f || call.callee.type !== 'MemberExpression' || !/^(map|forEach|flatMap|filter|some|every|find)$/.test(call.callee.property.name || '')) return null;
    let list = call.callee.object;
    // LIST.filter(...).map(...) and the like still walk the members of LIST.
    while (list.type === 'CallExpression' && list.callee.type === 'MemberExpression' && /^(filter|slice|sort|reverse|concat)$/.test(list.callee.property.name || '')) list = list.callee.object;
    if (list.type === 'Identifier') { const inits = ctx.decl.get(list.name); list = inits && inits.length === 1 ? inits[0] : null; }
    if (!list || list.type !== 'ArrayExpression') return null;
    const out = { vals: new Set(), open: false };
    for (const e of list.elements) {
      let v = e;
      if (v && at.pick != null) v = typeof at.pick === 'number' ? (v.type === 'ArrayExpression' ? v.elements[at.pick] : null) : (v.type === 'ObjectExpression' ? (v.properties.find((q) => q.type === 'Property' && (q.key.name || q.key.value) === at.pick) || {}).value : null);
      if (v && v.type === 'Literal' && (typeof v.value === 'string' || typeof v.value === 'number')) out.vals.add(String(v.value)); else out.open = true;
    }
    return out;
  }
  return null;
}

// The names an open value goes by: `c.k` goes by k, `size` by size. A value built some other way has no name.
function namesOf(node, depth = 0) {
  if (!node || depth > 4) return [];
  switch (node.type) {
    case 'Identifier': return [node.name];
    case 'MemberExpression': return node.computed ? [] : [node.property.name];
    case 'ConditionalExpression': return [...namesOf(node.consequent, depth + 1), ...namesOf(node.alternate, depth + 1)];
    case 'LogicalExpression': return [...namesOf(node.left, depth + 1), ...namesOf(node.right, depth + 1)];
    case 'CallExpression': return node.callee.type === 'MemberExpression' ? namesOf(node.callee.object, depth + 1) : node.arguments[0] ? namesOf(node.arguments[0], depth + 1) : [];
    default: return [];
  }
}
const give = (name, v) => { for (const x of v.vals) if (x) put(IDX.given, name, x); };

// A string built with a template or with +, as a row of parts: a string, or an expression.
function partsOf(node) {
  if (node.type === 'TemplateLiteral') { const out = []; node.quasis.forEach((q, i) => { out.push({ str: q.value.cooked || '' }); if (node.expressions[i]) out.push({ expr: node.expressions[i] }); }); return out; }
  if (node.type === 'BinaryExpression' && node.operator === '+') return [...partsOf(node.left), ...partsOf(node.right)];
  if (node.type === 'Literal' && typeof node.value === 'string') return [{ str: node.value }];
  return [{ expr: node }];
}

// Reads every class an expression can set into `site`.
function readClasses(node, ctx, site, depth = 0) {
  if (!node || depth > 6) return;
  switch (node.type) {
    case 'Literal': if (typeof node.value === 'string') for (const t of words(node.value)) site.toks.add(t); break;
    case 'JSXExpressionContainer': readClasses(node.expression, ctx, site, depth); break;
    case 'TemplateLiteral': case 'BinaryExpression': {
      if (node.type === 'BinaryExpression' && node.operator !== '+') break;
      const parts = partsOf(node);
      parts.forEach((p, i) => {
        if (p.str != null) { for (const t of words(p.str)) site.toks.add(t); return; }
        const left = parts[i - 1] && parts[i - 1].str != null ? parts[i - 1].str : ''; const right = parts[i + 1] && parts[i + 1].str != null ? parts[i + 1].str : '';
        const head = /\S$/.test(left) ? words(left).pop() : ''; const tail = /^\S/.test(right) ? words(right)[0] : '';
        const v = valuesOf(p.expr, ctx);
        for (const x of v.vals) for (const t of words(`${head}${x}${tail}`)) site.toks.add(t);
        if (v.open) { const names = namesOf(p.expr); if (head || tail) site.prefixes.push({ head, tail, names }); else { site.slot = true; for (const x of names) site.names.add(x); } }
        readClasses(p.expr, ctx, site, depth + 1);
      });
      break;
    }
    case 'ConditionalExpression': readClasses(node.consequent, ctx, site, depth + 1); readClasses(node.alternate, ctx, site, depth + 1); break;
    case 'LogicalExpression': if (node.operator !== '&&') readClasses(node.left, ctx, site, depth + 1); readClasses(node.right, ctx, site, depth + 1); break;
    case 'ArrayExpression': for (const e of node.elements) readClasses(e, ctx, site, depth + 1); break;
    case 'ObjectExpression': for (const q of node.properties) if (q.type === 'Property') { const k = q.key.type === 'Identifier' && !q.computed ? q.key.name : q.key.value; if (typeof k === 'string') for (const t of words(k)) site.toks.add(t); } break;
    case 'CallExpression': if (node.callee.type === 'MemberExpression') readClasses(node.callee.object, ctx, site, depth + 1); for (const a of node.arguments) readClasses(a, ctx, site, depth + 1); break;
    case 'ArrowFunctionExpression': case 'FunctionExpression':
      if (node.body.type !== 'BlockStatement') readClasses(node.body, ctx, site, depth + 1);
      else each(node.body, (n) => { if (n.type === 'ReturnStatement' && n.argument) readClasses(n.argument, ctx, site, depth + 1); });
      break;
    case 'Identifier': {
      const v = paramValues(node, ctx);
      if (v) { for (const x of v.vals) for (const t of words(x)) site.toks.add(t); if (v.open) { site.slot = true; site.names.add(node.name); } break; }
      const inits = ctx.decl.get(node.name);
      if (inits && inits.length <= 3 && node.name !== 'undefined') for (const i of inits) readClasses(i, ctx, site, depth + 1); else { site.slot = true; site.names.add(node.name); }
      break;
    }
    case 'MemberExpression': site.slot = true; for (const x of namesOf(node)) site.names.add(x); break;
    default: break;
  }
}
// The classes an expression always sets: the words written out in it, outside any choice.
function alwaysSet(node, ctx, out = new Set(), depth = 0) {
  if (!node || depth > 3) return out;
  if (node.type === 'Literal' && typeof node.value === 'string') for (const t of words(node.value)) out.add(t);
  else if (node.type === 'JSXExpressionContainer') alwaysSet(node.expression, ctx, out, depth);
  else if (node.type === 'TemplateLiteral') for (const q of node.quasis) for (const t of words(q.value.cooked || '')) out.add(t);
  else if (node.type === 'BinaryExpression' && node.operator === '+') { alwaysSet(node.left, ctx, out, depth + 1); alwaysSet(node.right, ctx, out, depth + 1); }
  else if (node.type === 'Identifier') { const inits = ctx.decl.get(node.name); if (inits && inits.length === 1) alwaysSet(inits[0], ctx, out, depth + 1); }
  return out;
}
function addSite(file, tags, node, ctx) {
  const site = { file, unit: unitOf(node), tags, toks: new Set(), prefixes: [], slot: false, names: new Set(), always: alwaysSet(node, ctx) };
  readClasses(node, ctx, site);
  IDX.sites.push(site);
  for (const t of site.toks) push(IDX.siteOf, t, site);
  return site;
}
// The tag of a JSX element: a plain tag, motion.div, or a name that holds a tag (const Tag = go ? 'button' : 'div').
function tagsOf(open, ctx) {
  const n = open.name;
  if (n.type === 'JSXMemberExpression') return /^(motion|m)$/.test(n.object.name || '') ? new Set([n.property.name]) : null;
  if (n.type !== 'JSXIdentifier') return null;
  if (/^[a-z]/.test(n.name)) return new Set([n.name]);
  const v = valuesOf({ type: 'Identifier', name: n.name, up: open }, ctx);
  return !v.open && v.vals.size && [...v.vals].every((x) => /^[a-z][a-z0-9]*$/.test(x)) ? v.vals : null;
}
const compOf = (node) => { for (let f = node.up; f; f = f.up) if (isFn(f)) { const name = f.id ? f.id.name : f.up && f.up.type === 'VariableDeclarator' ? f.up.id.name : null; if (name && /^[A-Z]/.test(name)) return name; } return null; };
const attrName = (a) => (a.name.type === 'JSXNamespacedName' ? `${a.name.namespace.name}:${a.name.name.name}` : a.name.name);
const dashed = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
// An attribute set outside JSX (setAttribute, dataset, a props object): the rest of its element is not there to read.
const loose = (file, name, v, node) => push(IDX.attrs, name, { file, unit: unitOf(node), tags: null, attrs: new Map([[name, v]]) });

function indexFile(file, src) {
  const ctx = parse(file, src); AST.set(file, ctx); readModule(file, ctx.ast);
  const toks = new Set(); const exact = new Set(); const texts = []; const chunks = new Set();
  IDX.fileToks.set(file, toks); IDX.fileExact.set(file, exact); IDX.texts.set(file, texts); IDX.chunks.set(file, chunks);
  const chunk = (s) => { for (const c of String(s).split(/[.,:;!?]/)) if (/[a-z]{2}/i.test(c)) chunks.add(squash(c).toLowerCase()); };
  const str = (s, n) => { exact.add(s); put(IDX.exact, s, file); texts.push(s); const u = `${file}#${unitOf(n)}`; const dflt = n.up.type === 'AssignmentPattern' && n.up.left.type === 'Identifier' && CLASS_NAME.test(n.up.left.name);
    for (const t of words(s)) { toks.add(t); put(IDX.anyTok, t, file); if (!dflt) put(IDX.unitTok, t, u); }
    for (const m of s.matchAll(/<([a-z][a-z0-9]*)\b[^<>]*?\bclass="([^"]*)"/g)) { const site = { file, unit: unitOf(n), tags: new Set([m[1]]), toks: new Set(words(m[2])), prefixes: [], slot: false, names: new Set(), always: new Set(words(m[2])) }; IDX.sites.push(site); for (const t of site.toks) push(IDX.siteOf, t, site); } };
  each(ctx.ast, (n) => {
    switch (n.type) {
      case 'Literal': if (typeof n.value === 'string') str(n.value, n); break;
      case 'TemplateElement': str(n.value.cooked || '', n); if (n.up.expressions.length) chunk(n.value.cooked || ''); break;
      case 'JSXText': if (n.value.trim()) { texts.push(n.value); if (n.up.children.some((c) => c.type === 'JSXExpressionContainer')) chunk(n.value); } break;
      case 'JSXAttribute': {
        const name = attrName(n); const open = n.up; const tags = tagsOf(open, ctx);
        if (name === 'className' || name === 'class') { addSite(file, tags, n.value, ctx); break; }
        if (CLASS_NAME.test(name)) addSite(file, null, n.value, ctx);
        const expr = n.value && n.value.type === 'JSXExpressionContainer' ? n.value.expression : n.value;
        const v = expr ? valuesOf(expr, ctx) : { vals: new Set(), open: false };
        give(name, v);
        if (!open.elem) open.elem = { file, unit: unitOf(open), tags, attrs: new Map() };
        open.elem.attrs.set(name, v); push(IDX.attrs, name, open.elem);
        if (name === 'data-leaf') { const c = compOf(n); if (c) IDX.leafComps.add(c); }
        if (name === 'id' && open.name.type === 'JSXIdentifier' && /^[A-Z]/.test(open.name.name) && expr) {
          const inComp = compOf(n);
          if (expr.type === 'Identifier' && !ctx.decl.has(expr.name) && !paramValues(expr, ctx) && inComp) IDX.passes.push({ from: inComp, to: open.name.name });
          else IDX.ids.push({ file, unit: unitOf(open), comp: open.name.name, parts: partsOf(expr).map((p) => (p.str != null ? p : valuesOf(p.expr, ctx))) });
        }
        break;
      }
      case 'Property': {
        const k = n.key.type === 'Identifier' && !n.computed ? n.key.name : typeof n.key.value === 'string' ? n.key.value : null;
        if (k == null) break;
        IDX.keys.add(k); give(k, valuesOf(n.value, ctx));
        if (CLASS_NAME.test(k) && n.up.type === 'ObjectExpression') addSite(file, null, n.value, ctx);
        if (/^(data-|aria-)|^role$/.test(k) && n.up.type === 'ObjectExpression') loose(file, k, valuesOf(n.value, ctx), n);
        break;
      }
      case 'VariableDeclarator': if (n.id.type === 'Identifier' && n.init) { give(n.id.name, valuesOf(n.init, ctx)); if (CLASS_NAME.test(n.id.name)) addSite(file, null, n.init, ctx); } break;
      case 'AssignmentPattern': if (n.left.type === 'Identifier') { give(n.left.name, valuesOf(n.right, ctx)); if (CLASS_NAME.test(n.left.name)) addSite(file, null, n.right, ctx).dflt = n.left.name; } break;
      case 'CallExpression': {
        const c = n.callee; if (c.type !== 'MemberExpression' || c.computed) break;
        const m = c.property.name;
        if (c.object.type === 'MemberExpression' && c.object.property.name === 'classList') for (const a of n.arguments) addSite(file, null, a, ctx);
        if (/^(set|toggle|remove|has|get)Attribute$/.test(m) && n.arguments[0] && n.arguments[0].type === 'Literal') {
          const name = String(n.arguments[0].value);
          if (name === 'class' && n.arguments[1]) addSite(file, null, n.arguments[1], ctx);
          else loose(file, name, n.arguments[1] && m === 'setAttribute' ? valuesOf(n.arguments[1], ctx) : { vals: new Set(), open: true }, n);
        }
        break;
      }
      case 'AssignmentExpression': {
        const l = n.left; if (l.type !== 'MemberExpression' || l.computed) break;
        if (l.property.name === 'className') addSite(file, null, n.right, ctx);
        if (l.object.type === 'Identifier' && l.object.name === 'window') IDX.winSet.add(l.property.name);
        if (l.object.type === 'MemberExpression' && l.object.property.name === 'dataset') loose(file, `data-${dashed(l.property.name)}`, valuesOf(n.right, ctx), n);
        break;
      }
      default: break;
    }
  });
}

for (const f of filesUnder(SRC)) {
  const r = rel(f);
  if (r.startsWith('src/components/dev/')) continue;
  if (/\.css$/.test(f)) { for (const m of fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) put(IDX.css, m[1], r); continue; }
  if (/\.(jsx?|mjs)$/.test(f)) { try { indexFile(r, fs.readFileSync(f, 'utf8')); } catch (e) { NOT_READ.push(`${r} does not parse (${String(e.message).slice(0, 80)}, line ${e.lineNumber || '?'})`); } }
}

linkUnits();

// ── what the app builds ─────────────────────────────────────────────
// The route list: FLOW of src/App.jsx, worked out by running the expression the app runs.
function routeList() {
  const ctx = AST.get('src/App.jsx'); if (!ctx) return { err: 'src/App.jsx is not there' };
  const init = (ctx.decl.get('FLOW') || [])[0]; if (!init) return { err: 'src/App.jsx holds no FLOW' };
  const local = new Set(); const free = new Set();
  each(init, (n) => { if (isFn(n)) for (const p of n.params) if (p.type === 'Identifier') local.add(p.name); });
  each(init, (n) => { if (n.type === 'Identifier' && !local.has(n.name) && !(n.up.type === 'MemberExpression' && n.up.property === n && !n.up.computed) && !(n.up.type === 'Property' && n.up.key === n)) free.add(n.name); });
  const unknown = [...free].filter((x) => !(x in FLAGS));
  if (unknown.length) return { err: `FLOW of src/App.jsx now reads ${unknown.join(', ')}: give its value in FLAGS at the top of this tool` };
  try { const list = new Function(...free, `return (${ctx.src.slice(init.range[0], init.range[1])});`)(...[...free].map((x) => FLAGS[x])); return Array.isArray(list) ? { list } : { err: 'FLOW of src/App.jsx is not a list' }; }
  catch (e) { return { err: `FLOW of src/App.jsx could not be worked out: ${String(e.message).slice(0, 80)}` }; }
}
const ROUTES = routeList();

// The journey screens: data-screen on an element that carries the class jscreen.
const SCREENS = new Set(); let screensOpen = false;
for (const [file, ctx] of AST) each(ctx.ast, (n) => {
  if (n.type !== 'JSXOpeningElement') return;
  const ds = n.attributes.find((a) => a.type === 'JSXAttribute' && attrName(a) === 'data-screen'); const cn = n.attributes.find((a) => a.type === 'JSXAttribute' && attrName(a) === 'className');
  if (!ds || !cn) return;
  const site = { file, toks: new Set(), prefixes: [], slot: false, names: new Set() }; readClasses(cn.value, ctx, site);
  if (!site.toks.has('jscreen')) return;
  const v = valuesOf(ds.value.type === 'JSXExpressionContainer' ? ds.value.expression : ds.value, ctx);
  for (const x of v.vals) SCREENS.add(x); if (v.open) screensOpen = true;
});

// The reader ids: the id given to the component that draws data-leaf, or to one that hands its id on.
const READERS = new Set(IDX.leafComps);
for (let grew = true; grew;) { grew = false; for (const p of IDX.passes) if (READERS.has(p.to) && !READERS.has(p.from)) { READERS.add(p.from); grew = true; } }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const READER_IDS = IDX.ids.filter((x) => READERS.has(x.comp)).map((x) => {
  const re = new RegExp(`^${x.parts.map((p) => (p.str != null ? esc(p.str) : p.open ? '(.+)' : `(?:${[...p.vals].map(esc).join('|')})`)).join('')}$`);
  return { file: x.file, unit: x.unit, comp: x.comp, re, shown: x.parts.map((p) => (p.str != null ? p.str : p.open ? '${..}' : `(${[...p.vals].join('|')})`)).join(''), slots: x.parts.some((p) => p.open), fixed: x.parts.reduce((n, p) => n + (p.str != null ? p.str.length : 0), 0) };
}).sort((a, b) => b.fixed - a.fixed);

// ── the checks ──────────────────────────────────────────────────────
const used = {};                                   // pattern -> Map(what passed by it -> where: a signal, a field)
let NOW = 'signal'; let QUIET = false;
const allow = (pattern, what) => { if (QUIET) return; const m = (used[pattern] ||= new Map()); m.set(what, new Set([...(m.get(what) || []), NOW])); };

// Is the class still set? Returns { ok, how, file } or { ok:false, why }.
const NONE = new Set();
const classMemo = new Map();
function classFound(c, mates = []) {
  const key = `${REACH ? REACH.id : ''}|${c}|${mates.join(' ')}`;
  if (classMemo.has(key)) { const r = classMemo.get(key); if (r.note) allow(r.how, r.note); return r; }
  const done = (r) => { classMemo.set(key, r); if (r.note) allow(r.how, r.note); return r; };
  const anywhere = IDX.siteOf.get(c) || []; const sites = anywhere.filter(inReach);
  if (sites.length) return done({ ok: true, how: 'set', file: sites[0].file });
  // prefix: a fixed start glued to a value. The rest of the name must be a string the source gives to the name that value goes by
  // (`t-${c.k}` and { k: 'who' }). A value with no name: the rest must be a whole string of that file.
  for (const s of IDX.sites) if (s.prefixes.length && inReach(s)) for (const p of s.prefixes) {
    if (!(c.length > p.head.length + p.tail.length && c.startsWith(p.head) && c.endsWith(p.tail)) || p.head.length + p.tail.length < 2) continue;
    const rest = c.slice(p.head.length, c.length - p.tail.length);
    if (p.names.length ? p.names.some((x) => (IDX.given.get(x) || NONE).has(rest)) : IDX.fileExact.get(s.file).has(rest)) return done({ ok: true, how: 'prefix', file: s.file, note: `${c} (${p.head}\${..}${p.tail} in ${s.file})` });
  }
  // slot: a whole class from a value, beside a class the selector also names. The same rule for the value.
  for (const m of mates) for (const s of IDX.siteOf.get(m) || []) {
    if (s.slot && inReach(s) && (s.names.size ? [...s.names].some((x) => (IDX.given.get(x) || NONE).has(c)) : IDX.fileToks.get(s.file).has(c))) return done({ ok: true, how: 'slot', file: s.file, note: `${c} (beside ${m} in ${s.file})` });
  }
  // string: a class kept in a table or handed on under another name.
  const held = classy(c) ? [...(IDX.unitTok.get(c) || [])].find((u) => !REACH || REACH.units.has(u)) : null;
  if (held) { const file = held.slice(0, held.indexOf('#')); return done({ ok: true, how: 'string', file, note: `${c} (${file})` }); }
  // Set, and not by the code that draws this page: the tab is blind here all the same.
  if (anywhere.length) return done({ ok: false, why: `the code that draws this page does not set it (${[...new Set(anywhere.map((x) => x.file))].slice(0, 2).join(' and ')} does)` });
  const css = IDX.css.get(c);
  return done({ ok: false, why: css ? `no component sets it (a css rule still names it: ${[...css][0]})` : IDX.anyTok.has(c) ? 'no className holds it (a plain word in some string is not enough)' : 'not in the source' });
}
// Is the class on that tag? Fails only when the class is seen on plain tags and never on this one.
function tagFault(tag, classes) {
  let seen = false; const on = new Set();
  for (const c of classes) for (const s of (IDX.siteOf.get(c) || []).filter(inReach)) { seen = true; if (!s.tags) return null; if (s.tags.has(tag)) return null; for (const t of s.tags) on.add(t); }
  if (!seen) return null;                                    // found by a pattern: the tag is not there to read
  return `${tag}.${classes[0]}: the class is on <${[...on].join('>, <')}> and never on <${tag}>`;
}
// The attributes of one compound must sit together on one element, on that tag when the source shows the tag.
function attrFault(attrs, tag) {
  for (const a of attrs) if (!IDX.attrs.get(a.name)) return `the attribute ${a.name} is not in the source`;
  const shown = `${tag || ''}${attrs.map((a) => (a.value == null ? `[${a.name}]` : `[${a.name}="${a.value}"]`)).join('')}`;
  const one = (e, a) => {
    const x = e.attrs.get(a.name);
    if (!x) return null;
    if (a.value == null || x.vals.has(a.value)) return 'set';
    return x.open && IDX.fileExact.get(e.file).has(a.value) ? 'value' : null;
  };
  let other = null;
  for (const e of new Set(attrs.flatMap((a) => IDX.attrs.get(a.name)))) {
    if (tag && e.tags && !e.tags.has(tag)) continue;
    const how = attrs.map((a) => one(e, a));
    if (how.includes(null)) continue;
    if (!inReach(e)) { other = e.file; continue; }
    if (how.includes('value')) allow('value', `${shown} (${e.file})`);
    return null;
  }
  if (other) return `${shown}: the code that draws this page does not set that (${other} does)`;
  return `${shown}: no element sets ${attrs.length > 1 || tag ? 'that together' : 'that value'}`;
}

// A selector, cut into the compounds it names. Each: { tag, classes, id, attrs:[{name, op, value}] }.
function compounds(selector) {
  const out = [];
  const read = (s, not = false) => {
    // The brackets come out first: a value may hold a space, a comma or a sign that would cut the selector.
    const held = []; let rest = s.replace(/\[[^\]]*\]/g, (m) => `\u0002${held.push(m) - 1}\u0003`);
    const inner = [];
    for (let m; (m = rest.match(/:(not|is|where|has)\(([^()]*)\)/));) { inner.push(m[2]); rest = rest.replace(m[0], m[1] === 'not' && /^\.[\w-]+$/.test(m[2].trim()) ? `\u0004${m[2].trim().slice(1)}\u0005` : ' '); }
    const back = (x) => x.replace(/\u0002(\d+)\u0003/g, (_, k) => held[Number(k)]);
    for (const part of rest.split(',')) for (const piece of part.split(/\s*[>+~]\s*|\s+/)) {
      if (!piece) continue;
      const nots = [...piece.matchAll(/\u0004([\w-]+)\u0005/g)].map((m) => m[1]); const bare = piece.replace(/\u0004[\w-]+\u0005/g, '');
      if (!bare) continue;
      const c = { tag: null, classes: [], id: null, attrs: [], raw: back(bare), not, nots };
      let p = back(bare);
      for (let m; (m = p.match(/\[\s*([\w:-]+)\s*(?:([*^$~|]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\s*\]/));) { c.attrs.push({ name: m[1], op: m[2] || null, value: m[2] ? (m[3] ?? m[4] ?? (m[5] || '').trim()) : null }); p = p.replace(m[0], ''); }
      p = p.replace(/::?[a-z-]+(\([^)]*\))?/g, '');
      const t = p.match(/^[a-zA-Z][\w-]*/); if (t) c.tag = t[0].toLowerCase();
      for (const m of p.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) c.classes.push(m[1]);
      const id = p.match(/#([\w-]+)/); if (id) c.id = id[1];
      if (c.classes.length || c.id || c.attrs.length) out.push(c);
    }
    for (const i of inner) read(back(i), true);
  };
  read(String(selector));
  return out;
}
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const OWN = /devbar/;                                        // the dev bar's own names, set in the folder this guard leaves out
function selectorFaults(selector, count) {
  const faults = []; const mine = REACH;
  for (const c of compounds(selector)) {
    REACH = c.not ? null : mine;                             // what :not() names is another page's block: the whole source
    for (const k of c.classes) {
      if (OWN.test(k)) continue;
      count.classes++;
      const r = classFound(k, c.classes.filter((x) => x !== k));
      if (!r.ok) faults.push({ text: `class .${k}: ${r.why}`, cls: k });
    }
    // The classes of one compound sit on one element: each class set whole must share a className with another of
    // them, or sit in one that is put together from parts (a slot, a glued start), where the others can come in.
    if (!c.not && c.classes.length > 1 && c.classes.every((k) => OWN.test(k) || classFound(k, c.classes.filter((x) => x !== k)).ok)) {
      const built = (x) => x.slot || x.prefixes.length > 0;
      const mine = (k) => (IDX.siteOf.get(k) || []).filter(inReach);
      for (const k of c.classes) {
        const others = c.classes.filter((x) => x !== k); const at = mine(k);
        if (!at.length || classFound(k, others).how !== 'set') continue;
        count.together = (count.together || 0) + 1;
        if (at.some((x) => built(x) || others.some((o) => x.toks.has(o))) || others.some((o) => mine(o).some(built))) continue;
        faults.push({ text: `${c.raw}: .${k} is set (${at[0].file}), and never on an element with .${others.join(' or .')}`, cls: k });
        break;
      }
    }
    // .al-behind:not(.al-card): the class must be set on some element that does not always carry the other.
    if (!c.not && c.nots.length) for (const k of c.classes) {
      const at = (IDX.siteOf.get(k) || []).filter(inReach);
      if (!at.length || at.some((x) => !c.nots.some((n) => x.always.has(n)))) continue;
      faults.push({ text: `${c.raw}:not(.${c.nots.join('):not(.')}): .${k} is set (${at[0].file}), and only on an element that always carries .${c.nots.find((n) => at.every((x) => x.always.has(n))) || c.nots[0]}`, cls: k });
      break;
    }
    if (c.tag && c.classes.length && c.classes.every((k) => classFound(k, c.classes.filter((x) => x !== k)).ok)) {
      count.tags++;
      const f = tagFault(c.tag, c.classes);
      if (f) faults.push({ text: f });
      else if (!c.classes.some((k) => (IDX.siteOf.get(k) || []).some((s) => inReach(s) && s.tags && s.tags.has(c.tag)))) allow('tag', `${c.tag}.${c.classes[0]}`);
    }
    if (c.id) { count.attrs++; if (!(IDX.attrs.get('id') || []).some((e) => inReach(e) && e.attrs.get('id').vals.has(c.id))) faults.push({ text: `id #${c.id} is not in the source` }); }
    const rest = [];
    for (const a of c.attrs) {
      if (OWN.test(a.name)) continue;
      count.attrs++;
      if (a.name === 'style' && a.op === '*=') {             // an inline style, written in JSX as style={{ justifyContent: 'flex-end' }}
        const [prop, val] = a.value.split(':').map((x) => x.trim());
        if (!IDX.keys.has(camel(prop)) || (val && !IDX.exact.has(val))) faults.push({ text: `style ${a.value}: no element sets it` });
        continue;
      }
      rest.push({ name: a.name, value: a.op === '=' ? a.value : null });
    }
    if (rest.length) { const f = attrFault(rest, c.tag); if (f) faults.push({ text: f }); }
  }
  REACH = mine;
  return faults;
}

// The words of a text test. The regex must match a string, or each run of plain letters must be in one.
let stationTexts = null;
const station = () => {
  if (stationTexts) return stationTexts;
  stationTexts = [];
  const grab = (v) => { if (typeof v === 'string') { if (v.length <= LABEL) stationTexts.push(v); } else if (Array.isArray(v)) v.forEach(grab); else if (v && typeof v === 'object') Object.values(v).forEach(grab); };
  if (fs.existsSync(STATION)) for (const f of filesUnder(STATION)) if (/\.json$/.test(f) && !/\.template\.json$/.test(f)) { try { grab(JSON.parse(fs.readFileSync(f, 'utf8'))); } catch { /* not JSON */ } }
  return stationTexts;
};
const LABEL = 60;                                            // a label or a heading is no longer than this
const allTexts = () => (allTexts.memo ||= [...IDX.texts.values()].flat().filter((x) => squash(x).length <= LABEL));
// The top-level alternatives of a regex, and the runs of plain letters of one of them.
function alternatives(src) { const out = []; let depth = 0; let cur = ''; for (let i = 0; i < src.length; i++) { const ch = src[i]; if (ch === '\\') { cur += ch + (src[++i] || ''); continue; } if (ch === '(' || ch === '[') depth++; if (ch === ')' || ch === ']') depth--; if (ch === '|' && depth === 0) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; }
function plainRuns(src) {
  const runs = []; let cur = '';
  const cut = () => { if (squash(cur).length >= 2) runs.push(squash(cur)); cur = ''; };
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '\\') { const nx = src[++i] || ''; if (/[a-zA-Z0-9]/.test(nx)) cut(); else cur += nx; continue; }
    if (ch === '[') { cut(); while (i < src.length && src[i] !== ']') i++; if (/[*+?{]/.test(src[i + 1] || '')) i++; continue; }
    if (ch === '(') { cut(); let d = 1; while (d && ++i < src.length) { if (src[i] === '\\') i++; else if (src[i] === '(') d++; else if (src[i] === ')') d--; } if (/[*+?{]/.test(src[i + 1] || '')) i++; continue; }
    if (/[*+?]/.test(ch)) { cur = cur.slice(0, -1); cut(); continue; }
    if (ch === '{') { cur = cur.slice(0, -1); cut(); while (i < src.length && src[i] !== '}') i++; continue; }
    if (/[\^$.|)]/.test(ch)) { cut(); continue; }
    cur += ch;
  }
  cut();
  return runs;
}
function textFault(reSrc, file, pageId) {
  const own = IDX.texts.get(file) || [];
  const low = (list) => (list.low ||= list.map((x) => flat(x).toLowerCase()));
  for (const alt of alternatives(reSrc)) {
    let re; try { re = new RegExp(alt, 'i'); } catch { return `/${reSrc}/ is not a regex`; }
    const hit = (list) => list.some((x) => re.test(flat(x)));
    if (hit(own)) continue;                                  // a string of the page's own file reads so
    const runs = plainRuns(alt);
    // The words stand beside a value ({n} of 3): a run of the regex must hold the fixed words that stand beside a value.
    // "of 3" lies over "{n} of {all}": the fixed words are whole words of the run, and what is left of the run is at its ends.
    const overSlot = (run) => { const want = wordsOf(run); return [...(IDX.chunks.get(file) || [])].some((c) => { const have = wordsOf(c); const at = want.findIndex((_, i) => have.every((h, k) => want[i + k] === h)); return have.length > 0 && at >= 0 && (at === 0 || at + have.length === want.length); }); };
    if (runs.length && runs.every((run) => low(own).some((x) => x.includes(run.toLowerCase())) || overSlot(run))) { allow('pieces', `/${alt}/ as ${runs.map((r) => `"${r}"`).join(' and ')} in ${file}`); continue; }
    // In another file, or in the station: a label is short, so only a short string counts (a word inside a paragraph proves nothing).
    const other = [...IDX.texts].find(([, list]) => list.some((x) => squash(x).length <= LABEL && re.test(flat(x))));
    if (hit(allTexts())) { allow('elsewhere', `${pageId}: /${alt}/ is not in ${file || 'the file of the page'}, a label of ${other ? other[0] : 'the source'} reads so`); continue; }
    if (hit(station())) { allow('elsewhere', `${pageId}: /${alt}/ is not in ${file || 'the file of the page'}, a line of the station's JSON reads so`); continue; }
    // A frame of the station with its fill-ins ({n} of {N}, read through the loader since B26 G4): a run of the regex must lie over the fixed
    // words beside a fill-in, as over the fixed words beside a value in code (overSlot above).
    const overFrame = (run) => { const want = wordsOf(run); return station().some((x) => /\{[^{}]+\}/.test(x) && x.split(/\{[^{}]+\}/).some((c) => { const have = wordsOf(c); const at = want.findIndex((_, i) => have.every((h, k) => want[i + k] === h)); return have.length > 0 && at >= 0 && (at === 0 || at + have.length === want.length); })); };
    if (runs.length && runs.every(overFrame)) { allow('slot', `${pageId}: /${alt}/ lies over the fixed words beside a fill-in of a frame of the station`); continue; }
    if (!runs.length) { allow('pieces', `/${alt}/ holds no plain words to look for`); continue; }
    return `the words /${alt}/ are in no string of the source or the station`;
  }
  return null;
}

// A reader id: every id the regex stands for must be one a component can give.
function expand(src) {                                       // the strings a simple regex stands for, or null
  let s = src; const open = !/\$$/.test(s); if (!/^\^/.test(s)) return null;
  s = s.replace(/^\^/, '').replace(/\$$/, '');
  let outs = ['']; let i = 0;
  const seq = () => { let acc = ['']; for (; i < s.length; i++) { const ch = s[i]; if (ch === ')' || ch === '|') break; if (ch === '(') { i++; const alts = []; for (;;) { alts.push(...seq()); if (s[i] === '|') { i++; continue; } break; } if (s[i] !== ')') return null; acc = acc.flatMap((a) => alts.map((b) => a + b)); continue; } if (ch === '\\') { const nx = s[++i]; if (/[a-zA-Z0-9]/.test(nx)) throw new Error('class'); acc = acc.map((a) => a + nx); continue; } if (/[[\]{}*+?.^$]/.test(ch)) throw new Error('not simple'); acc = acc.map((a) => a + ch); if (acc.length > 400) throw new Error('too many'); } return acc; };
  try { outs = seq(); if (i < s.length || !outs) return null; } catch { return null; }
  return outs.map((x) => ({ id: open ? `${x}\u0001` : x, shown: open ? `${x}..` : x }));
}
function readerFaults(reSrc) {
  const faults = [];
  const wanted = expand(reSrc);
  if (!wanted) {
    // Not a simple regex: some id a component can give must match it.
    let re; try { re = new RegExp(reSrc); } catch { return [`/${reSrc}/ is not a regex`]; }
    if (!READER_IDS.some((r) => re.test(r.shown.replace(/\$\{\.\.\}/g, 'x')))) faults.push(`reader /${reSrc}/: no component gives its reader such an id`);
    return faults;
  }
  for (const w of wanted) {
    const any = READER_IDS.map((r) => ({ r, m: w.id.match(r.re) })).filter((x) => x.m); const from = any.filter((x) => inReach(x.r));
    if (!from.length) { faults.push(any.length ? `reader id ${w.shown}: the code that draws this page gives no reader that id (${any[0].r.file} does)` : `reader id ${w.shown}: no component gives its reader an id of this form`); continue; }
    if (from.some((x) => !x.r.slots)) continue;
    // The id has a slot. A value the regex names for it must be a string or a key of the source.
    const good = from.find((x) => x.m.slice(1).every((v) => { const val = v.replace(/\u0001/g, ''); return !val || v.includes('\u0001') || IDX.exact.has(val) || IDX.keys.has(val) || IDX.anyTok.has(val); }));
    if (good) allow('idslot', `${w.shown} (${good.r.shown} in ${good.r.file})`);
    else faults.push(`reader id ${w.shown}: ${from[0].r.shown} in ${from[0].r.file} has the form, and the value in its slot is no string of the source`);
  }
  return faults;
}

// What schemaPage.js itself reads the page with: the selectors and window names inside these names of the file.
function tabFaults(count) {
  const faults = [];
  const file = path.join(APP, TAB_FILE);
  if (!fs.existsSync(file)) return [`${TAB_FILE} is not there`];
  const ctx = parse(TAB_FILE, fs.readFileSync(file, 'utf8'));
  for (const name of ['OFF', 'guideNow', 'tabsNow', 'readerNow', 'hashNow', 'snapshot']) {
    const init = (ctx.decl.get(name) || [])[0]; let fn = init;
    if (!fn) each(ctx.ast, (n) => { if (n.type === 'FunctionDeclaration' && n.id.name === name) fn = n; });
    if (!fn) { faults.push(`${TAB_FILE} holds no ${name} any more: teach this guard how the tab reads the page now`); continue; }
    each(fn, (n) => {
      if (n.type === 'Literal' && typeof n.value === 'string') {
        const isAttr = n.up.type === 'CallExpression' && n.up.callee.type === 'MemberExpression' && /Attribute$/.test(n.up.callee.property.name || '');
        if (isAttr) { count.attrs++; const f = OWN.test(n.value) ? null : attrFault([{ name: n.value, value: null }], null); if (f) faults.push(`${name}: ${f}`); }
        else if (/[.[]/.test(n.value) && !/^\W*$/.test(n.value)) for (const f of selectorFaults(n.value, count)) faults.push(`${name}: ${f.text}`);
      }
      if (n.type === 'MemberExpression' && n.object.type === 'Identifier' && n.object.name === 'window' && !n.computed && /^__/.test(n.property.name)) { count.names++; if (!IDX.winSet.has(n.property.name)) faults.push(`${name}: the app no longer sets window.${n.property.name}`); }
    });
  }
  return faults;
}

// A field's path. Returns { faults, later } where `later` are the classes after the first that are not found.
function fieldFaults(sel, count) {
  if (!sel || /^\(from code\)/.test(sel)) { count.nopath++; return { faults: [], later: [] }; }
  if (/[[\]]/.test(sel)) { count.byhand++; return { faults: selectorFaults(sel, count), later: [] }; }
  const faults = []; const later = [];
  for (const step of sel.split(/\s*>\s*/).flatMap((x) => x.trim().split(/\s+/)).filter(Boolean)) {
    const s = step.replace(/::[a-z]+$/, '');
    if (/^[a-z0-9]+~\d+\/\d+(\/[a-z]+)*$/i.test(s)) { count.font++; continue; }
    const [tag, ...cls] = s.split('.');
    const plain = cls.filter((c) => !/[{#]/.test(c));
    if (plain.length) {
      count.classes++;
      const r = classFound(plain[0], plain.slice(1));
      if (!r.ok) faults.push({ text: `class .${plain[0]} of the step ${s}: ${r.why}`, cls: plain[0] });
      else { count.tags++; const f = tagFault(tag, [plain[0]]); if (f) faults.push({ text: `step ${s}: ${f}` }); else if (!(IDX.siteOf.get(plain[0]) || []).some((x) => inReach(x) && x.tags && x.tags.has(tag))) allow('tag', `${tag}.${plain[0]}`); }
      for (const c of plain.slice(1)) if (!classFound(c, plain.filter((x) => x !== c)).ok) later.push(`${s}: .${c}`);
    }
    for (const c of cls.filter((x) => /[{#]/.test(x))) {
      const stem = c.split(/[{#]/)[0]; if (stem.length < 2) continue;
      count.classes++;
      const ok = [...IDX.siteOf.keys()].some((k) => k.includes(stem)) || IDX.sites.some((x) => x.prefixes.some((p) => p.head.includes(stem)));
      if (!ok) faults.push({ text: `the start ${stem} of the class ${c} of the step ${s}: no class of the source holds it`, cls: stem });
    }
  }
  return { faults, later };
}

// ── --blame: the file a missing name was last in ────────────────────
const blameMemo = new Map();
function lastFile(token) {
  if (!BLAME) return '';
  if (blameMemo.has(token)) return blameMemo.get(token);
  const r = spawnSync('git', ['log', '-n', '1', `-S${token}`, '--format=%h %cs', '--name-only', '--', 'Elementum_App/src', ':(exclude)Elementum_App/src/components/dev', ':(exclude)*.css'], { cwd: REPO, encoding: 'utf8', timeout: 30000 });
  const lines = (r.stdout || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const files = lines.slice(1).filter((f) => !f.includes('components/dev/'));
  const out = r.status === 0 && lines.length ? ` [last in ${(files.find((f) => /\.jsx?$/.test(f)) || files[0] || lines[1] || '?').replace(/^Elementum_App\//, '')}, commit ${lines[0]}]` : ' [git cannot tell]';
  blameMemo.set(token, out);
  return out;
}
const say = (f) => `${f.text || f}${f.cls ? lastFile(f.cls) : ''}`;
const cap = (list) => (VERBOSE || list.length <= 6 ? list.join(' | ') : `${list.slice(0, 6).join(' | ')} | and ${list.length - 6} more (--verbose lists them)`);

// ── run ─────────────────────────────────────────────────────────────
let pages;
try { pages = JSON.parse(fs.readFileSync(PAGES_FILE, 'utf8')).pages; } catch (e) { console.error(`qa-schema-static: ${path.relative(REPO, PAGES_FILE)} cannot be read (${String(e.message).slice(0, 80)})`); process.exit(2); }
const sig = { classes: 0, tags: 0, together: 0, attrs: 0, names: 0, routes: 0, screens: 0, readers: 0, texts: 0 };
const fld = { classes: 0, tags: 0, attrs: 0, names: 0, font: 0, nopath: 0, byhand: 0 };
const untied = [];       // pages the map ties to no file and component of the source
const outside = [];      // fields with a piece that only code outside the page's own sets
const lines = []; let failPages = 0; let failPieces = 0; let warnPages = 0; let warnFields = 0; let fields = 0; const laterAll = [];

const tab = tabFaults(sig);
if (tab.length) { failPages++; failPieces += tab.length; lines.push(`FAIL (the tab itself, ${TAB_FILE})  ${tab.join(' | ')}`); }
if (NOT_READ.length) { failPages++; failPieces += NOT_READ.length; lines.push(`FAIL (the source)  ${NOT_READ.join(' | ')}`); }
if (ROUTES.err) { failPages++; failPieces++; lines.push(`FAIL (every page told by its route)  ${ROUTES.err}`); }

for (const p of pages) {
  NOW = 'signal';
  const t = (p.signal && p.signal.test) || null; const bad = [];
  const add = (key, list) => { for (const f of list) bad.push(`${key}: ${say(f)}`); };
  // The page's own pieces are looked for in the code that draws it. What it names of other pages (absent, no_text)
  // is looked for in the whole source. A page the map ties to no file and component keeps the whole source.
  const reach = reachOf(p); if (!reach) untied.push(p.id);
  const own = (fn) => { REACH = reach; try { return fn(); } finally { REACH = null; } };
  if (!t) bad.push('the page has no signal.test');
  else {
    if (t.hash != null && ROUTES.list) { sig.routes++; if (!ROUTES.list.includes(t.hash)) bad.push(`hash: the route ${t.hash} is not in FLOW of src/App.jsx`); }
    if (t.screen != null) { sig.screens++; if (!SCREENS.has(t.screen)) bad.push(`screen: no .jscreen element carries data-screen="${t.screen}"${screensOpen ? ' (one takes its name from a value this guard cannot read)' : ''}`); }
    if (t.reader != null) { sig.readers++; add('reader', own(() => readerFaults(t.reader))); }
    if (t.visible != null) add('visible', own(() => selectorFaults(t.visible, sig)));
    for (const s of t.absent || []) add('absent', selectorFaults(s, sig));
    for (const [key, list] of [['text', t.text ? [t.text] : []], ['no_text', t.no_text || []]]) for (const x of list) {
      add(key, key === 'text' ? own(() => selectorFaults(x.sel, sig)) : selectorFaults(x.sel, sig)); sig.texts++;
      const f = textFault(x.re, p.file, p.id); if (f) bad.push(`${key}: ${f}`);
    }
    for (const key of ['guide', 'tab', 'no_tab']) if (typeof t[key] === 'string') { sig.texts++; const f = textFault(t[key], p.file, p.id); if (f) bad.push(`${key}: ${f}`); }
  }
  if (bad.length) { failPages++; failPieces += bad.length; lines.push(`FAIL ${p.id}  ${cap(bad)}`); }
  const warn = []; NOW = 'field';
  for (const f of p.fields || []) {
    fields++;
    // A field's path runs through the shell and the reader around the page, and through pieces a holder draws beside
    // it, so a field keeps the whole source. How many fields the page's own code does not cover is counted, not warned.
    const r = fieldFaults(f.sel, fld);
    QUIET = true; if (reach && !r.faults.length && own(() => fieldFaults(f.sel, { ...fld })).faults.length) outside.push(`${p.id} · ${f.field}`); QUIET = false;
    for (const x of r.later) laterAll.push(`${p.id} · ${f.field} · ${x}`);
    if (r.faults.length) { warnFields++; warn.push(`field "${f.field}": ${r.faults.map(say).join(', ')}`); }
  }
  if (warn.length) { warnPages++; lines.push(`warn ${p.id}  ${cap(warn)}`); }
}

for (const l of lines.filter((x) => x.startsWith('FAIL'))) console.log(l);
for (const l of lines.filter((x) => x.startsWith('warn'))) console.log(l);
for (const [x] of used.elsewhere || []) console.log(`note ${x}`);
if (untied.length) console.log(`warn ${untied.length} pages are tied to no file and component of the source, and are held against the whole source, where a rename in one file can pass: ${untied.join(', ')}. Correct the file and the component of each page in Reading/Database/datamap/pages.json, then run node tools/build-data-var-map.mjs.`);
if (VERBOSE) {
  console.log(`\nFields with a piece of their path that the code of their page does not set, and other code does (${outside.length}). Not warned about:`);
  for (const x of outside) console.log(`  ${x}`);
  console.log(`\nLater classes of a step that are not set as written (${laterAll.length}). The tab finds these fields by its looser try:`);
  for (const x of laterAll) console.log(`  ${x}`);
  for (const [k, v] of Object.entries(used)) { console.log(`\nPassed by the pattern "${k}" (${v.size}):`); for (const [x, where] of v) console.log(`  ${x}  [${[...where].join(', ')}]`); }
}
const inSignal = (v) => [...v.values()].filter((w) => w.has('signal')).length;
const byPattern = Object.entries(used).map(([k, v]) => `${k} ${v.size} (${inSignal(v)} in a signal)`).join(', ') || 'none';
const sigN = sig.classes + sig.tags + sig.together + sig.attrs + sig.names + sig.routes + sig.screens + sig.readers + sig.texts;
const fldN = fld.classes + fld.tags + fld.attrs;
console.log(`${lines.length ? '\n' : ''}SCHEMA STATIC ${failPieces ? 'FAIL' : 'PASS'}: ${pages.length} pages. Signals: ${sigN} pieces read (${sig.classes} classes, ${sig.tags} tags with a class, ${sig.together} classes that must sit together, ${sig.attrs} attributes, ${sig.routes} routes, ${sig.screens} screens, ${sig.readers} reader ids, ${sig.texts} texts, ${sig.names} window names), ${failPieces} missing on ${failPages} pages. ${pages.length - untied.length} pages held against the code that draws them, ${untied.length} against the whole source. `
  + `Fields: ${fields} (${fld.nopath} with no path, ${fld.byhand} written by hand), ${fldN} pieces read, ${warnFields} fields with a missing piece on ${warnPages} pages (warnings). ${laterAll.length} later classes not set as written and ${outside.length} fields the page's own code does not cover, not warned about. `
  + `Passed by a pattern: ${byPattern}. ${IDX.sites.length} places that set a class in ${AST.size} files, ${ROUTES.list ? ROUTES.list.length : 0} routes, ${SCREENS.size} screens, ${READER_IDS.length} reader ids. ${((Date.now() - T0) / 1000).toFixed(1)}s.`);
process.exit(failPieces ? 1 : 0);
