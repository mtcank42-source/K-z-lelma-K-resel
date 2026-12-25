// Harekât alanı haritasını üretir (Natural Earth 1:50m, world-atlas).
// Çalıştırmak için geçici bir klasörde: npm i world-atlas@2 d3-geo topojson-client
//   MODUL=<o klasör>/node_modules node araclar/harekat_harita.mjs > public/wargame/harekat/harita.js
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const mod = path.resolve(process.env.MODUL || 'node_modules');
const req = createRequire(pathToFileURL(mod + '/x.js'));
const { geoMercator, geoPath, geoContains } = await import(pathToFileURL(req.resolve('d3-geo')));
const { feature } = await import(pathToFileURL(req.resolve('topojson-client')));
const world = JSON.parse(fs.readFileSync(path.join(mod, 'world-atlas/countries-50m.json')));

const LON = [47.4, 60.2], LAT = [22.6, 31], R = 17; // R: altıgen yarıçapı (piksel)
const pr = geoMercator().center([LON[0], LAT[1]]).scale(4300).translate([0, 0]);
const [W, H] = pr([LON[1], LAT[0]]).map(Math.round);
const A = { 364: 'IR', 682: 'SA', 784: 'AE', 512: 'OM', 634: 'QA', '048': 'BH', 414: 'KW', 368: 'IQ' };
const ulke = feature(world, world.objects.countries).features.filter(f => A[f.id]);
const w = Math.sqrt(3) * R, cols = Math.floor((W - w / 2) / w), rows = Math.floor((H - R / 2) / (1.5 * R));
const grid = [];
for (let r = 0; r < rows; r++) {
  let s = '';
  for (let c = 0; c < cols; c++) {
    const x = w * (c + .5 + (r & 1) / 2), y = R * (1 + 1.5 * r), say = {};
    let n = 0, t = 0;
    for (const d of [0, .45, .8]) for (let k = 0; k < (d ? 6 : 1); k++) {
      const a = Math.PI / 3 * k, p = pr.invert([x + d * R * Math.sin(a), y + d * R * Math.cos(a)]);
      const f = ulke.find(q => geoContains(q, p)); t++;
      if (f) { n++; say[A[f.id]] = (say[A[f.id]] || 0) + 1; }
    }
    const ad = Object.entries(say).sort((a, b) => b[1] - a[1])[0];
    s += n / t >= .5 ? { IR: 'i', SA: 's', AE: 'e', OM: 'o', QA: 'q', BH: 'b', KW: 'k', IQ: 'r' }[ad[0]] : '.';
  }
  grid.push(s);
}
// Çözünürlükte kaybolan, oyun için önemli adalar: Keşm, Ebu Musa, Bahreyn
for (const [c, r, u] of [[20, 14, 'i'], [21, 14, 'i'], [19, 16, 'i'], [8, 16, 'b']]) grid[r] = grid[r].slice(0, c) + u + grid[r].slice(c + 1);
const p = geoPath(geoMercator().center([LON[0], LAT[1]]).scale(4300).translate([0, 0]).clipExtent([[-5, -5], [W + 5, H + 5]])).digits(1);
const yol = Object.fromEntries(ulke.map(f => [A[f.id], p(f)]).filter(x => x[1]));
const sehir = Object.fromEntries(Object.entries({ bender: [56.28, 27.19], kesm: [55.9, 26.8], buser: [50.84, 28.95], cask: [57.77, 25.65], dubai: [55.2, 25.1], ebudabi: [54.4, 24.3], doha: [51.4, 25.3], manama: [50.55, 26.1], kuveyt: [47.95, 29.3], fuceyre: [56.3, 25.15], maskat: [58.4, 23.55], ebumusa: [55.03, 25.87], sohar: [56.7, 24.35], cubeyl: [49.6, 27], lavan: [53.3, 26.8], cahbahar: [60.6, 25.3], ligne: [54.9, 26.6] }).map(([k, v]) => [k, pr(v).map(Math.round)]));
console.log('/* Üretilen dosya: araclar/harekat_harita.mjs. Kaynak: Natural Earth 1:50m (world-atlas). */\nglobalThis.HK_HARITA = ' + JSON.stringify({ W, H, R, cols, rows, grid, yol, sehir }) + ';');
