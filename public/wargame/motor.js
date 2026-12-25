/* Kızılelma Wargaming — oyun motoru. Tarayıcıda ve Node'da aynı çalışır (bkz. araclar/wargame_denge.mjs).
   Katsayılar kalibre edilmemiş, editoryal ve soyut değerlerdir; öngörü üretmez. */
(function (root) {
  'use strict';
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var STATS = ['cap', 'dom', 'eco', 'dip'];

  // own/opp: tarafların göstergeleri; O: hamleyi yapanın lehine üstünlük; G: gerilim; U: uzlaşma
  var MOVES = {
    vurus:    { cost: 3, p: .55, kind: 'sert',  ok: { own: { cap: -4, dip: -6 }, opp: { cap: -13, dom: -3 }, O: 12, G: 13, U: -12 }, no: { own: { cap: -7, dom: -5, dip: -5 }, O: -4, G: 9, U: -8 } },
    baski:    { cost: 2, p: .65, kind: 'sert',  ok: { own: { eco: -3, dip: -2 }, opp: { eco: -9 }, O: 7, G: 7, U: -5 }, no: { own: { cap: -4 }, O: -3, G: 5, U: -3 } },
    ortulu:   { cost: 2, p: .55, kind: 'sert',  ok: { opp: { cap: -5, eco: -4, dom: -3 }, O: 4, G: 3 }, no: { own: { dip: -8 }, G: 6, U: -5 } },
    savunma:  { cost: 1, p: 1,   kind: 'savun', ok: { own: { cap: 3 }, G: -1 } },
    yaptirim: { cost: 2, p: .7,  kind: 'baski', ok: { own: { eco: -3 }, opp: { eco: -8, dom: -2 }, O: 3, G: 3, U: -1 }, no: { own: { eco: -4, dip: -3 }, G: 1 } },
    ittifak:  { cost: 2, p: .7,  kind: 'baski', ok: { own: { dip: 7, cap: 6 }, O: 3, G: 3 }, no: { own: { dip: -3 } } },
    muzakere: { cost: 1, p: .42, kind: 'yumusak', ok: { own: { dip: 3 }, U: 11, G: -6, O: -1 }, no: { own: { dom: -4, dip: -1 }, O: -2 } },
    anlati:   { cost: 1, p: .7,  kind: 'yumusak', ok: { own: { dom: 6, dip: 2 }, opp: { dom: -2 }, O: 1 }, no: { own: { dip: -4 } } },
    toparlan: { cost: 1, p: 1,   kind: 'savun', ok: { own: { cap: 5, eco: 6 }, O: -3 } },
    istihbarat: { cost: 1, p: 1, kind: 'savun', ok: {} }
  };
  var IDS = Object.keys(MOVES);

  // Rakip mizacı: a = üstünlük isteği, g = gerilimden kaçınma, u = uzlaşma isteği
  var TEMPER = {
    temkinli: { a: .55, g: 1.5, u: .75 },
    dengeli:  { a: .85, g: 1.0, u: .4 },
    sert:     { a: 1.3, g: .55, u: .08 }
  };

  var EVENTS = {
    kaza:     { G: 9, U: -4 },
    sizinti:  { both: { dip: -4 }, U: -5 },
    arabulucu:{ U: 9, G: -4 },
    piyasa:   { both: { eco: -5 } },
    protesto: { rnd: { dom: -7 } },
    insani:   { both: { dip: 2 }, U: 6, G: -3 },
    hava:     { both: { cap: -3 }, G: -3 },
    muttefik: { rnd: { dip: -5, cap: -3 } }
  };
  var EV_IDS = Object.keys(EVENTS);
  var SEV_G = { savas: 60, kirilgan: 48, gerilim: 34, donusum: 22 };

  function rnd(s) { // mulberry32; durum serileştirilebilsin diye s.rng içinde tutulur
    s.rng = (s.rng + 0x6D2B79F5) >>> 0;
    var t = s.rng; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function budget(s, side) { return s.S[side].eco < 25 ? 2 : 3; }
  function blocked(s, side, id) {
    if (MOVES[id].cost > budget(s, side)) return 'butce';
    if (id === 'vurus' && s.S[side].cap < 30) return 'kapasite';
    return null;
  }
  function streak(s, side, id) {
    var n = 0, l = s.log || [];
    for (var i = l.length - 1; i >= 0 && n < 4; i--) { if (l[i].m.some(function (x) { return x.s === side && x.id === id; })) n++; else break; }
    return n;
  }
  function chance(s, side, id, own, opp) {
    var m = MOVES[id], me = s.S[side], ot = s.S[1 - side], p = m.p;
    if (p === 1) return 1;
    if (m.kind === 'sert') p += (me.cap - ot.cap) / 220;
    if (id === 'muzakere') p += (me.dip - 50) / 200 - (s.G - 50) / 250 + clamp(s.O * (side === 0 ? 1 : -1), -40, 40) / 200; // koz sahibi daha kolay dinletir
    if (id === 'ittifak') p += (me.dip - 50) / 200;
    if (id === 'muzakere' && own && own.some(function (x) { return MOVES[x].kind === 'sert'; })) p -= .25;
    p -= .07 * streak(s, side, id); // tekrarlanan hamle öngörülür hâle gelir
    if (opp) {
      if (m.kind === 'sert' && opp.indexOf('savunma') >= 0) p -= .2;
      if (id === 'muzakere' && opp.indexOf('muzakere') >= 0) p += .3;
      if (id === 'muzakere' && opp.indexOf('vurus') >= 0) p -= .15;
    }
    return clamp(p, .08, .95);
  }
  function add(s, side, e, k, guarded) {
    var soft = guarded ? .5 : 1;
    if (e.own) STATS.forEach(function (x) { if (e.own[x]) s.S[side][x] = clamp(s.S[side][x] + e.own[x] * k, 0, 100); });
    if (e.opp) STATS.forEach(function (x) { if (e.opp[x]) s.S[1 - side][x] = clamp(s.S[1 - side][x] + e.opp[x] * k * soft, 0, 100); });
    if (e.O) s.O = clamp(s.O + e.O * k * (side === 0 ? 1 : -1) * (e.O > 0 ? soft : 1), -100, 100);
    if (e.G) s.G = clamp(s.G + e.G * k, 0, 100);
    if (e.U) s.U = clamp(s.U + e.U * k, 0, 100);
  }

  function plans(s, side) {
    var b = budget(s, side), ok = IDS.filter(function (i) { return !blocked(s, side, i); }), out = [];
    ok.forEach(function (a, i) {
      out.push([a]);
      for (var j = i + 1; j < ok.length; j++) if (MOVES[a].cost + MOVES[ok[j]].cost <= b) out.push([a, ok[j]]);
    });
    return out;
  }
  function worth(s, side, tp) {
    var me = s.S[side], ot = s.S[1 - side], f = function (v) { return 14 * Math.sqrt(v); };
    var O = s.O * (side === 0 ? 1 : -1), v = tp.a * O;
    v += .35 * (f(me.cap) + f(me.dom) * 1.2 + f(me.eco) + f(me.dip) * .7);
    v -= .2 * tp.a * (f(ot.cap) + f(ot.dom) + f(ot.eco));
    v -= tp.g * (s.G * .15 + Math.pow(Math.max(0, s.G - 55), 2) / 22);
    var weary = (me.dom < 35 || me.cap < 35 || O < -30) ? .35 : 0;
    return v + (tp.u + weary) * s.U;
  }
  function copy(s) { return { S: [Object.assign({}, s.S[0]), Object.assign({}, s.S[1])], O: s.O, G: s.G, U: s.U, log: s.log }; }
  function choose(s, side, temper, heat) {
    var tp = TEMPER[temper], list = plans(s, side).filter(function (p) { return p.indexOf('istihbarat') < 0; });
    var vals = list.map(function (p) {
      var c = copy(s);
      p.forEach(function (id) {
        var q = chance(s, side, id, p), m = MOVES[id];
        add(c, side, m.ok, q); if (m.no) add(c, side, m.no, 1 - q);
      });
      if (p.indexOf('savunma') >= 0) c.S[side].cap = clamp(c.S[side].cap + s.G / 25, 0, 100);
      return worth(c, side, tp);
    });
    var top = Math.max.apply(null, vals), h = heat || 3.5;
    var w = vals.map(function (v) { return Math.exp((v - top) / h); }), sum = w.reduce(function (a, b) { return a + b; }, 0);
    var r = rnd(s) * sum;
    for (var i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
    return list[list.length - 1];
  }

  function create(o) { // {id, sev, start:[A,B], O, side, temper, turns, seed}
    var s = { id: o.id, me: o.side, turns: o.turns, t: 0, seed: o.seed >>> 0, rng: o.seed >>> 0, G: SEV_G[o.sev] || 40, U: 15, O: o.O || 0,
      S: [Object.assign({}, o.start[0]), Object.assign({}, o.start[1])], log: [], over: null, intel: false };
    s.sev = o.sev; s.ask = o.temper;
    s.temper = TEMPER[o.temper] ? o.temper : ['temkinli', 'dengeli', 'sert'][Math.floor(rnd(s) * 3)];
    s.hist = [snap(s)];
    s.next = choose(s, 1 - s.me, s.temper);
    return s;
  }
  function snap(s) { var c = copy(s); delete c.log; c.t = s.t; return c; }

  function verdict(s) {
    var down = [0, 1].map(function (i) { return s.S[i].cap <= 5 || s.S[i].dom <= 5; });
    if (s.G >= 100) return { k: 'tirmanma' };
    if (down[0] && down[1]) return { k: 'yikim' };
    if (down[0] || down[1]) return { k: 'cokus', win: down[0] ? 1 : 0 };
    if (s.U >= 100) return { k: 'anlasma' };
    if (Math.abs(s.O) >= 80) return { k: 'ustunluk', win: s.O > 0 ? 0 : 1 };
    if (s.t < s.turns) return null;
    if (s.U >= 48) return { k: 'yumusama' };
    if (Math.abs(s.O) >= 18) return { k: 'avantaj', win: s.O > 0 ? 0 : 1 };
    return { k: 'kilit' };
  }
  function score(s) {
    var v = s.over, me = s.S[s.me], O = s.O * (s.me === 0 ? 1 : -1), w = v.win === s.me;
    var base = { tirmanma: 5, yikim: 8, cokus: w ? 78 : 10, anlasma: 66, ustunluk: w ? 82 : 16, yumusama: 56, avantaj: w ? 64 : 34, kilit: 45 }[v.k];
    if (v.k === 'tirmanma' || v.k === 'yikim') return base;
    var avg = (me.cap + me.dom + me.eco + me.dip) / 4;
    return Math.round(clamp(base + (avg - 50) * .3 + clamp(O, -50, 50) * .3, 0, 100));
  }

  function play(s, mine) {
    if (s.over) return s;
    var opp = s.next, acts = s.me === 0 ? [mine, opp] : [opp, mine], before = snap(s), rec = { t: s.t + 1, m: [], ev: null };
    var pr = [], base = copy(s);
    [0, 1].forEach(function (i) { acts[i].forEach(function (id) { pr.push([i, id, chance(base, i, id, acts[i], acts[1 - i])]); }); });
    pr.forEach(function (x) { // hamleler eşzamanlı: olasılıklar tur başındaki duruma göre
      var ok = rnd(s) < x[2], m = MOVES[x[1]], guard = m.kind === 'sert' && acts[1 - x[0]].indexOf('savunma') >= 0;
      add(s, x[0], ok || !m.no ? m.ok : m.no, 1, guard);
      rec.m.push({ s: x[0], id: x[1], ok: ok, p: Math.round(x[2] * 100) });
    });
    if (acts[0].indexOf('muzakere') >= 0 && acts[1].indexOf('muzakere') >= 0) { s.U = clamp(s.U + 9, 0, 100); rec.both = true; }
    s.t++;
    if (s.t < s.turns && rnd(s) < .42) {
      var e = EV_IDS[Math.floor(rnd(s) * EV_IDS.length)], d = EVENTS[e]; rec.ev = { id: e };
      if (d.both) { add(s, 0, { own: d.both }, 1); add(s, 1, { own: d.both }, 1); }
      if (d.rnd) { rec.ev.s = rnd(s) < .5 ? 0 : 1; add(s, rec.ev.s, { own: d.rnd }, 1); }
      add(s, 0, { G: d.G, U: d.U }, 1);
    }
    s.U = clamp(s.U - 2, 0, 100);
    [0, 1].forEach(function (i) { // yıpranma
      var x = s.S[i]; x.eco = clamp(x.eco - (s.G > 60 ? 2 : 1), 0, 100);
      if (x.eco < 30) x.dom = clamp(x.dom - 2, 0, 100);
      if (s.G > 75) x.dom = clamp(x.dom - 1, 0, 100);
    });
    rec.d = { G: s.G - before.G, U: s.U - before.U, O: s.O - before.O };
    s.log.push(rec); s.hist.push(snap(s));
    s.over = verdict(s);
    s.intel = mine.indexOf('istihbarat') >= 0;
    if (!s.over) s.next = choose(s, 1 - s.me, s.temper);
    return s;
  }

  // Oyuncunun hamle dizisini farklı tohumlarla yeniden oynatır. plan yoksa oyuncuyu "dengeli" yapay oyuncu yönetir.
  function replay(o, plan, n) {
    var out = {}, tot = 0;
    for (var i = 0; i < n; i++) {
      var s = create(Object.assign({}, o, { seed: (o.seed + 7919 * (i + 1)) >>> 0 })), k = 0;
      while (!s.over) {
        var mv = plan && plan[k];
        if (mv) {
          var left = budget(s, s.me);
          mv = mv.filter(function (id) { if (blocked(s, s.me, id) || MOVES[id].cost > left) return false; left -= MOVES[id].cost; return true; });
          if (!mv.length) mv = ['toparlan'];
        } else mv = choose(s, s.me, 'dengeli');
        play(s, mv); k++;
      }
      var g = s.over.k === 'tirmanma' || s.over.k === 'yikim' ? 'felaket' : s.over.k === 'anlasma' || s.over.k === 'yumusama' ? 'uzlasma' : s.over.k === 'kilit' ? 'kilit' : s.over.win === s.me ? 'lehte' : 'aleyhte';
      out[g] = (out[g] || 0) + 1; tot += score(s);
    }
    return { n: n, d: out, avg: Math.round(tot / n) };
  }

  root.WG = { MOVES: MOVES, IDS: IDS, TEMPER: TEMPER, SEV_G: SEV_G, create: create, play: play, chance: chance, blocked: blocked, budget: budget, choose: choose, score: score, replay: replay };
})(typeof globalThis !== 'undefined' ? globalThis : this);
