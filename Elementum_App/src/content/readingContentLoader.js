// ===================================================================
// ELEMENTUM · the reading content loader (owner Q33, 7 December 2026)
// ===================================================================
// The one way to read the reading words: src/content/reading-content.json, built
// from the station by tools/build-reading-content.mjs and never edited by hand.
// Plain JavaScript with no React and no app import, so a native app's JS runtime
// can reuse it as it is: createReadingContent(data) reads any parsed copy of the file.
//
// A unit is addressed as the data variable map addresses it (B29): the variable, the
// member, the form and the alternate ('-' where the variable has none), and for a line
// written again for each year sign, the sign as a step of its own:
//   unit(variable, member, form = '-', alternate = '-', { sign, values, missing })
//   e.g. unit('tpl_almanac · ENERGY · day', 'body.core_over', '-', 'a', { values: { el: 'Fire' } })
//        unit('tpl_year · feel', 'body.core_over', '-', '-', { sign: '丙午' })
//        unit('STEM.gifts', '甲', '1.phrase')          an item of a list: its number, then its field
// A unit no reader reaches (a cell the axis does not list) stays in the file, as the app ships it today. The file
// marks it in one place (out_of_reach). members() leaves such members out unless { outOfReach: true }, and
// unit() still returns its words when asked by its address. isOutOfReach() tells.
// Nothing imports this module yet: no screen reads through it until B26.
//
// Fill-ins are filled by name only. Which value a name takes stays the caller's choice, as in the resolvers today:
// Life Chapters (chaptersResolve.js) fills {el} and {e} with fill.el and {g} with fill.g, and a missing value
// becomes nothing (pass { missing: 'empty' }). The Almanac (almanacResolve.js) fills {el} and {e} with e.el and
// {g} with e.gel, and keeps a token it has no value for. A native app that bundles its own copy of the file uses
// createReadingContent and fill without the import below: split them into their own module when iOS or Android starts.
// ===================================================================
import CONTENT from './reading-content.json' with { type: 'json' };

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

export function createReadingContent(data) {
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
    unit(variable, member, form = NONE, alternate = NONE, { sign = NONE, values, missing } = {}) {
      const m = ofSign(variable, sign);
      const words = own(m, member) && own(m[member], form) && own(m[member][form], alternate) ? m[member][form][alternate] : undefined;
      if (typeof words !== 'string') return null;
      return values ? fill(words, values, { missing }) : words;
    },
    fill,
  };
}

export const readingContent = createReadingContent(CONTENT);
export const unit = readingContent.unit;
