// B26 S8 (the reader of S6, unchanged but for this line): read words from the app code by its syntax tree (acorn), never retyped.
//   const cr = codeRead(<worktree root>)
//   cr.decl(file, name)          the init node of `const name = ...` (first in the file)
//   cr.value(node)               a literal, array or object of literals as data (functions left out)
//   cr.render(node, slots)       the text of a string or template literal. Each ${expr} is looked up in slots by its
//                                source text: a string ('{name}' or a word), { path, slots } to render a branch of the
//                                expression (0 = consequent / left, 1 = alternate / right, n = item of an array),
//                                or { node, slots } to render another node. An expression not in slots is an error.
//   cr.pick(node, path)          follow a path into a conditional, a logical expression, an array or an arrow body
//   cr.line(node)                the line of a node, cr.src(node) its source text
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/home/user/elementum/Elementum_App/package.json');
const acorn = require('acorn');
const jsx = require('acorn-jsx');
const Parser = acorn.Parser.extend(jsx());

export function codeRead(root) {
  const cache = new Map();
  const load = (file) => {
    if (!cache.has(file)) {
      const text = fs.readFileSync(path.join(root, 'Elementum_App/src', file), 'utf8');
      const ast = Parser.parse(text, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
      cache.set(file, { text, ast });
    }
    return cache.get(file);
  };
  const owner = new WeakMap();
  const walk = (node, fn, file) => {
    if (!node || typeof node.type !== 'string') return;
    owner.set(node, file);
    fn(node);
    for (const k of Object.keys(node)) {
      if (k === 'loc') continue;
      const v = node[k];
      if (Array.isArray(v)) v.forEach((x) => walk(x, fn, file));
      else if (v && typeof v.type === 'string') walk(v, fn, file);
    }
  };
  const nodes = new Map();
  const all = (file) => { if (!nodes.has(file)) { const list = []; walk(load(file).ast, (n) => list.push(n), file); nodes.set(file, list); } return nodes.get(file); };
  const src = (node) => load(owner.get(node)).text.slice(node.start, node.end);
  const decl = (file, name) => {
    const d = all(file).find((n) => n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.id.name === name);
    if (!d) throw new Error(`${file}: no const ${name}`);
    return d.init;
  };
  const find = (file, test) => all(file).filter(test);
  const value = (n) => {
    if (!n) return undefined;
    if (n.type === 'Literal') return n.value;
    if (n.type === 'TemplateLiteral' && !n.expressions.length) return n.quasis[0].value.cooked;
    if (n.type === 'ArrayExpression') return n.elements.map(value);
    if (n.type === 'ObjectExpression') {
      const o = {};
      for (const p of n.properties) { if (p.type !== 'Property') continue; const k = p.key.type === 'Identifier' ? p.key.name : p.key.value; const v = value(p.value); if (v !== undefined) o[k] = v; }
      return o;
    }
    if (n.type === 'UnaryExpression' && n.operator === '-' && n.argument.type === 'Literal') return -n.argument.value;
    return undefined;
  };
  const pick = (n, p = []) => {
    let at = n;
    for (const step of p) {
      if (at.type === 'ConditionalExpression') at = step === 0 ? at.consequent : at.alternate;
      else if (at.type === 'LogicalExpression') at = step === 0 ? at.left : at.right;
      else if (at.type === 'ArrayExpression') at = at.elements[step];
      else if (at.type === 'ArrowFunctionExpression' && step === 'body') at = at.body;
      else if (at.type === 'CallExpression' && typeof step === 'string' && /^arg\d+$/.test(step)) at = at.arguments[Number(step.slice(3))];
      else throw new Error(`cannot step ${JSON.stringify(step)} into ${at.type} at ${owner.get(n)}:${at.loc.start.line}`);
    }
    return at;
  };
  const render = (n, slots = {}) => {
    if (n.type === 'Literal' && typeof n.value === 'string') return n.value;
    if (n.type !== 'TemplateLiteral') throw new Error(`not a string at ${owner.get(n)}:${n.loc.start.line}: ${src(n).slice(0, 60)}`);
    let out = '';
    n.quasis.forEach((q, i) => {
      out += q.value.cooked;
      if (i < n.expressions.length) {
        const e = n.expressions[i]; const s = src(e); const h = slots[s];
        if (h === undefined) throw new Error(`no slot for \${${s}} at ${owner.get(n)}:${e.loc.start.line}`);
        if (typeof h === 'string') out += h;
        else if (h.path) out += render(pick(e, h.path), h.slots || slots);
        else if (h.node) out += render(h.node, h.slots || slots);
        else throw new Error(`bad slot for ${s}`);
      }
    });
    return out;
  };
  const line = (n) => n.loc.start.line;
  return { load, decl, find, value, pick, render, line, src };
}
