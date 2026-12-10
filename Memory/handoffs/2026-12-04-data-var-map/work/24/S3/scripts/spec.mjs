// B26 S3: where each new station unit is read from in the app code.
// Each unit: the code file, `src` (an exact piece of that file, which must be found in it), and `subs` (exact
// replacements applied in order: a fill-in ${expr} becomes {name}, a choice ${a ? 'x' : 'y'} becomes the one literal
// this form holds). What is left, with its outer quote marks taken off, is the unit. The words are never typed here:
// every word of a unit is in `src`, and `src` must be in the code file as it stands.
const DR = 'Elementum_App/src/components/reading/depthResolve.js';
const DO = 'Elementum_App/src/components/reading/domainsResolve.js';
const DV = 'Elementum_App/src/components/journey/DepthViews.jsx';
const DM = 'Elementum_App/src/components/journey/DomainsViews.jsx';
const JS = 'Elementum_App/src/components/journey/JourneyStage.jsx';

const intro = "`${NUMW[n]} ${pl(n, 'seat rules', 'seats rule')} ${d} in your chart. ${where}`";
const sits = "`${n === 1 ? 'It sits' : n === 2 ? 'Both sit' : `All ${NUMW[n].toLowerCase()} sit`} in your ${CHAPTER[per[0][0]]}.`";
const sitsC = "${n === 1 ? 'It sits' : n === 2 ? 'Both sit' : `All ${NUMW[n].toLowerCase()} sit`}";
const split = "`${i === 0 ? NUMW[k] : NUMW[k].toLowerCase()} ${i === 0 ? pl(k, 'sits', 'sit') + ' ' : ''}in your ${CHAPTER[g]}`";
const head = "`The ${seatCount === 1 ? 'seat that rules' : `${NUMW[seatCount].toLowerCase()} seats that rule`} your ${v.domain}`";
const headC = "${seatCount === 1 ? 'seat that rules' : `${NUMW[seatCount].toLowerCase()} seats that rule`}";
const from = "`from ${GATE_START[p.gateKey]}${birthYear == null ? '' : ` · ${birthYear + GATE_START[p.gateKey]}`}`";
const fromC = "${birthYear == null ? '' : ` · ${birthYear + GATE_START[p.gateKey]}`}";
const gw = "`${GATES[g]} · ${CHAPTER[g]}${t === 'now' ? ' · now' : t === 'coming' && birthYear != null ? ` · from ${birthYear + GATE_START[g]}` : ''}`";
const gwC = "${t === 'now' ? ' · now' : t === 'coming' && birthYear != null ? ` · from ${birthYear + GATE_START[g]}` : ''}";
const gwB = [['${GATES[g]}', '{gate}'], ['${CHAPTER[g]}', '{chapter}']];
const decLabel = "`${an(persona(l.god)).replace(/^a/, 'A')} ${persona(l.god)} decade · ${l.startYear} to ${l.endYear}`";
const decLabelSubs = [["${an(persona(l.god)).replace(/^a/, 'A')}", '{A}'], ['${persona(l.god)}', '{persona}'], ['${l.startYear}', '{start}'], ['${l.endYear}', '{end}']];
const decades = "`With your ${a.decades.map((d) => d.persona).filter((x, k, all) => all.indexOf(x) === k).join(' and ')} ${pl(a.decades.length, 'decade', 'decades')}, ${a.decade.startYear} to ${b.decade.endYear}`";

export const UNITS = [
  // ---- code.DomainsViews.claim -> tpl_domains candidates.claim
  { variable: 'code.DomainsViews.claim', station: 'tpl_domains', key: 'claim', form: 'single', file: DM, src: '`${tops[0]} carries the most weight in your life.`', subs: [['${tops[0]}', '{domain}']] },
  // list() of two names is "A and B" (DomainsViews.jsx:27): the proof runs the helper to show it
  { variable: 'code.DomainsViews.claim', station: 'tpl_domains', key: 'claim', form: 'pair', file: DM, src: '`${list(tops.slice(0, 2))} carry the most weight in your life.`', subs: [['${list(tops.slice(0, 2))}', '{first} and {second}']], helper: { file: DM, src: "const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);", call: 'list', args: [['{first}', '{second}']], stands_for: '${list(tops.slice(0, 2))}' } },
  { variable: 'code.DomainsViews.claim', station: 'tpl_domains', key: 'claim', form: 'even', file: DM, src: "'Your life is spread evenly across its domains.'", subs: [] },

  // ---- code.depthResolve.domain_intro -> tpl_domains candidates.domain_intro
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'rules_one', file: DR, src: intro, subs: [['${NUMW[n]}', '{Number}'], ["${pl(n, 'seat rules', 'seats rule')}", 'seat rules'], ['${d}', '{domain}'], [' ${where}', '']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'rules_many', file: DR, src: intro, subs: [['${NUMW[n]}', '{Number}'], ["${pl(n, 'seat rules', 'seats rule')}", 'seats rule'], ['${d}', '{domain}'], [' ${where}', '']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'rules_none', file: DR, src: '`No seat rules ${d} in your chart, and your decades set its course.`', subs: [['${d}', '{domain}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'sits_one', file: DR, src: sits, subs: [[sitsC, 'It sits'], ['${CHAPTER[per[0][0]]}', '{chapter}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'sits_both', file: DR, src: sits, subs: [[sitsC, 'Both sit'], ['${CHAPTER[per[0][0]]}', '{chapter}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'sits_all', file: DR, src: sits, subs: [[sitsC, 'All {number} sit'], ['${CHAPTER[per[0][0]]}', '{chapter}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'split_first_one', file: DR, src: split, subs: [['${i === 0 ? NUMW[k] : NUMW[k].toLowerCase()}', '{Number}'], ["${i === 0 ? pl(k, 'sits', 'sit') + ' ' : ''}", 'sits '], ['${CHAPTER[g]}', '{chapter}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'split_first_many', file: DR, src: split, subs: [['${i === 0 ? NUMW[k] : NUMW[k].toLowerCase()}', '{Number}'], ["${i === 0 ? pl(k, 'sits', 'sit') + ' ' : ''}", 'sit '], ['${CHAPTER[g]}', '{chapter}']] },
  { variable: 'code.depthResolve.domain_intro', station: 'tpl_domains', key: 'domain_intro', form: 'split_next', file: DR, src: split, subs: [['${i === 0 ? NUMW[k] : NUMW[k].toLowerCase()}', '{number}'], ["${i === 0 ? pl(k, 'sits', 'sit') + ' ' : ''}", ''], ['${CHAPTER[g]}', '{chapter}']] },

  // ---- code.DepthViews.seatHead -> tpl_domains candidates.seat_head
  { variable: 'code.DepthViews.seatHead', station: 'tpl_domains', key: 'seat_head', form: 'one', file: DV, src: head, subs: [[headC, 'seat that rules'], ['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.seatHead', station: 'tpl_domains', key: 'seat_head', form: 'many', file: DV, src: head, subs: [[headC, '{number} seats that rule'], ['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.seatHead', station: 'tpl_domains', key: 'seat_head', form: 'none', file: DV, src: '`Your ${v.domain}`', subs: [['${v.domain}', '{domain}']] },

  // ---- code.depthResolve.seat_meta -> tpl_domains candidates.seat_meta (parts joined by " · " in code)
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'from', file: DR, src: from, subs: [['${GATE_START[p.gateKey]}', '{age}'], [fromC, '']] },
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'from_year', file: DR, src: from, subs: [['${GATE_START[p.gateKey]}', '{age}'], [fromC, ' · {year}']] },
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'plain_view', file: DR, src: "p.kind === 'stem' ? 'in plain view' : null", subs: [["p.kind === 'stem' ? '", ''], ["' : null", '']] },
  // the tense word the line ends in is the tense key itself (t === 'now' ? 'now' : t), the values of gateTense
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'tense_coming', file: DR, src: "if (age < GATE_START[g]) return 'coming';", subs: [["if (age < GATE_START[g]) return '", ''], ["';", '']] },
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'tense_now', file: DR, src: "t === 'now' ? 'now' : t].filter(Boolean).join(' · ')", subs: [["t === 'now' ? '", ''], ["' : t].filter(Boolean).join(' · ')", '']] },
  { variable: 'code.depthResolve.seat_meta', station: 'tpl_domains', key: 'seat_meta', form: 'tense_lived', file: DR, src: "return age <= GATE_END[g] ? 'now' : 'lived';", subs: [["return age <= GATE_END[g] ? 'now' : '", ''], ["';", '']] },

  // ---- code.depthResolve.gap_label -> tpl_domains candidates.gap_label
  { variable: 'code.depthResolve.gap_label', station: 'tpl_domains', key: 'gap_label', form: null, file: DR, src: '`${CHAPTER[gateNow]} · ${GATE_START[gateNow]} to now · no ${d} seat.`', subs: [['${CHAPTER[gateNow]}', '{chapter}'], ['${GATE_START[gateNow]}', '{age}'], ['${d}', '{domain}']] },

  // ---- code.depthResolve.period_label -> tpl_domains candidates.period_label
  { variable: 'code.depthResolve.period_label', station: 'tpl_domains', key: 'period_label', form: 'decade', file: DR, src: decLabel, subs: decLabelSubs },
  { variable: 'code.depthResolve.period_label', station: 'tpl_domains', key: 'period_label', form: 'decade_now', file: DR, src: "`${decLabel(l)}${l === cur ? ' · now' : ''}`", subs: [['${decLabel(l)}', '{A} {persona} decade · {start} to {end}'], ["${l === cur ? ' · now' : ''}", ' · now']], helper_of: 'decade' },
  { variable: 'code.depthResolve.period_label', station: 'tpl_domains', key: 'period_label', form: 'year', file: DR, src: '`${y.year} · ${an(persona(y.god))} ${persona(y.god)} year`', subs: [['${y.year}', '{year}'], ['${an(persona(y.god))}', '{a}'], ['${persona(y.god)}', '{persona}']] },

  // ---- code.domainsResolve.notes -> tpl_domains candidates.notes
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'later_none', file: DO, src: '`Nothing in your later chapters rules ${OWN[d]}, so your decades set its course from here.`', subs: [['${OWN[d]}', '{own}']] },
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'love_before35', file: DO, src: "'Love has no decade of its own, and you read it from your Home Chapter alone.'", subs: [] },
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'love_from35', file: DO, src: "'Love has no decade of its own, and the pattern of your Home Chapter is the one your love life keeps.'", subs: [] },
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'all_open', file: DO, src: '`All four of your chapters have opened, so ${OWN[d]} moves with your decades from here.`', subs: [['${OWN[d]}', '{own}']] },
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'hour_with_seats', file: DO, src: "'Your Late Chapter opens once you add your birth hour.'", subs: [] },
  { variable: 'code.domainsResolve.notes', station: 'tpl_domains', key: 'notes', form: 'hour_no_seat', file: DO, src: '`Your Late Chapter, and what it holds for ${OWN[d]}, opens once you add your birth hour.`', subs: [['${OWN[d]}', '{own}']] },

  // ---- code.DepthViews.domain_frames -> tpl_domains candidates.frames
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'eyebrow', file: DV, src: 'The domains · {v.domain}', subs: [['{v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'eyebrow_caps', file: DV, src: 'THE DOMAINS · {v.domain.toUpperCase()}', subs: [['{v.domain.toUpperCase()}', '{DOMAIN}']], found: 'DepthViews.jsx:293, the live page (B26 S3, not in the map before)' },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'back', file: JS, src: "'YOUR DOMAINS · '}{domView.domain.toUpperCase()}", subs: [["'YOUR DOMAINS · '}", 'YOUR DOMAINS · '], ['{domView.domain.toUpperCase()}', '{DOMAIN}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'door', file: DV, src: 'See your {v.domain} across your Life Chapters', subs: [['{v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'read', file: DV, src: 'Read {p.domain}', subs: [['{p.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'seats_lock', file: DV, src: '`Your ${v.domain} seats, what they have already done and what they bring next, open with Seeker.`', subs: [['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'seat_lock', file: DV, src: 'This seat’s {v.domain} reading opens with Seeker.', subs: [['{v.domain}', '{domain}']], found: 'DepthViews.jsx:315, the live page (B26 S3, not in the map before)' },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'decade_lock', file: DV, src: '`Your ${v.domain} decade by decade opens with Advisor.`', subs: [['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'decade_none', file: DV, src: '`No decade in your reading window rules your ${v.domain}.`', subs: [['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'year_lock', file: DV, src: '`Your ${v.domain} year by year opens with Advisor.`', subs: [['${v.domain}', '{domain}']] },
  { variable: 'code.DepthViews.domain_frames', station: 'tpl_domains', key: 'frames', form: 'year_none', file: DV, src: '`No year left in this decade touches your ${v.domain} directly.`', subs: [['${v.domain}', '{domain}']] },

  // ---- code.depthResolve.star_where -> tpl_stars candidates.star_where
  { variable: 'code.depthResolve.star_where', station: 'tpl_stars', key: 'star_where', form: 'gate', file: DR, src: gw, subs: [...gwB, [gwC, '']] },
  { variable: 'code.depthResolve.star_where', station: 'tpl_stars', key: 'star_where', form: 'gate_now', file: DR, src: gw, subs: [...gwB, [gwC, ' · now']] },
  { variable: 'code.depthResolve.star_where', station: 'tpl_stars', key: 'star_where', form: 'gate_from', file: DR, src: gw, subs: [...gwB, [gwC, ' · from {year}']] },
  { variable: 'code.depthResolve.star_where', station: 'tpl_stars', key: 'star_where', form: 'decade', file: DR, src: '`With your ${persona(l.god)} decade, ${l.startYear} to ${l.endYear}`', subs: [['${persona(l.god)}', '{persona}'], ['${l.startYear}', '{start}'], ['${l.endYear}', '{end}']] },
  { variable: 'code.depthResolve.star_where', station: 'tpl_stars', key: 'star_where', form: 'decades', file: DR, src: decades, subs: [["${a.decades.map((d) => d.persona).filter((x, k, all) => all.indexOf(x) === k).join(' and ')}", '{personas}'], ["${pl(a.decades.length, 'decade', 'decades')}", 'decades'], ['${a.decade.startYear}', '{start}'], ['${b.decade.endYear}', '{end}']] },

  // ---- code.DepthViews.stars_years_lock -> tpl_stars candidates.years_lock
  { variable: 'code.DepthViews.stars_years_lock', station: 'tpl_stars', key: 'years_lock', form: null, file: DV, src: '`The guests your years bring, from ${years[0]} to ${years[years.length - 1]}, open with Advisor.`', subs: [['${years[0]}', '{first}'], ['${years[years.length - 1]}', '{last}']] },
];

// what each fill-in stands for, by station key (written into the station's $provenance)
export const FILLS = {
  claim: { domain: 'the domain name (DOMAIN)', first: 'the first of two tied domains', second: 'the second of two tied domains' },
  domain_intro: { Number: 'the number word, capital first (NUMW: One, Two ...)', number: 'the number word, lower case', domain: 'the domain name', chapter: 'the chapter name (CHAPTER)' },
  seat_head: { number: 'the number word, lower case', domain: 'the domain name' },
  seat_meta: { age: 'the age the gate opens (GATE_START)', year: 'the calendar year the reader reaches that age' },
  gap_label: { chapter: 'the chapter name', age: 'the age the chapter opens', domain: 'the domain name' },
  period_label: { A: 'the article, capital first (A or An)', a: 'the article (a or an)', persona: 'the persona name of the decade or year (GOD)', start: 'the first year', end: 'the last year', year: 'the calendar year' },
  notes: { own: 'the domain in the reader\'s words (OWN: your money, your family ...)' },
  frames: { domain: 'the domain name', DOMAIN: 'the domain name in capitals' },
  star_where: { gate: 'the gate name (GATES)', chapter: 'the chapter name (CHAPTER)', year: 'the calendar year the gate opens', persona: 'the persona name of the decade', personas: 'the persona names of the decades, joined by " and "', start: 'the first year', end: 'the last year' },
  years_lock: { first: 'the first year a guest visits', last: 'the last year a guest visits' },
};

export function wordsOf(u, text) {
  let s = u.src;
  for (const [a, b] of u.subs) {
    if (!s.includes(a)) throw new Error(`${u.variable} ${u.form}: "${a}" is not in its source piece`);
    s = s.split(a).join(b);
  }
  if (/^([`'"]).*\1$/s.test(s)) s = s.slice(1, -1);
  if (/\$\{|`/.test(s)) throw new Error(`${u.variable} ${u.form}: code left in "${s}"`);
  return s;
}
// the lines of the file where the source piece is found (1-based); [] when it is not there
export function linesOf(text, piece) {
  const out = []; let i = text.indexOf(piece);
  while (i >= 0) { out.push(text.slice(0, i).split('\n').length); i = text.indexOf(piece, i + 1); }
  return out;
}
