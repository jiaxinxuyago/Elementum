import fs from 'node:fs'; import { LIST, parsePath } from './lib.mjs';
const J = '/home/user/elementum/Reading/Database/templates/by_axis/json/TEMPLATED/';
const U = (f) => JSON.parse(fs.readFileSync(J + f, 'utf8')).candidates.units;
const alm = U('tpl_almanac.json'), chp = U('tpl_chapters.json'), dep = U('tpl_depth.json'), st = U('tpl_stars.json'), yr = U('tpl_year.json');
const retire = LIST.units.filter((r) => r.action === 'retire'); const key = (r) => parsePath(r.key)[2];
const retiredIn = (file) => new Set(retire.filter((r) => r.file.endsWith(file)).map(key));
const rA = retiredIn('tpl_almanac.json'), rC = retiredIn('tpl_chapters.json'), rD = retiredIn('tpl_depth.json');
let bad = 0; const say = (ok, msg) => { if (!ok) { bad++; console.log('  FAIL', msg); } };
// (a) almanac year copies
for (const k of rA) if (/ · year\./.test(k)) { say(chp[k] != null && chp[k] !== '', `chapters lacks ${k}`); if (rC.has(k)) console.log('  note: also retired in chapters:', k); }
// (b) year_bond
const BK = { bind: 'bind', clash: 'clash', punish: 'punish', harm: 'harm', frame: 'frame', selfpunish: 'repeat' };
for (const k of rD) { const m = k.match(/year_bond\.(\w+)\.(\w+)$/); if (!m) continue; const ck = `TEMPLATED tpl_almanac · land.year.${BK[m[1]]}.${m[2]}`; say(chp[ck] != null && !rC.has(ck), `chapters lacks ${ck} for ${k}`); }
const lands = Object.keys(chp).filter((k) => /^TEMPLATED tpl_almanac · land\.year\.\w+\.\w+$/.test(k)); console.log('chapters base year landings', lands.length);
// (c) bonds
let nb = 0; for (const k of rD) { if (!/ · bond\./.test(k)) continue; nb++; for (const t of ['lived', 'coming']) say(dep[`${k}.${t}`] != null && !rD.has(`${k}.${t}`), `tense line missing or retired: ${k}.${t}`); }
console.log('bond base keys', nb, 'all bond base keys in station', Object.keys(dep).filter((k) => /^TEMPLATED tpl_depth · bond\.[a-z]+\.[a-z_]+$/.test(k)).length);
// bond base keys NOT on the list
for (const k of Object.keys(dep)) if (/^TEMPLATED tpl_depth · bond\.[a-z]+\.[a-z_]+$/.test(k) && !rD.has(k)) console.log('  base bond kept:', k, 'lived', dep[k + '.lived'] != null, 'coming', dep[k + '.coming'] != null);
// (d) structure path notes
const PATHS = { 'jianlu_ge · status.formed.none': ['officer', 'general', 'wealth', 'branch'], 'yuejie_ge · status.formed.none': ['officer', 'general', 'wealth', 'branch'], 'piancai_ge · status.formed.cured': ['seal', 'peers', 'guarded', 'output'], 'zhengcai_ge · status.formed.cured': ['seal', 'peers', 'guarded', 'output'],
  'pianyin_ge · status.formed.cured': ['peers', 'officer'], 'zhengyin_ge · status.formed.cured': ['peers', 'officer'], 'qisha_ge · status.formed.cured': ['output', 'seal'], 'qisha_ge · status.formed.none': ['output', 'seal'], 'shangguan_ge · status.formed.cured': ['jinshui', 'shuimu', 'seal'], 'yueren_ge · status.formed.none': ['officer', 'wealth'], 'zhengguan_ge · status.formed.cured': ['seal', 'output'] };
let ns = 0; for (const k of rD) { if (!/^STRUCTURE /.test(k)) continue; ns++; const p = PATHS[k.replace('STRUCTURE ', '')]; if (!p) { say(false, `no path table for ${k}`); continue; } for (const x of p) say(dep[`${k}.${x}`] != null && !rD.has(`${k}.${x}`), `path note missing: ${k}.${x}`); }
console.log('structure notes', ns);
// stars hour lived
console.log('stars retire', retire.filter((r) => r.file.endsWith('tpl_stars.json')).map(key).every((k) => / · reading\.hour\.lived$/.test(k)), 'all hour.lived in station', Object.keys(st).filter((k) => /reading\.hour\.lived/.test(k)).length, 'other .lived hour-ish', Object.keys(st).filter((k) => /hour.*lived|lived.*hour/.test(k) && !/ · reading\.hour\.lived$/.test(k)));
console.log('bad', bad);
