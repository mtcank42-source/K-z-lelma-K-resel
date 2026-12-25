/* Harekât alanı arayüzü. Metin sırası [Türkçe, İngilizce]. */
(function () {
  'use strict';
  var EN = getLang() === 'en' ? 1 : 0, L = function (a) { return a[EN]; }, app = document.getElementById('app'), KEY = 'hk_oyun', M = HK_HARITA, W3 = Math.sqrt(3) * M.R;
  app.classList.add('genis');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pct = function (x) { x = Math.round(x * 100); return EN ? x + '%' : '%' + x; };
  var TARAF = [['ABD ve ortakları', 'US and partners'], ['İran', 'Iran']];
  var AMAC = [['Tankerleri boğazdan geçir, kıyı füzelerini ve botları etkisiz hâle getir.', 'Get the tankers through the strait and neutralise coastal missiles and boats.'], ['Tanker geçişini durdur, donanmayı yıprat, adaları elde tut.', 'Stop tanker traffic, wear down the fleet and hold the islands.']];
  var AD = {
    gemi: ['Uçak gemisi grubu', 'Carrier group'], muhrip: ['Muhrip filosu', 'Destroyer squadron'], mayinav: ['Mayın avlama grubu', 'Minehunter group'], dalti: ['Denizaltı', 'Submarine'], amfibi: ['Deniz piyade tugayı', 'Marine brigade'],
    filo: ['Hava filosu', 'Air squadron'], filoi: ['Hava filosu', 'Air squadron'], hsavunma: ['Hava savunma bataryası', 'Air defence battery'], fuze: ['Kıyı füze tugayı', 'Coastal missile brigade'], bot: ['Hücumbot grubu', 'Fast attack boats'], mayin: ['Mayın gemisi', 'Minelayer'],
    balistik: ['Balistik füze tugayı', 'Ballistic missile brigade'], iha: ['İHA birliği', 'Drone unit'], muhafiz: ['Ada muhafız tugayı', 'Island garrison'], tanker: ['Tanker', 'Tanker']
  };
  var IPUCU = {
    gemi: ['En değerli birliğin. Kıyı füzelerinin menzili dışında tut. Yakınındaki gemilere ikmal verir.', 'Your most valuable unit. Keep it out of missile range. It resupplies ships nearby.'],
    muhrip: ['Çevresindeki gemilere hava savunması sağlar. Tankerlerin yanında tut.', 'Provides air defence for ships around it. Keep it next to the tankers.'],
    mayinav: ['Durduğu ve bitişiğindeki altıgenlerdeki mayınları temizler.', 'Clears mines on its own and adjacent hexes when it stops.'],
    dalti: ['Yalnızca bitişiğindeki düşman tarafından görülür.', 'Only spotted by adjacent enemies.'], amfibi: ['Adalara ve İran kıyısına çıkarma yapabilir. Karaya çıkınca durur.', 'Can land on the islands and the Iranian coast. Stops once ashore.'],
    filo: ['Üssünden vurur, hareket etmez. Hedefin yanındaki hava savunması kayıp verdirebilir.', 'Strikes from its base and does not move. Air defences near the target can cause losses.'],
    hsavunma: ['İki altıgen içindeki birliklere yönelen uzak atışların şansını düşürür.', 'Lowers the odds of ranged attacks against units within two hexes.'], fuze: ['Ateş etmedikçe uzaktan görülmez.', 'Hard to spot until it fires.'],
    bot: ['Hızlı ama kırılgan. Tankerlere birlikte saldır.', 'Fast but fragile. Attack tankers in groups.'], mayin: ['Bulunduğu altıgene mayın döker. Gemiler mayını ancak yanına gelince görür.', 'Lays a mine on its hex. Ships only see mines when next to them.'],
    balistik: ['Çok uzaktan üsleri ve kara birliklerini vurur.', 'Hits bases and ground units from far away.'], iha: ['Uzağı görür, hedefleri diğer birliklere açar.', 'Sees far and reveals targets for other units.'],
    muhafiz: ['Keşm’i çıkarmaya karşı korur.', 'Guards Qeshm against a landing.'], tanker: ['Sen salana kadar bekler, sonra tur sonunda kendiliğinden çıkışa ilerler.', 'Waits until you release it, then sails to the exit on its own at the end of each turn.']
  };
  IPUCU.filoi = IPUCU.filo;
  var YER = { bender: ['Bender Abbas', 'Bandar Abbas'], kesm: ['Keşm', 'Qeshm'], buser: ['Buşehr', 'Bushehr'], cask: ['Cask', 'Jask'], dubai: ['Dubai', 'Dubai'], ebudabi: ['Abu Dabi', 'Abu Dhabi'], doha: ['Doha', 'Doha'], manama: ['Bahreyn', 'Bahrain'], maskat: ['Maskat', 'Muscat'], ebumusa: ['Ebu Musa', 'Abu Musa'] };
  var ZOR = { kolay: ['Kolay', 'Easy'], normal: ['Normal', 'Normal'], zor: ['Zor', 'Hard'] };
  // Birlik simgeleri (24×16 sayaç içinde)
  var SIM = {
    gemi: '<path class="sm" d="M-8 1H8L5 5H-6Z"/><path class="sm" d="M1 1V-3H5V1"/>', muhrip: '<path class="sm" d="M-8 1H8L5 5H-6ZM-3 1V-3H2V1"/>', mayinav: '<path class="sm" d="M-8 0H4L2 4H-6Z"/><circle class="smf" cx="7" cy="3" r="2"/>',
    dalti: '<path class="sm" d="M-8 2Q-8-1-5-1H5Q8-1 8 2T5 4H-5Q-8 4-8 2ZM-1-1V-4H2V-1"/>', amfibi: '<path class="sm" d="M-8-4H8V4H-8ZM-8-4L8 4M-8 4L8-4"/>', filo: '<path class="sm" d="M-7 1L7-3M-1 0L-4 5M1-1L-1-5"/>',
    hsavunma: '<path class="sm" d="M-7 4Q0-8 7 4Z"/>', fuze: '<path class="sm" d="M-6 4L5-3M5-3L1-3M5-3L4 1M-7-1L-3 4"/>', bot: '<path class="sm" d="M-6 1H6L3 5H-4Z"/>', mayin: '<path class="sm" d="M-8-1H3L1 3H-6Z"/><path class="smf" d="M4 3H8V5H4Z"/>',
    balistik: '<path class="sm" d="M-2 5V-2L0-5L2-2V5ZM-5 5H5"/>', iha: '<path class="sm" d="M-8 1L0-3L8 1M0-3V4"/>', muhafiz: '<path class="sm" d="M-8-4H8V4H-8ZM-8-4L8 4M-8 4L8-4"/>', tanker: '<path class="sm" d="M-9 0H9L7 4H-7ZM5 0V-4H7V0"/>'
  };
  SIM.filoi = SIM.filo;

  var S = null, sec = null, er = null, geri = null, oklar = [], ayar = { side: 0, zor: 'normal' }, kay = null, tekSec = false;
  var xy = function (k) { var r = k / M.cols | 0, c = k % M.cols; return [W3 * (c + .5 + (r & 1) / 2), M.R * (1 + 1.5 * r)]; };
  var hex = function (k, d) { var p = xy(k), R = M.R - (d || 0), s = ''; for (var i = 0; i < 6; i++) s += (p[0] + R * Math.sin(Math.PI / 3 * i)).toFixed(1) + ',' + (p[1] + R * Math.cos(Math.PI / 3 * i)).toFixed(1) + ' '; return s; };
  var isim = function (u) { return L(AD[u.tip]) + (S.u.filter(function (x) { return x.s === u.s && x.tip === u.tip; }).length > 1 ? ' ' + u.no : ''); };
  function kaydet() { try { S ? sessionStorage.setItem(KEY, JSON.stringify(S)) : sessionStorage.removeItem(KEY); } catch (e) {} }

  /* ---------- giriş ---------- */
  function giris() {
    app.innerHTML = '<h1>' + L(['Harekât alanı: Hürmüz', 'Theatre: Hormuz']) + '</h1><p class="lead">' + L(['Körfez haritasında birliklerini ilerlet, hedeflerini seç ve ikmalini kolla. ' + HK.TUR + ' turun sonunda tanker geçişi, kayıplar ve adalar kazananı belirler.', 'Move your units across the Gulf, pick targets and mind your supply. After ' + HK.TUR + ' turns, tanker traffic, losses and the islands decide the winner.']) + '</p>' +
      '<section class="step"><h2>' + L(['Taraf', 'Side']) + '</h2><div class="side">' + [0, 1].map(function (i) { return '<button type="button" data-side="' + i + '" aria-pressed="' + (ayar.side === i) + '"><h3><i class="dot s' + i + '"></i>' + L(TARAF[i]) + '</h3><span class="mut">' + L(AMAC[i]) + '</span></button>'; }).join('') + '</div></section>' +
      '<section class="step opts"><label>' + L(['Rakip', 'Opponent']) + '<select id="zor">' + Object.keys(ZOR).map(function (k) { return '<option value="' + k + '"' + (ayar.zor === k ? ' selected' : '') + '>' + L(ZOR[k]) + '</option>'; }).join('') + '</select></label><button type="button" class="cta" id="basla">' + L(['Oyunu başlat', 'Start game']) + '</button><a class="sec" href="/wargame/">' + L(['Kriz masası oyunu', 'Crisis desk game']) + '</a></section>' + kurallar() + dip();
  }
  function kurallar() {
    var k = [
      [['Hareket ve atış', 'Move and fire'], ['Her birlik turda bir kez ilerler, sonra bir kez ateş eder. Atıştan sonra ilerleyemez.', 'Each unit moves once and then fires once per turn. It cannot move after firing.']],
      [['Muharebe', 'Combat'], ['Zar sayısı birliğin gücüne bağlıdır. Hava savunması ve kara örtüsü isabeti düşürür. Hedef menzildeyse karşılık verir.', 'Dice depend on unit strength. Air defence and land cover lower the hit chance. Targets in range fire back.']],
      [['Görüş', 'Vision'], ['Düşmanı yalnızca birliklerin görebiliyorsa görürsün. Ateş eden birlik yerini belli eder.', 'You only see enemies your units can spot. Firing gives a unit away.']],
      [['İkmal', 'Supply'], ['Her atış bir mühimmat harcar. Ateş etmeden ikmal noktası yakınında duran birlik turda bir mühimmat kazanır.', 'Each attack uses one ammunition. Units that hold fire near a supply point regain one per turn.']],
      [['Mayınlar', 'Mines'], ['Boğazda gizli mayınlar var. Gemiler onları ancak bitişikken fark eder, mayın avlama grubu temizler.', 'Hidden mines lie in the strait. Ships notice them only when adjacent; minehunters clear them.']],
      [['Puan', 'Scoring'], ['Geçen tanker ABD’ye ' + HK.TANKER_V + ', batan tanker İran’a ' + HK.BATIK_V + ', süre bitince geçememiş tanker İran’a ' + HK.KALAN_V + ' puan. Yok edilen birlikler değerleri kadar puan getirir. Keşm ve Ebu Musa’yı sonunda elinde tutan ABD ek puan alır.', 'Each tanker through gives the US ' + HK.TANKER_V + '; each one sunk gives Iran ' + HK.BATIK_V + ', and each one stuck at the end ' + HK.KALAN_V + '. Destroyed units score their value. The US gets a bonus for holding Qeshm and Abu Musa at the end.']]
    ];
    return '<section class="step"><h2>' + L(['Kurallar', 'Rules']) + '</h2><div class="kural">' + k.map(function (x) { return '<div><h3>' + L(x[0]) + '</h3><p>' + L(x[1]) + '</p></div>'; }).join('') + '</div></section>';
  }
  function dip() { return '<p class="foot">' + L(['Kurgusal bir oyundur. Birlikler, menziller, güçler ve üs yerleri temsilîdir; gerçek kuvvetleri ya da planları göstermez. Oyunda İran’ın denetiminde sayılan Ebu Musa üzerinde BAE de hak iddia ediyor. Kıyı çizgisi: Natural Earth.', 'This is a fictional game. Units, ranges, strengths and base locations are notional and do not represent real forces or plans. Abu Musa, treated here as Iranian-held, is also claimed by the UAE. Coastline: Natural Earth.']) + '</p>'; }

  /* ---------- harita ---------- */
  function sayac(u, cls) {
    var p = xy(u.k), T = HK.TIP[u.tip], h = ''; for (var i = 0; i < T.hp; i++) h += '<rect class="hp' + (i < u.hp ? '' : ' x') + '" x="' + (-T.hp * 2.5 + i * 5 + .5) + '" y="7" width="4" height="2.4" rx=".6"/>';
    return '<g class="br s' + u.s + (u.tip === 'tanker' ? ' tk' : '') + cls + '" data-u="' + u.id + '" transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')"><title>' + esc(isim(u)) + '</title><rect class="k" x="-13.5" y="-11" width="27" height="22"/><g transform="translate(0,-2) scale(1.04)">' + SIM[u.tip] + '</g>' + h + '</g>';
  }
  function harita() {
    var u = sec && HK.bul(S, sec), hd = u && u.s === S.me ? HK.hedefler(S, u) : [], T = u && HK.TIP[u.tip], s = '', k;
    var ada = {}; HK.HEDEF.forEach(function (h) { h.h.forEach(function (p) { ada[HK.K(p[0], p[1])] = 1; }); });
    for (k = 0; k < M.cols * M.rows; k++) {
      var c = 'hx'; if (HK.kara[k] && (ada[k] || k === HK.K(8, 16))) c += ' kr' + (HK.iran(k) ? ' ir' : '');
      if (ada[k]) c += ' hedef'; if (!HK.kara[k] && k % M.cols >= HK.CIKIS && (k / M.cols | 0) >= 18 && (k / M.cols | 0) <= 23) c += ' cikis';
      if (u && T.rng && u.muh && !u.ates && HK.mes(u.k, k) === T.rng) c += ' menzil';
      if (er && er[k] && !er[k].dolu && k !== u.k) c += ' git';
      s += '<polygon class="' + c + '" data-k="' + k + '" points="' + hex(k, .5) + '"/>';
    }
    var yol = Object.keys(M.yol).map(function (a) { return '<path class="ulke' + (a === 'IR' ? ' ir' : '') + '" d="' + M.yol[a] + '"/>'; }).join('');
    var yer = Object.keys(YER).map(function (a) { var p = M.sehir[a]; return '<text class="yer" x="' + p[0] + '" y="' + (p[1] + ({ bender: -30, kesm: 34, dubai: 22, ebumusa: 28, manama: 32, buser: 4, doha: 26, ebudabi: 42, cask: 6 }[a] || 0)) + '">' + L(YER[a]) + '</text>'; }).join('') + '<text class="yer" x="' + (M.W - 34) + '" y="' + (xy(HK.K(30, 18))[1] - 20) + '">' + L(['Çıkış', 'Exit']) + '</text>';
    var my = Object.keys(S.mayin).filter(function (k) { return S.me === 1 || S.mayin[k].gor; }).map(function (k) { var p = xy(+k); return '<circle class="my" cx="' + (p[0] + 9) + '" cy="' + (p[1] - 10) + '" r="4"/>'; }).join('');
    var br = HK.canli(S).filter(function (x) { return HK.gorunur(S, x, S.me); }).map(function (x) {
      return sayac(x, (x.id === sec ? ' sec' : '') + (hd.indexOf(x) >= 0 ? ' vur' : '') + (x.s === S.me && x.tip !== 'tanker' && x.ates ? ' bitti' : ''));
    }).join('');
    var ok = oklar.map(function (o) { var a = xy(o.ak), b = xy(o.bk), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = b[0] - (b[0] - a[0]) / d * 13, y = b[1] - (b[1] - a[1]) / d * 13, c = o.s === 0 ? ' s0' : ''; return '<line class="ok' + c + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + x + '" y2="' + y + '"/><circle class="okuc' + c + '" cx="' + x + '" cy="' + y + '" r="3.5"/>'; }).join('');
    return '<figure class="panel harita"><div class="kaydir" id="kaydir"><svg viewBox="0 0 ' + M.W + ' ' + M.H + '" role="group" aria-label="' + L(['Harekât haritası', 'Operations map']) + '">' + yol + s + yer + my + ok + br + '</svg></div><figcaption class="alt"><span><i class="dot s0"></i>' + L(TARAF[0]) + '</span><span><i class="dot s1"></i>' + L(TARAF[1]) + '</span><span><i class="dot" style="background:var(--u)"></i>' + L(['Tanker', 'Tanker']) + '</span><span>' + L(['Kesik çizgili altıgen: ele geçirilebilir ada', 'Dashed hex: island objective']) + '</span></figcaption></figure>';
  }

  /* ---------- yan panel ---------- */
  function kart() {
    var u = sec && HK.bul(S, sec); if (!u || u.hp <= 0) return '';
    var T = HK.TIP[u.tip], ben = u.s === S.me, h = '<section class="panel" id="kart"><h2><i class="dot s' + u.s + '"' + (u.tip === 'tanker' ? ' style="background:var(--u)"' : '') + '></i>' + esc(isim(u)) + '</h2><p class="small mut">' + L(IPUCU[u.tip]) + '</p><div class="ozl"><span>' + L(['Güç', 'Strength']) + '<b>' + u.hp + '/' + T.hp + '</b></span><span>' + L(['Hareket', 'Move']) + '<b>' + T.mv + '</b></span><span>' + L(['Menzil', 'Range']) + '<b>' + (T.rng || '–') + '</b></span><span>' + L(['Mühimmat', 'Ammo']) + '<b>' + (ben && T.rng ? u.muh : '–') + '</b></span></div>';
    if (ben && u.tip === 'tanker') h += '<div class="dgm"><button type="button" class="sec" data-bekle="1">' + (u.bekle ? L(['İlerlesin', 'Let it sail']) : L(['Beklet', 'Hold it'])) + '</button></div>';
    else if (ben) {
      var hd = HK.hedefler(S, u);
      if (hd.length) h += '<div class="hdf">' + hd.map(function (b) { var x = HK.hesap(S, u, b); return '<button type="button" data-ates="' + b.id + '"><span>' + esc(isim(b)) + '<small>' + x.n + L([' zar, isabet ', ' dice, hit ']) + pct(x.p) + L([' · yok etme ', ' · destroy ']) + pct(x.yok) + '</small></span><span class="v">' + L(['Ateş et', 'Fire']) + '</span></button>'; }).join('') + '</div>';
      else h += '<p class="small mut">' + (u.ates ? L(['Bu tur görevini yaptı.', 'Done for this turn.']) : T.rng && !u.muh ? L(['Mühimmatı bitti. İkmal noktasına ya da üssüne çek.', 'Out of ammunition. Pull it back to a supply point.']) : T.rng ? L(['Menzilde görünen hedef yok.', 'No visible target in range.']) : '') + '</p>';
      if (T.rng && u.muh < HK.CEPHANE && !u.ates) h += '<p class="small mut">' + (HK.ikmalde(S, u) ? L(['İkmal alabiliyor: ateş etmezse mühimmat kazanır.', 'In supply: regains ammunition if it holds fire.']) : L(['İkmal dışında.', 'Out of supply.'])) + '</p>';
      if (u.tip === 'mayin' && !u.ates && S.kalanMayin > 0 && !S.mayin[u.k]) h += '<div class="dgm"><button type="button" class="sec" data-dok="1">' + L(['Buraya mayın dök', 'Lay a mine here']) + ' (' + S.kalanMayin + ')</button></div>';
      if (geri && geri.id === u.id) h += '<div class="dgm"><button type="button" class="sec" data-geri="1">' + L(['İlerlemeyi geri al', 'Undo move']) + '</button></div>';
    }
    return h + '</section>';
  }
  function satir(e) {
    var a = e.a && HK.bul(S, e.a), b = e.b && HK.bul(S, e.b), f = function (u) { return esc(isim(u)); };
    if (e.e === 'ates') return f(a) + ' → ' + f(b) + ': ' + (e.n ? e.n + L([' isabet', e.n > 1 ? ' hits' : ' hit']) : L(['isabet yok', 'missed'])) + (e.yok ? L([', yok edildi', ', destroyed']) : '') + (e.kar ? L(['. Karşılık: ', '. Return fire: ']) + e.kar + (e.kayip ? L([', saldıran yok oldu', ', attacker lost']) : '') : '');
    if (e.e === 'mayin') return f(a) + L([' mayına çarptı', ' hit a mine']) + (e.n ? ' (−' + e.n + ')' : L([', hasar yok', ', no damage']));
    if (e.e === 'temizlik') return f(a) + L([' mayın temizledi: ', ' cleared mines: ']) + e.n;
    if (e.e === 'gecti') return f(a) + L([' boğazı geçti', ' made it through']);
    if (e.e === 'temas') return f(a) + L([' beklenmedik temas: ', ' ran into: ']) + f(b);
    if (e.e === 'dok') return f(a) + L([' mayın döktü', ' laid a mine']);
    return '';
  }
  function gunluk() {
    var l = S.kayit.filter(function (e) { return !(e.gizli && e.s !== S.me) && e.t >= S.t - 1; }).slice(-14).reverse();
    return l.length ? '<section class="panel" aria-live="polite"><h2>' + L(['Son olaylar', 'Latest events']) + '</h2><ol class="gun">' + l.map(function (e) { return '<li class="s' + e.s + '">' + satir(e) + '</li>'; }).join('') + '</ol></section>' : '';
  }
  function konvoy() {
    var t = S.me === 0 ? HK.canli(S, 0).filter(function (u) { return u.tip === 'tanker'; }) : []; if (!t.length) return '';
    var b = t.filter(function (u) { return u.bekle; }).length;
    return '<section class="panel"><h2>' + L(['Tankerler', 'Tankers']) + ' (' + t.length + ')</h2><p class="small mut">' + (b ? b + L([' tanker bekliyor. En uzaktaki tankerin çıkışa varması yaklaşık beş tur sürer.', ' waiting. The farthest tanker needs about five turns to reach the exit.']) : L(['Hepsi yolda.', 'All under way.'])) + '</p><div class="dgm">' + (b ? '<button type="button" class="sec" data-konvoy="git">' + L(['Hepsini yola çıkar', 'Release all']) + '</button>' : '') + (b < t.length ? '<button type="button" class="sec" data-konvoy="dur">' + L(['Hepsini beklet', 'Hold all']) + '</button>' : '') + '</div></section>';
  }
  function liste() {
    var l = HK.canli(S, S.me).filter(function (u) { return u.tip === 'tanker' ? false : !u.ates && (!u.hrk || HK.hedefler(S, u).length); });
    return '<section class="panel"><h2>' + L(['Emir bekleyenler', 'Awaiting orders']) + ' (' + l.length + ')</h2><div class="lst">' + l.map(function (u) { var n = HK.hedefler(S, u).length; return '<button type="button" data-u="' + u.id + '"><span>' + esc(isim(u)) + '</span><span class="h">' + (n ? n + L([' hedef', n > 1 ? ' targets' : ' target']) : '') + '</span></button>'; }).join('') + '</div></section>';
  }
  function oyun() {
    var kk = document.getElementById('kaydir'); if (kk) kay = [kk.scrollLeft, kk.scrollTop];
    var yy = app.querySelector('.yan'), yt = yy ? yy.scrollTop : 0;
    app.innerHTML = '<div class="bar"><div><h1>' + L(['Harekât alanı: Hürmüz', 'Theatre: Hormuz']) + '</h1><span class="mut">' + L(['Sen: ', 'You: ']) + L(TARAF[S.me]) + ' · ' + L(AMAC[S.me]) + '</span></div><div class="puan"><span class="turn">' + L(['Tur', 'Turn']) + ' ' + S.t + ' / ' + HK.TUR + '</span><span><i class="dot s0"></i>' + L(['ABD', 'US']) + '<b>' + S.vp[0] + '</b></span><span><i class="dot s1"></i>' + L(['İran', 'Iran']) + '<b>' + S.vp[1] + '</b></span></div></div>' +
      '<div class="alan">' + harita() + '<div class="yan"><div class="dgm" style="margin:0"><button type="button" class="cta" id="bitir">' + L(['Turu bitir', 'End turn']) + '</button><button type="button" class="sec" id="cik">' + L(['Yeni oyun', 'New game']) + '</button></div>' + kart() + konvoy() + gunluk() + liste() + '</div></div>' + dip();
    kk = document.getElementById('kaydir');
    if (kay) { kk.scrollLeft = kay[0]; kk.scrollTop = kay[1]; } else { var o = xy(HK.K(S.me ? 21 : 22, 16)), z = kk.scrollWidth / M.W; kk.scrollLeft = o[0] * z - kk.clientWidth / 2; kk.scrollTop = o[1] * z - kk.clientHeight / 2; }
    app.querySelector('.yan').scrollTop = tekSec ? 0 : yt; tekSec = false;
  }

  /* ---------- sonuç ---------- */
  function sonuc() {
    var b = S.bitti, w = b.win == null ? L(['Sonuç berabere', 'The result is a draw']) : L(b.k === 'kesin' ? [L(TARAF[b.win]) + ' kesin üstünlükle kazandı', L(TARAF[b.win]) + ' won decisively'] : [L(TARAF[b.win]) + ' az farkla kazandı', L(TARAF[b.win]) + ' won narrowly']);
    var kayip = [0, 1].map(function (i) { return S.u.filter(function (u) { return u.s === i && u.hp <= 0 && u.tip !== 'tanker'; }); }), deg = function (l) { return l.reduce(function (a, u) { return a + HK.TIP[u.tip].deger; }, 0); };
    var ada = HK.HEDEF.filter(function (h) { return (S.alinan || []).indexOf(h.id) >= 0; }), adp = ada.reduce(function (a, h) { return a + h.v; }, 0);
    var rows = [[['Boğazı geçen tanker: ' + S.gecen, 'Tankers through: ' + S.gecen], S.gecen * HK.TANKER_V, 0], [['Batan tanker: ' + S.batan, 'Tankers sunk: ' + S.batan], 0, S.batan * HK.BATIK_V], [['Geçemeyen tanker: ' + (S.kalan || 0), 'Tankers stuck: ' + (S.kalan || 0)], 0, (S.kalan || 0) * HK.KALAN_V], [['Yok edilen birlikler', 'Units destroyed'], deg(kayip[1]), deg(kayip[0])], [['Ele geçirilen adalar', 'Islands taken'], adp, 0]];
    var yaz = function (l) { return l.length ? '<ul>' + l.map(function (u) { return '<li>' + esc(isim(u)) + '</li>'; }).join('') + '</ul>' : '<p class="mut">' + L(['Kayıp yok.', 'No losses.']) + '</p>'; };
    app.innerHTML = '<div class="acts"><button type="button" class="cta" id="tekrar">' + L(['Yeniden oyna', 'Play again']) + '</button><button type="button" class="sec" id="degis">' + L(['Karşı tarafı oyna', 'Play the other side']) + '</button><button type="button" class="sec" id="cik">' + L(['Ayarları değiştir', 'Change settings']) + '</button></div>' +
      '<section class="panel verdict"><div><h1>' + esc(w) + '</h1><p>' + L(['Sen: ', 'You: ']) + L(TARAF[S.me]) + ' · ' + L(['Rakip: ', 'Opponent: ']) + L(ZOR[S.zor]) + '</p></div><div class="score"><b>' + S.vp[S.me] + '–' + S.vp[1 - S.me] + '</b><span>' + L(['sen – rakip', 'you – opponent']) + '</span></div></section>' +
      '<div class="rep"><section class="panel wide"><h2>' + L(['Puanlar', 'Points']) + '</h2><table class="skor"><thead><tr><th></th><th>' + L(TARAF[0]) + '</th><th>' + L(TARAF[1]) + '</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td>' + L(r[0]) + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></section>' +
      [0, 1].map(function (i) { return '<section class="panel"><h2><i class="dot s' + i + '"></i>' + L(TARAF[i]) + L([' kayıpları', ' losses']) + '</h2>' + yaz(kayip[i]) + '</section>'; }).join('') +
      '<section class="panel wide">' + '<h2>' + L(['Harekât günlüğü', 'Operations log']) + '</h2><ol class="gun" style="max-height:420px">' + S.kayit.map(function (e) { return '<li class="s' + e.s + '"><span class="mut">' + L(['Tur ', 'Turn ']) + e.t + '</span> · ' + satir(e) + '</li>'; }).join('') + '</ol></section></div>' + dip();
  }

  /* ---------- akış ---------- */
  function ciz() { if (!S) giris(); else if (S.bitti) sonuc(); else oyun(); }
  function secim(id) { sec = id; var u = id && HK.bul(S, id); er = u && u.s === S.me && u.tip !== 'tanker' && !u.hrk && !u.ates ? HK.erisim(S, u) : null; tekSec = true; }
  function okla(n) { oklar = S.kayit.slice(n).filter(function (e) { return e.e === 'ates'; }); }
  function rakip() { var n = S.kayit.length; while (!S.bitti && S.sira !== S.me) HK.oyna(S); okla(n); }
  function basla(side) { ayar.side = side; S = HK.yeni({ side: side, zor: ayar.zor, seed: Math.floor(Math.random() * 4294967295) }); sec = er = geri = kay = null; oklar = []; rakip(); kaydet(); ciz(); scrollTo(0, 0); }
  function vur(id) { var u = HK.bul(S, sec), n = S.kayit.length; if (u && HK.ates(S, u, HK.bul(S, id))) { geri = null; okla(n); secim(u.hp > 0 ? sec : null); kaydet(); ciz(); } }
  app.addEventListener('click', function (e) {
    var x = e.target.closest('button,.br,.hx'); if (!x) return; var d = x.dataset;
    if (d.side) { ayar.side = +d.side; ciz(); app.querySelector('[data-side="' + d.side + '"]').focus(); }
    else if (x.id === 'basla') basla(ayar.side);
    else if (x.id === 'tekrar' || x.id === 'degis') { ayar.zor = S.zor; basla(x.id === 'degis' ? 1 - S.me : S.me); }
    else if (x.id === 'cik') { S = null; sec = er = geri = null; kaydet(); ciz(); scrollTo(0, 0); }
    else if (x.id === 'bitir') { secim(null); geri = null; var n = S.kayit.length; HK.sonraki(S); rakip(); okla(n); kaydet(); ciz(); if (S.bitti) scrollTo(0, 0); }
    else if (d.ates) vur(d.ates);
    else if (d.dok) { HK.mayinDok(S, HK.bul(S, sec)); geri = null; kaydet(); ciz(); }
    else if (d.bekle) { var t = HK.bul(S, sec); t.bekle = !t.bekle; kaydet(); ciz(); }
    else if (d.konvoy) { HK.canli(S, 0).forEach(function (t) { if (t.tip === 'tanker') t.bekle = d.konvoy === 'dur'; }); geri = null; kaydet(); ciz(); }
    else if (d.geri) { S = JSON.parse(geri.s); geri = null; secim(sec); kaydet(); ciz(); }
    else if (d.u) {
      var u = HK.bul(S, d.u), me = sec && HK.bul(S, sec);
      // Menzildeki düşmana dokununca karttaki ateş düğmesine odaklanır; oranlar görülmeden atış yapılmaz
      if (u.s !== S.me && me && me.s === S.me && HK.hedefler(S, me).indexOf(u) >= 0) { var b = app.querySelector('[data-ates="' + u.id + '"]'); if (b) { b.scrollIntoView({ block: 'nearest' }); b.focus(); } return; }
      secim(sec === d.u ? null : d.u); ciz();
      if (sec && x.tagName === 'BUTTON') { // listeden seçilen birliği haritada göster
        var kk = document.getElementById('kaydir'), o = xy(u.k), z = kk.scrollWidth / M.W;
        kk.scrollLeft = o[0] * z - kk.clientWidth / 2; kk.scrollTop = o[1] * z - kk.clientHeight / 2;
        if (innerWidth <= 980) kk.scrollIntoView({ block: 'center' });
      }
    }
    else if (d.k && er && er[d.k] && !er[d.k].dolu && +d.k !== HK.bul(S, sec).k) {
      var v = HK.bul(S, sec), once = JSON.stringify(S), gor = function () { return HK.gorulen(S, S.me).map(function (u) { return u.id; }); }, gz = gor(), my = Object.keys(S.mayin).length, r = HK.yuru(S, v, +d.k, er);
      if (S.me === 0) Object.keys(S.mayin).forEach(function (k) { if (HK.mes(v.k, +k) <= 1 && HK.TIP[v.tip].sinif === 'deniz' && !S.mayin[k].gor) { S.mayin[k].gor = true; my = -1; } });
      // Yeni bilgi açığa çıktıysa hamle geri alınamaz
      geri = r === true && gor().every(function (i) { return gz.indexOf(i) >= 0; }) && my === Object.keys(S.mayin).length ? { id: v.id, s: once } : null;
      oklar = []; secim(v.hp > 0 ? v.id : null); kaydet(); ciz();
    }
    else if (d.k && sec) { secim(null); ciz(); }
  });
  app.addEventListener('change', function (e) { if (e.target.id === 'zor') ayar.zor = e.target.value; });
  try { S = JSON.parse(sessionStorage.getItem(KEY)); if (S && S.v !== 1) S = null; } catch (e) {}
  ciz();
})();
