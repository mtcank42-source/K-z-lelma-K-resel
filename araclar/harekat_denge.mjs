// Harekât alanı denetimi: node araclar/harekat_denge.mjs
// Kurulumun geçerli olduğunu, kuralların bozulmadığını ve bilgisayar–bilgisayar oyunlarının dengesini sınar.
import '../public/wargame/harekat/harita.js';
import '../public/wargame/harekat/motor.js';
const { HK } = globalThis, N = +process.argv[2] || 200, hata = new Set();
const denetle = s => {
  const yer = new Set();
  for (const u of HK.canli(s)) {
    const T = HK.TIP[u.tip];
    if (yer.has(u.k)) hata.add(`aynı altıgende iki birlik: ${u.tip} ${u.k} tur ${s.t}`); yer.add(u.k);
    if (T.sinif === 'deniz' && HK.kara[u.k]) hata.add(`karada gemi: ${u.tip} ${u.k % 32},${u.k / 32 | 0}`);
    if ((T.sinif === 'kara' || T.sinif === 'hava') && !HK.kara[u.k]) hata.add(`denizde kara birliği: ${u.tip} ${u.k % 32},${u.k / 32 | 0}`);
    if (u.muh < 0 || u.hp > T.hp) hata.add('sayaç hatası ' + u.tip);
  }
};
denetle(HK.yeni({ side: 0, seed: 1 }));
for (const zor of ['kolay', 'normal', 'zor']) {
  const top = { mavi: 0, berabere: 0, kirmizi: 0 }; let vp = [0, 0], g = 0, b = 0, ates = 0, mayin = 0;
  for (let i = 0; i < N; i++) {
    const s = HK.yeni({ side: 0, seed: 1000 + i * 77, zor });
    for (let k = 0; k < 40 && !s.bitti; k++) { HK.oyna(s); denetle(s); }
    if (!s.bitti) { hata.add('oyun bitmedi'); continue; }
    top[s.bitti.win == null ? 'berabere' : s.bitti.win ? 'kirmizi' : 'mavi']++;
    vp = vp.map((x, j) => x + s.vp[j] / N); g += s.gecen / N; b += s.batan / N;
    ates += s.kayit.filter(e => e.e === 'ates').length / N; mayin += s.kayit.filter(e => e.e === 'mayin').length / N;
  }
  console.log(zor.padEnd(7), JSON.stringify(top), 'puan', vp.map(x => x.toFixed(1)).join('–'), 'geçen', g.toFixed(1), 'batan', b.toFixed(1), 'atış', ates.toFixed(0), 'mayın', mayin.toFixed(1));
  const pay = Math.max(top.mavi, top.kirmizi) / N; if (pay > .72) hata.add(`${zor}: denge bozuk (%${Math.round(pay * 100)})`);
}
if (hata.size) { console.error('HATA\n' + [...hata].slice(0, 20).join('\n')); process.exit(1); }
console.log('Tamam');
