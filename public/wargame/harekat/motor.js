/* Harekât alanı: Hürmüz ve Körfez. Altıgen harp oyunu motoru; tarayıcıda ve Node'da aynı çalışır.
   Birlikler, menziller ve güçler temsilîdir; gerçek kuvvet verisi değildir. Taraf 0: ABD ve ortakları, 1: İran. */
(function (root) {
  'use strict';
  var M = root.HK_HARITA, C = M.cols, R = M.rows;
  var TUR = 12;
  // sinif: deniz | kara | hava | amfibi. at: hedef sınıfına göre zar sayısı. gor: görüş. gizli: bu mesafeden uzakta görünmez
  var TIP = {
    gemi:    { sinif: 'deniz', hp: 4, mv: 4, rng: 6, at: { deniz: 4, kara: 4, hava: 0 }, gor: 5, hs: 1, deger: 10 },
    muhrip:  { sinif: 'deniz', hp: 3, mv: 5, rng: 3, at: { deniz: 3, kara: 2, hava: 0 }, gor: 4, hs: 1, deger: 5 },
    mayinav: { sinif: 'deniz', hp: 2, mv: 4, rng: 0, at: {}, gor: 2, deger: 3 },
    dalti:   { sinif: 'deniz', hp: 2, mv: 4, rng: 2, at: { deniz: 4 }, gor: 3, gizli: 1, deger: 4 },
    amfibi:  { sinif: 'amfibi', hp: 4, mv: 4, rng: 1, at: { kara: 5, deniz: 1 }, gor: 2, deger: 5 },
    filo:    { sinif: 'hava', hp: 3, mv: 0, rng: 9, at: { deniz: 3, kara: 4, hava: 3 }, gor: 5, deger: 4 },
    filoi:   { sinif: 'hava', hp: 2, mv: 0, rng: 7, at: { deniz: 2, kara: 2, hava: 2 }, gor: 5, deger: 4 },
    hsavunma:{ sinif: 'kara', hp: 2, mv: 2, rng: 0, at: {}, gor: 3, hs: 2, deger: 3 },
    fuze:    { sinif: 'kara', hp: 2, mv: 2, rng: 5, at: { deniz: 3 }, gor: 4, gizli: 2, deger: 4 },
    bot:     { sinif: 'deniz', hp: 2, mv: 6, rng: 1, at: { deniz: 3 }, gor: 3, deger: 2 },
    mayin:   { sinif: 'deniz', hp: 1, mv: 4, rng: 0, at: {}, gor: 2, doker: 1, deger: 2 },
    balistik:{ sinif: 'kara', hp: 2, mv: 2, rng: 14, at: { kara: 3, hava: 4 }, gor: 2, gizli: 2, deger: 4 },
    iha:     { sinif: 'kara', hp: 2, mv: 2, rng: 7, at: { deniz: 2, kara: 2, hava: 1 }, gor: 7, gizli: 3, deger: 3 },
    muhafiz: { sinif: 'kara', hp: 3, mv: 1, rng: 1, at: { kara: 3, deniz: 1 }, gor: 2, deger: 3 },
    tanker:  { sinif: 'deniz', hp: 3, mv: 6, rng: 0, at: {}, gor: 1, deger: 0 }
  };
  var CEPHANE = 3;
  // [tip, taraf, sütun, satır, ad sırası]
  var KURULUM = [
    ['gemi', 0, 29, 21, 1], ['muhrip', 0, 26, 19, 1], ['muhrip', 0, 11, 14, 2], ['mayinav', 0, 9, 15, 1], ['dalti', 0, 24, 18, 1], ['amfibi', 0, 27, 21, 1],
    ['filo', 0, 9, 18, 1], ['filo', 0, 17, 22, 2], ['hsavunma', 0, 8, 16, 1], ['hsavunma', 0, 18, 21, 2],
    ['fuze', 1, 16, 12, 1], ['fuze', 1, 21, 13, 2], ['fuze', 1, 25, 16, 3], ['bot', 1, 19, 14, 1], ['bot', 1, 22, 14, 2], ['bot', 1, 24, 16, 3], ['dalti', 1, 21, 16, 1], ['mayin', 1, 20, 15, 1],
    ['balistik', 1, 18, 9, 1], ['iha', 1, 13, 10, 1], ['hsavunma', 1, 21, 12, 1], ['hsavunma', 1, 24, 13, 2], ['muhafiz', 1, 21, 14, 1], ['filoi', 1, 22, 12, 1],
    ['tanker', 0, 7, 11, 1], ['tanker', 0, 6, 8, 2], ['tanker', 0, 5, 6, 3]
  ];
  var IKMAL = [[[8, 16], [22, 20], [28, 23]], [[22, 12], [8, 6], [26, 16], [17, 12]]]; // ikmal noktaları
  var HEDEF = [{ id: 'kesm', h: [[20, 14], [21, 14]], v: 6 }, { id: 'ebumusa', h: [[19, 16]], v: 4 }];
  var DOGUS = [7, 9], CIKIS = 30, TANKER_V = 8, BATIK_V = 3, KALAN_V = 1;

  var K = function (c, r) { return r * C + c; };
  var kara = [], KOM = [], i, j;
  for (j = 0; j < R; j++) for (i = 0; i < C; i++) kara.push(M.grid[j][i] !== '.');
  for (j = 0; j < R; j++) for (i = 0; i < C; i++) {
    var o = j & 1, l = [[i - 1, j], [i + 1, j], [i - 1 + o, j - 1], [i + o, j - 1], [i - 1 + o, j + 1], [i + o, j + 1]];
    KOM.push(l.filter(function (p) { return p[0] >= 0 && p[0] < C && p[1] >= 0 && p[1] < R; }).map(function (p) { return K(p[0], p[1]); }));
  }
  function mes(a, b) {
    var ar = a / C | 0, br = b / C | 0, aq = a % C - (ar - (ar & 1)) / 2, bq = b % C - (br - (br & 1)) / 2;
    return (Math.abs(aq - bq) + Math.abs(ar - br) + Math.abs(aq + ar - bq - br)) / 2;
  }
  var iran = function (k) { return M.grid[k / C | 0][k % C] === 'i'; };
  // Tankerler için çıkışa deniz mesafesi
  var CIK = (function () {
    var d = new Array(C * R).fill(1e9), q = [];
    for (var k = 0; k < d.length; k++) if (!kara[k] && k % C >= CIKIS && (k / C | 0) >= 18 && (k / C | 0) <= 23) { d[k] = 0; q.push(k); }
    while (q.length) { var x = q.shift(); KOM[x].forEach(function (y) { if (!kara[y] && d[y] > d[x] + 1) { d[y] = d[x] + 1; q.push(y); } }); }
    return d;
  })();

  function rnd(s) {
    s.rng = (s.rng + 0x6D2B79F5) >>> 0; var t = s.rng; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  var canli = function (s, side) { return s.u.filter(function (u) { return u.hp > 0 && (side == null || u.s === side); }); };
  var orada = function (s, k) { return s.u.find(function (u) { return u.hp > 0 && u.k === k; }); };
  var bul = function (s, id) { return s.u.find(function (u) { return u.id === id; }); };

  function yeni(o) { // {side, seed, zor}
    var s = { v: 1, me: o.side, zor: o.zor || 'normal', seed: o.seed >>> 0, rng: o.seed >>> 0, t: 1, sira: 0, vp: [0, 0], mayin: {}, kalanMayin: 5, gecen: 0, batan: 0, kayit: [], bitti: null, u: [] };
    KURULUM.forEach(function (x) { ekle(s, x[0], x[1], K(x[2], x[3]), x[4]); });
    // Boğazda yeri gizli üç hazır mayın
    var aday = []; for (var r = 14; r <= 19; r++) for (var c = 18; c <= 25; c++) { var k = K(c, r); if (!kara[k] && !orada(s, k) && CIK[k] >= 5 && CIK[k] <= 13) aday.push(k); }
    for (var n = 0; n < 3; n++) s.mayin[aday.splice(Math.floor(rnd(s) * aday.length), 1)[0]] = { gor: false };
    return s;
  }
  function ekle(s, tip, side, k, no) {
    var T = TIP[tip];
    var u = { id: 'u' + s.u.length, tip: tip, s: side, k: k, no: no, hp: T.hp, muh: T.rng ? CEPHANE : 0, hrk: false, ates: false, acik: 0 };
    if (tip === 'tanker') u.bekle = true; // yolu açılana kadar bekler, oyuncu salar
    s.u.push(u);
  }
  function yaz(s, e) { e.t = s.t; e.s = e.s == null ? s.sira : e.s; s.kayit.push(e); }

  /* görüş */
  function gorunur(s, u, side) {
    if (u.s === side || u.tip === 'tanker') return true;
    if (u.acik > 0) return true;
    var T = TIP[u.tip];
    if (T.sinif === 'hava') return true; // üsler bilinir
    return canli(s, 1 - u.s).some(function (g) { return g.s === side && mes(g.k, u.k) <= Math.min(TIP[g.tip].gor, T.gizli || 99); });
  }
  var gorulen = function (s, side) { return canli(s, 1 - side).filter(function (u) { return gorunur(s, u, side); }); };

  /* hareket */
  function gidebilir(u, k) { var c = TIP[u.tip].sinif; return c === 'deniz' ? !kara[k] : c === 'kara' ? kara[k] && (u.s === 1) === iran(k) : c === 'amfibi'; }
  function erisim(s, u) {
    var T = TIP[u.tip], out = {}, q = [[u.k, 0]]; out[u.k] = [0, null];
    if (u.hrk || u.ates || !T.mv) return out;
    var karada = T.sinif === 'amfibi' && kara[u.k], mv = karada ? 1 : T.mv;
    while (q.length) {
      var x = q.shift(); if (x[1] >= mv) continue;
      KOM[x[0]].forEach(function (y) {
        if (out[y] || !gidebilir(u, y)) return;
        var w = orada(s, y); if (w && (w.s !== u.s ? gorunur(s, w, u.s) : false)) return;
        // Amfibi birlik yalnızca İran kıyısına ve adalara çıkar; karaya basınca durur
        if (T.sinif === 'amfibi' && kara[y] && !iran(y)) return;
        out[y] = [x[1] + 1, x[0]];
        if (!(T.sinif === 'amfibi' && kara[y])) q.push([y, x[1] + 1]);
      });
    }
    Object.keys(out).forEach(function (k) { var w = orada(s, +k); if (w && w !== u && (w.s === u.s || gorunur(s, w, u.s))) out[k].dolu = true; });
    return out;
  }
  function yolu(er, k) { var p = []; while (k != null) { p.unshift(+k); k = er[k][1]; } return p; }
  function yuru(s, u, k, er) {
    er = er || erisim(s, u);
    if (!er[k] || er[k].dolu || +k === u.k) return false;
    var p = yolu(er, k), bas = u.k, engel = false;
    for (var i = 1; i < p.length; i++) {
      var w = orada(s, p[i]);
      if (w && w !== u) { if (w.s !== u.s) { w.acik = 2; engel = true; yaz(s, { e: 'temas', a: u.id, b: w.id }); break; } if (i === p.length - 1) break; continue; }
      u.k = p[i];
      if (s.mayin[u.k] && u.s === 0 && u.tip !== 'mayinav' && TIP[u.tip].sinif !== 'hava' && !kara[u.k]) { mayina(s, u); engel = true; break; }
    }
    if (orada2(s, u)) geri(s, u, p);
    u.hrk = true; u.eski = bas;
    if (u.tip === 'mayinav') tara(s, u);
    return engel ? 'kesildi' : true;
  }
  function orada2(s, u) { return s.u.some(function (w) { return w !== u && w.hp > 0 && w.k === u.k; }); }
  function geri(s, u, p) { var i = p.indexOf(u.k); while (i > 0 && orada2(s, u)) u.k = p[--i]; }
  function mayina(s, u) {
    delete s.mayin[u.k]; var n = 0; for (var i = 0; i < 2; i++) if (rnd(s) < .5) n++;
    u.hp = Math.max(0, u.hp - n); yaz(s, { e: 'mayin', a: u.id, n: n, s: 1 }); if (!u.hp) olum(s, u);
  }
  function tara(s, u) { var n = 0; [u.k].concat(KOM[u.k]).forEach(function (k) { if (s.mayin[k]) { delete s.mayin[k]; n++; } }); if (n) yaz(s, { e: 'temizlik', a: u.id, n: n }); }
  function mayinDok(s, u) {
    if (u.tip !== 'mayin' || u.ates || s.kalanMayin <= 0 || s.mayin[u.k] || kara[u.k]) return false;
    s.mayin[u.k] = { gor: false }; s.kalanMayin--; u.ates = true; yaz(s, { e: 'dok', a: u.id, gizli: true }); return true;
  }
  function mayinGor(s) { // Mavi gemiler bitişiğindeki mayınları fark eder
    Object.keys(s.mayin).forEach(function (k) { if (canli(s, 0).some(function (u) { return u.tip !== 'tanker' && TIP[u.tip].sinif === 'deniz' && mes(u.k, +k) <= 1; })) s.mayin[k].gor = true; });
  }

  /* muharebe */
  var sinifi = function (u) { var c = TIP[u.tip].sinif; return c === 'amfibi' ? (kara[u.k] ? 'kara' : 'deniz') : c; };
  function hesap(s, a, b, dan) { // zar sayısı ve isabet olasılığı
    var T = TIP[a.tip], d = mes(dan == null ? a.k : dan, b.k), n = T.at[sinifi(b)] || 0;
    if (!n || !a.muh || d > T.rng || d < 1) return null;
    n = Math.max(1, Math.round(n * a.hp / T.hp));
    var p = .4, sb = sinifi(b), hs = 0;
    if (sb === 'kara') p -= iran(b.k) ? .08 : .04;
    if (b.tip === 'tanker') p += .05;
    if (d >= 2) { canli(s, b.s).forEach(function (h) { var g = TIP[h.tip].hs; if (g && mes(h.k, b.k) <= 2) hs = Math.max(hs, g); }); p -= hs === 2 ? .17 : hs ? .12 : 0; }
    return { n: n, p: p, d: d, hs: hs, bek: Math.min(n * p, b.hp), yok: enAz(n, p, b.hp) };
  }
  function enAz(n, p, k) { // en az k isabet
    var t = 0; for (var i = k; i <= n; i++) { var c = 1; for (var j = 0; j < i; j++) c = c * (n - j) / (j + 1); t += c * Math.pow(p, i) * Math.pow(1 - p, n - i); } return t;
  }
  function hedefler(s, u, dan) {
    if (u.ates || !TIP[u.tip].rng || !u.muh) return [];
    return gorulen(s, u.s).filter(function (b) { return hesap(s, u, b, dan); });
  }
  function ates(s, a, b) {
    var h = hesap(s, a, b); if (!h || a.ates) return null;
    var n = 0, i, kar = 0; for (i = 0; i < h.n; i++) if (rnd(s) < h.p) n++;
    // karşılık: hava hücumuna hava savunması, diğerlerine hedefin kendisi
    if (TIP[a.tip].sinif === 'hava') { if (h.hs) for (i = 0; i < h.hs; i++) if (rnd(s) < .25) kar++; }
    else if (b.tip !== 'tanker') { var g = hesap(s, b, a); if (g) for (i = 0; i < Math.ceil(g.n / 2); i++) if (rnd(s) < g.p) kar++; }
    a.muh--; a.ates = true; a.hrk = true; a.acik = 2; n = Math.min(n, b.hp); kar = Math.min(kar, a.hp);
    b.hp -= n; a.hp -= kar;
    var e = { e: 'ates', a: a.id, b: b.id, n: n, kar: kar, ak: a.k, bk: b.k }; yaz(s, e);
    if (!b.hp) { e.yok = true; olum(s, b); } if (!a.hp) { e.kayip = true; olum(s, a); }
    return e;
  }
  function olum(s, u) {
    if (u.tip === 'tanker') { s.batan++; s.vp[1] += BATIK_V; } else s.vp[1 - u.s] += TIP[u.tip].deger;
  }

  /* tur akışı */
  function tankerler(s) {
    canli(s, 0).filter(function (u) { return u.tip === 'tanker'; }).sort(function (a, b) { return CIK[a.k] - CIK[b.k]; }).forEach(function (u) {
      if (u.bekle) return;
      for (var i = 0; i < TIP.tanker.mv; i++) {
        var y = KOM[u.k].filter(function (k) { return CIK[k] <= CIK[u.k] && !orada(s, k) && !(s.mayin[k] && s.mayin[k].gor); }).sort(function (a, b) { return CIK[a] - CIK[b]; })[0];
        if (y == null || (CIK[y] === CIK[u.k] && i > 2)) break;
        u.k = y;
        if (s.mayin[y]) { mayina(s, u); break; }
        if (CIK[y] === 0) { u.hp = 0; u.gecti = true; s.gecen++; s.vp[0] += TANKER_V; yaz(s, { e: 'gecti', a: u.id }); break; }
      }
    });
    if (s.t >= 2 && s.t <= 4) { var d = K(DOGUS[0], DOGUS[1]), k = [d].concat(KOM[d]).find(function (x) { return !kara[x] && !orada(s, x); }); if (k != null) ekle(s, 'tanker', 0, k, 2 + s.t); }
  }
  function sonraki(s) { // etkin tarafın turunu bitirir
    if (s.bitti) return;
    var side = s.sira;
    if (side === 0) { tankerler(s); mayinGor(s); }
    canli(s, side).forEach(function (u) { if (u.ates && u.tip !== 'mayin') u.dolum = false; else u.dolum = true; });
    canli(s, 1 - side).forEach(function (u) {
      if (u.acik > 0) u.acik--;
      if (TIP[u.tip].rng && u.dolum && u.muh < CEPHANE && ikmalde(s, u)) u.muh++;
      u.hrk = u.ates = false; delete u.eski;
    });
    if (side === 1) { if (s.t >= TUR) return bitir(s); s.t++; }
    s.sira = 1 - side; mayinGor(s);
    if (!canli(s, 1).length || !canli(s, 0).some(function (u) { return u.tip !== 'tanker'; })) bitir(s);
  }
  function ikmalde(s, u) {
    var c = TIP[u.tip].sinif; if (c === 'hava' || u.tip === 'gemi') return true;
    return IKMAL[u.s].some(function (p) { return mes(K(p[0], p[1]), u.k) <= 3; }) || canli(s, u.s).some(function (g) { return g.tip === 'gemi' && mes(g.k, u.k) <= 2; });
  }
  function bitir(s) {
    HEDEF.forEach(function (h) { h.h.some(function (p) { var u = orada(s, K(p[0], p[1])); if (u && u.s === 0) { s.vp[0] += h.v; (s.alinan = s.alinan || []).push(h.id); return true; } }); });
    s.kalan = canli(s, 0).filter(function (u) { return u.tip === 'tanker'; }).length; s.vp[1] += s.kalan * KALAN_V;
    var d = s.vp[0] - s.vp[1];
    s.bitti = { d: d, k: Math.abs(d) < 4 ? 'berabere' : Math.abs(d) < 12 ? 'sinirli' : 'kesin', win: Math.abs(d) < 4 ? null : d > 0 ? 0 : 1 };
  }

  /* yapay rakip */
  function tehdit(s, u, k, dus) { // u, k noktasındayken görünen düşmandan beklenen hasar
    var e = u.k, t = 0; u.k = k;
    dus.forEach(function (b) { var T = TIP[b.tip]; if (!T.rng) return; var d = mes(b.k, k), n = T.at[sinifi(u)] || 0; if (n && d <= T.rng + (T.sinif === 'deniz' ? Math.min(2, T.mv) : 0)) t += n * .3; });
    u.k = e; return Math.min(t, u.hp + 1);
  }
  function istek(s, u, k, gz) { // konum isteği: küçük olan iyi
    var tank = canli(s, 0).filter(function (x) { return x.tip === 'tanker'; }), bog = K(21, 16), en = function (l) { return l.length ? Math.min.apply(null, l) : 0; };
    if (u.s === 1) {
      if (u.tip === 'bot' || u.tip === 'dalti') return tank.length ? en(tank.map(function (x) { return Math.max(0, mes(x.k, k) - 1) + Math.max(0, mes(k, K(21, 15)) - 6); })) : mes(k, bog);
      if (u.tip === 'mayin') return Math.abs(CIK[k] - CIK[bog]) + (s.mayin[k] ? 6 : 0) + mes(k, bog) * .5;
      if (u.tip === 'fuze') return Math.max(0, mes(k, K(20 + u.no, 15)) - 2) * .5;
      return 0;
    }
    if (u.tip === 'mayinav') { var m = Object.keys(s.mayin).filter(function (x) { return s.mayin[x].gor; }); if (m.length) return en(m.map(function (x) { return mes(+x, k); })); return tank.length ? Math.abs(CIK[k] - Math.max(0, en(tank.map(function (x) { return CIK[x.k]; })) - 4)) : mes(k, bog); }
    if (u.tip === 'muhrip') return tank.length ? en(tank.map(function (x) { return Math.max(0, mes(x.k, k) - 1); })) : Math.max(0, mes(k, bog) - 2);
    if (u.tip === 'dalti') return Math.max(0, mes(k, K(21, 16)) - 1);
    if (u.tip === 'gemi') return Math.max(0, mes(k, K(26, 18)) - 1);
    if (u.tip === 'amfibi') { if (s.t < 5) return Math.max(0, mes(k, K(26, 20)) - 1) * 2; var g = gz.some(function (b) { return b.tip === 'muhafiz'; }); return en([[20, 14], [19, 16]].map(function (p, i) { return mes(k, K(p[0], p[1])) + (i === 0 && g ? 3 : 0); })); }
    return 0;
  }
  function oyna(s) { // etkin tarafı bilgisayar oynar
    var side = s.sira, gur = { kolay: 3, normal: .8, zor: .1 }[s.zor] || .8;
    var sira = canli(s, side).filter(function (u) { return u.tip !== 'tanker'; }).sort(function (a, b) { return onc(a) - onc(b); });
    sira.forEach(function (u) {
      if (u.hp <= 0) return;
      var gz = gorulen(s, side), er = erisim(s, u), best = null, ih = { gemi: 1.6, muhrip: .7, amfibi: .5, mayinav: .8, filo: 0, bot: .25, dalti: .4 }[u.tip]; if (ih == null) ih = .5;
      Object.keys(er).forEach(function (k) {
        k = +k; if (er[k].dolu) return;
        var v = -tehdit(s, u, k, gz) * ih - istek(s, u, k, gz) * .75 + rnd(s) * gur, hd = null;
        if (u.s === 0 && s.mayin[k] && s.mayin[k].gor && u.tip !== 'mayinav') v -= 6;
        hedefler(s, u, k).forEach(function (b) {
          var h = hesap(s, u, b, k), dg = b.tip === 'tanker' ? 6 : TIP[b.tip].deger, x = dg * (.75 * h.bek / TIP[b.tip].hp + .8 * h.yok);
          if (u.muh === 1) x -= .4;
          if (TIP[u.tip].sinif === 'hava' && h.hs) x -= .25 * h.hs * 1.2;
          else if (b.tip !== 'tanker' && u.k === k) { var g = hesap(s, b, u); if (g) x -= g.bek * .5 * TIP[u.tip].deger / TIP[u.tip].hp; }
          x += rnd(s) * gur * .6;
          if (x > .35 && (!hd || x > hd.x)) hd = { x: x, b: b };
        });
        if (hd) v += hd.x * 1.6;
        if (u.tip === 'amfibi' && kara[k]) v += HEDEF.some(function (h) { return h.h.some(function (p) { return K(p[0], p[1]) === k; }); }) ? 6 : -4;
        if (!best || v > best.v) best = { v: v, k: k, hd: hd && hd.b };
      });
      if (!best) return;
      if (best.k !== u.k) yuru(s, u, best.k, er);
      if (u.hp <= 0) return;
      if (u.tip === 'mayin') { if (CIK[u.k] < 22) mayinDok(s, u); return; }
      if (best.hd && best.hd.hp > 0 && hesap(s, u, best.hd)) ates(s, u, best.hd);
      else { var l = hedefler(s, u).map(function (b) { return [hesap(s, u, b).bek * (b.tip === 'tanker' ? 3 : TIP[b.tip].deger / TIP[b.tip].hp), b]; }).sort(function (a, b) { return b[0] - a[0]; })[0]; if (l && l[0] > .8) ates(s, u, l[1]); }
    });
    if (side === 0) canli(s, 0).forEach(function (u) { if (u.tip === 'tanker') u.bekle = s.t < 6 && CIK[u.k] - TIP.tanker.mv < 15 && CIK[u.k] >= 12; });
    sonraki(s);
  }
  var onc = function (u) { return { mayinav: 0, filo: 1, filoi: 1, balistik: 1, iha: 2, fuze: 3, gemi: 3, muhrip: 4, dalti: 4, bot: 5, mayin: 6, amfibi: 6 }[u.tip] || 7; };

  root.HK = { TANKER_V: TANKER_V, BATIK_V: BATIK_V, KALAN_V: KALAN_V, TIP: TIP, TUR: TUR, HEDEF: HEDEF, IKMAL: IKMAL, CEPHANE: CEPHANE, CIKIS: CIKIS, K: K, KOM: KOM, kara: kara, iran: iran, mes: mes, yeni: yeni, canli: canli, orada: orada, bul: bul, gorunur: gorunur, gorulen: gorulen,
    erisim: erisim, yolu: yolu, yuru: yuru, mayinDok: mayinDok, hesap: hesap, hedefler: hedefler, ates: ates, sonraki: sonraki, oyna: oyna, ikmalde: ikmalde };
})(typeof globalThis !== 'undefined' ? globalThis : this);
