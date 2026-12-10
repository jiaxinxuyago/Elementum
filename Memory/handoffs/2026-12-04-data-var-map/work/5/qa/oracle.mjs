// Phase 5 buddy check: the checker's own telling of the page on screen, from what the walk saw
// (the classes of the elements on screen, the headings, the reader id, the part guide, the chosen tab).
// Written from the census description of each page (pages.json, signal.how and the page names), never from signal.test.
// Returns { blocks: [ids in the census order of precedence], exact: true|false } or null when the checker cannot tell.
export function oracle(rec) {
  const f = rec.fp; const C = new Set(f.cls); const has = (...k) => k.every((x) => C.has(x)); const any = (...k) => k.some((x) => C.has(x));
  const heads = f.heads.join(' | ') + ' | ' + (f.card || ''); const H = (re) => re.test(heads); const txt = f.card || f.text || '';
  const e = rec.exp || {};
  // a sheet or a dialog over a page
  if (f.dialogs.includes('Upgrade')) return { blocks: ['upgrade.sheet'] };
  if (f.dialogs.some((d) => /Sign in/i.test(d))) return { blocks: ['profile.auth'] };
  if (/tapped away/.test(rec.label)) return { blocks: [f.hash === 'app-reading' && f.screen === 'catalogue' ? 'reading.catalogue' : f.hash === 'app-today' ? 'almanac.hub' : '?'] };   // the screen's own button leads on
  if (e.id && !e.reader) return { blocks: [e.id] };
  if (e.none) return { blocks: [] };
  if (e.story != null) { const t = f.cls.find((c) => /^t-(who|model|cond|energy|rx)$/.test(c)); return t ? { blocks: [`revelation.story.${t.slice(2)}`] } : null; }
  if (e.codex) return { blocks: e.codex === 'closed' ? ['codex.hub'] : ['codex.hub', 'codex.entry'], set: true };
  if (e.add) { if (f.phase) return { blocks: [`compat.add.${f.phase}`] }; return { blocks: null, add: true }; }
  if (e.hour) { if (f.hash === 'app-pillars') return { blocks: ['profile.chart'] }; return { blocks: [/Your hour resonates with/i.test(txt + heads) ? 'profile.hour.result' : /[123]( ·)? of( ·)? 3/.test(txt + heads) ? 'profile.hour.question' : 'profile.hour.intro'] }; }
  if (e.welcome) return { blocks: /Welcome back, /.test(txt + heads) ? ['upgrade.welcome'] : [], weak: true };
  const leaf = f.leaf || '';
  const out = [];
  if (f.screen === 'daymaster') {
    if (has('dmp-head')) out.push('reading.daymaster.head');
    if (has('dmp-signcard')) out.push('reading.daymaster.sign');
    if (has('dmp-typecard')) out.push('reading.daymaster.type');
    if (has('dmp-claims')) out.push('reading.daymaster.claims');
    if (has('dmp-five')) out.push('reading.daymaster.five');
    if (has('dmp-ink') && has('edge')) out.push('reading.daymaster.edge');
    if (has('dmp-doors') && !has('dmp-typecard')) out.push('reading.daymaster.run');
    return { blocks: out, set: true };
  }
  if (leaf === 'run') {
    for (const [k, id] of [['dmr-p1', 'who'], ['dmr-p2', 'core'], ['dmr-p3', 'run'], ['dmr-p4', 'condition'], ['dmr-p5', 'energies'], ['dmr-p6', 'energies']]) if (has(k) && !out.includes(`reading.dm.${id}`)) out.push(`reading.dm.${id}`);
    return { blocks: out };
  }
  if (/^fn-/.test(leaf)) {
    if (has('fnp-kwpage')) out.push('reading.energy.fn.keywords');
    if (has('fnp-measures')) out.push('reading.energy.fn.measures');
    if (has('fnp-remedy')) out.push(H(/Where it runs in your life/i) || has('ej-doors') ? 'reading.energy.fn.where' : 'reading.energy.fn.remedy');
    if (!out.length && has('fnp-fni')) out.push('reading.energy.fn.open');
    return { blocks: out };
  }
  if (/^en-/.test(leaf)) {
    if (has('enp-hold')) out.push('reading.energy.own.hold');
    if (has('enp-why')) out.push('reading.energy.own.why');
    if (!out.length && has('ej-natcard')) out.push('reading.energy.own.nature');
    return { blocks: out };
  }
  if (leaf === 'chapters') {
    if (has('lc-open')) return { blocks: ['guidance.chapters.open'] };
    if (has('dp-gaprow')) out.push('guidance.chapters.gap');
    if (has('lc-ehead')) out.push('guidance.chapters.chapter');
    if (has('lc-board')) out.push('guidance.chapters.board');
    if (has('lc-dec')) out.push('guidance.chapters.decade');
    if (has('lc-years')) out.push('guidance.chapters.years');
    if (has('lc-sec') && any('lc-line', 'lc-favs') && !has('lc-board') && !has('lc-dec')) out.push('guidance.chapters.sections');
    if (!out.length && any('dpp-lock', 'dpp-codex') && !any('lc-sec', 'lc-line', 'lc-favs', 'lc-seek')) out.push('guidance.chapters.close');
    // a page with no head of its own: the chapter's own reading run on ("The energy", "Underneath"), or a sections page
    if (!out.length && f.card && / · (The energy|Underneath) · /.test(f.card)) return { blocks: ['guidance.chapters.chapter'], packed: true, runOn: true };
    if (!out.length && any('lc-sec', 'lc-line', 'lc-favs', 'lc-seek')) out.push('guidance.chapters.sections');
    return { blocks: out, packed: true, extra: any('lc-sec', 'lc-line', 'lc-favs', 'lc-seek') ? ['guidance.chapters.sections'] : [] };
  }
  if (/^domain-/.test(leaf)) {
    if (has('dpp-open')) return { blocks: ['guidance.domain.open'] };
    if (has('dpp-lock')) out.push('guidance.domain.locked');
    if (/By decade/i.test(f.tabs)) out.push('guidance.domain.decade');
    else if (/By year/i.test(f.tabs)) out.push('guidance.domain.year');
    else if (!out.length) { const body = (f.card || '').replace(/^.*?min · /, ''); if (f.card ? /^How you are/i.test(body) : any('dpp-ownhead', 'dpp-lifebox')) out.push('guidance.domain.how'); else out.push('guidance.domain.seats'); }
    return { blocks: out, packed: true, set: true };
  }
  if (leaf === 'stars') {
    if (has('dpp-open')) return { blocks: ['guidance.stars.open'] };
    if (has('dpp-starpage') && any('help', 'test', 'come')) out.push('guidance.stars.guests');
    if (has('dpp-starpage') && has('years')) out.push('guidance.stars.years');
    if (!out.length && has('dpp-lock')) out.push('guidance.stars.close');
    return { blocks: out, packed: true };
  }
  if (leaf === 'blueprint') {
    if (has('dpp-bpopen')) return { blocks: ['guidance.blueprint.open'] };
    for (const [re, id, k] of [[/1 · Your structure/i, 'structure', 'm-structure'], [/2 · What your chart runs on and lacks/i, 'runs', 'm-runs'], [/2 · What your season asks/i, 'season', 'm-season'], [/3 · Seen/i, 'seen', 'm-plain'], [/3 · Unseen/i, 'unseen', 'm-inside'], [/4 · Pairings and clashes/i, 'pairings', 'm-ties']]) if (H(re) || has(k)) out.push(`guidance.blueprint.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-day-sits-/.test(leaf)) {
    if (has('adb-flow') || has('al-advice')) out.push('almanac.day.sits.open');
    if (any('al-top2', 'al-also')) out.push('almanac.day.sits.lands');
    if (any('al-signs', 'al-list')) out.push('almanac.day.sits.week');
    if (has('al-card', 'al-behind')) out.push('almanac.day.sits.behind');
    if (has('alp-work')) for (const [k, id] of [['w1', 'energy'], ['w2', 'land'], ['w3', 'five']]) if (has(k)) out.push(`almanac.day.sits.work.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-day-cond-/.test(leaf)) {
    if (has('adb-bars')) out.push('almanac.day.cond.open');
    const meas = has('adb-m');   // a measure block (a level measure or the pair measure)
    if (meas) out.push('almanac.day.cond.measures');
    if (has('al-behind')) { if (meas) return { blocks: out, packed: true, set: true, extra: ['almanac.day.cond.behind'] }; out.push('almanac.day.cond.behind'); }
    if (has('adb-why')) out.push(H(/read from|how each measure/i) || has('paper-ey') ? 'almanac.day.cond.why.1' : 'almanac.day.cond.why.2');
    return { blocks: out, packed: true, set: true, whyWeak: has('adb-why') };
  }
  if (/^almanac-month-sits-/.test(leaf)) {
    if (has('amb-art') || has('al-advice')) out.push('almanac.month.sits.open');
    if (has('al-card', 'al-behind') || has('al-list')) out.push('almanac.month.sits.behind');
    if (has('alp-work')) for (const [k, id] of [['w1', 'energy'], ['w2', 'land'], ['w3', 'five']]) if (has(k)) out.push(`almanac.month.sits.work.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-month-lands-/.test(leaf)) {
    if (has('amb-bars')) out.push('almanac.month.lands.open');
    if (has('amb-part')) out.push('almanac.month.lands.domains');
    return { blocks: out, packed: true, set: true };
  }
  const g = f.guide || '';
  if (/^almanac-year-(before|now|after)-energy$/.test(leaf)) {
    if (has('yc-openrow')) out.push('almanac.year.energy.open');
    if (/portrait/i.test(g) || has('yc-mantra')) out.push('almanac.year.energy.portrait');
    if (/reactions/i.test(g)) out.push('almanac.year.energy.reactions');
    if (/two signs|sign of that year/i.test(g) || has('yr-signrow')) out.push('almanac.year.energy.signs');
    if (/close/i.test(g) || any('yc-close', 'yc-codex')) out.push('almanac.year.energy.close');
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-year-(before|now|after)-zodiac$/.test(leaf)) {
    if (any('yc-art', 'yc-lunar')) out.push('almanac.year.zodiac.open');
    if (/animal and the seasons/i.test(g)) out.push('almanac.year.zodiac.animal');
    if (any('yc-decade') || has('al-signs') || /month by month/i.test(g)) out.push('almanac.year.zodiac.months');
    if (/stars/i.test(g)) out.push('almanac.year.zodiac.stars');
    if (/turning points/i.test(g) && !out.includes('almanac.year.zodiac.turns') && !has('yr-turns')) out.push('almanac.year.zodiac.turns');
    if (/meetings/i.test(g)) out.push('almanac.year.zodiac.meetings');
    if (has('yr-turns')) out.push('almanac.year.zodiac.turns');
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-year-(before|now|after)-measures$/.test(leaf)) {
    if (has('yc-sixbox')) out.push('almanac.year.measures.open');
    if (has('yc-partbar')) out.push('almanac.year.measures.domain');
    return { blocks: out, packed: true, set: true };
  }
  if (leaf === 'compat-fit') return { blocks: [has('cmp-leaf-read') ? 'compat.fit.reading' : 'compat.fit.open'] };
  if (leaf === 'compat-meas') {
    if (has('cmp-bars')) out.push('compat.meas.open');
    if (has('cmp-measures')) out.push('compat.meas.measure');
    if (has('cmp-behind')) out.push('compat.meas.behind');
    return { blocks: out, packed: true, set: true };
  }
  return null;
}
