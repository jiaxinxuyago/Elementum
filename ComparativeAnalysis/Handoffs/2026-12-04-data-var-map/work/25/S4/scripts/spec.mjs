// B26 S4: where each new station unit is read from in the app code.
// Each unit: the code file, `src` (an exact piece of that file, which must be found in it), and `subs` (exact
// replacements applied in order: a fill-in ${expr} becomes {name}, a choice ${a ? 'x' : 'y'} becomes the one literal
// this form holds). A sub may name `from`, a second exact piece of the same file that holds the literal it puts in
// (FORM, listJoin). What is left, with its outer quote marks taken off and the code's glue (`glue`: a space the code
// sets next to the unit) taken off its end, is the unit. The words are never typed here: every word a sub puts in
// is checked to be in `src` or in its `from` piece (proof.mjs, wordsOf below), and `src` must be in the code file.
const AD = 'Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx';
const AR = 'Elementum_App/src/components/dashboard/almanac/almanacResolve.js';
const AV = 'Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx';
const AM = 'Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx';
const AY = 'Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx';
const CB = 'Elementum_App/src/components/dashboard/tabs/CompatB1.jsx';

const season = "{m.season.map((x) => x.el).join(' and ')}. {m.season.some((x) => x.state === 'met') ? 'This month brings it.' : m.season.some((x) => x.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'}";
const seasonC = "{m.season.some((x) => x.state === 'met') ? 'This month brings it.' : m.season.some((x) => x.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'}";
const seasonEl = ["{m.season.map((x) => x.el).join(' and ')}", '{elements}'];
const land = "`${listJoin(lead)} ${lead.length > 1 ? 'carry' : 'carries'} the most weight`";
const landC = "${lead.length > 1 ? 'carry' : 'carries'}";
const LISTJOIN = "const listJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');";
const say = "`${b.level < 3 ? 'You' : 'They'} ${FORM[b.key]}.`";
const sayC = "${b.level < 3 ? 'You' : 'They'}";
const FORMDEF = "const FORM = { gives: 'give more', leads: 'lead' };";
const ahead = "`${/^[AEIOU]/.test(nextYear.energy.el) ? 'An' : 'A'} ${nextYear.energy.el} year begins`";

export const UNITS = [
  // ---- code.AlmanacDayB1.condition_head -> tpl_almanac candidates.condition_head
  { variable: 'code.AlmanacDayB1.condition_head', station: 'tpl_almanac', key: 'condition_head', form: 'top_low', file: AD, src: '`${top.label} runs highest, ${low.label} lowest`', subs: [['${top.label}', '{top}'], ['${low.label}', '{low}']] },
  { variable: 'code.AlmanacDayB1.condition_head', station: 'tpl_almanac', key: 'condition_head', form: 'even', file: AD, src: "'Even on every measure'", subs: [] },

  // ---- code.almanacResolve.landing_clause -> tpl_almanac candidates.landing_clause
  { variable: 'code.almanacResolve.landing_clause', station: 'tpl_almanac', key: 'landing_clause', form: null, file: AR, src: '`${who} ${r.energy.gel} ${VERB[L.kind]} the ${seat.el} in your ${GATES[L.gate]}, which stands for ${GATE_LIFE[L.gate]}.`', subs: [['${who}', '{Period}'], ['${r.energy.gel}', '{ground}'], ['${VERB[L.kind]}', '{verb}'], ['${seat.el}', '{seat}'], ['${GATES[L.gate]}', '{gate}'], ['${GATE_LIFE[L.gate]}', '{life}']] },

  // ---- code.AlmanacViews.also_touched -> tpl_almanac candidates.also_touched
  { variable: 'code.AlmanacViews.also_touched', station: 'tpl_almanac', key: 'also_touched', form: 'also', file: AV, src: "`Also touched: ${rest.map((r) => r.domain).join(', ')}. `", subs: [["${rest.map((r) => r.domain).join(', ')}", '{names}']], glue: ' ' },
  { variable: 'code.AlmanacViews.also_touched', station: 'tpl_almanac', key: 'also_touched', form: 'quiet', file: AV, src: "`Quiet: ${quiet.map((r) => r.domain).join(', ')}.`", subs: [["${quiet.map((r) => r.domain).join(', ')}", '{names}']] },
  { variable: 'code.AlmanacViews.also_touched', station: 'tpl_almanac', key: 'also_touched', form: 'all_quiet', file: AV, src: 'All eight parts of your life are quiet {WHO[hor]}.', subs: [['{WHO[hor]}', '{when}']], jsx: true },

  // ---- code.AlmanacMonthB1.landHead -> tpl_almanac candidates.land_head
  { variable: 'code.AlmanacMonthB1.landHead', station: 'tpl_almanac', key: 'land_head', form: 'pair', file: AM, src: land, subs: [['${listJoin(lead)}', '{first} and {second}', LISTJOIN], [landC, 'carry']] },
  { variable: 'code.AlmanacMonthB1.landHead', station: 'tpl_almanac', key: 'land_head', form: 'one', file: AM, src: land, subs: [['${listJoin(lead)}', '{part}'], [landC, 'carries']] },
  { variable: 'code.AlmanacMonthB1.landHead', station: 'tpl_almanac', key: 'land_head', form: 'none', file: AM, src: "'A quiet month in every part'", subs: [] },

  // ---- code.AlmanacViews.season_month_line -> tpl_almanac candidates.season_month
  { variable: 'code.AlmanacViews.season_month_line', station: 'tpl_almanac', key: 'season_month', form: 'brings', file: AV, src: season, subs: [seasonEl, [seasonC, 'This month brings it.']] },
  { variable: 'code.AlmanacViews.season_month_line', station: 'tpl_almanac', key: 'season_month', form: 'trace', file: AV, src: season, subs: [seasonEl, [seasonC, 'This month holds a trace.']] },
  { variable: 'code.AlmanacViews.season_month_line', station: 'tpl_almanac', key: 'season_month', form: 'none', file: AV, src: season, subs: [seasonEl, [seasonC, 'This month brings none.']] },

  // ---- code.AlmanacDayB1.void_line -> tpl_almanac candidates.void_line
  { variable: 'code.AlmanacDayB1.void_line', station: 'tpl_almanac', key: 'void_line', form: null, file: AD, src: 'A Void day: what starts today arrives late or light.', subs: [], jsx: true },

  // ---- code.almanacResolve.ahead -> tpl_almanac candidates.ahead
  { variable: 'code.almanacResolve.ahead', station: 'tpl_almanac', key: 'ahead', form: 'year', file: AR, src: ahead, subs: [["${/^[AEIOU]/.test(nextYear.energy.el) ? 'An' : 'A'}", '{A}'], ['${nextYear.energy.el}', '{element}']] },
  { variable: 'code.almanacResolve.ahead', station: 'tpl_almanac', key: 'ahead', form: 'gate', file: AR, src: '`Your ${GATES[g[0]]} opens, at ${g[1]}`', subs: [['${GATES[g[0]]}', '{gate}'], ['${g[1]}', '{age}']] },
  { variable: 'code.almanacResolve.ahead', station: 'tpl_almanac', key: 'ahead', form: 'decade', file: AR, src: '`A new decade, at ${nextDec.startAge}`', subs: [['${nextDec.startAge}', '{age}']] },

  // ---- code.AlmanacYearB2.lock_whole_year -> tpl_almanac candidates.lock_whole_year (S3's fallback: the year voice gate refused it)
  { variable: 'code.AlmanacYearB2.lock_whole_year', station: 'tpl_almanac', key: 'lock_whole_year', form: null, file: AY, src: "`The whole of ${String(y.name).replace(/^The /, 'the ')}, with its turning points and its two signs, opens with Advisor.`", subs: [["${String(y.name).replace(/^The /, 'the ')}", '{year}']] },

  // ---- code.CompatB1.measuresHead -> tpl_compat candidates.measures_head
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'you_give', file: CB, src: say, subs: [[sayC, 'You'], ['${FORM[b.key]}', 'give more', FORMDEF]] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'they_give', file: CB, src: say, subs: [[sayC, 'They'], ['${FORM[b.key]}', 'give more', FORMDEF]] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'you_lead', file: CB, src: say, subs: [[sayC, 'You'], ['${FORM[b.key]}', 'lead', FORMDEF]] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'they_lead', file: CB, src: say, subs: [[sayC, 'They'], ['${FORM[b.key]}', 'lead', FORMDEF]] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'highest', file: CB, src: '`${say(lean[0])} ${top.label} runs highest.`', subs: [['${say(lean[0])} ', ''], ['${top.label}', '{label}']] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'top_low', file: CB, src: '`${top.label} runs highest, ${low.label} lowest`', subs: [['${top.label}', '{top}'], ['${low.label}', '{low}']] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'even', file: CB, src: "'Even on every measure'", subs: [] },
  { variable: 'code.CompatB1.measuresHead', station: 'tpl_compat', key: 'measures_head', form: 'even_between', file: CB, src: "'Even between you'", subs: [] },
];

// what each fill-in stands for, by station key (written into the station's $provenance)
export const FILLS = {
  condition_head: { top: 'the name of the day measure that runs highest (code.dayMetrics.labels)', low: 'the name of the day measure that runs lowest' },
  landing_clause: { Period: 'whose energy: "The day\'s", "The month\'s" or "The year\'s" (almanacResolve.js landing, who)', ground: 'the element of the ground energy', verb: 'the verb of the landing kind (VERB, the lower-case twin of code.chaptersResolve.LAND_VERB)', seat: 'the element of the seat it lands on', gate: 'the gate name (GATES)', life: 'the part of life the gate stands for (GATE_LIFE)' },
  also_touched: { names: 'the names of the parts of life, joined by ", "', when: 'the time: "today", "this month" or "this year" (AlmanacViews.jsx WHO)' },
  land_head: { first: 'the first of the two parts of life that carry the most weight', second: 'the second of the two', part: 'the one part of life that carries the most weight' },
  season_month: { elements: 'the element names of the stems the birth season asks for, joined by " and "' },
  void_line: {},
  ahead: { A: 'the article, A or An, by the element name', element: 'the element of next year', gate: 'the gate name (GATES)', age: 'the age the gate opens or the decade starts' },
  lock_whole_year: { year: 'the year name, with a leading "The" made "the" (the year name of derived.year_name)' },
  measures_head: { label: 'the name of the pair measure that runs highest (code.compatMetrics.labels)', top: 'the name of the pair measure that runs highest', low: 'the name of the pair measure that runs lowest' },
};

// The unit's words from its spec. Throws when a piece is missing or a sub puts in a word that is not in the code.
export function wordsOf(u) {
  let s = u.src;
  for (const [a, b, from] of u.subs) {
    if (!s.includes(a)) throw new Error(`${u.variable} ${u.form}: "${a}" is not in its source piece`);
    const literal = b.replace(/\{[^{}]+\}/g, '').trim();
    if (literal) for (const w of literal.split(/\s+/)) if (!u.src.includes(w) && !(from && from.includes(w))) throw new Error(`${u.variable} ${u.form}: the sub puts in "${w}", which is in neither its source piece nor its from piece`);
    s = s.split(a).join(b);
  }
  if (/^([`'"]).*\1$/s.test(s)) s = s.slice(1, -1);
  if (u.glue) { if (!s.endsWith(u.glue)) throw new Error(`${u.variable} ${u.form}: the glue is not at its end`); s = s.slice(0, -u.glue.length); }
  if (/\$\{|`/.test(s)) throw new Error(`${u.variable} ${u.form}: code left in "${s}"`);
  return s;
}
// the lines of the file where the source piece is found (1-based); [] when it is not there
export function linesOf(text, piece) {
  const out = []; let i = text.indexOf(piece);
  while (i >= 0) { out.push(text.slice(0, i).split('\n').length); i = text.indexOf(piece, i + 1); }
  return out;
}
// the from pieces must be in the file too
export function fromsOf(u) { return u.subs.map((s) => s[2]).filter(Boolean); }
