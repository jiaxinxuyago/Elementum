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
export function createReadingContent(data, { onMiss } = {}) {
  if (!data || typeof data !== 'object' || !data.variables) throw new Error('reading content: not a reading-content file');
  const vars = freeze(data.variables);
  const off = new Map(Object.entries(data.out_of_reach || {}).map(([id, list]) => [id, new Set(list.map((a) => JSON.stringify(a)))]));
  const isOut = (variable, member, form = NONE, alternate = NONE, sign = NONE) => Boolean(off.get(variable)?.has(JSON.stringify([sign, member, form, alternate])));
  const has = (variable) => own(vars, variable);
  // the members of one sign of a variable ('-': a variable not written per year sign)
  const ofSign = (variable, sign = NONE) => (has(variable) && own(vars[variable], sign) ? vars[variable][sign] : null);
  return {
    format: data.format,
    digest: data.digest,
    counts: data.counts,
    has,
    variables: () => Object.keys(vars),
    // the year signs a variable is written for ([] for a variable not written per sign)
    signs: (variable) => (has(variable) ? Object.keys(vars[variable]).filter((s) => s !== NONE).sort() : []),
    units: (variable, { sign = NONE } = {}) => ofSign(variable, sign),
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
  };
}
