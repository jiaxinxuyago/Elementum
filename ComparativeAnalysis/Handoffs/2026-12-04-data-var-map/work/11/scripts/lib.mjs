import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
export const W = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map';
export const LIST = JSON.parse(fs.readFileSync(W + '/F10_dead_units.json', 'utf8'));
export const sha12 = (t) => crypto.createHash('sha1').update(String(t), 'utf8').digest('hex').slice(0, 12);
// parse a key path: candidates.units["..."] or dotted with [n]
export function parsePath(key) {
  const out = []; let i = 0;
  while (i < key.length) {
    if (key[i] === '.') { i++; continue; }
    if (key[i] === '[') {
      if (key[i + 1] === '"') { const j = key.indexOf('"]', i + 2); out.push(key.slice(i + 2, j)); i = j + 2; }
      else { const j = key.indexOf(']', i); out.push(Number(key.slice(i + 1, j))); i = j + 1; }
      continue;
    }
    let j = i; while (j < key.length && key[j] !== '.' && key[j] !== '[') j++;
    out.push(key.slice(i, j)); i = j;
  }
  return out;
}
export const getAt = (doc, p) => p.reduce((o, k) => (o == null ? undefined : o[k]), doc);
export const words = (t) => String(t).trim().split(/\s+/).filter(Boolean).length;
