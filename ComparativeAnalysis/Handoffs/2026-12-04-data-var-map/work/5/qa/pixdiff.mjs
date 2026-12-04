// Counts the pixels that differ between two png files, and the box they sit in. usage: node pixdiff.mjs a.png b.png
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [a, b] = process.argv.slice(2);
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const p = await br.newPage();
const r = await p.evaluate(async ([A, B]) => {
  const load = (d) => new Promise((res) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); res(x.getImageData(0, 0, i.width, i.height)); }; i.src = 'data:image/png;base64,' + d; });
  const [x, y] = [await load(A), await load(B)]; let n = 0; let max = 0; let box = [1e9, 1e9, -1, -1];
  for (let i = 0; i < x.data.length; i += 4) { const d = Math.max(Math.abs(x.data[i] - y.data[i]), Math.abs(x.data[i + 1] - y.data[i + 1]), Math.abs(x.data[i + 2] - y.data[i + 2])); if (d) { n++; max = Math.max(max, d); const px = (i / 4) % x.width; const py = Math.floor(i / 4 / x.width); box = [Math.min(box[0], px), Math.min(box[1], py), Math.max(box[2], px), Math.max(box[3], py)]; } }
  return { size: [x.width, x.height], differing_pixels: n, largest_channel_step: max, box };
}, [fs.readFileSync(a).toString('base64'), fs.readFileSync(b).toString('base64')]);
console.log(JSON.stringify(r)); await br.close();
