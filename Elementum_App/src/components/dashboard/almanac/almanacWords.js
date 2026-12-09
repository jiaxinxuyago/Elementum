// ===================================================================
// ELEMENTUM · almanacWords: the Almanac's words, read from the content file (B26 G3, 9 December 2026)
// ===================================================================
// Owner Q33: every reading word is read from src/content/reading-content.json, built from the station.
// Owner Q35: a name the engine uses as a key (an element, a function, a part of life, a bond, a reaction)
// stays a key in the engine. Where an Almanac page prints such a name, it prints the station's word for
// that key, through the helpers below. A key the station holds no word for prints as the key itself, as before.
// This file holds no words: the strings below are variable ids, members and forms of the data variable map.
// ===================================================================
import { unit, fill } from '../../../content/readingContentLoader.js';
// A unit the data variable map marks dev only (only a page of the design pass draws it) is read through the door of
// the dev only part. Only a helper that no page of the live build calls may read through it (reactionWord,
// conditionHead, landTail, landHead, lockWholeYear, codexNoteDev, yearUnwritten): the live build then holds neither
// the helper nor the part. See src/content/readingContentDev.js.
import { unit as devUnit } from '../../../content/readingContentDev.js';

const lc = (s) => String(s ?? '').toLowerCase();

/** The word of an element key ('Fire' or 'fire'). */
export const elWord = (k) => unit('code.archetypeSchema.ELEMENTS', lc(k)) ?? k;
/** The word of a function key ('Body', 'Mind', 'Expression', 'Action', 'Order'). */
export const fnWord = (k) => unit('code.k2.K2_FUNCTIONS', lc(k)) ?? k;
/** The word of a part of life ('Career', 'Wealth', …). */
export const domainWord = (k) => unit('code.positions.DOMAIN_TAXONOMY', String(k ?? '')) ?? k;
/** The classical name of a bond, by its kind and the engine's name for it (六合, 伏吟, …). */
export const bondWord = (kind, type) => unit('code.almanac.BOND_KIND', String(kind ?? ''), String(type ?? '')) ?? type;
/** The classical name of a year reaction, by the engine's id for it ('shishen_qisha.officer' → 食神制杀). */
export const reactionWord = (id, name) => devUnit('code.yearReactions.REACTION_ID', String(id ?? '').split('.')[0]) ?? name;
/** The cue of a part of life on a period: quiet, open, tested, mixed. */
export const cueWord = (dir) => unit('code.AlmanacViews.CUE', String(dir ?? ''));
// the four states of a part of life on a period, as the engine names them (readPeriod, r.dir): the members of DOMAIN_STATE
const CUE_STATES = ['quiet', 'open', 'tested', 'mixed'];
export const CUE = Object.freeze(Object.fromEntries(CUE_STATES.map((d) => [d, cueWord(d)])));

// A filled line as the pieces a page prints one after another: the words between the fill-ins, and each value. React
// makes one text node of each piece, as the JSX did when the sentence was typed in it with its values between braces.
// The browser shapes each text node on its own, so the same pieces give the same pixels.
export const fillParts = (text, values = {}) => String(text ?? '').split(/(\{[^{}]+\})/).map((s) => { const m = /^\{([^{}]+)\}$/.exec(s); return m && values[m[1]] != null ? String(values[m[1]]) : s; }).filter((s) => s !== '');
const headAndRest = (parts) => (parts.length > 1 ? [parts[0], parts.slice(1).join('')] : parts);

/** A frame of TEMPLATED/tpl_almanac.json that is a key of its own beside the units, filled. */
const frame = (variable, form, values) => unit(variable, 'one', form, '-', values ? { values } : undefined);
/** The same for a frame the map marks dev only. */
const devFrame = (variable, form, values) => devUnit(variable, 'one', form, '-', values ? { values } : undefined);

/** The energy row: what the reader does with the energy, the head over a matching ground, the ground row. */
export const energyDoes = (sign) => unit('code.AlmanacViews.energy_row', sign > 0 ? 'grow' : sign < 0 ? 'release' : 'keep');
// Both heads come back as pieces (the element, then the rest of the line), to be printed as children of one tag.
export const energyHead = (e) => (e.ground === 'matches' ? headAndRest(fillParts(unit('code.AlmanacViews.energy_row', 'row', 'over'), { el: elWord(e.el), gel: elWord(e.gel) })) : [elWord(e.el)]);
export const energyUnder = (e) => headAndRest(fillParts(unit('code.AlmanacViews.energy_row', 'row', 'under'), { gel: elWord(e.gel) }));
/** The season card of a month: its elements, then whether the month brings them. As pieces: the elements, the full stop with its space, the sentence. */
export const seasonMonthLine = (slots) => {
  const [names, rest = ''] = headAndRest(fillParts(unit('code.AlmanacViews.season_month_line', 'one', slots.some((x) => x.state === 'met') ? 'brings' : slots.some((x) => x.state === 'trace') ? 'trace' : 'none'), { elements: slots.map((x) => elWord(x.el)).join(' and ') }));
  return (rest.startsWith('. ') ? [names, '. ', rest.slice(2)] : [names, rest]).filter((s) => s !== '');
};
/** The line that names the other parts of life. */
export const alsoTouched = (names) => frame('code.AlmanacViews.also_touched', 'also', { names: names.map(domainWord).join(', ') });
export const quietParts = (names) => frame('code.AlmanacViews.also_touched', 'quiet', { names: names.map(domainWord).join(', ') });
/** The word for a period inside a line: today, this month, this year. */
export const whenWord = (hor) => unit('code.AlmanacViews.also_touched', 'one', `when.${hor}`);
export const allQuiet = (hor) => fillParts(unit('code.AlmanacViews.also_touched', 'one', 'all_quiet'), { when: whenWord(hor) });
/** The Void day line. */
export const voidLine = () => frame('code.AlmanacDayB1.void_line', '-');
/** The head of the day's condition: the measure that runs highest and the one lowest, or even. */
export const conditionHead = (top, low) => (top.level === low.level ? devFrame('code.AlmanacDayB1.condition_head', 'even') : devFrame('code.AlmanacDayB1.condition_head', 'top_low', { top: top.label, low: low.label }));
/** What the label of the month tile says after the head. */
export const landTail = () => devFrame('code.AlmanacMonthB1.landHead', 'aria_tail');
/** The head of where a month lands: its two heaviest parts, one, or none. */
export const landHead = (lead) => (lead.length === 2 ? devFrame('code.AlmanacMonthB1.landHead', 'pair', { first: domainWord(lead[0]), second: domainWord(lead[1]) }) : lead.length === 1 ? devFrame('code.AlmanacMonthB1.landHead', 'one', { part: domainWord(lead[0]) }) : devFrame('code.AlmanacMonthB1.landHead', 'none'));
/** The Advisor lock of the year page. `year` is the year's name as it stands inside a sentence. */
export const lockWholeYear = (year) => devFrame('code.AlmanacYearB2.lock_whole_year', '-', { year });
/** Where a day measure stands: a level of five, or the end a style leans to. */
export const standWord = (b) => unit('code.MetricBars.stand_words', String(b.level), b.kind === 'style' ? 'style' : 'trait', '-', { values: { end: b.kind === 'style' ? (b.level < 3 ? b.ends[0] : b.ends[1]) : undefined } });
/** The note under the Codex door of an Almanac page, by the Codex key the door opens. The map's member is the Codex entry. */
const CODEX_ENTRY = { clashescombos: 'Clashes & Combinations', voidbranch: 'Void & Empty Branch', fiveelements: 'The Five Elements', luckcycles: 'Life Chapters', tengods: 'The Council' };
export const codexNote = (key) => (CODEX_ENTRY[key] ? unit('code.AlmanacViews.CODEX_NOTE', CODEX_ENTRY[key]) : null) ?? unit('code.AlmanacViews.CODEX_NOTE', 'door', 'fallback');
/** The same for the day page of the design pass, whose door opens the ten gods: that note is a dev only unit. */
export const codexNoteDev = (key) => (CODEX_ENTRY[key] ? devUnit('code.AlmanacViews.CODEX_NOTE', CODEX_ENTRY[key]) : null) ?? devUnit('code.AlmanacViews.CODEX_NOTE', 'door', 'fallback');
/** The label of the Codex door. */
export const codexDoorLabel = () => unit('code.AlmanacViews.CODEX_NOTE', 'door', 'label');
/** The label a screen reader reads on the stroke of a part of life: with the part's name, or the cue and weight alone. */
export const cueLabel = (r, named = true) => unit('code.AlmanacViews.CUE', 'label', named ? 'part' : 'bare', '-', { values: { domain: domainWord(r.domain), cue: CUE[r.dir], n: r.lvl } });
/** What the label adds when the stroke opens a page. Dev only (only the year page of the design pass draws it): read through the dev part. */
export const cueReadTail = () => devUnit('code.AlmanacViews.CUE', 'label', 'read');
/** The frames around the animal of a year: the year's name, the title of the zodiac tile, the line of a year not yet written. */
const animalFrame = (form, element, animal) => unit('code.yearSign.YEAR_ANIMAL', 'frame', form, '-', { values: { element: elWord(element), animal } });
export const yearNameOf = (element, animal) => animalFrame('year', element, animal);
export const theAnimal = (animal) => animalFrame('animal', undefined, animal);
// the two lines of a year not yet written, as pieces (the page prints them as children of one tag)
export const yearNameParts = (element, animal) => fillParts(unit('code.yearSign.YEAR_ANIMAL', 'frame', 'year'), { element: elWord(element), animal });
export const yearUnwritten = (element, animal) => fillParts(devUnit('code.yearSign.YEAR_ANIMAL', 'frame', 'unwritten'), { element: elWord(element), animal });

/** The aria label of a level of five, journeyWords.js levelAria (B26 G6, the check's S2): one helper for the frame. */
export { levelAria } from '../../journey/journeyWords.js';
export { fill };
