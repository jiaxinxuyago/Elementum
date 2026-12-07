// B25 audit: compare the hand copies the app reads with the station words (read only)
import fs from 'node:fs';
const WT = process.argv[2];
const APP = WT + '/Elementum_App/src/';
const ST = WT + '/Reading/Database/templates/by_axis/json/';
const st = (f) => JSON.parse(fs.readFileSync(ST + f, 'utf8')).candidates;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const out = {};
const rec = (id, agree, detail) => { out[id] = { agree, detail }; };
const STEMS = { jia: '甲', yi: '乙', bing: '丙', ding: '丁', wu: '戊', ji: '己', geng: '庚', xin: '辛', ren: '壬', gui: '癸' };
const jd = await import(APP + 'components/journey/journeyData.js');
// CONDITION.term against journeyData CONDITION (what the app prints)
{
  const want = { overfueled: 'concentrated', balanced: 'balanced', underfueled: 'open' };
  const diffs = Object.entries(want).filter(([f, band]) => st(`CONDITION/${f}.json`).term !== jd.CONDITION[band]);
  rec('CONDITION.term', !diffs.length, diffs.length ? diffs : 'journeyData.CONDITION values equal station term x3');
}
{
  const want = { channel: 'concentrated', refill: 'open' };
  const diffs = Object.entries(want).filter(([f, band]) => st(`CONDITION/${f}.json`).term !== jd.APPROACH[band]);
  rec('REMEDY.term', !diffs.length, diffs.length ? diffs : 'journeyData.APPROACH values equal station term x2');
}
// STEM.archetype_name: the two extra code copies
{
  const wsrc = fs.readFileSync(APP + 'components/onboarding/WelcomeScreen.jsx', 'utf8');
  const plates = [...wsrc.match(/WELCOME_PLATES = (\[.*?\]\]);/s)[1].matchAll(/\['(\w+)', '\w+', '([^']+)'\]/g)];
  const usrc = fs.readFileSync(APP + 'components/dashboard/UpgradeModal.jsx', 'utf8');
  const names = Object.fromEntries([...usrc.match(/ARCHETYPE_NAMES = \{(.*?)\};/s)[1].matchAll(/'(.)': '([^']+)'/g)].map((m) => [m[1], m[2]]));
  const { STEM_CARD_DATA } = await import(APP + 'content/archetypeSource.js');
  const d = [];
  for (const [py, hz] of Object.entries(STEMS)) {
    const s = st(`STEM/${py}.json`).archetype_name;
    const p = plates.find((m) => m[1] === py)?.[2];
    if (p !== s) d.push(`WELCOME_PLATES ${py}: ${p} vs ${s}`);
    if (names[hz] !== s) d.push(`ARCHETYPE_NAMES ${hz}: ${names[hz]} vs ${s}`);
    if (STEM_CARD_DATA[hz].identity.archetypeName !== s) d.push(`STEM_CARD_DATA ${hz}`);
  }
  rec('STEM.archetype_name', !d.length, d.length ? d : 'STEM_CARD_DATA, WELCOME_PLATES and ARCHETYPE_NAMES equal station x10');
}
// elementIntro: code vs station __ore
{
  const { STEM_CARD_DATA } = await import(APP + 'content/archetypeSource.js');
  const d = [];
  for (const [py, hz] of Object.entries(STEMS)) if (!eq(STEM_CARD_DATA[hz].identity.elementIntro, st(`STEM/${py}.json`).__ore?.elementIntro)) d.push(py);
  rec('code.archetypeSource.STEM_CARD_DATA.elementIntro', !d.length, d.length ? ['differs: ' + d.join(',')] : 'STEM_CARD_DATA identity.elementIntro equals station __ore.elementIntro x10');
}
// TG_PATTERN.fused_line: tgPatterns.js against domains.js (generated) and station
{
  const { TG_PATTERNS } = await import(APP + 'content/tgPatterns.js');
  const d = [];
  for (const tp of TG_PATTERNS) if (st(`TG_PATTERN/${tp.key}.json`).fused_line !== tp.fused_line) d.push(tp.key);
  rec('TG_PATTERN.fused_line', !d.length, d.length ? d : 'tgPatterns.js fused_line equals station x9 (domains.js is generated from the station)');
}
// tpl_hour_chip, tpl_relation_row, tpl_type circle cta
{
  const src = fs.readFileSync(APP + 'components/reading/ReadingPillarChartCard.jsx', 'utf8');
  const line = src.match(/className="hour-chip">(.*?)<span[^>]*>(.*?)<\/span>/);
  const app = (line[1] + line[2]).trim();
  const s = st('TEMPLATED/tpl_hour_chip.json').pattern;
  rec('tpl_hour_chip · pattern', app === s, { app, station: s });
}
{
  const s = st('TEMPLATED/tpl_relation_row.json').pattern;
  rec('tpl_relation_row · pattern', false, { station: s, app: ['{name} is your {fn}. (LadderViews.jsx:125, EnergyJourney.jsx:252, FunctionReading.jsx:37)', '{name} is your {fn} (RunSequence.jsx:90, MergedViews.jsx:382, AlmanacYearB2.jsx:171, 216, 345)'] });
}
{
  const s = st('TEMPLATED/tpl_type.json').circle.cta;
  const src = fs.readFileSync(APP + 'components/dashboard/tabs/CompatB1.jsx', 'utf8');
  const h = src.match(/<h1>(Who completes.*?)<\/h1>/)[1];
  const app = h.replace(/<br \/>/g, ' ');
  rec('tpl_type · circle', app === s, { app_literal: h, station_cta: s, note: 'tpl_type.circle head and balanced are read through mergedReading TYPE_LINE (export check in sync)' });
}
// POSITION.term / term_zh / slot_zh: code builds them; station twin
{
  const pos = await import(APP + 'content/positions.js');
  const { TG_PERSONA } = await import(APP + 'content/tgNames.js');
  const GODS = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
  const d = { term: [], term_zh: [], slot_zh: [] };
  for (const [gid, hz] of Object.entries(GODS)) for (const s of pos.SLOTS) {
    const c = st(`POSITION/${gid}_${s.id}.json`);
    if (c.term !== pos.positionTerm(TG_PERSONA[hz], s)) d.term.push(`${gid}_${s.id}`);
    if (c.term_zh !== pos.positionZh(hz, s)) d.term_zh.push(`${gid}_${s.id}`);
    if (c.slot_zh !== s.zh) d.slot_zh.push(`${gid}_${s.id}`);
  }
  for (const k of ['term', 'term_zh', 'slot_zh']) rec('POSITION.' + k, !d[k].length, d[k].length ? d[k] : `positions.js output equals station ${k === 'slot_zh' ? 'x70 files (7 values)' : 'x70'}`);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1) + '\n');
for (const [k, v] of Object.entries(out)) console.log(v.agree ? 'AGREE   ' : 'DIFFER  ', k, typeof v.detail === 'string' ? v.detail : JSON.stringify(v.detail).slice(0, 300));
