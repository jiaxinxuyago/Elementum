// The code words of the twelve S1 variables, read from the app code of a worktree (never retyped).
// codeWords(appDir) -> { [variable]: { [member as the axis spells it]: { [form]: words } } }
// The form is the content file's form: '-' for a one-form variable, else the station residue the map tools give
// (label, narrative, doThis.1, 1.time, r.2, punch).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// The value of `const NAME = <literal>` in a source file, evaluated as plain JS (the table holds only literals).
function blockEnd(src, i) {
  const close = { '[': ']', '{': '}', '(': ')' }[src[i]];
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (c === "'" || c === '"' || c === '`') { const q = c; j++; while (j < src.length && src[j] !== q) { if (src[j] === '\\') j++; j++; } continue; }
    if (c === '[' || c === '{' || c === '(') depth++;
    else if (c === ']' || c === '}' || c === ')') { depth--; if (depth === 0) { if (c !== close) throw new Error('unbalanced'); return j + 1; } }
  }
  throw new Error('no end');
}
export function constOf(file, name) {
  const src = fs.readFileSync(file, 'utf8');
  const m = new RegExp(`(?:^|\\n)(?:export )?const ${name} = `).exec(src);
  if (!m) throw new Error(`${file}: no const ${name}`);
  const at = m.index + m[0].length;
  const lit = src.slice(at, blockEnd(src, at));
  return new Function(`return (${lit});`)();
}

const FAMILY_BY = {
  // the spellings each code table uses, to the FAMILY axis member
  own: 'body', feeds: 'mind', tames: 'order', you_feed: 'expression', you_tame: 'action',
  self: 'body', resource: 'mind', output: 'expression', wealth: 'action', officer: 'order',
  Body: 'body', Mind: 'mind', Expression: 'expression', Action: 'action', Order: 'order',
  body: 'body', mind: 'mind', expression: 'expression', action: 'action', order: 'order',
};
const fam = (k) => { const m = FAMILY_BY[k]; if (!m) throw new Error(`no FAMILY member for ${k}`); return m; };

export async function codeWords(appDir) {
  const src = (p) => path.join(appDir, 'src', p);
  const imp = (p) => import(pathToFileURL(src(p)).href);
  const out = {};
  const put = (v, member, form, words) => {
    if (typeof words !== 'string') throw new Error(`${v} ${member} ${form}: not a string`);
    const o = ((out[v] ||= {})[member] ||= {});
    if (form in o) throw new Error(`${v} ${member} ${form}: twice`);
    o[form] = words;
  };

  // FAMILY
  const relHead = constOf(src('components/journey/journeyData.js'), 'REL_HEAD_FALLBACK');
  for (const [k, w] of Object.entries(relHead)) put('code.journeyData.REL_HEAD_FALLBACK', fam(k), '-', w);

  const { RELATIONS } = await imp('content/dailyGuidance.js');
  for (const [k, r] of Object.entries(RELATIONS)) {
    const m = fam(k);
    put('code.dailyGuidance.RELATIONS', m, 'label', r.label);
    put('code.dailyGuidance.RELATIONS', m, 'narrative', r.narrative('{dm}', '{today}'));
    r.doThis.forEach((w, i) => put('code.dailyGuidance.RELATIONS', m, `doThis.${i + 1}`, w));
    r.avoid.forEach((w, i) => put('code.dailyGuidance.RELATIONS', m, `avoid.${i + 1}`, w));
  }

  const { K2_FUNCTIONS } = await imp('content/k2.js');
  for (const f of K2_FUNCTIONS) put('code.k2.K2_FUNCTIONS', fam(f.key), '-', f.label);

  // RelationMark: the caption `said` evaluated from its own line of JSX, with {El} for the element name, and the
  // caption of the core form read from its <em>.
  const ej = fs.readFileSync(src('components/journey/EnergyJourney.jsx'), 'utf8');
  const fn = ej.slice(ej.indexOf('export function RelationMark('));
  const saidLine = /\n\s*const said = (.+);\n/.exec(fn);
  const feedsLine = /\n\s*const feeds = (.+);\n/.exec(fn);
  const coreEm = /<span className="rm-own"><b>主<\/b><em>([^<]+)<\/em><\/span>/.exec(fn);
  if (!saidLine || !feedsLine || !coreEm) throw new Error('RelationMark: the caption lines were not found');
  const said = new Function('a', 'b', 'verb', 'coreEl', 'EL_NAME', `const feeds = ${feedsLine[1]}; return ${saidLine[1]};`);
  const EL = { X: '{El}' };
  put('code.EnergyJourney.RelationMark', 'body', '-', coreEm[1]);
  put('code.EnergyJourney.RelationMark', 'expression', '-', said('C', 'X', 'feeds', 'C', EL));
  put('code.EnergyJourney.RelationMark', 'action', '-', said('C', 'X', 'shapes', 'C', EL));
  put('code.EnergyJourney.RelationMark', 'mind', '-', said('X', 'C', 'feeds', 'C', EL));
  put('code.EnergyJourney.RelationMark', 'order', '-', said('X', 'C', 'shapes', 'C', EL));

  const fnWord = constOf(src('components/reading/chaptersResolve.js'), 'FN_WORD');
  for (const [k, w] of Object.entries(fnWord)) put('code.chaptersResolve.FN_WORD', fam(k), '-', w);
  const famNoun = constOf(src('components/reading/depthResolve.js'), 'FAMILY_NOUN');
  for (const [k, w] of Object.entries(famNoun)) put('code.depthResolve.FAMILY_NOUN', fam(k), '-', w);

  // ELEMENT
  const { EL_HZ } = await imp('components/journey/journeyData.js');
  for (const [k, w] of Object.entries(EL_HZ)) put('code.journeyData.EL_HZ', k, '-', w);
  const { ELEMENTS } = await imp('contract/archetypeSchema.js');
  for (const w of ELEMENTS) put('code.archetypeSchema.ELEMENTS', w.toLowerCase(), '-', w);
  const hours = constOf(src('content/dailyGuidance.js'), 'ELEMENT_HOURS');
  for (const [k, list] of Object.entries(hours)) list.forEach(([time, line], i) => { put('code.dailyGuidance.ELEMENT_HOURS', k.toLowerCase(), `${i + 1}.time`, time); put('code.dailyGuidance.ELEMENT_HOURS', k.toLowerCase(), `${i + 1}.line`, line); });

  // GOD
  const gloss = constOf(src('components/reading/depthResolve.js'), 'GLOSS');
  for (const [k, w] of Object.entries(gloss)) put('code.depthResolve.GLOSS', k, '-', w);
  const { PERSONA_READING } = await imp('content/reading/facesContent.js');
  for (const [k, p] of Object.entries(PERSONA_READING)) {
    put('code.facesContent.PERSONA_READING', k, 'ledeTail', p.ledeTail);
    p.r.forEach((w, i) => put('code.facesContent.PERSONA_READING', k, `r.${i + 1}`, w));
    put('code.facesContent.PERSONA_READING', k, 'pull', p.pull);
    put('code.facesContent.PERSONA_READING', k, 'x', p.x);
  }

  // STEM
  const { STEM_CARD_DATA } = await imp('content/archetypeSource.js');
  for (const [k, d] of Object.entries(STEM_CARD_DATA)) {
    const e = d.identity.elementIntro;
    put('code.archetypeSource.STEM_CARD_DATA.elementIntro', k, 'punch', e.punch);
    put('code.archetypeSource.STEM_CARD_DATA.elementIntro', k, 'expand', e.expand);
  }
  return out;
}
