(() => {
  const G = window.DRB, { L, SONUC, TUR, AKIBET, esc, fmt, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg", S = Object.keys(SONUC);
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const DONEM = {
    hepsi: { a: 1945, b: 2026, ad: L("Tümü (1945–2026)", "All (1945–2026)") },
    d1: { a: 1945, b: 1969, ad: "1945–1969" }, d2: { a: 1970, b: 1989, ad: "1970–1989" },
    d3: { a: 1990, b: 2009, ad: "1990–2009" }, d4: { a: 2010, b: 2026, ad: "2010–2026" },
  };
  const ONYIL = [[1945, 1959], [1960, 1969], [1970, 1979], [1980, 1989], [1990, 1999], [2000, 2009], [2010, 2019], [2020, 2026]];
  const GRUP = {
    donem: { ad: L("Dönem", "Period"), k: ONYIL.map(([a, b]) => [`${a}–${b}`, (o) => o.y >= a && o.y <= b]) },
    bolge: { ad: L("Bölge", "Region"), k: G.BOLGELER.map((b) => [G.bolgeAd(b), (o) => o.b === b]) },
    tur: { ad: L("Tür", "Type"), k: TUR.slice(0, 7).map((t, i) => [t.ad, (o) => o.t.includes(i)]) },
  };
  const st = { bolge: "", donem: "hepsi", grup: "donem" };
  let D, O = [], GN = null, K = null;   // GN: gayrinizami çatışmalar, K: Fragile States Index

  Promise.all([
    fetch("data/darbe.json").then((r) => r.json()), KIRIK.yukle(),
    fetch("/gayrinizami/data/atlas.json").then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]).then(([d, k, g]) => {
    D = G.hazirla(d); O = D.olay; K = k; GN = g && g.olay;
    const say = { hepsi: fmt(O.length), ulke: Object.keys(D.ulke).length, not: O.filter((o) => o.nt).length };
    document.querySelectorAll("[data-say]").forEach((n) => (n.textContent = say[n.dataset.say]));
    kur(); ciz();
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ciz);
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(ciz, 150); });
  });

  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const lej = (l) => l.map((s) => `<span><i style="background:var(${SONUC[s].c})"></i>${SONUC[s].ad}</span>`).join("");
  const kart = (o) => `<b>${esc(o.ad)}</b><div class="muted">${G.gun(o.g)}</div>${G.ayrinti(o)}`;
  const secili = () => { const { a, b } = DONEM[st.donem]; return O.filter((o) => (!st.bolge || o.b === st.bolge) && o.y >= a && o.y <= b); };
  const adet = (l, s) => l.filter((o) => o.o === s).length;
  const basari = (l) => 100 * adet(l, "G") / (adet(l, "G") + adet(l, "A"));
  const bos = (box, tablo) => { box.innerHTML = `<p class="small muted">${L("Bu seçimde olay yok.", "No events in this selection.")}</p>`; $(tablo).innerHTML = ""; };
  function etkile(n, html) {
    const f = (ev) => G.ipucu(html, ev);
    n.addEventListener("pointermove", f); n.addEventListener("pointerdown", f);
    n.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") G.ipucu(null); });
  }

  function kur() {
    $("bolge").innerHTML = `<option value="">${L("Tümü", "All")}</option>` + G.BOLGELER.map((b) => `<option value="${b}">${G.bolgeAd(b)}</option>`).join("");
    $("donem").innerHTML = Object.keys(DONEM).map((k) => `<option value="${k}">${DONEM[k].ad}</option>`).join("");
    $("bolge").onchange = (e) => { st.bolge = e.target.value; ciz(); };
    $("donem").onchange = (e) => { st.donem = e.target.value; ciz(); };
    $("grup").setAttribute("aria-label", L("Başarı oranını grupla", "Group success rate"));
    $("grup").innerHTML = Object.keys(GRUP).map((k) => `<button type="button" data-g="${k}" aria-pressed="${k === st.grup}">${GRUP[k].ad}</button>`).join("");
    $("grup").onclick = (e) => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      st.grup = b.dataset.g;
      $("grup").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      basarilar();
    };
    document.querySelectorAll("[data-tablo]").forEach((b) => {
      const t = $(b.dataset.tablo), yaz = () => (b.textContent = t.hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
      yaz(); b.onclick = () => { t.hidden = !t.hidden; yaz(); };
    });
    $("leg1").innerHTML = $("leg3").innerHTML = $("leg5").innerHTML = lej(S);
    $("leg2").innerHTML = lej(["G", "A"]);
    $("zaman").innerHTML = O.filter((o) => o.z).map((o) => `<li style="--r:var(${SONUC[o.o].c})"><b>${esc(o.ad)}, ${G.gun(o.g)}</b>${esc(G.en ? o.ne : o.nt)}</li>`).join("");
    $("ara").placeholder = L("Ülke, yıl ya da not ara…", "Search country, year or note…");
    $("ara").setAttribute("aria-label", L("Darbe dizininde ara", "Search the coup index"));
    const sec = (id, ilk, l) => { $(id).setAttribute("aria-label", ilk); $(id).innerHTML = `<option value="">${ilk}</option>` + l.map(([k, a]) => `<option value="${k}">${a}</option>`).join(""); $(id).onchange = dizin; };
    sec("fSonuc", L("Bütün sonuçlar", "All outcomes"), S.map((s) => [s, SONUC[s].ad]));
    sec("fTur", L("Bütün türler", "All types"), TUR.map((t, i) => [i, t.ad]));
    $("ara").oninput = dizin;
    bulgular(); dizin();
    // Dokunmatik ekranda açık kalan ipucunu başka yere dokununca kapat
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }

  function ciz() { kutular(); yillar(); basarilar(); turler(); akibetler(); ulkeler(); }

  function kutular() {
    const l = secili(), n = adet(l, "G") + adet(l, "A");
    $("tiles").innerHTML = S.map((s) => [fmt(adet(l, s)), SONUC[s].ad.toLocaleLowerCase(G.en ? "en" : "tr")])
      .concat([[n ? yuzde(basari(l)) : "–", L("girişimlerin başarı oranı, komplolar hariç", "success rate of launched coups, plots excluded")]])
      .map(([v, a]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${a}</div></div>`).join("");
    $("ozet").textContent = `${fmt(l.length)} ${L("olay", "events")}`;
  }

  // ---------- 1. Yıllara göre olaylar (yığılmış sütun) ----------
  function yillar() {
    const { a, b } = DONEM[st.donem], l = secili(), satir = [];
    for (let y = a; y <= b; y++) { const x = l.filter((o) => o.y === y); satir.push({ y, n: x.length, ...Object.fromEntries(S.map((s) => [s, adet(x, s)])) }); }
    const box = $("g1"); box.innerHTML = "";
    const W = box.clientWidth || 800, H = 300, M = { t: 12, r: 8, b: 28, l: 34 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const enCok = Math.max(4, ...satir.map((s) => s.n)), adim = enCok > 20 ? 10 : enCok > 8 ? 5 : 2, tepe = Math.ceil(enCok / adim) * adim;
    const bw = iw / satir.length, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": L("Yıllara göre darbe, girişim ve komplo sayısı", "Coups, attempts and plots by year") }, box);
    for (let v = 0; v <= tepe; v += adim) {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = v;
    }
    const ya = b - a > 40 ? (W < 560 ? 20 : 10) : 5;
    satir.forEach((s, i) => {
      const x = M.l + i * bw;
      if (s.y % ya === 0) el("text", { x: x + bw / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = s.y;
      let alt = 0;
      S.forEach((k) => { if (s[k]) el("rect", { x: x + bw * .1, width: Math.max(1, bw * .8), y: Y(alt + s[k]) + .5, height: Math.max(1, Y(alt) - Y(alt + s[k]) - 1), fill: css(SONUC[k].c) }, svg); alt += s[k]; });
      const h = el("rect", { x, y: M.t, width: bw, height: ih, fill: "transparent" }, svg);
      etkile(h, `<b>${s.y}</b> <span class="muted">· ${s.n} ${L("olay", "events")}${s.y === 2026 ? L(" (yalnızca Ocak başı)", " (early January only)") : ""}</span>` + S.filter((k) => s[k]).map((k) => `<div class="row"><span><i style="background:var(${SONUC[k].c})"></i>${SONUC[k].ad}</span><span>${s[k]}</span></div>`).join(""));
    });
    $("tab1").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th><th class="num">${L("Toplam", "Total")}</th>${S.map((k) => `<th class="num">${SONUC[k].ad}</th>`).join("")}</tr></thead><tbody>${satir.map((s) => `<tr><td>${s.y}</td><td class="num">${s.n}</td>${S.map((k) => `<td class="num">${s[k]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // Yatay yığılmış çubuklar. oran: her satır yüzde 100'e tamamlanır; değilse uzunluk olay sayısıdır
  function cubuklar(kutu, tablo, tab, seri, oran, baslik) {
    tab = tab.filter((r) => r.n);
    const box = $(kutu); box.innerHTML = "";
    if (!tab.length) return bos(box, tablo);
    const W = box.clientWidth || 800, dar = W < 640, labW = dar ? 0 : 220, bh = 26, gap = dar ? 30 : 12, H = 6 + tab.length * (bh + gap), sag = oran ? 4 : tab.some((r) => r.et) ? 84 : 44;
    const iw = W - labW - sag, enCok = Math.max(...tab.map((r) => r.n));
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": baslik }, box);
    tab.forEach((r, i) => {
      const y = 6 + i * (bh + gap) + (dar ? 18 : 0);
      const t = el("text", { x: dar ? 0 : labW - 12, y: dar ? y - 6 : y + bh / 2 + 4, "text-anchor": dar ? "start" : "end", "font-size": 13, fill: css("--ink") }, svg);
      t.textContent = r.ad;
      if (oran) el("tspan", { fill: css("--ink-2"), "font-size": 12 }, t).textContent = `  n=${r.n}`;
      let x = labW;
      seri.forEach((s) => {
        const w = r.c[s.k] / (oran ? r.n : enCok) * iw; if (!w) return;
        const g = el("rect", { x, y, width: Math.max(w - 2, .5), height: bh, rx: 3, fill: css(s.c) }, svg), yz = oran ? yuzde(100 * r.c[s.k] / r.n) : r.c[s.k];
        if (!r.et && w > (oran ? 38 : 28)) el("text", { x: x + w / 2 - 1, y: y + bh / 2 + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "#0b0f12", "pointer-events": "none" }, svg).textContent = yz;
        etkile(g, `<b>${esc(r.ad)}</b>${r.ac ? `<div class="muted">${esc(r.ac)}</div>` : ""}<div class="row"><span><i style="background:var(${s.c})"></i>${s.ad}</span><span>${yz}</span></div><div class="muted">${r.c[s.k]} / ${r.n}</div>`);
        x += w;
      });
      if (!oran) el("text", { x: x + 6, y: y + bh / 2 + 4, "font-size": 12, fill: css("--ink-2") }, svg).textContent = r.et || r.n;
    });
    $(tablo).innerHTML = `<table><thead><tr><th>${baslik}</th><th class="num">n</th>${seri.length > 1 ? seri.map((s) => `<th class="num">${s.ad}</th>`).join("") : ""}</tr></thead><tbody>${tab.map((r) => `<tr><td>${esc(r.ad)}</td><td class="num">${r.et && seri.length === 1 ? `${r.n} (${r.et})` : r.n}</td>${seri.length > 1 ? seri.map((s) => `<td class="num">${oran ? `${yuzde(100 * r.c[s.k] / r.n)} (${r.c[s.k]})` : r.c[s.k]}</td>`).join("") : ""}</tr>`).join("")}</tbody></table>`;
  }
  const seri = (l) => l.map((k) => ({ k, ...SONUC[k] }));
  const satir = (ad, l, ac) => ({ ad, ac, n: l.length, c: Object.fromEntries(S.map((s) => [s, adet(l, s)])) });

  function basarilar() {
    const l = secili().filter((o) => o.o !== "K");
    cubuklar("g2", "tab2", GRUP[st.grup].k.map(([ad, f]) => satir(ad, l.filter(f))), seri(["G", "A"]), true, GRUP[st.grup].ad);
  }
  function turler() {
    const l = secili();
    cubuklar("g3", "tab3", TUR.map((t, i) => satir(t.ad, l.filter((o) => o.t.includes(i)), t.ac)).sort((a, b) => b.n - a.n), seri(S), false, L("Tür", "Type"));
  }
  function akibetler() {
    const l = secili().filter((o) => o.o === "G"), r = (ad, n) => ({ ad: G.buyuk(ad), n, c: { G: n }, et: `${n} · ${yuzde(100 * n / l.length)}` });
    if (!l.length) { $("g4").innerHTML = ""; return bos($("g4"), "tab4"); }
    const tab = AKIBET.map((a, i) => r(a, l.filter((o) => o.f.includes(i)).length)).sort((a, b) => b.n - a.n);
    tab.push(r(L("bunların hiçbiri kaydedilmemiş", "none of these recorded"), l.filter((o) => !o.f.length).length));
    cubuklar("g4", "tab4", tab, [{ k: "G", c: "--s2", ad: L("Devrilen yönetici", "Removed leader") }], false, L("Akıbet", "Fate"));
  }

  // ---------- 5. Ülke şeritleri ----------
  function ulkeler() {
    const { a, b } = DONEM[st.donem], m = new Map();
    secili().forEach((o) => m.set(o.u, (m.get(o.u) || []).concat(o)));
    const l = [...m].sort((x, y) => y[1].length - x[1].length || D.ad(x[0]).localeCompare(D.ad(y[0]))).slice(0, 25);
    const box = $("g5"); box.innerHTML = ""; if (!l.length) return;
    const W = box.clientWidth || 800, dar = W < 560, labW = dar ? 112 : 170, sh = 22, H = 24 + l.length * sh, r = dar ? 3.2 : 4.5;
    const X = (o) => { const t = (Date.parse(o.g) - Date.UTC(a, 0, 1)) / (Date.UTC(b + 1, 0, 1) - Date.UTC(a, 0, 1)); return labW + 8 + t * (W - labW - 40); };
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, style: "display:block", "aria-label": L("En çok darbe görülen ülkelerde olayların tarihleri", "Dates of events in the countries with the most coups") }, box);
    const ya = b - a > 40 ? (dar ? 20 : 10) : 5;
    for (let y = Math.ceil(a / ya) * ya; y <= b; y += ya) {
      const x = X({ g: `${y}-01-01` });
      el("line", { x1: x, x2: x, y1: 20, y2: H, stroke: css("--grid") }, svg);
      el("text", { x, y: 13, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = y;
    }
    l.forEach(([n, ol], i) => {
      const y = 24 + i * sh + sh / 2, bag = el("a", { href: "harita/#" + n }, svg);
      let ad = D.ad(n); if (dar && ad.length > 14) ad = ad.slice(0, 13) + "…";
      el("text", { x: labW - 6, y: y + 4, "text-anchor": "end", "font-size": dar ? 12 : 13, fill: css("--ink") }, bag).textContent = ad;
      el("text", { x: W - 2, y: y + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = ol.length;
      ol.forEach((o) => etkile(el("circle", { cx: X(o), cy: y, r, fill: css(SONUC[o.o].c), stroke: css("--surface"), "stroke-width": 1 }, svg), kart(o)));
    });
  }

  // ---------- 6. Bulgular (bütün veri üzerinden hesaplanır) ----------
  function bulgular() {
    const y = yuzde, ara = (a, b) => O.filter((o) => o.y >= a && o.y <= b), gr = O.filter((o) => o.o === "G"), pay = (l, f) => 100 * l.filter(f).length / l.length;
    const yo = ([a, b]) => ara(a, b).filter((o) => o.o !== "K").length / (b - a + 1);   // yılda ortalama darbe ve girişim
    const altmis = yo([1960, 1969]), ikibinon = yo([2010, 2019]), yeni = yo([2020, 2025]);
    // Gerçekleşen darbeden sonraki beş yılda aynı ülkede yeni darbe ya da girişim. Beş yılı dolmayanlar dışarıda
    const tam = gr.filter((o) => o.y <= 2020), BES = 5 * 365.25 * 864e5;
    const tekrar = tam.filter((o) => O.some((x) => x !== o && x.u === o.u && x.o !== "K" && x.g > o.g && Date.parse(x.g) - Date.parse(o.g) <= BES)).length;
    const top = new Map(); O.forEach((o) => top.set(o.u, (top.get(o.u) || 0) + 1));
    const s = [...top].sort((a, b) => b[1] - a[1]), ilk10 = s.slice(0, 10).reduce((t, x) => t + x[1], 0);
    const son = ara(2020, 2026).filter((o) => o.o === "G"), afr = son.filter((o) => o.b === "Afrika").length;
    const ask = gr.filter((o) => o.t.includes(0)), oz = O.filter((o) => o.t.includes(5) && o.o !== "K"), askB = O.filter((o) => o.t.includes(0) && o.o !== "K");
    const tr = O.filter((o) => o.u === "792");
    const f = [
      [L("Darbeler azaldı, ama 2020’den sonra yeniden arttı.", "Coups became rarer, then picked up again after 2020."), L(
        `Komplolar hariç, 1960’larda yılda ortalama ${fmt(altmis, 1)} darbe ya da girişim vardı. 2010’larda bu sayı ${fmt(ikibinon, 1)} oldu, 2020–2025’te ${fmt(yeni, 1)}.`,
        `Leaving out plots, the 1960s saw an average of ${fmt(altmis, 1)} coups or attempts a year. The figure was ${fmt(ikibinon, 1)} in the 2010s and ${fmt(yeni, 1)} in 2020–2025.`)],
      [L("Harekete geçen darbecilerin yarısından fazlası amacına ulaştı.", "More than half of launched coups worked."), L(
        `Yöneticiyi deviren girişimlerin oranı ${y(basari(O))}. Askerî olanlarda ${y(basari(askB))}, yöneticinin kendi yaptığı öz darbelerde ${y(basari(oz))} (n=${oz.length}).`,
        `${y(basari(O))} of launched coups removed the leader. The share is ${y(basari(askB))} for military coups and ${y(basari(oz))} for self-coups by the leader (n=${oz.length}).`)],
      [L("Darbe darbeyi izliyor.", "Coups follow coups."), L(
        `2020’ye kadar gerçekleşen ${tam.length} darbenin ${tekrar} tanesinden (${y(100 * tekrar / tam.length)}) sonraki beş yıl içinde aynı ülkede yeni bir darbe ya da girişim oldu.`,
        `Of the ${tam.length} realised coups up to 2020, ${tekrar} (${y(100 * tekrar / tam.length)}) were followed by another coup or attempt in the same country within five years.`)],
      [L("Olaylar az sayıda ülkede toplanıyor.", "A few countries account for much of the list."), L(
        `On ülkenin bütün olaylardaki payı ${y(100 * ilk10 / O.length)}. İlk üç sıra: ${s.slice(0, 3).map(([n, v]) => `${D.ad(n)} (${v})`).join(", ")}.`,
        `Ten countries account for ${y(100 * ilk10 / O.length)} of all events. The top three are ${s.slice(0, 3).map(([n, v]) => `${D.ad(n)} (${v})`).join(", ")}.`)],
      [L("Son dalganın merkezi Afrika.", "Africa is at the centre of the latest wave."), L(
        `2020’den bu yana gerçekleşen ${son.length} darbenin ${afr} tanesi Afrika’da. Bütün dönemde Afrika’nın payı ${y(pay(gr, (o) => o.b === "Afrika"))}.`,
        `${afr} of the ${son.length} coups realised since 2020 were in Africa. Over the whole period, Africa’s share is ${y(pay(gr, (o) => o.b === "Afrika"))}.`)],
      [L("Darbelerin çoğunu ordu yaptı.", "Most coups came from the military."), L(
        `Yönetimde olmayan askerler gerçekleşen ${gr.length} darbenin ${ask.length} tanesinde rol aldı (${y(100 * ask.length / gr.length)}). Devrilen yöneticilerden öldürülenlerin oranı ${y(pay(gr, (o) => o.f.includes(0)))}, ülkeden kaçanların oranı ${y(pay(gr, (o) => o.f.includes(5)))}.`,
        `Soldiers from outside the government took part in ${y(100 * ask.length / gr.length)} of realised coups. ${y(pay(gr, (o) => o.f.includes(0)))} of the leaders removed were killed and ${y(pay(gr, (o) => o.f.includes(5)))} fled the country.`)],
      [L("Türkiye’de sekiz kayıt var.", "Türkiye has eight records."), L(
        `Kaynak ${adet(tr, "G")} gerçekleşen darbe (1960, 1971, 1980, 1997), ${adet(tr, "A")} başarısız girişim (1962, 1963, 2016) ve ${adet(tr, "K")} komplo sayıyor. Komplo kaydı Balyoz soruşturmasıdır; bütün sanıklar 2015’te beraat etti.`,
        `The source counts ${adet(tr, "G")} realised coups (1960, 1971, 1980, 1997), ${adet(tr, "A")} failed attempts (1962, 1963, 2016) and ${adet(tr, "K")} plot. The plot is the Balyoz (Sledgehammer) case, in which every defendant was acquitted in 2015.`)],
      ...catisma(), ...kirilganlik(),
    ];
    $("bulgular").innerHTML = f.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }

  // Aynı yıl aynı ülkede Gayrinizami Harp Atlası'ndaki bir çatışma sürüyor muydu?
  function catisma() {
    if (!GN) return [];
    const l = O.filter((o) => o.o !== "K"), n = l.filter((o) => GN.some((c) => c.u.includes(o.u) && c.b <= o.y && (c.s || G.SON) >= o.y)).length;
    return [[L("Darbelerin çoğu iç çatışma yaşanmayan yıllarda oldu.", "Most coups came in years without an internal conflict."), L(
      `${l.length} darbe ve girişimin ${n} tanesi (${yuzde(100 * n / l.length)}), ülkede <a href="/gayrinizami/">Gayrinizami Harp Atlası</a>’ndaki bir çatışma sürerken oldu. O atlas seçilmiş çatışmalardan oluştuğu için gerçek pay daha yüksek olabilir.`,
      `${yuzde(100 * n / l.length)} of coups and attempts came while a conflict in the <a href="/gayrinizami/">Irregular Warfare Atlas</a> was under way in the country. That atlas is a selection, so the real share may be higher.`), n / l.length]].filter((x) => x[2] < .5);
  }

  function kirilganlik() {
    if (!K) return [];
    const olan = (n) => O.some((o) => o.u === n && o.o !== "K" && o.y > K.y0 && o.y <= K.y1);
    const grup = (a, b) => { const l = Object.keys(K.p).filter((n) => K.p[n][0] !== null && K.p[n][0] >= a && K.p[n][0] < b); return [l.filter(olan).length, l.length]; };
    const [y1, n1] = grup(90, 121), [y2, n2] = grup(0, 60);
    return [[L("Darbe riski kırılgan ülkelerde yoğunlaşıyor.", "Coups cluster in fragile countries."), L(
      `${K.y0}’da kırılganlık puanı 90 ve üzeri olan ${n1} ülkenin ${y1} tanesinde ${K.y1} sonuna kadar darbe ya da girişim oldu. Puanı 60’ın altındaki ${n2} ülkede bu sayı ${y2}. Puan siyasi istikrarsızlığı da ölçtüğü için bu bir neden-sonuç kanıtı değil.`,
      `Of the ${n1} countries scoring 90 or more on fragility in ${K.y0}, ${y1} saw a coup or attempt by the end of ${K.y1}. Among the ${n2} countries scoring below 60, the number is ${y2}. The score also measures political instability, so this does not prove cause and effect.`)]];
  }

  // ---------- 7. Dizin ----------
  function dizin() {
    const kucuk = (s) => s.toLocaleLowerCase(G.en ? "en" : "tr"), q = kucuk($("ara").value.trim()), s = $("fSonuc").value, t = $("fTur").value;
    const l = O.filter((o) => (!s || o.o === s) && (!t || o.t.includes(+t)) && (!q || kucuk([o.ad, D.ad(o.u), G.gun(o.g), (G.en ? o.ne : o.nt) || "", G.bolgeAd(o.b)].join(" ")).includes(q))).reverse();
    $("say").textContent = `${fmt(l.length)} ${L("olay", "events")}`;
    $("liste").innerHTML = `<table><thead><tr><th>${L("Tarih", "Date")}</th><th>${L("Ülke", "Country")}</th><th>${L("Sonuç", "Outcome")}</th><th>${L("Tür", "Type")}</th><th>${L("Yöneticinin akıbeti", "Leader’s fate")}</th></tr></thead><tbody>${l.map((o) =>
      `<tr><td class="no">${G.gun(o.g)}</td><td><a href="harita/#${o.u}">${esc(o.ad)}</a>${o.nt ? `<div class="not">${esc(G.en ? o.ne : o.nt)}</div>` : ""}</td><td class="no"><i style="background:var(${SONUC[o.o].c})"></i>${SONUC[o.o].ad}</td><td>${G.turler(o)}</td><td class="muted">${G.akibet(o) || "–"}</td></tr>`).join("")}</tbody></table>`;
  }
})();
