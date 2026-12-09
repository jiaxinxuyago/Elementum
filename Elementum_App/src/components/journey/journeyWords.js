// ===================================================================
// ELEMENTUM · journeyWords: the words of the Reading and Guidance screens, read from the content file (B26 G5, 9 December 2026)
// ===================================================================
// Owner Q33: every reading word is read from src/content/reading-content.json, built from the station.
// Owner Q35: a name the engine uses as a key (an element, a function, a part of life, a gate) stays a key in the
// code. Where a screen prints such a name, it prints the station's word for that key through the helpers below.
// A key the station holds no word for prints as the key itself, as before.
// This file holds no words: the strings below are variable ids, members and forms of the data variable map.
// A line with fill-ins comes back as the pieces the screen prints one after another (the words between the fill-ins,
// and each value), so React makes the same text nodes the typed JSX made, and the browser shapes them the same.
// ===================================================================
import { cloneElement, isValidElement } from 'react';
import { unit, fill } from '../../content/readingContentLoader.js';

const lc = (s) => String(s ?? '').toLowerCase();
const NONE = '-';

/** A line with its fill-ins, as pieces. A value may be a string, a number or a React element. */
export function nodes(text, values = {}) {
  return String(text ?? '').split(/(\{[^{}]+\})/).map((s, i) => {
    const m = /^\{([^{}]+)\}$/.exec(s);
    if (!m || !(m[1] in values)) return s; // a token with no value named stays; a value named but null prints nothing, as the typed JSX did (wave 2 check, note 2)
    if (values[m[1]] == null) return '';
    const v = values[m[1]];
    return isValidElement(v) ? cloneElement(v, { key: `f${i}` }) : String(v);
  }).filter((s) => s !== '');
}

/** Pieces where a word stood alone between two spaces in the typed JSX (`{a} {verb} {b}`): the piece ' verb ' as
 *  the three text nodes ' ', 'verb', ' ' it was. */
export const loose = (parts) => parts.flatMap((p) => (typeof p === 'string' && /^ \S+ $/.test(p) ? [' ', p.slice(1, -1), ' '] : [p]));

/** The word of an element key ('Fire' or 'fire'). */
export const elName = (k) => unit('code.archetypeSchema.ELEMENTS', lc(k)) ?? k;
/** The Chinese sign of an element key. */
export const elHan = (k) => unit('code.journeyData.EL_HZ', lc(k));
/** The word of a function key ('Body', 'body', …). */
export const fnName = (k) => unit('code.k2.K2_FUNCTIONS', lc(k)) ?? k;
/** The word of a part of life ('Career', …). */
export const domainName = (k) => unit('code.positions.DOMAIN_TAXONOMY', String(k ?? '')) ?? k;
/** A word of a gate ('year', 'month', 'day', 'hour') in one of its forms (name, chapter_word, age_span_dash, …). */
export const gateWord = (g, form) => unit('code.positions.GATES', g, form);

/** The role word of an energy: 'grow', 'release' or 'keep', as a word or as a button (Grow it, Release it). */
export const roleWord = (role, it = false) => unit('code.MergedViews.pillOf', role, it ? 'button' : 'word');
/** The same, by the pole of a row of the merged model (friction, catalyst, balanced). */
export const poleWord = (pole, it = false) => roleWord(pole === 'friction' ? 'release' : pole === 'catalyst' ? 'grow' : 'keep', it);

/** A line of a TEMPLATED family whose member is `one`. */
export const frame = (variable, form = NONE, values) => unit(variable, 'one', form, NONE, values ? { values } : undefined);

/** The relation sentence ("{El} is your {Fn}") as pieces, and as a string. */
const RELATION = 'tpl_relation_row · pattern';
export const relationParts = (El, Fn) => nodes(frame(RELATION), { El, Fn });
export const relationText = (El, Fn) => frame(RELATION, NONE, { El, Fn });
/** The words between the element and the function ("is your"), for the rows that set them in a tag of their own. */
export const relationIs = () => frame(RELATION).split(/\{[^{}]+\}/)[1].trim();

/** Pieces with a tail typed after the last of them, joined to the last piece when it is words (as the JSX had it). */
export const withTail = (parts, tail) => (typeof parts[parts.length - 1] === 'string' ? [...parts.slice(0, -1), parts[parts.length - 1] + tail] : [...parts, tail]);

/** The claim of the domains ("{first} and {second} carry the most weight in your life."), without its full stop, as
 *  the album and the in-depth beats print it: form `pair` or `single`, as pieces. */
export const claimParts = (form, values) => nodes(frame('code.DomainsViews.claim', form).replace(/\.$/, ''), values);
export const claimText = (form, values) => frame('code.DomainsViews.claim', form, values).replace(/\.$/, '');

/** The four gates in order, and the word of each chapter (Early, Rising, …) as the names of the chapters hold it. */
export const GATE_KEYS = ['year', 'month', 'day', 'hour'];
export const chapterWords = () => GATE_KEYS.map((g) => gateWord(g, 'chapter_word'));
/** The chapter word a chapter's name holds (the first of the four found in it, as a pattern of the four words reads it), or null. */
export const chapterWordIn = (name) => (String(name).match(new RegExp(chapterWords().map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'))) || [null])[0];

/** The word of a cue state of a part of life (quiet, open, tested, mixed). */
export const cueWord = (dir) => unit('code.AlmanacViews.CUE', String(dir ?? ''));
/** The label of the Codex door. */
export const codexDoorLabel = () => unit('code.AlmanacViews.CODEX_NOTE', 'door', 'label');

/** A caption of the relation mark, by the family of the energy the core meets (action, body, expression, mind, order). */
export const markWord = (fam, values) => unit('code.EnergyJourney.RelationMark', fam, NONE, NONE, values ? { values } : undefined);

/** The seat head of the live domain page, as the text nodes the typed JSX made: the first word, the words up to the
 *  last word, the last word between spaces, then the domain (`The {…} your {domain}` in DepthViews.jsx before B26). The
 *  pieces are cut by the shape of the station's line, so a polished line keeps its own words. */
export const seatHeadParts = (form, values) => {
  const parts = nodes(frame('code.DepthViews.seatHead', form), values); const last = parts[parts.length - 1];
  const m = /^(\S+ )(.*\S)( \S+ )$/.exec(parts.slice(0, -1).join(''));
  return m && typeof last === 'string' ? [m[1], m[2], m[3], last] : parts;
};

/** The back row of a domain page: the element's own prefix when the page was opened from an energy, else the frame
 *  of the domains, then the domain in capitals. */
export const domainBack = (prefix, domain) => (prefix != null ? [prefix, domain.toUpperCase()] : nodes(frame('code.DepthViews.domain_frames', 'back'), { DOMAIN: domain.toUpperCase() }));

/** The aria label of a level of five (B26 G6, the frame of code.MetricBars.stand_words): "{label}: level {n} of 5".
 *  Both values are passed as text, as the template literal it replaces turned them. */
export const levelAria = (label, n) => unit('code.MetricBars.stand_words', 'frame', 'aria.level', NONE, { values: { label: String(label), n: String(n) } });

export { fill, unit };
