// ===================================================================
// ELEMENTUM · the reading content core (B26 L0, 7 December 2026)
// ===================================================================
// How a parsed reading-content file is read: createReadingContent(data) and fill(). Plain JavaScript that imports
// nothing, so it can be shared by the two doors to the words without pulling either file in:
//   readingContentLoader.js   the whole file (reading-content.json), in a chunk of its own that loads with the app core
//   readingContentEager.js    the short early slice (reading-content.eager.json) for the screens that load first
// A native app's JS runtime reuses it as it is. The address and the fill-ins are described in readingContentLoader.js.
// Moved here from readingContentLoader.js, which re-exports it. Part 6 added onMiss (below).
// ===================================================================
export const NONE = '-';

// Resolve the fill-ins of a line the way the app does today: `{name}` takes values[name].
// A token with no value is kept as it is (depthResolve.js, journeyData.js fillT), or with
// { missing: 'empty' } becomes nothing (chaptersResolve.js). A token is any text but braces
// between braces, so `{the archetype}` is one (journeyData.js fillT).
export function fill(text, values = {}, { missing = 'keep' } = {}) {
  if (typeof text !== 'string') return text;
  return text.replace(/\{([^{}]+)\}/g, (token, name) => (values[name] != null ? String(values[name]) : missing === 'empty' ? '' : token));
}

const freeze = (o) => {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); for (const v of Object.values(o)) freeze(v); }
  return o;
};
const own = (o, k) => o != null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);

// A miss: unit() gives null when nothing stands at the address, as before. A caller that prints unit() straight into a
// screen then shows an empty place where the old code showed a word. So the maker of a reader can pass
// { onMiss(address) }: it is called for every miss the caller did not say it expects. A caller says so with the
// `missing` option (it then also says what a fill-in with no value becomes) or with { optional: true } (a line that is
// there for some members only). The two web doors pass an onMiss that writes to the console in dev builds
// (readingContentLoader.js, readingContentEager.js). tools/qa-reading-content.mjs holds all of this in npm run check.
//
// The parts (9 December 2026). The content is kept in more than one file: reading-content.json, which every build
// ships, and the dev only part reading-content.dev.json, which only the code of the design pass imports, so the live
// build never holds it (readingContentDev.js). A reader starts with the file and takes a part with addPart(part), or
// with { parts: [part] } when it is made (a node tool, a native app that bundles both files). After that unit() gives
// the part's units like any other: the address of a unit does not say which file it is kept in. No unit sits in two
// parts: a part that brings a unit the reader holds is refused whole. A part that is not the one the file was built
// with (the file names each part's digest) is refused too.
export function createReadingContent(data, { onMiss, parts = [] } = {}) {
  if (!data || typeof data !== 'object' || !data.variables) throw new Error('reading content: not a reading-content file');
  const vars = {};                 // variable > sign > member > form > alternate > words: the reader's own tree, grown by each part
  const off = new Map();           // variable > the cells marked out of reach
  const joined = new Map();        // the name of each part taken > its digest
  const snaps = new Map();         // units(): a frozen copy of a sign's members, made once until a part is taken
  const cells = function* (variables) { for (const [id, signs] of Object.entries(variables)) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [fm, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) yield [id, g, m, fm, a, w]; };
  const at = (id, g, m, fm) => (own(vars, id) && own(vars[id], g) && own(vars[id][g], m) && own(vars[id][g][m], fm) ? vars[id][g][m][fm] : null);
  const take = (d, name) => {
    // first the check, then the join: a part that brings a unit already held leaves the reader as it was
    for (const [id, g, m, fm, a] of cells(d.variables)) if (own(at(id, g, m, fm), a)) throw new Error(`reading content: the unit ${id} > ${g} > ${m} > ${fm} > ${a} sits in two parts (${name} brings it again)`);
    const step = (o, k) => (own(o, k) ? o[k] : Object.defineProperty(o, k, { value: {}, enumerable: true, writable: true, configurable: true })[k]);
    for (const [id, g, m, fm, a, w] of cells(d.variables)) Object.defineProperty(step(step(step(step(vars, id), g), m), fm), a, { value: w, enumerable: true, writable: true, configurable: true });
    for (const [id, list] of Object.entries(d.out_of_reach || {})) { const set = off.get(id) || new Set(); for (const c of list) set.add(JSON.stringify(c)); off.set(id, set); }
    snaps.clear();
  };
  take(data, 'the file');
  const isOut = (variable, member, form = NONE, alternate = NONE, sign = NONE) => Boolean(off.get(variable)?.has(JSON.stringify([sign, member, form, alternate])));
  const has = (variable) => own(vars, variable);
  // the members of one sign of a variable ('-': a variable not written per year sign)
  const ofSign = (variable, sign = NONE) => (has(variable) && own(vars[variable], sign) ? vars[variable][sign] : null);
  const api = {
    format: data.format,
    digest: data.digest,
    counts: data.counts,
    has,
    variables: () => Object.keys(vars),
    // the year signs a variable is written for ([] for a variable not written per sign)
    signs: (variable) => (has(variable) ? Object.keys(vars[variable]).filter((s) => s !== NONE).sort() : []),
    // the members of one sign of a variable, with their forms and alternates: a frozen copy, so a caller cannot change a word
    units: (variable, { sign = NONE } = {}) => {
      const m = ofSign(variable, sign); if (!m) return null;
      const k = `${variable}\u0000${sign}`;
      if (!snaps.has(k)) snaps.set(k, freeze(JSON.parse(JSON.stringify(m))));
      return snaps.get(k);
    },
    // the members of a variable. A member all of whose units no reader reaches is left out unless { outOfReach: true }.
    members: (variable, { sign = NONE, outOfReach = false } = {}) => {
      const m = ofSign(variable, sign) || {};
      return Object.keys(m).filter((x) => outOfReach || !Object.entries(m[x]).every(([f, alts]) => Object.keys(alts).every((a) => isOut(variable, x, f, a, sign)))).sort();
    },
    isOutOfReach: (variable, member, form = NONE, alternate = NONE, { sign = NONE } = {}) => isOut(variable, member, form, alternate, sign),
    unit(variable, member, form = NONE, alternate = NONE, { sign = NONE, values, missing, optional } = {}) {
      const m = ofSign(variable, sign);
      const words = own(m, member) && own(m[member], form) && own(m[member][form], alternate) ? m[member][form][alternate] : undefined;
      if (typeof words !== 'string') {
        if (onMiss && missing === undefined && !optional) onMiss({ variable, member, form, alternate, sign });
        return null;
      }
      return values ? fill(words, values, { missing }) : words;
    },
    fill,
    // the parts taken so far, by name
    parts: () => [...joined.keys()],
    // take a part (see above). Taking the same part again does nothing.
    addPart(part) {
      if (!part || typeof part !== 'object' || !part.variables || typeof part.part !== 'string') throw new Error('reading content: not a part of a reading-content file');
      if (joined.has(part.part)) { if (joined.get(part.part) === part.digest) return api; throw new Error(`reading content: another part "${part.part}" is joined already`); }
      const told = data.parts ? data.parts[part.part] : null;
      if (data.parts && !told) throw new Error(`reading content: the file names no part "${part.part}"`);
      if (told && told.digest !== part.digest) throw new Error(`reading content: the part "${part.part}" is not the one the file was built with. Build both again: node tools/build-reading-content.mjs`);
      take(part, `the part "${part.part}"`);
      joined.set(part.part, part.digest);
      return api;
    },
  };
  for (const p of parts) api.addPart(p);
  return api;
}

// A part joined to a reader, and the reader's unit(): one call a bundler can drop whole. The door of a part exports
// `unit` as /* @__PURE__ */ joinPart(reader, PART): a build in which no code that is reached uses that export holds
// neither the call nor the part (readingContentDev.js).
export function joinPart(reader, part) {
  return reader.addPart(part).unit;
}
