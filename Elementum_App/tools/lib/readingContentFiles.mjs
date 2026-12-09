// ===================================================================
// ELEMENTUM · the content files on disk, read whole (B26, 9 December 2026)
// ===================================================================
// The one content file is kept in parts (tools/build-reading-content.mjs): src/content/reading-content.json, which
// every build ships, and src/content/reading-content.dev.json, the units the data variable map marks dev only, which
// only the design pass reads and the live build never holds. A node tool that wants every unit (a check, a value
// proof, a count) reads them through here: it gets the files and the whole, joined as the loader joins them.
// No unit sits in two parts: a unit met twice stops the read.
//   const { whole, main, parts } = readContentFiles(appDir)
//   whole: { variables, out_of_reach, counts, digest, format }   every unit, in the shape the file had before the split
//   main:  the parsed reading-content.json        parts: { dev: the parsed reading-content.dev.json, ... }
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';

export const CONTENT_DIR = ['src', 'content'];
export const MAIN_NAME = 'reading-content.json';

// every unit of a `variables` tree as [variable, sign, member, form, alternate, words]
export function* unitsOf(variables) {
  for (const [id, signs] of Object.entries(variables || {})) for (const [g, members] of Object.entries(signs || {})) for (const [m, forms] of Object.entries(members || {})) for (const [f, alts] of Object.entries(forms || {})) for (const [a, w] of Object.entries(alts || {})) yield [id, g, m, f, a, w];
}
const sorted = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sorted(o[k])])) : o);

// the units of several `variables` trees as one tree, keys sorted. A unit in two of them stops the join.
export function joinVariables(trees) {
  const out = {};
  for (const [name, variables] of trees) for (const [id, g, m, f, a, w] of unitsOf(variables)) {
    const cell = ((((out[id] ||= {})[g] ||= {})[m] ||= {})[f] ||= {});
    if (a in cell) throw new Error(`reading content: the unit ${id} > ${g} > ${m} > ${f} > ${a} sits in two parts (met again in ${name})`);
    cell[a] = w;
  }
  return sorted(out);
}
export function joinOutOfReach(lists) {
  const out = {};
  for (const l of lists) for (const [id, cells] of Object.entries(l || {})) (out[id] ||= []).push(...cells);
  return Object.fromEntries(Object.keys(out).sort().map((id) => [id, out[id].sort((x, y) => (JSON.stringify(x) < JSON.stringify(y) ? -1 : 1))]));
}

export function readContentFiles(appDir) {
  const dir = path.join(appDir, ...CONTENT_DIR);
  const main = JSON.parse(fs.readFileSync(path.join(dir, MAIN_NAME), 'utf8'));
  const parts = {};
  for (const [name, p] of Object.entries(main.parts || {})) parts[name] = JSON.parse(fs.readFileSync(path.join(dir, p.file), 'utf8'));
  const variables = joinVariables([[MAIN_NAME, main.variables], ...Object.entries(parts).map(([n, p]) => [main.parts[n].file, p.variables])]);
  const out_of_reach = joinOutOfReach([main.out_of_reach, ...Object.values(parts).map((p) => p.out_of_reach)]);
  const units = [...unitsOf(variables)].length;
  return { main, parts, whole: { format: main.format, digest: main.digest, counts: { variables: Object.keys(variables).length, units, out_of_reach: Object.values(out_of_reach).reduce((n, l) => n + l.length, 0) }, variables, out_of_reach } };
}
