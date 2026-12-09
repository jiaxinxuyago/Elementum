// ===================================================================
// ELEMENTUM · stationUnits: a station key read through the content file (B26 G2, 9 December 2026)
// ===================================================================
// The reading resolvers (depthResolve.js, chaptersResolve.js, domainsResolve.js) name a unit by its station key
// ("STAR tianyi · reading.day.now") and keep that key in their page models. The words come from the one content
// file through readingContentLoader.js, which is addressed as the data variable map addresses a unit: variable,
// member, form, alternate (work/19/DESIGN.md, B29). This file turns the key into that address by rule, family by
// family. It holds keys only, no words, and the content file holds no index by key. Every part of a key is used: a
// key with a part too many is no unit, as it was no key of the old generated modules.
//   stationWords(key)        the words of the unit, or null when the station holds none
//   stationAddresses(key)    the addresses the key is looked for at, in order (most keys have one)
//   seatDomain(seat, domain) the lines a seat holds for a part of life (POSITION.domain_climb), or null
//   withUnwritten(test, fn)  for the golden checks alone: inside fn, a key the test names reads as unwritten, so a
//                            check can prove the line a resolver falls back to (the content file is frozen)
// ===================================================================
import { unit } from '../../content/readingContentLoader.js';

const GOD_ZH = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
const STRUCT_ZH = { zhengguan_ge: '正官', qisha_ge: '七杀', zhengcai_ge: '正财', piancai_ge: '偏财', zhengyin_ge: '正印', pianyin_ge: '偏印', shishen_ge: '食神', shangguan_ge: '伤官', jianlu_ge: '建禄', yueren_ge: '月刃', yuejie_ge: '月劫' };
const STEM_HZ = { jia: '甲', yi: '乙', bing: '丙', ding: '丁', wu: '戊', ji: '己', geng: '庚', xin: '辛', ren: '壬', gui: '癸' };
const BRANCH_HZ = { zi: '子', chou: '丑', yin: '寅', mao: '卯', chen: '辰', si: '巳', wu: '午', wei: '未', shen: '申', you: '酉', xu: '戌', hai: '亥' };
// the function a family of gods runs (the member a rescue line is filed under)
const FAMILY_FN = { self: 'body', seal: 'mind', output: 'expression', wealth: 'action', officer: 'order' };
// A state note written once for a structure and status that the map files under a path cell, because every chart that
// reads it comes by that path (B29: a key that heads several cells goes to the one with no line of its own). The key
// with that path is then no unit of the station, and the key without it reads the cell.
const NOTE_UNDER_PATH = { 'piancai_ge.formed.none': 'output' };
const NONE = '-';
// `.a`, `.b`, `.c` at the end of a key part list is the alternate
const altOf = (p) => (/^[abc]$/.test(p[p.length - 1]) ? p.pop() : NONE);
const formOf = (p) => (p.length ? p.join('.').replace('lived_past', 'lived.past') : NONE);

function templated(id, p) {
  const [fam, ...r] = p;
  if (id === 'tpl_depth') {
    if (fam === 'bond') {
      if (r[0] === 'none_hard') return [['tpl_depth · TEMPLATED · bond.none_hard', 'one', formOf(r.slice(1))]];
      return [['tpl_depth · TEMPLATED · bond', `${r[0]}_${r[1]}`, formOf(r.slice(2))]];
    }
    if (fam === 'rescue') return [['tpl_depth · TEMPLATED · rescue', FAMILY_FN[r[0]], formOf(r.slice(1))]];
    if (fam === 'structure_rule') return r.length === 1 ? [['tpl_depth · TEMPLATED · structure_rule', r[0]]] : [];
    if (fam === 'year_bond') return r.length === 2 ? [['tpl_depth · TEMPLATED · year_bond', `${r[0]}_${r[1]}`]] : [];
    if (fam === 'bridge' || fam === 'seat' || fam === 'seen' || fam === 'strongest') return [[`tpl_depth · TEMPLATED · ${fam}`, 'one', formOf(r)]];
    return [];
  }
  if (id === 'tpl_stars') {
    if (fam !== 'star_void') return [];
    return r[0] === 'own' ? [['tpl_stars · TEMPLATED · star_void.own', 'one', formOf(r.slice(1))]] : [['tpl_stars · TEMPLATED · star_void', r[0], formOf(r.slice(1))]];
  }
  if (id === 'tpl_chapters') {
    if (fam !== 'ground') return [];
    const alt = altOf(r);
    return [['tpl_chapters · TEMPLATED · ground', `${r[0]}_${r[1]}`, formOf(r.slice(2)), alt]];
  }
  if (id === 'tpl_almanac') {
    // the shared ground line of Your Almanac, and the year landings, which Life Chapters holds in its own station file
    if (fam === 'ground') return r.length === 1 ? [['tpl_almanac · TEMPLATED · ground', r[0]]] : [];
    if (fam === 'land' && r[0] === 'year') { const alt = altOf(r); return [['tpl_chapters · TEMPLATED · land', `${r[1]}_${r[2]}`, formOf(['year', ...r.slice(3)]), alt]]; }
    return [];
  }
  if (id === 'tpl_domains') {
    if (fam === 'domain_gaps') return r.length === 2 ? [['tpl_domains · domain_gaps', `${r[0]}_${r[1]}`]] : [];
    if (fam === 'domain_note') return r.length === 2 ? [['tpl_domains · domain_note', r[0] === 'love' ? 'Love' : r[1], r[0] === 'love' ? r[1] : r[0]]] : [];
    if (['domain_unruled', 'domain_unruled_headline', 'domain_waiting', 'domain_waiting_headline'].includes(fam)) return r.length === 1 ? [[`tpl_domains · ${fam}`, r[0]]] : [];
    return [];
  }
  return [];
}

function energy(fn, p) {
  const [fam, ...r] = p;
  if (fam === 'chapter') return [['tpl_chapters · ENERGY · chapter', `${fn}_${r[0]}_${r[1]}`, formOf(r.slice(2))]];
  if (fam === 'chapter_domain') return r.length === 2 ? [['tpl_chapters · ENERGY · chapter_domain', `${fn}_${r[0]}_${r[1]}`]] : [];
  if (fam === 'chapter_manual') return r.length === 1 ? [['tpl_chapters · ENERGY · chapter_manual', `${fn}_${r[0]}`]] : [];
  if (fam === 'decade') { const alt = altOf(r); return [['tpl_chapters · ENERGY · decade', `${fn}_${r[0]}`, formOf(r.slice(1)), alt]]; }
  if (fam === 'favours') return r.length === 3 ? [['tpl_chapters · ENERGY · favours', `${fn}_${r[1]}_${r[2]}`, r[0]]] : [];
  if (fam === 'year') {
    // year.<state>, .b (the second year of a pair, an alternate), .early and .b.early (the child lines, forms)
    const rest = r.slice(1).join('.');
    const cell = rest === 'b' ? [NONE, 'b'] : [rest || NONE, NONE];
    const own = ['tpl_chapters · ENERGY · year', `${fn}.${r[0]}`, ...cell];
    // a year line Life Chapters has not written is read from Your Almanac's (the plain line only)
    return rest ? [own] : [own, ['tpl_almanac · ENERGY · year', `${fn}.${r[0]}`]];
  }
  return [];
}

function structure(id, p) {
  if (p[0] === 'reading') return p.length === 1 ? [['tpl_depth · STRUCTURE · reading', STRUCT_ZH[id]]] : [];
  if (p[0] !== 'status' || p.length < 3 || p.length > 4) return [];
  const V = 'tpl_depth · STRUCTURE · status';
  const [, status, state, path] = p; const zh = STRUCT_ZH[id];
  const under = NOTE_UNDER_PATH[`${id}.${status}.${state}`];
  const out = [];
  // the cell of the axis (structure | status | state | path, `-` with no path), then the line written for a cell the
  // axis does not list, which the content file keeps under the spelling of its key
  if (zh && !(path && under === path)) out.push([V, `${zh}|${status}|${state}|${path || (under ?? NONE)}`]);
  out.push([V, `${id}.${p.slice(1).join('.')}`]);
  return out;
}

/** The addresses a station key is looked for at, in order. An empty list: a key of no family read here. */
export function stationAddresses(key) {
  const cut = String(key).indexOf(' · ');
  if (cut < 0) return [];
  const head = key.slice(0, cut); const p = key.slice(cut + 3).split('.');
  const sp = head.indexOf(' '); const cls = head.slice(0, sp); const id = head.slice(sp + 1);
  switch (cls) {
    case 'TEMPLATED': return templated(id, p);
    case 'ENERGY': return energy(id, p);
    case 'STRUCTURE': return structure(id, p);
    case 'GOD': {
      const zh = GOD_ZH[id];
      if (p[0] === 'missing') return p.length === 1 ? [['tpl_depth · GOD · missing', zh]] : [];
      if (p[0] === 'season_need' || p[0] === 'seen') return p.length === 2 ? [[`tpl_depth · GOD · ${p[0]}`, `${zh}_${p[1]}`]] : [];
      if (p[0] === 'year_domain') return p.length === 2 ? [['tpl_depth · GOD · year_domain', `${zh}.${p[1]}`]] : [];
      if (p[0] === 'decade_lines') return p.length === 4 ? [['GOD.decade_lines', `${zh}.${p[1]}.${p[2]}`, p[3]]] : [];
      return [];
    }
    case 'SEASON': {
      const [stem, branch] = id.split('.');
      return p[0] === 'reading' && p.length === 1 ? [['tpl_depth · SEASON · reading', `${STEM_HZ[stem]}_${BRANCH_HZ[branch]}`]] : [];
    }
    case 'STAR':
      if (p[0] === 'line') return [['tpl_stars · STAR · line', id, formOf(p.slice(1))]];
      if (p[0] === 'reading') return [['tpl_stars · STAR · reading', `${id}_${p[1]}`, formOf(p.slice(2))]];
      if (p[0] === 'arriving') return [['tpl_stars · STAR · arriving', id, formOf(p.slice(1))]];
      return [];
    case 'TG_PATTERN':
      if (p[0] === 'blueprint_line') return p.length === 1 ? [['tpl_depth · TG_PATTERN · blueprint_line', id]] : [];
      if (p[0] === 'domain_lines') return p.length === 2 ? [['TG_PATTERN.domain_lines', `${id}_${p[1]}`]] : [];
      if (p[0] === 'fused_line') return p.length === 1 ? [['TG_PATTERN.fused_line', id]] : [];
      return [];
    case 'POSITION':
      return p[0] === 'domain_climb' ? [['POSITION.domain_climb', `${id}_${p[1]}`, formOf(p.slice(2))]] : [];
    default: return [];
  }
}

let unwritten = null;
/** For the golden checks alone: inside fn, a station key the test names reads as unwritten. */
export function withUnwritten(test, fn) {
  const was = unwritten; unwritten = test;
  try { return fn(); } finally { unwritten = was; }
}

/** The words the station holds for a station key, or null. The resolvers ask for keys the station may not hold (they then take their draft line), so the read says a miss is expected ({ optional: true }). */
export function stationWords(key) {
  if (unwritten && unwritten(key)) return null;
  for (const a of stationAddresses(key)) { const w = unit(a[0], a[1], a[2], a[3], { optional: true }); if (w != null) return w; }
  return null;
}

// the lines a seat holds for a part of life (POSITION.domain_climb), by the name the resolvers read each under
const CLIMB = ['headline', 'recognition', 'lived', 'lived_past', 'ahead'];
/** The lines a seat holds for a part of life, or null when it holds none. */
export function seatDomain(id, d) {
  const u = {};
  for (const f of CLIMB) { const w = stationWords(`POSITION ${id} · domain_climb.${d}.${f}`); if (w != null) u[f] = w; }
  return Object.keys(u).length ? u : null;
}
