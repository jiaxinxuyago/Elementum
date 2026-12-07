// B29 check: every pointer slot of every template on disk, addressed by the committed slot (sign, member, form, alternate),
// comes back through the loader equal to the station words at its key; for class (A) also equal to the generated module.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]); const APP = path.join(W, 'Elementum_App');
const imp = (p) => import(pathToFileURL(path.join(APP, p)).href);
const { readingContent } = await imp('src/content/readingContentLoader.js');
const audit = JSON.parse(fs.readFileSync('/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json', 'utf8'));
const A = new Set(audit.variables.filter((v) => v.cls === 'A').map((v) => v.id));
const M = { almanac: (await imp('src/content/almanac.js')).ALMANAC_UNITS, depth: (await imp('src/content/depth.js')).DEPTH_UNITS, chapters: (await imp('src/content/depthChaptersEnergy.js')).ENERGY_CHAPTER_UNITS, stars: (await imp('src/content/depthStars.js')).STAR_UNITS, year: (await imp('src/content/year.js')).YEAR_UNITS, domains: (await imp('src/content/domains.js')).DOMAINS_CONTENT, dm: (await imp('src/content/dmPools.js')).DM_POOLS };
const GOD_ZH = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
const STEMS = { jia: '甲', yi: '乙', bing: '丙', ding: '丁', wu: '戊', ji: '己', geng: '庚', xin: '辛', ren: '壬', gui: '癸' };
const UNITS = { tpl_almanac: 'almanac', tpl_depth: 'depth', tpl_chapters: 'chapters', tpl_stars: 'stars', tpl_year: 'year' };
const TPL_DOMAINS = { domain_gaps: 'gaps', domain_unruled: 'unruled', domain_unruled_headline: 'unruledHeadline', domain_waiting: 'waiting', domain_waiting_headline: 'waitingHeadline', domain_note: 'notes' };
const steps = (key) => [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
const walk = (o, s) => s.reduce((x, k) => (x == null ? x : x[k]), o);
function generated(file, key) {
  const [folder, name] = file.replace('Reading/Database/templates/by_axis/json/', '').replace(/\.json$/, '').split('/');
  const s = steps(key);
  if (folder === 'TEMPLATED' && UNITS[name] && s[0] === 'units' && s.length === 2) return { mod: UNITS[name], words: M[UNITS[name]][s[1]] };
  if (folder === 'TEMPLATED' && name === 'tpl_domains' && TPL_DOMAINS[s[0]]) return { mod: 'domains', words: walk(M.domains[TPL_DOMAINS[s[0]]], s.slice(1)) };
  if (folder === 'POSITION' && s[0] === 'domain_climb') return { mod: 'domains', words: walk(M.domains.seats[name]?.domains, s.slice(1)) };
  if (folder === 'GOD' && s[0] === 'decade_lines') return { mod: 'domains', words: walk(M.domains.decades[GOD_ZH[name]], s.slice(1)) };
  if (folder === 'TG_PATTERN' && s[0] === 'domain_lines') return { mod: 'domains', words: walk(M.domains.patterns[name]?.readings, s.slice(1)) };
  if (folder === 'TG_PATTERN' && s[0] === 'fused_line') return { mod: 'domains', words: M.domains.patterns[name]?.fused_line };
  if (folder === 'STEM' && ['gifts', 'shadows', 'door_note', 'energy_faces'].includes(s[0])) return { mod: 'dm', words: walk(M.dm[STEMS[name]], s) };
  return null;
}
const base = path.join(W, 'Reading/Database/templates/by_axis/json');
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(d, e.name)) : e.name.endsWith('.template.json') ? [path.join(d, e.name)] : []);
const station = new Map(); const st = (f) => { if (!station.has(f)) station.set(f, JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'))); return station.get(f); };
let all = 0, okStation = 0, aUnits = 0, aSame = 0, noMember = 0; const bad = []; const seenAddr = new Set(); const dup = []; const aVars = new Set();
for (const f of files(base)) {
  const t = JSON.parse(fs.readFileSync(f, 'utf8')); const id = t.$template; const alts = t.alternates?.names || [];
  for (const s of t.slots || []) {
    if (s.state !== 'pointer' || s.at?.kind !== 'station') continue;
    const words = walk(st(s.at.file), ['candidates', ...steps(s.at.key)].slice(0, 1).concat(steps(s.at.key)));
    if (typeof words !== 'string') continue; // a pointer at a list/object (not a text leaf)
    all++;
    if (s.member == null) { noMember++; bad.push(`no member ${id} ${s.slot}`); continue; }
    let form = s.form ?? '-', alt = '-';
    for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith('.' + a)) { form = form.slice(0, -a.length - 1); alt = a; } }
    const sign = s.year_sign || '-';
    const addr = JSON.stringify([id, sign, s.member, form, alt]); if (seenAddr.has(addr)) dup.push(addr); seenAddr.add(addr);
    const got = readingContent.unit(id, s.member, form, alt, { sign });
    if (got === words) okStation++; else bad.push(`${id} ${addr}: loader ${JSON.stringify(got)?.slice(0, 60)} vs station ${JSON.stringify(words).slice(0, 60)}`);
    if (A.has(id)) { aVars.add(id); aUnits++; const g = generated(s.at.file, s.at.key); if (g && g.words === got) aSame++; else bad.push(`A ${addr}: module ${g?.mod} ${JSON.stringify(g?.words)?.slice(0, 60)} vs loader ${JSON.stringify(got)?.slice(0, 60)}`); }
  }
}
console.log({ pointerTextSlots: all, loaderEqualsStation: okStation, noMember, duplicateAddresses: dup.length, classA_vars_with_units: aVars.size, classA_units: aUnits, classA_equal_module: aSame, bad: bad.length });
for (const b of bad.slice(0, 15)) console.log('  ', b);
