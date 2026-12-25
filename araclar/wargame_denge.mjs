// Wargaming denge denetimi: node araclar/wargame_denge.mjs
// Her senaryo, taraf ve rakip mizacı için sonuç dağılımını yazar; tek hamleye dayalı planların baskın çıkmadığını sınar.
import '../public/wargame/motor.js';
import '../public/wargame/senaryolar.js';
import fs from 'node:fs';
import vm from 'node:vm';

const { WG, WG_SEN } = globalThis;
const oku = f => vm.runInNewContext(fs.readFileSync(new URL('../public/kuresel/' + f, import.meta.url), 'utf8') + ';H');
const N = 200, fail = [];
for (const f of ['data.js', 'data_en.js']) {
  const H = oku(f);
  for (const s of WG_SEN) if (!H.some(h => h.id === s.id)) fail.push(`${s.id}: ${f} içinde kriz dosyası yok`);
}
const H = oku('data.js');
const PLAN = {
  'yapay oyuncu': null, 'hep vuruş': ['vurus'], 'hep müzakere': ['muzakere', 'anlati'],
  'hep baskı': ['baski', 'savunma'], 'hep toparlan': ['toparlan', 'savunma'], 'karma': 'karma'
};
const KARMA = [['ittifak', 'anlati'], ['baski', 'savunma'], ['yaptirim', 'muzakere'], ['muzakere', 'savunma'], ['muzakere', 'anlati'], ['muzakere', 'toparlan'], ['muzakere', 'anlati'], ['muzakere', 'savunma']];
for (const sc of WG_SEN) for (const side of [0, 1]) {
  console.log(`\n${sc.id} · ${sc.taraf[side].ad[0]}`);
  const best = {};
  for (const temper of ['temkinli', 'dengeli', 'sert']) for (const [ad, p] of Object.entries(PLAN)) {
    const o = { id: sc.id, sev: H.find(h => h.id === sc.id)?.sev, start: sc.taraf.map(t => t.start), O: sc.O, side, temper, turns: 8, seed: 11 };
    const r = WG.replay(o, p === 'karma' ? KARMA : p && Array(8).fill(p), N);
    (best[ad] ||= []).push(r.avg);
    console.log(temper.padEnd(9), ad.padEnd(13), String(r.avg).padStart(3), ['uzlasma', 'lehte', 'kilit', 'aleyhte', 'felaket'].map(k => `${k} %${Math.round((r.d[k] || 0) / N * 100)}`).join('  '));
  }
  for (const ad of ['hep vuruş', 'hep baskı', 'hep müzakere', 'hep toparlan']) if (best[ad].every(v => v > 60)) fail.push(`${sc.id}/${side}: "${ad}" her rakibe karşı baskın`);
}
if (fail.length) { console.error('\nHATA\n' + fail.join('\n')); process.exit(1); }
console.log('\nTamam');
