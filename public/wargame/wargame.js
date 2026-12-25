/* Wargaming arayüzü: kurulum → oyun → rapor. Metin sırası [Türkçe, İngilizce]. */
(function () {
  'use strict';
  var EN = getLang() === 'en' ? 1 : 0, L = function (a) { return a[EN]; };
  var app = document.getElementById('app'), tip = document.getElementById('tip'), KEY = 'wg_oyun';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var dosya = {}; (typeof H !== 'undefined' ? H : []).forEach(function (h) { dosya[h.id] = h; });
  var SEN = WG_SEN.filter(function (s) { return dosya[s.id]; });
  var pct = function (n) { return EN ? n + '%' : '%' + n; };
  var sgn = function (n) { n = Math.round(n); return n > 0 ? '+' + n : n < 0 ? '−' + -n : '0'; };

  var STAT = { cap: ['Askerî kapasite', 'Military capacity'], dom: ['İç destek', 'Domestic support'], eco: ['Ekonomi', 'Economy'], dip: ['Diplomatik konum', 'Diplomatic standing'] };
  var GEN = {
    muzakere: ['Arabulucu üzerinden görüş', 'Talk through a mediator'], anlati: ['Kamuoyu kampanyası', 'Public messaging campaign'],
    toparlan: ['Toparlan ve ikmal yap', 'Regroup and resupply'], istihbarat: ['İstihbarat topla', 'Gather intelligence']
  };
  var DESC = {
    vurus: ['Rakibin kapasitesini en çok düşüren hamle. Gerilimi hızla yükseltir, uzlaşmayı geriletir.', 'Hits capacity hardest. Raises tension fast and sets talks back.'],
    baski: ['Rakibin ekonomisini yıpratır, üstünlük sağlar.', 'Wears down the rival economy and gains ground.'],
    ortulu: ['Düşük görünürlüklü zarar. Açığa çıkarsa diplomatik bedeli ağırdır.', 'Low-visibility damage. Costly diplomatically if exposed.'],
    savunma: ['Bu tur gelen sert hamlelerin şansını ve hasarını azaltır.', 'Lowers the odds and damage of hostile moves this turn.'],
    yaptirim: ['Rakip ekonomiyi hedef alır, sana da maliyeti olur.', 'Targets the rival economy, at some cost to you.'],
    ittifak: ['Kapasiteni ve diplomatik konumunu güçlendirir.', 'Builds capacity and diplomatic standing.'],
    muzakere: ['Uzlaşmayı ilerletir, gerilimi düşürür. Aynı turda sert hamle yaparsan şansı azalır.', 'Advances a settlement and lowers tension. Less likely to work alongside a hostile move.'],
    anlati: ['İç desteği toplar.', 'Rallies domestic support.'],
    toparlan: ['Kapasite ve ekonomiyi onarır, sahada biraz yer kaybettirir.', 'Restores capacity and economy, gives up a little ground.'],
    istihbarat: ['Rakibin bir sonraki hamlesini önceden gösterir.', 'Reveals the rival’s next move in advance.']
  };
  var EV = {
    kaza: ['Beklenmedik temas: iki tarafın birlikleri yanlışlıkla karşı karşıya geldi.', 'Unplanned contact: forces from both sides ran into each other by mistake.'],
    sizinti: ['Gizli görüşme notları sızdı, iki taraf da itibar kaybetti.', 'Confidential negotiating notes leaked, hurting both sides.'],
    arabulucu: ['Üçüncü bir ülke yeni bir arabuluculuk önerisi getirdi.', 'A third country tabled a new mediation offer.'],
    piyasa: ['Piyasalarda sert dalgalanma iki ekonomiyi de vurdu.', 'Market turmoil hit both economies.'],
    protesto: ['Sokak protestoları büyüdü:', 'Street protests grew:'],
    insani: ['İnsani koridor üzerinde uzlaşıldı.', 'The sides agreed on a humanitarian corridor.'],
    hava: ['Ağır hava koşulları operasyonları yavaşlattı.', 'Severe weather slowed operations.'],
    muttefik: ['Bir ortak desteğini askıya aldı:', 'A partner suspended its support:']
  };
  var TMP = { gizli: ['Bilinmiyor', 'Unknown'], temkinli: ['Temkinli', 'Cautious'], dengeli: ['Dengeli', 'Balanced'], sert: ['Sert', 'Hard-line'] };
  var LAD = [[0, ['Düşük gerilim', 'Low tension']], [25, ['Kriz', 'Crisis']], [45, ['Sınırlı çatışma', 'Limited conflict']], [65, ['Geniş çatışma', 'Wider conflict']], [85, ['Kontrol kaybı eşiği', 'Brink of losing control']]];
  var DIST = { uzlasma: ['Uzlaşma', 'Settlement'], lehte: ['Senin lehine', 'In your favour'], kilit: ['Kilitlenme', 'Stalemate'], aleyhte: ['Rakibin lehine', 'In the rival’s favour'], felaket: ['Kontrolsüz tırmanma', 'Runaway escalation'] };

  var secim = { sc: null, side: 0, temper: 'gizli', turns: 8 }, S = null, pick = [], mc = null;
  var sen = function (id) { return SEN.find(function (x) { return x.id === id; }); };
  var ad = function (i) { return L(sen(S.id).taraf[i].ad); };
  var hamle = function (i, id) { return L(sen(S.id).hamle[i][id] || GEN[id]); };
  var band = function (g) { var b = 0; LAD.forEach(function (x, i) { if (g >= x[0]) b = i; }); return b; };
  function save() { try { S ? sessionStorage.setItem(KEY, JSON.stringify(S)) : sessionStorage.removeItem(KEY); } catch (e) {} }
  function opts() { var c = sen(S.id); return { id: S.id, sev: S.sev, start: c.taraf.map(function (t) { return t.start; }), O: c.O, side: S.me, temper: S.ask, turns: S.turns, seed: S.seed }; }

  /* ---------- kurulum ---------- */
  function kurulum() {
    var c = secim.sc && sen(secim.sc);
    app.innerHTML =
      '<h1>Wargaming</h1><p class="lead">' + L(['İki oyun var: harekât alanında birlikleri yönetirsin, kriz masasında ise güncel bir krizde siyasi ve askerî kararları verirsin.',
        'Two games: command units in the theatre, or make the political and military calls in a current crisis at the crisis desk.']) + '</p>' +
      '<a class="harp" href="/wargame/harekat/"><span><b>' + L(['Harekât alanı: Hürmüz', 'Theatre: Hormuz']) + '</b>' + L(['Birliklerini altıgen harita üzerinde ilerlettiğin harp oyunu: menzil, ikmal, mayın ve muharebe.', 'A hex-map wargame where you move units: range, supply, mines and combat.']) + '</span><span class="cta">' + L(['Oyna', 'Play']) + '</span></a>' +
      '<section class="step"><h2>' + L(['Kriz masası', 'Crisis desk']) + '</h2><div class="sen">' + SEN.map(function (s) {
        var h = dosya[s.id];
        return '<button type="button" data-sc="' + s.id + '" aria-pressed="' + (secim.sc === s.id) + '"><h3>' + esc(h.ad) + '</h3><div class="meta"><b>' + esc(SEV[h.sev] ? SEV[h.sev].ad : '') + '</b><span>' + esc(h.guncel) + '</span></div><p>' + esc(h.ozet) + '</p></button>';
      }).join('') + '</div></section>' +
      (c ? '<section class="step" id="taraf"><h2>' + L(['Taraf', 'Side']) + '</h2><div class="side">' + c.taraf.map(function (t, i) {
        return '<button type="button" data-side="' + i + '" aria-pressed="' + (secim.side === i) + '"><h3><i class="dot s' + i + '"></i>' + esc(L(t.ad)) + '</h3><span class="mut">' + esc(L(t.amac)) + '</span></button>';
      }).join('') + '</div></section>' +
      '<section class="step opts"><label>' + L(['Rakibin tutumu', 'Rival posture']) + '<select id="temper">' + Object.keys(TMP).map(function (k) { return '<option value="' + k + '"' + (secim.temper === k ? ' selected' : '') + '>' + L(TMP[k]) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + L(['Süre', 'Length']) + '<select id="turns">' + [6, 8, 10].map(function (n) { return '<option value="' + n + '"' + (secim.turns === n ? ' selected' : '') + '>' + n + L([' tur', ' turns']) + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="cta" id="start">' + L(['Oyunu başlat', 'Start game']) + '</button></section>' : '') + foot();
  }
  function foot() {
    return '<p class="foot">' + L(['Bu bir düşünme aracıdır, öngörü değildir. Başlangıç gerilimi Kızılelma Küresel’deki kriz dosyasının güncel durum düzeyinden gelir. Taraf değerleri, olasılıklar ve oyun içi olaylar editoryal ve kurgusaldır.',
      'This is a thinking tool, not a forecast. Starting tension comes from the current status level of the crisis file in Kızılelma Global. Side values, odds and in-game events are editorial and fictional.']) + '</p>';
  }

  /* ---------- oyun ---------- */
  function harita() {
    var c = sen(S.id), h = dosya[S.id], hot = S.G >= 65;
    if (typeof d3 === 'undefined' || typeof topojson === 'undefined' || typeof WORLD === 'undefined') return '';
    var W = 620, Hh = 400, pr = d3.geoMercator().center(c.c).scale(c.k).translate([W / 2, Hh / 2]).clipExtent([[-5, -5], [W + 5, Hh + 5]]), path = d3.geoPath(pr), lab = '';
    var land = topojson.feature(WORLD, WORLD.objects.countries).features.map(function (f) {
      var d = path(f); if (!d) return '';
      var i = c.ulke[0].indexOf(f.id) >= 0 ? 0 : c.ulke[1].indexOf(f.id) >= 0 ? 1 : -1;
      if (i >= 0) { var q = path.centroid(f); if (q[0] > 0 && q[0] < W && !(i === 0 && c.us)) lab += '<text x="' + Math.max(70, Math.min(W - 70, q[0])).toFixed(0) + '" y="' + Math.max(24, Math.min(Hh - 14, q[1] + (c.id === 'tayvan' && i === 0 ? 46 : 0))).toFixed(0) + '">' + esc(ad(i)) + '</text>'; }
      return '<path class="land' + (i >= 0 ? ' l' + i : '') + '" d="' + d + '"/>';
    }).join('');
    if (c.us) { var u = pr(c.us); lab += '<circle cx="' + u[0] + '" cy="' + (u[1] - 24) + '" r="6" fill="var(--a)"/><text x="' + u[0] + '" y="' + u[1] + '">' + esc(ad(0)) + '</text>'; }
    var m = pr([h.lon, h.lat]), n = band(S.G) + 1, rings = '';
    for (var i = 1; i <= n; i++) rings += '<circle class="ring' + (hot ? ' hot' : '') + '" cx="' + m[0] + '" cy="' + m[1] + '" r="' + (6 + i * 8) + '" opacity="' + (1 - i * .16).toFixed(2) + '"/>';
    return '<figure class="panel map"><svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + esc(h.ad) + '">' + land + rings + '<circle class="core' + (hot ? ' hot' : '') + '" cx="' + m[0] + '" cy="' + m[1] + '" r="6"/>' + lab + '</svg><figcaption>' +
      L(['Halka sayısı gerilim düzeyini gösterir. Sınırlar Natural Earth verisindendir, hukuki görüş bildirmez.', 'More rings mean higher tension. Borders come from Natural Earth and imply no legal position.']) + (c.not ? ' ' + L(c.not) : '') + '</figcaption></figure>';
  }
  function izler() {
    var o = S.O, w = Math.abs(o) / 2;
    return '<section class="panel tracks"><div class="track"><div class="t"><span>' + L(['Üstünlük', 'Advantage']) + '</span><b>' + (Math.round(o) === 0 ? L(['Dengede', 'Even']) : esc(ad(o > 0 ? 0 : 1)) + ' +' + Math.abs(Math.round(o))) + '</b></div><div class="meter"><i class="' + (o >= 0 ? 'a' : 'b') + '" style="left:' + (o >= 0 ? 50 - w : 50) + '%;width:' + w + '%"></i><span class="mid"></span></div></div>' +
      '<div class="track"><div class="t"><span>' + L(['Uzlaşma', 'Settlement']) + '</span><b>' + Math.round(S.U) + ' / 100</b></div><div class="meter"><i class="u" style="width:' + S.U + '%"></i></div></div>' + tablo() + '</section>';
  }
  function tablo() {
    var p = S.hist[S.hist.length - 2];
    return '<table class="stats"><thead><tr><th></th>' + [0, 1].map(function (i) { return '<th><i class="dot s' + i + '"></i>' + esc(ad(i)) + (i === S.me ? L([' (sen)', ' (you)']) : '') + '</th>'; }).join('') + '</tr></thead><tbody>' + Object.keys(STAT).map(function (k) {
      return '<tr><td>' + L(STAT[k]) + '</td>' + [0, 1].map(function (i) {
        var v = S.S[i][k], d = p ? Math.round(v) - Math.round(p.S[i][k]) : 0;
        return '<td><div class="g"><div class="meter"><i class="' + 'ab'[i] + '" style="left:0;width:' + v + '%"></i></div><span>' + Math.round(v) + '</span><em>' + (d ? sgn(d) : '') + '</em></div></td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
  }
  function olay(ev) { return esc(L(EV[ev.id])) + (ev.s != null ? ' ' + esc(ad(ev.s)) + '.' : ''); }
  function son() {
    var r = S.log[S.log.length - 1];
    if (!r) return '<section class="panel last"><h2>' + L(['Durum', 'Situation']) + '</h2><p class="mut">' + esc(dosya[S.id].ozet) + '</p></section>';
    return '<section class="panel last" aria-live="polite"><h2>' + r.t + L(['. turda olanlar', '. What happened this turn']) + '</h2><ul>' + r.m.map(function (m) {
      return '<li><i class="dot s' + m.s + '"></i><span>' + esc(hamle(m.s, m.id)) + '</span><span class="res' + (m.ok ? '' : ' no') + '">' + (m.ok ? L(['Başarılı', 'Worked']) : L(['Başarısız', 'Failed'])) + '</span></li>';
    }).join('') + '</ul>' + (r.both ? '<p class="note">' + L(['İki taraf da masaya oturdu, uzlaşma hızlandı.', 'Both sides came to the table, speeding up a settlement.']) + '</p>' : '') + (r.ev ? '<p class="note">' + L(['Oyun olayı: ', 'Game event: ']) + olay(r.ev) + '</p>' : '') + '</section>';
  }
  function hamleler() {
    var b = WG.budget(S, S.me), used = pick.reduce(function (a, i) { return a + WG.MOVES[i].cost; }, 0), left = b - used;
    var intel = S.intel ? '<p class="note" style="margin-bottom:12px">' + L(['İstihbarat: rakip bu tur şunu planlıyor: ', 'Intelligence: this turn the rival plans to: ']) + '<b>' + S.next.map(function (i) { return esc(hamle(1 - S.me, i)); }).join(' + ') + '</b></p>' : '';
    return '<section class="panel"><div class="mh"><h2>' + L(['Hamleni seç', 'Choose your move']) + '</h2><span class="pts">' + L(['Kalan puan', 'Points left']) + ' <b>' + left + ' / ' + b + '</b> · ' + L(['en çok iki hamle', 'two moves at most']) + '</span></div>' + intel + '<div class="moves">' + WG.IDS.map(function (id) {
      var m = WG.MOVES[id], on = pick.indexOf(id) >= 0, bl = WG.blocked(S, S.me, id), off = !on && (bl || m.cost > left || pick.length >= 2);
      var plan = on ? pick : pick.concat(id), p = Math.round(WG.chance(S, S.me, id, plan, S.intel ? S.next : null) * 100);
      return '<button type="button" class="mv" data-mv="' + id + '" aria-pressed="' + on + '"' + (off ? ' disabled' : '') + '><b>' + esc(hamle(S.me, id)) + '</b><span>' + (bl === 'kapasite' ? L(['Askerî kapasiten bu hamle için yetersiz.', 'Your military capacity is too low for this move.']) : L(DESC[id])) + '</span><span class="f"><span>' + m.cost + L([' puan', m.cost > 1 ? ' points' : ' point']) + '</span><span>' + (p < 100 ? L(['Başarı şansı ', 'Success chance ']) + pct(p) : L(['Kesin sonuç', 'Certain'])) + '</span></span></button>';
    }).join('') + '</div><div class="go"><span class="' + (S.G >= 80 ? 'warn' : 'mut small') + '">' + (S.G >= 80 ? L(['Gerilim 100’e ulaşırsa iki taraf da kaybeder.', 'If tension reaches 100, both sides lose.']) : L(['Hamleler aynı anda açıklanır.', 'Moves are revealed at the same time.'])) + '</span><button type="button" class="cta" id="play"' + (pick.length ? '' : ' disabled') + '>' + L(['Turu oyna', 'Play turn']) + '</button></div></section>';
  }
  function oyun() {
    var b = band(S.G);
    app.innerHTML = '<div class="bar"><div><h1>' + esc(dosya[S.id].ad) + '</h1><span class="mut">' + L(['Sen: ', 'You: ']) + esc(ad(S.me)) + ' · ' + esc(L(sen(S.id).taraf[S.me].amac)) + '</span></div><div class="acts" style="margin:0;align-items:center"><span class="turn">' + L(['Tur', 'Turn']) + ' ' + (S.t + 1) + ' / ' + S.turns + '</span><button type="button" class="sec" id="quit">' + L(['Yeni oyun', 'New game']) + '</button></div></div>' +
      '<div class="ladder" role="img" aria-label="' + L(['Gerilim', 'Tension']) + ' ' + Math.round(S.G) + '/100">' + LAD.map(function (x, i) { return '<div class="' + (i <= b ? 'on ' : '') + (i === b ? 'now ' : '') + (b >= 3 ? 'hot' : '') + '">' + L(x[1]) + (i === b ? ' · ' + Math.round(S.G) : '') + '</div>'; }).join('') + '</div>' +
      '<div class="board"><div class="stack">' + son() + hamleler() + '</div><div class="stack">' + harita() + izler() + '</div></div>' + foot();
  }

  /* ---------- rapor ---------- */
  function hukum() {
    var v = S.over, w = v.win != null ? ad(v.win) : '';
    return {
      tirmanma: [['Kriz kontrolden çıktı', 'The crisis spun out of control'], ['Gerilim üst sınıra ulaştı. İki taraf da amacına ulaşamadan geniş bir savaşa sürüklendi.', 'Tension hit its ceiling. Both sides slid into a wider war without reaching their aims.']],
      yikim: [['İki taraf da tükendi', 'Both sides are exhausted'], ['Yıpratma iki tarafı da sürdüremeyeceği bir noktaya getirdi.', 'Attrition pushed both sides past what they could sustain.']],
      cokus: [[w + ' ayakta kaldı', w + ' held out'], ['Diğer tarafın askerî kapasitesi ya da iç desteği çöktü.', 'The other side’s military capacity or domestic support collapsed.']],
      anlasma: [['Anlaşmaya varıldı', 'A settlement was reached'], ['Taraflar bir anlaşma metninde buluştu. Sahadaki üstünlük, şartların kimin lehine olduğunu belirledi.', 'The sides agreed on a text. The balance on the ground shaped whose terms prevailed.']],
      ustunluk: [[w + ' kesin üstünlük sağladı', w + ' gained a decisive edge'], ['Diğer taraf gidişatı tersine çeviremedi.', 'The other side could not reverse the trend.']],
      yumusama: [['Kısmi yumuşama', 'Partial de-escalation'], ['Anlaşma imzalanmadı ama görüşmeler sürdürülebilir bir zemine oturdu.', 'No deal was signed, but talks reached a sustainable footing.']],
      avantaj: [[w + ' avantajlı bitirdi', w + ' finished ahead'], ['Kriz çözülmedi. Süre dolduğunda denge bir tarafa kaymıştı.', 'The crisis was not resolved, but the balance had tilted when time ran out.']],
      kilit: [['Kilitlenme', 'Stalemate'], ['Süre doldu, iki taraf da belirleyici bir sonuç alamadı.', 'Time ran out with neither side achieving a decisive result.']]
    }[v.k];
  }
  function dersler() {
    var o = [], me = S.me, sg = me === 0 ? 1 : -1, big = S.log.slice().sort(function (a, b) { return Math.abs(b.d.O) + Math.abs(b.d.G) + Math.abs(b.d.U) - Math.abs(a.d.O) - Math.abs(a.d.G) - Math.abs(a.d.U); })[0];
    o.push(L([big.t + '. tur dönüm noktasıydı: gerilim ' + sgn(big.d.G) + ', uzlaşma ' + sgn(big.d.U) + ', senin açından üstünlük ' + sgn(big.d.O * sg) + '.', 'Turn ' + big.t + ' was the turning point: tension ' + sgn(big.d.G) + ', settlement ' + sgn(big.d.U) + ', advantage from your side ' + sgn(big.d.O * sg) + '.']));
    if (S.ask === 'gizli') o.push(L(['Rakibin gizli tutumu: ' + L(TMP[S.temper]).toLocaleLowerCase('tr') + '.', 'The rival’s hidden posture was ' + L(TMP[S.temper]).toLowerCase() + '.']));
    var mine = [], n = 0; S.log.forEach(function (r) { r.m.forEach(function (m) { if (m.s === me) { mine.push(m); if (m.ok) n++; } }); });
    o.push(L(['Oynadığın ' + mine.length + ' hamleden ' + n + ' tanesi başarılı oldu. Beklenen sayı ' + Math.round(mine.reduce(function (a, m) { return a + m.p; }, 0) / 100) + ' idi.', n + ' of your ' + mine.length + ' moves worked. The expected number was ' + Math.round(mine.reduce(function (a, m) { return a + m.p; }, 0) / 100) + '.']));
    var mixed = S.log.filter(function (r) { var k = r.m.filter(function (m) { return m.s === me; }).map(function (m) { return m.id; }); return k.indexOf('muzakere') >= 0 && k.some(function (i) { return WG.MOVES[i].kind === 'sert'; }); }).length;
    if (mixed) o.push(L([mixed + ' turda sert hamleyi müzakereyle birlikte yaptın. Bu, müzakerenin şansını düşürdü.', 'In ' + mixed + (mixed > 1 ? ' turns' : ' turn') + ' you paired talks with a hostile move, which lowered the odds of the talks.']));
    var ks = Object.keys(STAT), first = S.hist[0].S[me], low = ks.sort(function (a, b) { return (S.S[me][a] - first[a]) - (S.S[me][b] - first[b]); })[0], dd = Math.round(S.S[me][low] - first[low]);
    if (dd < 0) o.push(L(['En çok bedel ödediğin alan: ' + L(STAT[low]).toLocaleLowerCase('tr') + ' (' + sgn(dd) + ').', 'You paid most in ' + L(STAT[low]).toLowerCase() + ' (' + sgn(dd) + ').']));
    return o;
  }
  function grafik(series, lo, hi, ticks, id) {
    var W = 520, Hh = 190, l = 34, r = 84, t = 10, b = 24, n = S.hist.length - 1, x = function (i) { return l + (W - l - r) * (n ? i / n : 0); }, y = function (v) { return t + (Hh - t - b) * (hi - v) / (hi - lo); };
    var g = ticks.map(function (v) { return '<line class="' + (v === 0 && lo < 0 ? 'zero' : 'grid') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (l - 7) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + Math.abs(v) + '</text>'; }).join('');
    S.hist.forEach(function (h, i) { g += '<text x="' + x(i) + '" y="' + (Hh - 5) + '" text-anchor="middle">' + i + '</text>'; });
    var ends = series.map(function (s) { return y(S.hist[n][s.k]); });
    if (ends.length > 1 && Math.abs(ends[0] - ends[1]) < 15) { var mid = (ends[0] + ends[1]) / 2, up = ends[0] <= ends[1] ? 1 : -1; ends = [mid - 8 * up, mid + 8 * up]; }
    series.forEach(function (s, j) {
      g += '<polyline fill="none" stroke="' + s.c + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + S.hist.map(function (h, i) { return x(i).toFixed(1) + ',' + y(h[s.k]).toFixed(1); }).join(' ') + '"/><circle cx="' + x(n) + '" cy="' + y(S.hist[n][s.k]) + '" r="4.5" fill="' + s.c + '" stroke="var(--surface)" stroke-width="2"/><text class="dl" x="' + (x(n) + 10) + '" y="' + (ends[j] + 4) + '">' + esc(s.end(S.hist[n][s.k])) + '</text>';
    });
    return '<div class="chart" data-ch="' + id + '"><svg viewBox="0 0 ' + W + ' ' + Hh + '" data-l="' + l + '" data-r="' + r + '" data-w="' + W + '">' + g + '<line class="zero cur" y1="' + t + '" y2="' + (Hh - b) + '" visibility="hidden"/></svg></div>';
  }
  function rapor() {
    var v = hukum(), h = dosya[S.id], me = S.me;
    var plan = S.log.map(function (r) { return r.m.filter(function (m) { return m.s === me; }).map(function (m) { return m.id; }); });
    if (!mc) mc = { p: WG.replay(opts(), plan, 300), y: WG.replay(opts(), null, 300) };
    var oc = 'var(--mut)';
    app.innerHTML = '<div class="acts"><button type="button" class="cta" id="again">' + L(['Aynı krizi yeniden oyna', 'Replay this crisis']) + '</button><button type="button" class="sec" id="swap">' + L(['Karşı tarafı oyna', 'Play the other side']) + '</button><button type="button" class="sec" id="quit">' + L(['Başka kriz seç', 'Pick another crisis']) + '</button><button type="button" class="sec" id="dl">' + L(['Raporu indir', 'Download report']) + '</button></div>' +
      '<section class="panel verdict"><div><h1>' + esc(L(v[0])) + '</h1><p>' + esc(L(v[1])) + '</p><p class="small">' + esc(h.ad) + ' · ' + esc(ad(me)) + ' · ' + S.t + L([' tur', ' turns']) + '</p></div><div class="score"><b>' + WG.score(S) + '</b><span>' + L(['100 üzerinden puan', 'score out of 100']) + '</span></div></section>' +
      '<div class="rep"><section class="panel"><h2>' + L(['Gerilim ve uzlaşma', 'Tension and settlement']) + '</h2><div class="leg"><span><i style="background:var(--g)"></i>' + L(['Gerilim', 'Tension']) + '</span><span><i style="background:var(--u)"></i>' + L(['Uzlaşma', 'Settlement']) + '</span></div>' +
      grafik([{ k: 'G', c: 'var(--g)', end: function (x) { return L(['Gerilim ', 'Tension ']) + Math.round(x); } }, { k: 'U', c: 'var(--u)', end: function (x) { return L(['Uzlaşma ', 'Settl. ']) + Math.round(x); } }], 0, 100, [0, 50, 100], 'gu') + '</section>' +
      '<section class="panel"><h2>' + L(['Üstünlük', 'Advantage']) + '</h2><div class="leg"><span>' + L(['Sıfırın üstü ', 'Above zero: ']) + esc(ad(0)) + L([', altı ', ', below: ']) + esc(ad(1)) + L([' lehine', '']) + '</span></div>' +
      grafik([{ k: 'O', c: oc, end: function (x) { return String(Math.abs(Math.round(x))); } }], -100, 100, [100, 50, 0, -50, -100], 'o') + '</section>' +
      '<section class="panel"><h2>' + L(['Neler belirleyici oldu', 'What made the difference']) + '</h2><ul>' + dersler().map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="panel"><h2>' + L(['Aynı planla 300 deneme', 'Your plan, played 300 times']) + '</h2><div class="dist">' + Object.keys(DIST).map(function (k) { var q = Math.round((mc.p.d[k] || 0) / mc.p.n * 100); return '<div><span>' + L(DIST[k]) + '</span><span class="t"><i style="width:' + q + '%"></i></span><span>' + pct(q) + '</span></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">' + L(['Bu planın ortalama puanı ' + mc.p.avg + '. Dengeli oynayan yapay oyuncunun ortalaması ' + mc.y.avg + '.', 'This plan averages ' + mc.p.avg + ' points. A balanced computer player averages ' + mc.y.avg + '.']) + '</p></section>' +
      '<section class="panel wide"><h2>' + L(['Kriz dosyasındaki senaryolar', 'Scenarios in the crisis file']) + '</h2><p class="mut small" style="margin-bottom:10px">' + L(['Oyundan bağımsız, dosyanın ', 'Independent of the game, from the file’s ']) + esc(h.guncel) + L([' tarihli değerlendirmesi. ', ' assessment. ']) + '<a href="/kuresel/#' + h.id + '">' + L(['Dosyayı aç', 'Open file']) + '</a></p><ul>' + (h.gelecek || []).map(function (g) { return '<li><b>' + esc(g.ad) + '</b> · ' + esc(g.ol) + '<br><span class="mut">' + esc(g.d) + '</span></li>'; }).join('') + '</ul></section>' +
      '<section class="panel wide"><h2>' + L(['Tur tur kayıt', 'Turn by turn']) + '</h2><div class="scroll"><table class="logt"><thead><tr><th>' + L(['Tur', 'Turn']) + '</th><th>' + esc(ad(0)) + '</th><th>' + esc(ad(1)) + '</th><th>' + L(['Olay', 'Event']) + '</th><th class="n">' + L(['Gerilim', 'Tension']) + '</th><th class="n">' + L(['Uzlaşma', 'Settlement']) + '</th><th class="n">' + L(['Üstünlük', 'Advantage']) + '</th></tr></thead><tbody>' + S.log.map(function (r, i) {
        var c = S.hist[i + 1], f = function (s) { return r.m.filter(function (m) { return m.s === s; }).map(function (m) { return esc(hamle(s, m.id)) + ' <span class="res' + (m.ok ? '' : ' no') + '">(' + (m.ok ? L(['başarılı', 'worked']) : L(['başarısız', 'failed'])) + ')</span>'; }).join('<br>'); };
        return '<tr><td>' + r.t + '</td><td>' + f(0) + '</td><td>' + f(1) + '</td><td>' + (r.ev ? olay(r.ev) : '') + '</td><td class="n">' + Math.round(c.G) + '</td><td class="n">' + Math.round(c.U) + '</td><td class="n">' + sgn(c.O) + '</td></tr>';
      }).join('') + '</tbody></table></div></section></div>' + foot();
  }
  function indir() {
    var v = hukum(), t = ['Kızılelma Wargaming', dosya[S.id].ad + ' · ' + ad(S.me), L(v[0]) + ' · ' + L(['Puan ', 'Score ']) + WG.score(S) + '/100', L(v[1]), ''].concat(dersler().map(function (d) { return '- ' + d; }), ['']);
    S.log.forEach(function (r, i) {
      var c = S.hist[i + 1]; t.push(L(['Tur ', 'Turn ']) + r.t + ' | ' + L(['Gerilim ', 'Tension ']) + Math.round(c.G) + ', ' + L(['Uzlaşma ', 'Settlement ']) + Math.round(c.U) + ', ' + L(['Üstünlük ', 'Advantage ']) + sgn(c.O));
      r.m.forEach(function (m) { t.push('  ' + ad(m.s) + ': ' + hamle(m.s, m.id) + ' (' + (m.ok ? L(['başarılı', 'worked']) : L(['başarısız', 'failed'])) + ')'); });
      if (r.ev) t.push('  ' + L(EV[r.ev.id]) + (r.ev.s != null ? ' ' + ad(r.ev.s) + '.' : ''));
    });
    t.push('', L(['Kurgusal oyun çıktısıdır, öngörü değildir.', 'Fictional game output, not a forecast.']));
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t.join('\r\n')], { type: 'text/plain;charset=utf-8' })); a.download = 'wargaming-' + S.id + '.txt'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- akış ---------- */
  function ciz() { tip.hidden = true; if (!S) kurulum(); else if (S.over) rapor(); else oyun(); }
  function basla(side) {
    var c = sen(secim.sc), sev = dosya[c.id].sev;
    secim.side = side; pick = []; mc = null;
    S = WG.create({ id: c.id, sev: sev, start: c.taraf.map(function (t) { return t.start; }), O: c.O, side: side, temper: secim.temper, turns: secim.turns, seed: Math.floor(Math.random() * 4294967295) });
    save(); ciz(); scrollTo(0, 0);
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var d = b.dataset, f = null;
    if (d.sc) { secim.sc = d.sc; secim.side = 0; try { history.replaceState(null, '', '#' + d.sc); } catch (x) {} ciz(); f = '[data-sc="' + d.sc + '"]'; document.getElementById('taraf').scrollIntoView({ block: 'nearest' }); }
    else if (d.side) { secim.side = +d.side; ciz(); f = '[data-side="' + d.side + '"]'; }
    else if (d.mv) { var i = pick.indexOf(d.mv); i >= 0 ? pick.splice(i, 1) : pick.push(d.mv); ciz(); f = '[data-mv="' + d.mv + '"]'; }
    else if (b.id === 'start') basla(secim.side);
    else if (b.id === 'play') { WG.play(S, pick); pick = []; save(); ciz(); scrollTo(0, 0); }
    else if (b.id === 'quit') { S = null; pick = []; mc = null; save(); ciz(); scrollTo(0, 0); }
    else if (b.id === 'again' || b.id === 'swap') { secim.sc = S.id; secim.temper = S.ask; secim.turns = S.turns; basla(b.id === 'swap' ? 1 - S.me : S.me); }
    else if (b.id === 'dl') indir();
    if (f) { var el = app.querySelector(f); if (el) el.focus({ preventScroll: true }); }
  });
  app.addEventListener('change', function (e) { if (e.target.id === 'temper') secim.temper = e.target.value; if (e.target.id === 'turns') secim.turns = +e.target.value; });
  app.addEventListener('pointermove', function (e) {
    var ch = e.target.closest && e.target.closest('.chart'), old = app.querySelector('.cur[visibility="visible"]');
    if (old) old.setAttribute('visibility', 'hidden');
    if (!ch) { tip.hidden = true; return; }
    var sv = ch.querySelector('svg'), r = sv.getBoundingClientRect(), W = +sv.dataset.w, l = +sv.dataset.l, w = W - l - +sv.dataset.r, n = S.hist.length - 1;
    var i = Math.max(0, Math.min(n, Math.round(((e.clientX - r.left) / r.width * W - l) / w * n))), h = S.hist[i], x = l + w * i / n, cur = sv.querySelector('.cur');
    cur.setAttribute('x1', x); cur.setAttribute('x2', x); cur.setAttribute('visibility', 'visible');
    tip.innerHTML = '<b>' + (i ? L(['Tur ', 'Turn ']) + i : L(['Başlangıç', 'Start'])) + '</b><br>' + (ch.dataset.ch === 'gu' ? L(['Gerilim ', 'Tension ']) + Math.round(h.G) + '<br>' + L(['Uzlaşma ', 'Settlement ']) + Math.round(h.U) : (Math.round(h.O) ? esc(ad(h.O > 0 ? 0 : 1)) + ' +' + Math.abs(Math.round(h.O)) : L(['Dengede', 'Even'])));
    tip.hidden = false; tip.style.left = Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14) + 'px'; tip.style.top = (e.clientY - tip.offsetHeight - 10) + 'px';
  });
  app.addEventListener('pointerleave', function () { tip.hidden = true; });

  try { S = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  var q = location.hash.slice(1);
  if (S && (!sen(S.id) || (q && q !== S.id && sen(q)))) S = null;
  if (sen(q)) secim.sc = q;
  if (S) secim.sc = S.id;
  ciz();
})();
