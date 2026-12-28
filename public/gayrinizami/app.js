(() => {
  const G = window.GNH, { L, TUR, SONUC, esc, fmt, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const DONEM = {
    hepsi: { a: 1808, b: 2026, ad: L("Tümü (1808–2026)", "All (1808–2026)") },
    once: { a: 1808, b: 1945, ad: L("1945’e kadar", "Up to 1945") },
    soguk: { a: 1946, b: 1989, ad: L("Soğuk Savaş (1946–1989)", "Cold War (1946–1989)") },
    sonra: { a: 1990, b: 2026, ad: L("1990 sonrası", "Since 1990") },
  };
  const GRUP = {
    donem: { ad: L("Başlangıç dönemi", "Start period"), k: [["1808–1899", (o) => o.b < 1900], ["1900–1945", (o) => o.b >= 1900 && o.b < 1946], ["1946–1989", (o) => o.b >= 1946 && o.b < 1990], ["1990–2026", (o) => o.b >= 1990]] },
    destek: { ad: L("Dış destek", "Outside support"), k: [[L("İsyancıya devlet desteği var", "State backed the insurgents"), (o) => o.d === "1"], [L("Tartışmalı ya da sınırlı", "Disputed or limited"), (o) => o.d === "?"], [L("Bilinen destek yok", "No known support"), (o) => o.d === "0"]] },
    amac: { ad: L("Amaç", "Aim"), k: Object.keys(TUR).map((t) => [TUR[t].ad, (o) => o.t === t]) },
    rakip: { ad: L("Rakip güç", "Opponent"), k: [[L("Yabancı ordu ya da sömürge yönetimi", "Foreign army or colonial rule"), (o) => o.g === "y"], [L("Ülkenin kendi devleti", "The country’s own state"), (o) => o.g === "h"]] },
  };
  const ZAMAN = [
    ["1808–1814", "İspanyollar Napolyon’un ordusuna küçük birliklerle direndi. “Küçük savaş” anlamındaki “gerilla” sözcüğü buradan yayıldı. Yöntem çok daha eskidir; bu tarih modern kavramın başlangıcı sayılır.", "Spaniards resisted Napoleon’s army with small bands. The word “guerrilla”, meaning “little war”, spread from here. The method is far older; this is usually taken as the start of the modern concept."],
    ["1896–1902", "Küba, Güney Afrika ve Filipinler’de devletler sivilleri toplama merkezlerine kapatarak gerillayı halktan koparmaya çalıştı.", "In Cuba, South Africa and the Philippines, states forced civilians into camps to cut guerrillas off from the population."],
    ["1916–1918", "Arap İsyanı: Hicaz demiryoluna sabotajlar, dış destekli ayaklanmanın ilk modern örneklerinden biri oldu.", "The Arab Revolt: sabotage of the Hejaz railway became an early modern example of an externally backed uprising."],
    ["1919–1920", "Kuvâ-yi Milliye Anadolu’da işgale karşı yerel direnişi yürüttü; 1920 sonunda yerini düzenli orduya bıraktı.", "The Kuva-yi Milliye led local resistance to occupation in Anatolia; by the end of 1920 it gave way to a regular army."],
    ["1937", "Mao gerilla savaşını kuramlaştırdı: önce halk desteği, sonra yıpratma, en son düzenli savaş.", "Mao set out a theory of guerrilla war: first popular support, then attrition, finally regular war."],
    ["1939–1945", "Yugoslavya, Fransa ve Sovyet topraklarında partizan ve direniş ağları; İngiltere ve ABD örtülü harekât örgütleri kurdu.", "Partisan and resistance networks in Yugoslavia, France and Soviet territory; Britain and the US set up covert operations agencies."],
    ["1948–1960", "Malaya’da İngiltere nüfusu taşıyarak ve siyasi taviz vererek isyanı bitirdi. “Kalpleri ve zihinleri kazanma” yaklaşımı buradan yayıldı.", "In Malaya, Britain ended the insurgency by relocating people and making political concessions. The “hearts and minds” approach spread from here."],
    ["1954–1975", "Cezayir ve Vietnam: askerî olarak güçlü taraf, siyasi iradesini yitirerek kaybetti.", "Algeria and Vietnam: the militarily stronger side lost by losing its political will."],
    ["1979–1989", "Afganistan’da mücahitler, ABD, Pakistan ve Suudi desteğiyle Sovyet ordusunu yıprattı.", "In Afghanistan the mujahideen wore down the Soviet army with US, Pakistani and Saudi support."],
    ["2001–2021", "11 Eylül’den sonra Afganistan ve Irak’ta ayaklanmaya karşı harekât dönemi; Taliban 2021’de Kabil’e döndü.", "After 9/11, the era of counterinsurgency in Afghanistan and Iraq; the Taliban returned to Kabul in 2021."],
    ["2006", "Hizbullah-İsrail savaşı, gerilla ile gelişmiş silahları birleştiren “hibrit savaş” tartışmasını büyüttü.", "The Hezbollah-Israel war fuelled the debate on “hybrid warfare”, which mixes guerrilla tactics with advanced weapons."],
    ["2014", "Kırım’ın ilhakı “gri bölge”yi, IŞİD’in Musul’u alması ise alan tutan örgüt modelini öne çıkardı.", "The annexation of Crimea brought the “grey zone” to the fore, and Islamic State’s capture of Mosul the model of a group holding territory."],
    ["2022–2026", "Ucuz İHA’lar devlet dışı örgütlere hava gücü verdi; Avrupa’da internetten kiralanan kişilerle sabotaj yaygınlaştı.", "Cheap drones gave non-state groups air power; sabotage by people hired online spread in Europe."],
  ];
  const st = { bolge: "", donem: "hepsi", grup: "donem" };
  const UCDP_SONUC = {
    D: { c: "--s1", ad: L("Hükümet zaferi", "Government victory") },
    I: { c: "--s2", ad: L("İsyancı zaferi", "Rebel victory") },
    U: { c: "--s3", ad: L("Barış anlaşması ya da ateşkes", "Peace deal or ceasefire") },
    X: { c: "--s5", ad: L("Çatışma duruldu ya da örgüt dağıldı", "Fighting faded or group dissolved") },
  };
  let O = [], U = {}, KT = 0, K = null;   // K: Fragile States Index puanları

  Promise.all([fetch("data/atlas.json").then((r) => r.json()), KIRIK.yukle()]).then(([d, k]) => {
    O = d.olay; U = d.ucdp; KT = d.kt; K = k;
    O.forEach((o) => { o.son = o.s || G.SON; o.ulkeAd = o.u.map((n) => (G.en ? d.ulke[n].en : d.ulke[n].tr)).join(", "); });
    const sonra = O.filter((o) => o.b >= 1946), say = { hepsi: O.length, once: O.length - sonra.length, onceAcik: O.filter((o) => o.b < 1946 && o.yd === "k").length, dayanakli: O.filter(sayilir).length, dayanaksiz: O.filter((o) => o.s && !o.w && o.sd === "d").length, sonra: sonra.length, ucdp: sonra.filter((o) => o.uc).length, epizot: Object.values(U.var).concat(Object.values(U.yok)).reduce((a, b) => a + b) };
    document.querySelectorAll("[data-say]").forEach((n) => (n.textContent = say[n.dataset.say]));
    kur();
    ciz();
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ciz);
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(ciz, 150); });
  });

  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const lej = (harita) => Object.values(harita).map((s) => `<span><i style="background:var(${s.c})"></i>${s.ad}</span>`).join("");
  const kart = (o) => `<b>${esc(G.ad(o))}</b><div class="muted">${G.yillar(o)} · ${esc(o.ulkeAd)}</div>
    <div><i style="background:var(${SONUC[o.o].c})"></i>${G.sonuc(o)} · ${TUR[o.t].ad}</div>
    <div class="muted">${L("Dış destek", "Outside support")}: ${esc(G.destek(o))}</div><div class="muted">${G.kaynak(o)}</div><div style="margin-top:4px">${esc(G.not(o))}</div>`;
  // Oranlara yalnızca biten, büyük bir savaşın parçası olmayan ve sonucu bir kaynağa dayanan çatışmalar girer
  const sayilir = (o) => o.s && !o.w && o.sd !== "d";
  const bolgede = () => O.filter((o) => !st.bolge || o.bo === st.bolge);
  const secili = () => { const { a, b } = DONEM[st.donem]; return bolgede().filter((o) => o.b <= b && o.son >= a); };
  const medyan = (x) => { x = [...x].sort((a, b) => a - b); const m = x.length >> 1; return x.length % 2 ? x[m] : (x[m - 1] + x[m]) / 2; };
  const pay = (l, k) => 100 * l.filter((o) => o.o === k).length / l.length;

  function kur() {
    $("bolge").innerHTML = `<option value="">${L("Tümü", "All")}</option>` + G.BOLGELER.map((b) => `<option value="${b}">${G.bolgeAd(b)}</option>`).join("");
    $("donem").innerHTML = Object.keys(DONEM).map((k) => `<option value="${k}">${DONEM[k].ad}</option>`).join("");
    $("bolge").onchange = (e) => { st.bolge = e.target.value; ciz(); };
    $("donem").onchange = (e) => { st.donem = e.target.value; ciz(); };
    $("grup").setAttribute("aria-label", L("Sonuçları grupla", "Group outcomes"));
    $("grup").innerHTML = Object.keys(GRUP).map((k) => `<button type="button" data-g="${k}" aria-pressed="${k === st.grup}">${GRUP[k].ad}</button>`).join("");
    $("grup").onclick = (e) => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      st.grup = b.dataset.g;
      $("grup").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      sonuclar();
    };
    document.querySelectorAll("[data-tablo]").forEach((b) => {
      const t = $(b.dataset.tablo), yaz = () => (b.textContent = t.hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
      yaz(); b.onclick = () => { t.hidden = !t.hidden; yaz(); };
    });
    $("leg1").innerHTML = lej(TUR);
    $("leg2").innerHTML = lej({ D: SONUC.D, I: SONUC.I, U: SONUC.U, X: SONUC.X });
    $("leg2b").innerHTML = lej(UCDP_SONUC);
    $("leg3").innerHTML = lej(SONUC);
    $("zaman").innerHTML = ZAMAN.map(([t, tr, en]) => `<li><b>${t}</b>${L(tr, en)}</li>`).join("");
    $("ara").placeholder = L("Çatışma, ülke ya da destekçi ara…", "Search conflict, country or supporter…");
    $("ara").setAttribute("aria-label", L("Çatışma dizininde ara", "Search the conflict index"));
    const sec = (id, bos, harita) => { $(id).setAttribute("aria-label", bos); $(id).innerHTML = `<option value="">${bos}</option>` + Object.keys(harita).map((k) => `<option value="${k}">${harita[k].ad}</option>`).join(""); $(id).onchange = dizin; };
    sec("fTur", L("Bütün amaçlar", "All aims"), TUR); sec("fSonuc", L("Bütün sonuçlar", "All outcomes"), SONUC);
    sec("fKaynak", L("Bütün kaynaklar", "All sources"), { k: { ad: L("Sonucu açık kaynaktan", "Outcome from an open source") }, p: { ad: L("Sonucu UCDP’den", "Outcome from UCDP") }, d: { ad: L("Sonucu doğrulanmadı", "Outcome unverified") }, u: { ad: L("UCDP ile eşleşen", "Matched to UCDP") } });
    $("ara").oninput = dizin;
    bulgular(); dizin();
    // Dokunmatik ekranda açık kalan ipucunu başka yere dokununca kapat
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }

  function ciz() { kutular(); sayim(); sonuclar(); ucdpSonuclar(); omurler(); }

  function kutular() {
    const l = secili(), biten = l.filter(sayilir), sure = l.filter((o) => o.s).map((o) => o.s - o.b + 1);
    $("tiles").innerHTML = [
      [fmt(l.length), L("çatışma", "conflicts")],
      [fmt(l.filter((o) => !o.s).length), L("bugün hâlâ sürüyor", "still ongoing today")],
      [biten.length ? yuzde(pay(biten, "I")) : "–", L("biten çatışmalarda isyancı ya da direniş zaferi", "insurgent or resistance wins among ended conflicts")],
      [sure.length ? fmt(medyan(sure), medyan(sure) % 1 ? 1 : 0) + L(" yıl", " years") : "–", L("bitenlerin medyan süresi", "median length of ended conflicts")],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${a}</div></div>`).join("");
    $("ozet").textContent = `${l.length} ${L("çatışma", "conflicts")}`;
  }

  // ---------- 1. Yıllara göre süren çatışmalar (yığılmış alan) ----------
  function sayim() {
    const { a, b } = DONEM[st.donem], l = bolgede(), T = Object.keys(TUR), satir = [];
    for (let y = a; y <= b; y++) {
      const s = { y, n: 0 }; T.forEach((t) => (s[t] = 0));
      l.forEach((o) => { if (o.b <= y && o.son >= y) { s[o.t]++; s.n++; } });
      satir.push(s);
    }
    const box = $("g1"); box.innerHTML = "";
    const W = box.clientWidth || 800, H = 300, M = { t: 12, r: 12, b: 28, l: 34 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const enCok = Math.max(5, ...satir.map((s) => s.n)), adim = enCok > 30 ? 10 : enCok > 12 ? 5 : 2, tepe = Math.ceil(enCok / adim) * adim;
    const X = (y) => M.l + (y - a) / (b - a) * iw, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": L("Yıllara göre süren gayrinizami çatışma sayısı", "Irregular conflicts under way by year") }, box);
    for (let v = 0; v <= tepe; v += adim) {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = v;
    }
    const ya = b - a > 100 ? (W < 560 ? 50 : 25) : 10;
    for (let y = Math.ceil(a / ya) * ya; y <= b; y += ya) el("text", { x: X(y), y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = y;
    const alt = satir.map(() => 0);
    T.forEach((t) => {
      const ust = satir.map((s, i) => alt[i] + s[t]);
      const d = "M" + satir.map((s, i) => `${X(s.y).toFixed(1)},${Y(ust[i]).toFixed(1)}`).join("L") + "L" + satir.map((s, i) => `${X(s.y).toFixed(1)},${Y(alt[i]).toFixed(1)}`).reverse().join("L") + "Z";
      el("path", { d, fill: css(TUR[t].c), stroke: css("--surface"), "stroke-width": 1 }, svg);
      ust.forEach((v, i) => (alt[i] = v));
    });
    const imlec = el("line", { y1: M.t, y2: M.t + ih, stroke: css("--ink"), visibility: "hidden" }, svg);
    const hit = el("rect", { x: M.l, y: M.t, width: iw, height: ih, fill: "transparent" }, svg);
    const goster = (ev) => {
      const y = Math.min(b, Math.max(a, Math.round(a + (ev.clientX - svg.getBoundingClientRect().left - M.l) / iw * (b - a)))), s = satir[y - a];
      imlec.setAttribute("x1", X(y)); imlec.setAttribute("x2", X(y)); imlec.setAttribute("visibility", "visible");
      G.ipucu(`<b>${y}</b> <span class="muted">· ${s.n} ${L("çatışma", "conflicts")}</span>` + [...T].reverse().filter((t) => s[t]).map((t) => `<div class="row"><span><i style="background:var(${TUR[t].c})"></i>${TUR[t].ad}</span><span>${s[t]}</span></div>`).join(""), ev);
    };
    hit.addEventListener("pointermove", goster); hit.addEventListener("pointerdown", goster);
    hit.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") { G.ipucu(null); imlec.setAttribute("visibility", "hidden"); } });
    $("tab1").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th><th class="num">${L("Toplam", "Total")}</th>${T.map((t) => `<th class="num">${TUR[t].ad}</th>`).join("")}</tr></thead><tbody>${satir.map((s) => `<tr><td>${s.y}</td><td class="num">${s.n}</td>${T.map((t) => `<td class="num">${s[t]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 2. Sonuç dağılımı ----------
  function sonuclar() {
    const S = ["D", "I", "U", "X"], l = secili().filter(sayilir);
    const tab = GRUP[st.grup].k.map(([ad, f]) => { const x = l.filter(f); return { ad, n: x.length, c: Object.fromEntries(S.map((s) => [s, x.filter((o) => o.o === s).length])) }; });
    oranlar("g2", "tab2", tab, S, SONUC, GRUP[st.grup].ad, L("çatışma", "conflicts"));
  }

  function ucdpSonuclar() {
    const S = Object.keys(UCDP_SONUC), satir = (ad, k) => ({ ad, n: S.reduce((t, s) => t + U[k][s], 0), c: U[k] });
    oranlar("g2b", "tab2b", [
      satir(L("1975–1989’da başlayan", "Began 1975–1989"), "once"), satir(L("1990–2017’de başlayan", "Began 1990–2017"), "sonra"),
      satir(L("İsyancıya devlet desteği var", "State backed the rebels"), "var"), satir(L("Teyitli destek yok", "No confirmed support"), "yok"),
    ], S, UCDP_SONUC, L("Grup", "Group"), L("dönem", "episodes"));
  }

  // Yüzde 100'e tamamlanan yatay çubuklar ve tablo karşılığı
  function oranlar(kutu, tablo, tab, S, AD, baslik, birim) {
    tab = tab.filter((r) => r.n);
    const box = $(kutu); box.innerHTML = "";
    if (!tab.length) { box.innerHTML = `<p class="small muted">${L("Bu seçimde biten çatışma yok.", "No ended conflicts in this selection.")}</p>`; $(tablo).innerHTML = ""; return; }
    const W = box.clientWidth || 800, dar = W < 640, labW = dar ? 0 : 280, bh = 28, gap = dar ? 32 : 16, H = 6 + tab.length * (bh + gap), iw = W - labW - 4;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": L("Çatışma sonuçlarının dağılımı", "Distribution of conflict outcomes") }, box);
    tab.forEach((r, i) => {
      const y = 6 + i * (bh + gap) + (dar ? 18 : 0);
      const t = el("text", { x: dar ? 0 : labW - 12, y: dar ? y - 6 : y + bh / 2 + 4, "text-anchor": dar ? "start" : "end", "font-size": 13, fill: css("--ink") }, svg);
      t.textContent = r.ad; el("tspan", { fill: css("--ink-2"), "font-size": 12 }, t).textContent = `  n=${r.n}`;
      let x = labW;
      S.forEach((s) => {
        const v = r.c[s] / r.n, w = v * iw; if (!w) return;
        const g = el("rect", { x, y, width: Math.max(w - 2, .5), height: bh, rx: 3, fill: css(AD[s].c) }, svg);
        if (w > 38) el("text", { x: x + w / 2 - 1, y: y + bh / 2 + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "#0b0f12", "pointer-events": "none" }, svg).textContent = yuzde(100 * v);
        const ip = (ev) => G.ipucu(`<b>${esc(r.ad)}</b><div class="row"><span><i style="background:var(${AD[s].c})"></i>${AD[s].ad}</span><span>${yuzde(100 * v)}</span></div><div class="muted">${r.c[s]} / ${r.n} ${birim}</div>`, ev);
        g.addEventListener("pointermove", ip); g.addEventListener("pointerdown", ip);
        g.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") G.ipucu(null); });
        x += w;
      });
    });
    $(tablo).innerHTML = `<table><thead><tr><th>${baslik}</th><th class="num">n</th>${S.map((s) => `<th class="num">${AD[s].ad}</th>`).join("")}</tr></thead><tbody>${tab.map((r) => `<tr><td>${esc(r.ad)}</td><td class="num">${r.n}</td>${S.map((s) => `<td class="num">${yuzde(100 * r.c[s] / r.n)} (${r.c[s]})</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 3. Ömür çizgileri ----------
  function omurler() {
    const { a, b } = DONEM[st.donem], l = secili().sort((x, y) => x.b - y.b || x.son - y.son);
    const box = $("omur"); box.innerHTML = "";
    const W = (box.clientWidth || 800) - 4, sh = 4.5, H = l.length * sh + 34, X = (y) => 6 + (Math.max(a, Math.min(b + 1, y)) - a) / (b + 1 - a) * (W - 12);
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, style: "display:block", "aria-label": L("Çatışmaların başlangıç ve bitiş yılları", "Start and end years of the conflicts") }, box);
    const ya = b - a > 100 ? (W < 560 ? 50 : 25) : 10;
    for (let y = Math.ceil(a / ya) * ya; y <= b; y += ya) {
      el("line", { x1: X(y), x2: X(y), y1: 20, y2: H, stroke: css("--grid") }, svg);
      el("text", { x: X(y), y: 13, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = y;
    }
    const cizgi = l.map((o, i) => el("rect", { x: X(o.b), y: 26 + i * sh, width: Math.max(3, X(o.son + 1) - X(o.b)), height: 3.2, rx: 1.5, fill: css(SONUC[o.o].c) }, svg));
    let onceki = null;
    const goster = (ev) => {
      const i = Math.floor((ev.clientY - svg.getBoundingClientRect().top - 24) / sh);
      if (onceki) onceki.removeAttribute("stroke");
      if (!l[i]) { G.ipucu(null); return; }
      onceki = cizgi[i]; onceki.setAttribute("stroke", css("--ink")); G.ipucu(kart(l[i]), ev);
    };
    svg.addEventListener("pointermove", goster); svg.addEventListener("pointerdown", goster);
    svg.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") { G.ipucu(null); if (onceki) onceki.removeAttribute("stroke"); } });
  }

  // ---------- 4. Bulgular (bütün veri üzerinden hesaplanır) ----------
  function bulgular() {
    const E = O.filter(sayilir), S = O.filter((o) => !o.s), y = yuzde;
    const once = E.filter((o) => o.b < 1946), soguk = E.filter((o) => o.b >= 1946 && o.b < 1990), yeni = E.filter((o) => o.b >= 1990);
    const var_ = E.filter((o) => o.d === "1"), yok = E.filter((o) => o.d === "0"), som = E.filter((o) => o.t === "somurge"), somO = som.filter((o) => o.b < 1946), somS = som.filter((o) => o.b >= 1946);
    const ayr = E.filter((o) => o.t === "ayrilik"), say = (yl) => O.filter((o) => o.b <= yl && o.son >= yl).length;
    const uo = (g, s) => 100 * U[g][s] / Object.values(U[g]).reduce((a, b) => a + b);
    let tepe = 1808; for (let i = 1808; i <= G.SON; i++) if (say(i) > say(tepe)) tepe = i;
    const med = (l) => fmt(medyan(l.map((o) => o.son - o.b + 1)));
    $("bulgular").innerHTML = [
      [L("Devletlerin kazanma oranı düştü.", "States win less often than they used to."), L(
        `1946’dan önce başlayan çatışmalarda devletin kazanma oranı ${y(pay(once, "D"))} (n=${once.length}), Soğuk Savaş’ta ${y(pay(soguk, "D"))} (n=${soguk.length}). 1990 sonrasında ${y(pay(yeni, "D"))}, ama dayanaklı sonuç az (n=${yeni.length}). Bu dönemin çatışmalarında ${y(pay(yeni, "U"))} uzlaşıyla bitti, ${y(pay(yeni, "X"))} kazanansız duruldu.`,
        `States won ${y(pay(once, "D"))} of conflicts that began before 1946 (n=${once.length}) and ${y(pay(soguk, "D"))} in the Cold War (n=${soguk.length}). Since 1990 the share is ${y(pay(yeni, "D"))}, but few of those outcomes have a source (n=${yeni.length}): ${y(pay(yeni, "U"))} ended in a settlement and ${y(pay(yeni, "X"))} faded without a winner.`)],
      [L("Dış destek alan isyancılar daha sık kazandı.", "Insurgents with outside support won more often."), L(
        `Bir devletten destek alanlarda isyancı zaferi ${y(pay(var_, "I"))} (n=${var_.length}), bilinen desteği olmayanlarda ${y(pay(yok, "I"))} (n=${yok.length}).`,
        `Insurgents won ${y(pay(var_, "I"))} of conflicts where a state backed them (n=${var_.length}) and ${y(pay(yok, "I"))} where no support is known (n=${yok.length}).`)],
      [L("UCDP verisi de aynı yönü gösteriyor.", "The UCDP data points the same way."), L(
        `Teyitli devlet desteği alan isyancılara karşı hükümet zaferi ${y(uo("var", "D"))}, destek almayanlara karşı ${y(uo("yok", "D"))}. Anlaşma ya da ateşkes desteklilerde ${y(uo("var", "U"))}, desteksizlerde ${y(uo("yok", "U"))}. İsyancı zaferi iki grupta da seyrek: ${y(uo("var", "I"))} ve ${y(uo("yok", "I"))}.`,
        `Governments defeated ${y(uo("var", "D"))} of rebels with confirmed state support and ${y(uo("yok", "D"))} of those without. Deals or ceasefires ended ${y(uo("var", "U"))} of supported and ${y(uo("yok", "U"))} of unsupported episodes. Rebel victory is rare in both groups: ${y(uo("var", "I"))} and ${y(uo("yok", "I"))}.`)],
      [L("Sömürge savaşları tersine döndü.", "Colonial wars turned around."), L(
        `Sömürge yönetimine karşı 1946’dan önce başlayan ${somO.length} çatışmada isyancı zaferi ${y(pay(somO, "I"))}, sonrasında başlayan ${somS.length} çatışmada ${y(pay(somS, "I"))}.`,
        `Insurgents won ${y(pay(somO, "I"))} of the ${somO.length} anti-colonial conflicts that began before 1946, and ${y(pay(somS, "I"))} of the ${somS.length} that began later.`)],
      [L("Ayrılıkçılar nadiren tam zafer kazandı.", "Separatists rarely won outright."), L(
        `Biten ${ayr.length} ayrılıkçı çatışmada isyancı zaferi ${y(pay(ayr, "I"))}, uzlaşı ya da karma sonuç ${y(pay(ayr, "U"))}, devlet zaferi ${y(pay(ayr, "D"))}.`,
        `Of ${ayr.length} separatist conflicts that ended, insurgents won ${y(pay(ayr, "I"))}, ${y(pay(ayr, "U"))} closed with a settlement or mixed outcome, and the state won ${y(pay(ayr, "D"))}.`)],
      [L("Bugünkü çatışmalar uzun ömürlü.", "Today’s conflicts are long-lived."), L(
        `Listede bugün süren ${S.length} çatışma var ve yarısı ${med(S)} yıl ya da daha uzun süredir devam ediyor. En yoğun an ${tepe} yılıydı: aynı anda ${say(tepe)} çatışma.`,
        `The list has ${S.length} ongoing conflicts, and half of them have lasted ${med(S)} years or more. The busiest moment was ${tepe}, with ${say(tepe)} conflicts at once.`)],
      komsular(),
      ...kirilganlik(),
    ].map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }

  // Destekçi devletlerin kaçı çatışma ülkesinin kara komşusu (k: derle.py hesaplar, KT: rastgele bir ülke için beklenen pay)
  function komsular() {
    const say = (l) => { const d = l.flatMap((o) => o.ds.filter((x) => "k" in x)), k = d.filter((x) => x.k).length; return { n: d.length, k, p: yuzde(100 * k / d.length) }; };
    const teyitli = (o) => !!(o.uc && o.uc.d), h = say(O), u = say(O.filter(teyitli)), g = say(O.filter((o) => !teyitli(o)));
    return [L("Destekçilerin yarısı sınır komşusu.", "Half of the supporters were next door."), L(
      `İsyancılara destek veren ${h.n} devlet kaydının ${h.k} tanesi (${h.p}) çatışma ülkesinin kara komşusu. Rastgele seçilen bir ülke için bu oran ${yuzde(100 * KT)} olurdu. UCDP’nin dış desteği teyit ettiği çatışmalarda pay ${u.p} (n=${u.n}). Destekçileri bizim derlememize dayanan diğer çatışmalarda ${g.p} (n=${g.n}); bunlar ayrıca doğrulanmadı.`,
      `Of ${h.n} records of a state backing insurgents, ${h.k} (${h.p}) involve a land neighbour of the country in conflict. For a country picked at random the share would be ${yuzde(100 * KT)}. Where UCDP confirms outside support, it is ${u.p} (n=${u.n}). In the other conflicts, where supporters rest on our own compilation, it is ${g.p} (n=${g.n}); these were not separately verified.`)];
  }

  // İlk FSI puanına göre, izleyen yıllarda listede yeni çatışma başlayan ülkelerin payı
  function kirilganlik() {
    if (!K) return [];
    const yeni = (n) => O.some((o) => o.b > K.y0 && o.b <= K.y1 && o.u.includes(n));
    const grup = (a, b) => { const l = Object.keys(K.p).filter((n) => K.p[n][0] !== null && K.p[n][0] >= a && K.p[n][0] < b); return [l.filter(yeni).length, l.length]; };
    const [y1, n1] = grup(90, 121), [y2, n2] = grup(0, 60);
    return [[L("Yeni çatışmalar kırılgan ülkelerde başladı.", "New conflicts began in fragile countries."), L(
      `${K.y0}’da kırılganlık puanı 90 ve üzeri olan ${n1} ülkenin ${y1} tanesinde ${K.y1} sonuna kadar yeni bir gayrinizami çatışma başladı. Puanı 60’ın altındaki ${n2} ülkede bu sayı ${y2}. Puan güvenlik sorunlarını da ölçtüğü için bu bir neden-sonuç kanıtı değil.`,
      `Of the ${n1} countries scoring 90 or more on fragility in ${K.y0}, ${y1} saw a new irregular conflict begin by the end of ${K.y1}. Among the ${n2} countries scoring below 60, the number is ${y2}. The score also measures security problems, so this does not prove cause and effect.`)]];
  }

  // ---------- 5. Dizin ----------
  function dizin() {
    const q = $("ara").value.trim().toLocaleLowerCase(G.en ? "en" : "tr"), t = $("fTur").value, s = $("fSonuc").value, k = $("fKaynak").value;
    const l = O.filter((o) => (!t || o.t === t) && (!s || o.o === s) && (!k || (k === "u" ? !!o.uc : !!o.s && o.sd === (k === "p" ? "u" : k))) && (!q || [G.ad(o), o.ulkeAd, G.destek(o), G.not(o), o.b, G.bolgeAd(o.bo)].join(" ").toLocaleLowerCase(G.en ? "en" : "tr").includes(q)));
    $("say").textContent = `${l.length} ${L("çatışma", "conflicts")}`;
    $("liste").innerHTML = `<table><thead><tr><th>${L("Yıl", "Years")}</th><th>${L("Çatışma", "Conflict")}</th><th>${L("Ülke", "Country")}</th><th>${L("İsyancıya destek", "Support for insurgents")}</th><th>${L("Sonuç", "Outcome")}</th></tr></thead><tbody>${l.map((o) =>
      `<tr><td class="no">${G.yillar(o)}</td><td><b>${esc(G.ad(o))}</b><div class="not">${esc(G.not(o))}</div><div class="muted small">${G.kaynak(o)}</div></td><td><a href="harita/#${o.u[0]}">${esc(o.ulkeAd)}</a></td><td class="muted">${esc(G.destek(o))}</td><td class="no"><i style="background:var(${SONUC[o.o].c})"></i>${G.sonuc(o)}</td></tr>`).join("")}</tbody></table>`;
  }
})();
