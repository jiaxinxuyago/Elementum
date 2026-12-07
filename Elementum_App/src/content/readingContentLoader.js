// ===================================================================
// ELEMENTUM · the reading content loader (owner Q33, 7 December 2026)
// ===================================================================
// The one way to read the reading words: src/content/reading-content.json, built
// from the station by tools/build-reading-content.mjs and never edited by hand.
// Plain JavaScript with no React and no app import, so a native app's JS runtime
// can reuse it as it is: createReadingContent(data) reads any parsed copy of the file.
//
// A unit is addressed as the data variable map addresses it:
//   unit(variable, member, form = '-', alternate = '-', values?, opts?)
//   e.g. unit('tpl_almanac · ENERGY · day', 'body.core_over', '-', 'a', { el: 'Fire' })
// Nothing imports this module yet (B28): no screen reads through it until B26.
//
// Fill-ins are filled by name only. Which value a name takes stays the caller's choice, as in the resolvers today:
// Life Chapters (chaptersResolve.js) fills {el} and {e} with fill.el and {g} with fill.g, and a missing value
// becomes nothing (pass { missing: 'empty' }). The Almanac (almanacResolve.js) fills {el} and {e} with e.el and
// {g} with e.gel, and keeps a token it has no value for. A native app that bundles its own copy of the file uses createReadingContent and fill without the
// import below: split them into their own module when iOS or Android starts.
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

export function createReadingContent(data) {
  if (!data || typeof data !== 'object' || !data.variables) throw new Error('reading content: not a reading-content file');
  const vars = freeze(data.variables);
  const has = (variable) => Object.prototype.hasOwnProperty.call(vars, variable);
  return {
    format: data.format,
    digest: data.digest,
    counts: data.counts,
    has,
    variables: () => Object.keys(vars),
    units: (variable) => (has(variable) ? vars[variable] : null),
    members: (variable) => (has(variable) ? Object.keys(vars[variable]).sort() : []),
    unit(variable, member, form = NONE, alternate = NONE, values, opts) {
      const words = has(variable) ? vars[variable]?.[member]?.[form]?.[alternate] : undefined;
      if (typeof words !== 'string') return null;
      return values ? fill(words, values, opts) : words;
    },
    fill,
  };
}

export const readingContent = createReadingContent(CONTENT);
export const unit = readingContent.unit;
