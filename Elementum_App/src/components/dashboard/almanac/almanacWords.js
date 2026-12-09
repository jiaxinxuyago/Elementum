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
export const reactionWord = (id, name) => unit('code.yearReactions.REACTION_ID', String(id ?? '').split('.')[0]) ?? name;
/** The cue of a part of life on a period: quiet, open, tested, mixed. */
export const cueWord = (dir) => unit('code.AlmanacViews.CUE', String(dir ?? ''));
export const CUE = Object.freeze(Object.fromEntries(['quiet', 'open', 'tested', 'mixed'].map((d) => [d, cueWord(d)])));

/** A frame of TEMPLATED/tpl_almanac.json that is a key of its own beside the units, filled. */
const frame = (variable, form, values) => unit(variable, 'one', form, '-', values ? { values } : undefined);

/** The energy row: what the reader does with the energy, the head over a matching ground, the ground row. */
export const energyDoes = (sign) => unit('code.AlmanacViews.energy_row', sign > 0 ? 'grow' : sign < 0 ? 'release' : 'keep');
export const energyHead = (e) => (e.ground === 'matches' ? unit('code.AlmanacViews.energy_row', 'row', 'over', '-', { values: { el: elWord(e.el), gel: elWord(e.gel) } }) : elWord(e.el));
export const energyUnder = (e) => unit('code.AlmanacViews.energy_row', 'row', 'under', '-', { values: { gel: elWord(e.gel) } });
/** The season card of a month: its elements, then whether the month brings them. */
export const seasonMonthLine = (slots) => frame('code.AlmanacViews.season_month_line', slots.some((x) => x.state === 'met') ? 'brings' : slots.some((x) => x.state === 'trace') ? 'trace' : 'none', { elements: slots.map((x) => elWord(x.el)).join(' and ') });
/** The line that names the other parts of life. */
export const alsoTouched = (names) => frame('code.AlmanacViews.also_touched', 'also', { names: names.map(domainWord).join(', ') });
export const quietParts = (names) => frame('code.AlmanacViews.also_touched', 'quiet', { names: names.map(domainWord).join(', ') });
/** The word for a period inside a line: today, this month, this year. */
export const whenWord = (hor) => unit('code.AlmanacViews.also_touched', 'one', `when.${hor}`);
export const allQuiet = (hor) => frame('code.AlmanacViews.also_touched', 'all_quiet', { when: whenWord(hor) });
/** The Void day line. */
export const voidLine = () => frame('code.AlmanacDayB1.void_line', '-');
/** The head of the day's condition: the measure that runs highest and the one lowest, or even. */
export const conditionHead = (top, low) => (top.level === low.level ? frame('code.AlmanacDayB1.condition_head', 'even') : frame('code.AlmanacDayB1.condition_head', 'top_low', { top: top.label, low: low.label }));
/** The head of where a month lands: its two heaviest parts, one, or none. */
/** What the label of the month tile says after the head. */
export const landTail = () => frame('code.AlmanacMonthB1.landHead', 'aria_tail');
export const landHead = (lead) => (lead.length === 2 ? frame('code.AlmanacMonthB1.landHead', 'pair', { first: domainWord(lead[0]), second: domainWord(lead[1]) }) : lead.length === 1 ? frame('code.AlmanacMonthB1.landHead', 'one', { part: domainWord(lead[0]) }) : frame('code.AlmanacMonthB1.landHead', 'none'));
/** The Advisor lock of the year page. `year` is the year's name as it stands inside a sentence. */
export const lockWholeYear = (year) => frame('code.AlmanacYearB2.lock_whole_year', '-', { year });
/** "{El} is your {Fn}", the relation row. */
export const relationRow = (el, fn) => frame('tpl_relation_row · pattern', '-', { El: elWord(el), Fn: fnWord(fn) });
/** Where a day measure stands: a level of five, or the end a style leans to. */
export const standWord = (b) => unit('code.MetricBars.stand_words', String(b.level), b.kind === 'style' ? 'style' : 'trait', '-', { values: { end: b.kind === 'style' ? (b.level < 3 ? b.ends[0] : b.ends[1]) : undefined } });
/** The note under the Codex door of an Almanac page, by the Codex key the door opens. The map's member is the Codex entry. */
const CODEX_ENTRY = { clashescombos: 'Clashes & Combinations', voidbranch: 'Void & Empty Branch', fiveelements: 'The Five Elements', luckcycles: 'Life Chapters', tengods: 'The Council' };
export const codexNote = (key) => (CODEX_ENTRY[key] ? unit('code.AlmanacViews.CODEX_NOTE', CODEX_ENTRY[key]) : null) ?? unit('code.AlmanacViews.CODEX_NOTE', 'door', 'fallback');
/** The label of the Codex door. */
export const codexDoorLabel = () => unit('code.AlmanacViews.CODEX_NOTE', 'door', 'label');
/** The label a screen reader reads on the stroke of a part of life: with the part's name, or the cue and weight alone. */
export const cueLabel = (r, named = true) => unit('code.AlmanacViews.CUE', 'label', named ? 'part' : 'bare', '-', { values: { domain: domainWord(r.domain), cue: CUE[r.dir], n: r.lvl } });
/** What the label adds when the stroke opens a page. */
export const cueReadTail = () => unit('code.AlmanacViews.CUE', 'label', 'read');
/** The frames around the animal of a year: the year's name, the title of the zodiac tile, the line of a year not yet written. */
const animalFrame = (form, element, animal) => unit('code.yearSign.YEAR_ANIMAL', 'frame', form, '-', { values: { element: elWord(element), animal } });
export const yearNameOf = (element, animal) => animalFrame('year', element, animal);
export const theAnimal = (animal) => animalFrame('animal', undefined, animal);
export const yearUnwritten = (element, animal) => animalFrame('unwritten', element, animal);

export { fill };
