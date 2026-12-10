const A = '/home/user/elementum/Elementum_App/src/engine/calculator.js'; const { HIDDEN_STEMS, SEASONAL_PHASE, POS_WEIGHTS, getRootMod, STEM_ELEM } = await import(A);
const charts = { A: { year: { stem: '乙', branch: '亥' }, month: { stem: '庚', branch: '辰' }, day: { stem: '庚', branch: '寅' }, hour: { stem: '乙', branch: '酉' } }, B: { year: { stem: '乙', branch: '亥' }, month: { stem: '庚', branch: '辰' }, day: { stem: '丙', branch: '申' }, hour: { stem: '甲', branch: '午' } } };
const pct = (raw) => { const t = Object.values(raw).reduce((a, b) => a + b, 0); return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, +(100 * v / t).toFixed(1)])); };
for (const [n, p] of Object.entries(charts)) { const phase = SEASONAL_PHASE[p.month.branch];
  for (const seasonOnBranch of [true, false]) { const raw = { Metal: 0, Wood: 0, Fire: 0, Earth: 0, Water: 0 };
    for (const [key, stem, w] of [['yearStem', p.year.stem, 0.05], ['monthStem', p.month.stem, 0.15], ['hourStem', p.hour.stem, 0.10]]) { const el = STEM_ELEM[stem]; raw[el] += w * getRootMod(el, p, key) * phase[el]; }
    for (const [b, w] of [[p.year.branch, 0.05], [p.month.branch, 0.40], [p.day.branch, 0.20], [p.hour.branch, 0.05]]) for (const h of HIDDEN_STEMS[b]) raw[h.e] += w * h.w * (seasonOnBranch ? phase[h.e] : 1);
    console.log(n, seasonOnBranch ? 'as the code has it (season factor on hidden stems too)' : 'as S2 reads (season factor on stems only)      ', JSON.stringify(pct(raw))); } }
