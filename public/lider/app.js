(() => {
  const G = window.LDR, { L, GIRIS, CIKIS, esc, fmt, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const DONEM = [[1875, 1899], [1900, 1919], [1920, 1929], [1930, 1939], [1940, 1949], [1950, 1959], [1960, 1969], [1970, 1979], [1980, 1989], [1990, 1999], [2000, 2009], [2010, 2015]];
  const GS = ["R", "I", "F"], CS = ["R", "D", "I", "F"];   // "Bilinmiyor" iki grafikte de dışarıda, sayısı çok az
  const YIL = 365.25 * 864e5, IZLEME = 20;
  const st = { bolge: "" };
  let D, O = [], DRB = null, kadin = [];

  Promise.all([
    fetch("data/lider.json").then((r) => r.json()),
    fetch("/darbe/data/darbe.json").then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]).then(([d, b]) => {
    D = G.hazirla(d); O = D.kayit; DRB = b && b.olay;
    const say = { hepsi: fmt(O.length), kisi: fmt(kisiSay(O)), ulke: Object.keys(D.ulke).length, duz: 8 };
    document.querySelectorAll("[data-say]").forEach((n) => (n.textContent = say[n.dataset.say]));
    for (let y = G.BAS; y <= G.SON; y++) { const t = Date.UTC(y, 6, 1); kadin.push({ y, l: O.filter((k) => k.f && k.A <= t && (k.B > t || k.c === "S" && k.B >= t)) }); }
    kur(); ciz();
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ciz);
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(ciz, 150); });
  });

  const kisiSay = (l) => new Set(l.map((k) => k.p)).size;
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const lej = (l) => l.map((s) => `<span><i style="background:var(${s.c})"></i>${s.ad}</span>`).join("");
  const secili = () => O.filter((k) => !st.bolge || k.r === st.bolge);
  const pay = (l, f) => (l.length ? 100 * l.filter(f).length / l.length : 0);
  function etkile(n, html) {
    const f = (ev) => G.ipucu(html, ev);
    n.addEventListener("pointermove", f); n.addEventListener("pointerdown", f);
    n.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") G.ipucu(null); });
  }

  function kur() {
    $("bolge").innerHTML = `<option value="">${L("Tümü", "All")}</option>` + G.BOLGELER.map((b) => `<option value="${b}">${G.bolgeAd(b)}</option>`).join("");
    $("bolge").onchange = (e) => { st.bolge = e.target.value; ciz(); };
    document.querySelectorAll("[data-tablo]").forEach((b) => {
      const t = $(b.dataset.tablo), yaz = () => (b.textContent = t.hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
      yaz(); b.onclick = () => { t.hidden = !t.hidden; yaz(); };
    });
    $("leg1").innerHTML = $("leg3").innerHTML = $("leg5").innerHTML = lej(GS.map((k) => GIRIS[k]));
    $("leg2").innerHTML = lej(CS.map((k) => CIKIS[k]));
    $("leg4").innerHTML = lej(KOKEN);
    $("ara").placeholder = L("Lider, ülke ya da yıl ara…", "Search leader, country or year…");
    $("ara").setAttribute("aria-label", L("Lider dizininde ara", "Search the leader index"));
    const sec = (id, ilk, T) => { $(id).setAttribute("aria-label", ilk); $(id).innerHTML = `<option value="">${ilk}</option>` + Object.keys(T).map((k) => `<option value="${k}">${T[k].ad}</option>`).join(""); $(id).onchange = dizin; };
    sec("fGiris", L("Bütün gelişler", "All entries"), GIRIS);
    sec("fCikis", L("Bütün gidişler", "All exits"), CIKIS);
    $("ara").oninput = dizin;
    bulgular(); dizin();
    // Dokunmatik ekranda açık kalan ipucunu başka yere dokununca kapat
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }

  function ciz() { kutular(); gelisler(); gidisler(); dayanma(); koken(); uzunlar(); kadinlar(); }

  function kutular() {
    const l = secili(), bitti = l.filter((k) => k.c !== "S").map((k) => k.yil).sort((a, b) => a - b);
    $("tiles").innerHTML = [
      [fmt(kisiSay(l)), L("lider", "leaders")],
      [yuzde(pay(l, (k) => k.g === "I" || k.g === "F")), L("kural dışı ya da yabancı müdahaleyle geldi", "came irregularly or through foreign intervention")],
      [yuzde(pay(l.filter((k) => k.c !== "S"), (k) => k.c === "I" || k.c === "F")), L("kural dışı ya da yabancı müdahaleyle gitti", "left irregularly or through foreign intervention")],
      [G.sure(bitti[bitti.length >> 1]), L("ortanca görev süresi, biten dönemler", "median length of finished terms")],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${a}</div></div>`).join("");
    $("ozet").textContent = `${fmt(l.length)} ${L("görev dönemi", "terms")}`;
  }

  // ---------- Yüzde 100'e tamamlanan yatay çubuklar ----------
  function cubuklar(kutu, tablo, tab, seri, baslik) {
    tab = tab.filter((r) => r.n);
    const box = $(kutu); box.innerHTML = "";
    const W = box.clientWidth || 800, dar = W < 640, labW = dar ? 0 : 150, bh = 26, gap = dar ? 26 : 10, H = 6 + tab.length * (bh + gap), iw = W - labW - 4;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": baslik }, box);
    tab.forEach((r, i) => {
      const y = 6 + i * (bh + gap) + (dar ? 18 : 0);
      const t = el("text", { x: dar ? 0 : labW - 12, y: dar ? y - 6 : y + bh / 2 + 4, "text-anchor": dar ? "start" : "end", "font-size": 13, fill: css("--ink") }, svg);
      t.textContent = r.ad;
      el("tspan", { fill: css("--ink-2"), "font-size": 12 }, t).textContent = `  n=${r.n}`;
      let x = labW;
      seri.forEach((s) => {
        const w = r.c[s.k] / r.n * iw; if (!w) return;
        const g = el("rect", { x, y, width: Math.max(w - 2, .5), height: bh, rx: 3, fill: css(s.c) }, svg), yz = yuzde(100 * r.c[s.k] / r.n);
        if (w > 38) el("text", { x: x + w / 2 - 1, y: y + bh / 2 + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "#0b0f12", "pointer-events": "none" }, svg).textContent = yz;
        etkile(g, `<b>${esc(r.ad)}</b><div class="row"><span><i style="background:var(${s.c})"></i>${s.ad}</span><span>${yz}</span></div><div class="muted">${r.c[s.k]} / ${r.n}</div>`);
        x += w;
      });
    });
    $(tablo).innerHTML = `<table><thead><tr><th>${L("Dönem", "Period")}</th><th class="num">n</th>${seri.map((s) => `<th class="num">${s.ad}</th>`).join("")}</tr></thead><tbody>${tab.map((r) => `<tr><td>${r.ad}</td><td class="num">${r.n}</td>${seri.map((s) => `<td class="num">${yuzde(100 * r.c[s.k] / r.n)} (${r.c[s.k]})</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  const donemSatir = (yilAl, alan, S) => DONEM.map(([a, b]) => {
    const l = secili().filter((k) => yilAl(k) >= a && yilAl(k) <= b && S.includes(k[alan]));
    return { ad: `${a}–${b}`, n: l.length, c: Object.fromEntries(S.map((s) => [s, l.filter((k) => k[alan] === s).length])) };
  });
  const gelisler = () => cubuklar("g1", "tab1", donemSatir((k) => k.y, "g", GS), GS.map((k) => ({ k, ...GIRIS[k] })), L("İktidara geliş biçimleri", "Ways of coming to power"));
  const gidisler = () => cubuklar("g2", "tab2", donemSatir((k) => k.z, "c", CS), CS.map((k) => ({ k, ...CIKIS[k] })), L("İktidardan gidiş biçimleri", "Ways of leaving power"));

  // ---------- Çizgi grafik: seri = [{ad, c, p: [[x, yüzde, açıklama]]}] ----------
  function cizgiler(kutu, seri, { xler, xAd, tepe, baslik, ipucu }) {
    const box = $(kutu); box.innerHTML = "";
    const W = box.clientWidth || 800, H = 300, M = { t: 12, r: 16, b: 30, l: 42 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const a = xler[0], b = xler[xler.length - 1], X = (v) => M.l + (v - a) / (b - a) * iw, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": baslik }, box);
    for (let v = 0; v <= tepe; v += tepe > 60 ? 25 : 10) {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = yuzde(v);
    }
    const ad = Math.ceil(xler.length / (W < 560 ? 5 : 13));
    xler.forEach((v, i) => { if (i % ad === 0) el("text", { x: X(v), y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = xAd(v); });
    seri.forEach((s) => {
      const p = s.p.filter((q) => q[1] !== null);
      el("polyline", { points: p.map((q) => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(" "), fill: "none", stroke: css(s.c), "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      if (xler.length < 16) p.forEach((q) => el("circle", { cx: X(q[0]), cy: Y(q[1]), r: 3.5, fill: css(s.c), stroke: css("--surface") }, svg));
    });
    const bw = iw / (xler.length - 1);
    xler.forEach((v) => etkile(el("rect", { x: X(v) - bw / 2, y: M.t, width: bw, height: ih, fill: "transparent" }, svg), ipucu(v)));
  }
  const seriTablo = (tablo, ilk, xler, xAd, seri) => ($(tablo).innerHTML = `<table><thead><tr><th>${ilk}</th>${seri.map((s) => `<th class="num">${s.ad}</th>`).join("")}</tr></thead><tbody>${xler.map((v, i) => `<tr><td>${xAd(v)}</td>${seri.map((s) => `<td class="num">${s.p[i][1] === null ? "–" : yuzde(s.p[i][1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
  const seriIpucu = (bas, i, seri) => `<b>${bas}</b>` + seri.map((s) => `<div class="row"><span><i style="background:var(${s.c})"></i>${s.ad}</span><span>${s.p[i][1] === null ? "–" : yuzde(s.p[i][1])}</span></div>`).join("");

  const izlenen = (l, g) => l.filter((k) => k.g === g && k.y <= G.SON - IZLEME);
  const kalan = (l, y) => pay(l, (k) => k.B - k.A > y * YIL);
  function dayanma() {
    const xler = [...Array(IZLEME + 1).keys()], l = secili(), xAd = (v) => (v ? `${v}. ${L("yıl", "yr").trim()}` : L("geliş", "start"));
    const seri = GS.map((g) => { const x = izlenen(l, g); return { ...GIRIS[g], ad: `${GIRIS[g].ad} (n=${x.length})`, p: xler.map((v) => [v, x.length > 4 ? (v ? kalan(x, v) : 100) : null]) }; });
    const ad = (v) => (G.en ? (v ? `After ${v} year${v > 1 ? "s" : ""}` : "On taking office") : (v ? `${v} yıl sonra` : "Göreve gelince"));
    $("leg3").innerHTML = lej(seri);
    cizgiler("g3", seri, { xler, xAd: (v) => v, tepe: 100, baslik: L("Geliş biçimine göre iktidarda kalma", "Staying in power by type of entry"), ipucu: (v) => seriIpucu(ad(v), v, seri) });
    seriTablo("tab3", L("Geçen yıl", "Years since start"), xler, (v) => v, seri);
  }

  const KOKEN = [
    { ad: L("Askerlik yapmış", "Military service"), c: "--s1", i: 0 }, { ad: L("Muharebe deneyimi", "Combat experience"), c: "--s4", i: 1 }, { ad: L("Silahlı hareket geçmişi", "Armed-movement past"), c: "--s2", i: 2 },
  ];
  const kokenPay = (l, i) => { const x = l.filter((k) => k.m && k.m[i] !== "-"); return x.length > 9 ? pay(x, (k) => k.m[i] === "1") : null; };
  function koken() {
    const xler = [...Array(12).keys()].map((i) => 1880 + i * 10), l = secili(), xAd = (v) => (G.en ? `${v}s` : `${v}’${v % 100 === 0 ? "ler" : { 10: "lar", 20: "ler", 30: "lar", 40: "lar", 50: "ler", 60: "lar", 70: "ler", 80: "ler", 90: "lar" }[v % 100]}`);
    const seri = KOKEN.map((s) => ({ ...s, p: xler.map((v) => [v, kokenPay(l.filter((k) => k.y >= v && k.y < v + 10), s.i)]) }));
    const tepe = Math.min(100, Math.ceil((Math.max(...seri.flatMap((s) => s.p.map((q) => q[1] || 0))) + 1) / 10) * 10);
    cizgiler("g4", seri, { xler, xAd: (v) => v, tepe: tepe > 60 ? 100 : tepe, baslik: L("Liderlerin asker ve silahlı hareket geçmişi", "Leaders’ military and armed-movement background"), ipucu: (v) => seriIpucu(xAd(v), xler.indexOf(v), seri) });
    seriTablo("tab4", L("On yıl", "Decade"), xler, xAd, seri);
  }

  // ---------- En uzun iktidarlar ----------
  function toplam(l) {
    const m = new Map();
    l.forEach((k) => { const o = m.get(k.p) || { k, yil: 0, n: 0, son: k }; o.yil += k.yil; o.n++; o.son = k; m.set(k.p, o); });
    return [...m.values()].sort((a, b) => b.yil - a.yil);
  }
  const aralik = (o) => `${o.k.y}–${o.son.c === "S" ? "" : o.son.z}`;
  function uzunlar() {
    const l = toplam(secili()).slice(0, 20), box = $("g5"); box.innerHTML = "";
    const W = box.clientWidth || 800, dar = W < 640, labW = dar ? 0 : 300, bh = 20, gap = dar ? 24 : 8, H = 6 + l.length * (bh + gap), iw = W - labW - 44;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": L("En uzun süre iktidarda kalan liderler", "Leaders longest in power") }, box);
    l.forEach((o, i) => {
      const y = 6 + i * (bh + gap) + (dar ? 16 : 0), w = o.yil / l[0].yil * iw;
      const bag = el("a", { href: "#" + o.k.u }, svg);
      const t = el("text", { x: dar ? 0 : labW - 12, y: dar ? y - 5 : y + 15, "text-anchor": dar ? "start" : "end", "font-size": 13, fill: css("--ink") }, bag); t.textContent = o.k.ad;
      el("tspan", { fill: css("--ink-2"), "font-size": 12 }, t).textContent = ` · ${o.k.ua}`;
      etkile(el("rect", { x: labW, y, width: w, height: bh, rx: 3, fill: css(GIRIS[o.k.g].c) }, svg), `<b>${esc(o.k.ad)}</b><div class="muted">${esc(o.k.ua)} · ${aralik(o)}</div><div>${G.sure(o.yil)}${o.n > 1 ? ` · ${o.n} ${L("dönem", "terms")}` : ""}</div>`);
      el("text", { x: labW + w + 6, y: y + 15, "font-size": 12, fill: css("--ink-2") }, svg).textContent = fmt(o.yil, 0);
    });
    $("tab5").innerHTML = `<table><thead><tr><th>${L("Lider", "Leader")}</th><th>${L("Ülke", "Country")}</th><th>${L("Yıllar", "Years")}</th><th class="num">${L("Toplam yıl", "Total years")}</th></tr></thead><tbody>${l.map((o) => `<tr><td>${esc(o.k.ad)}</td><td>${esc(o.k.ua)}</td><td>${aralik(o)}</td><td class="num">${fmt(o.yil, 1)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---------- Kadın liderler ----------
  function kadinlar() {
    const satir = kadin.filter((s) => s.y >= 1950).map((s) => ({ y: s.y, l: s.l.filter((k) => !st.bolge || k.r === st.bolge) })), box = $("g6"); box.innerHTML = "";
    const W = box.clientWidth || 800, H = 240, M = { t: 12, r: 8, b: 28, l: 34 }, iw = W - M.l - M.r, ih = H - M.t - M.b, bw = iw / satir.length;
    const adim = 5, tepe = Math.max(5, Math.ceil(Math.max(...satir.map((s) => s.l.length)) / adim) * adim), Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": L("Yıllara göre görevdeki kadın lider sayısı", "Women leaders in office by year") }, box);
    for (let v = 0; v <= tepe; v += adim) {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = v;
    }
    satir.forEach((s, i) => {
      const x = M.l + i * bw, n = s.l.length;
      if (s.y % (W < 560 ? 20 : 10) === 0) el("text", { x: x + bw / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = s.y;
      if (n) el("rect", { x: x + bw * .1, width: bw * .8, y: Y(n), height: Y(0) - Y(n), fill: css("--s5") }, svg);
      etkile(el("rect", { x, y: M.t, width: bw, height: ih, fill: "transparent" }, svg), `<b>${s.y}</b> <span class="muted">· ${n}</span>${s.l.map((k) => `<div>${esc(k.ad)} <span class="muted">· ${esc(k.ua)}</span></div>`).join("")}`);
    });
    const l = O.filter((k) => k.f && (!st.bolge || k.r === st.bolge));
    $("tab6").innerHTML = `<table><thead><tr><th>${L("Lider", "Leader")}</th><th>${L("Ülke", "Country")}</th><th>${L("Görev dönemi", "Term")}</th></tr></thead><tbody>${l.map((k) => `<tr><td>${esc(k.ad)}</td><td>${esc(k.ua)}</td><td>${G.tarih(k)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---------- Bulgular (bütün veri üzerinden hesaplanır) ----------
  function bulgular() {
    const y = yuzde, kd = (k) => k.g === "I" || k.g === "F", ara = (a, b) => O.filter((k) => k.y >= a && k.y <= b);
    const alt = pay(ara(1960, 1979), kd), yeni = pay(ara(2000, 2015), kd);
    const biten = O.filter((k) => k.c !== "S" && k.c !== "U"), gid = (g) => pay(biten.filter((k) => k.g === g), (k) => k.c === "I" || k.c === "F");
    const R = izlenen(O, "R"), I = izlenen(O, "I");
    const as = (a, b) => kokenPay(ara(a, b), 0);
    const kad = O.filter((k) => k.f), k15 = kadin[kadin.length - 1].l.length, k85 = kadin.find((s) => s.y === 1985).l.length;
    const top = toplam(O), otuz = top.filter((o) => o.yil >= 30);
    const tr = O.filter((k) => k.u === "792"), cum = tr.filter((k) => k.a >= "1923-10-29" || k.b > "1923-10-29"), trd = new Map();
    cum.forEach((k) => trd.set(k.p, (trd.get(k.p) || 0) + 1));
    const cok = [...trd].sort((a, b) => b[1] - a[1])[0], cokAd = cum.find((k) => k.p === cok[0]).ad;
    const trK = cum.filter((k) => k.c === "I");
    const f = [
      [L("Kural dışı gelişler Soğuk Savaş’tan sonra azaldı.", "Irregular entries fell after the Cold War."), L(
        `1960–1979’da göreve gelenlerin ${y(alt)} kadarı kural dışı yolla ya da yabancı müdahaleyle geldi. 2000–2015’te bu pay ${y(yeni)}.`,
        `${y(alt)} of those who took office in 1960–1979 came irregularly or through foreign intervention. In 2000–2015 the share was ${y(yeni)}.`)],
      [L("Kural dışı gelenler daha sık kural dışı gidiyor.", "Irregular entrants are more likely to leave irregularly."), L(
        `Kural dışı gelenlerin ${y(gid("I"))} kadarı yine kural dışı yolla ya da yabancı müdahaleyle gitti. Kurallı gelenlerde bu oran ${y(gid("R"))}.`,
        `${y(gid("I"))} of leaders who came irregularly also left irregularly or through foreign intervention. Among regular entrants the share is ${y(gid("R"))}.`)],
      [L("Kural dışı gelenlerin ilk yılı daha riskli, on yıl sonra kalanı daha çok.", "Irregular entrants face a riskier first year, but more of them last a decade."), L(
        `Göreve geldikten on yıl sonra kural dışı gelenlerin ${y(kalan(I, 10))}, kurallı gelenlerin ${y(kalan(R, 10))} kadarı hâlâ iktidardaydı. İlk yılın sonunda oranlar ${y(kalan(I, 1))} ve ${y(kalan(R, 1))}.`,
        `Ten years after taking office, ${y(kalan(I, 10))} of irregular and ${y(kalan(R, 10))} of regular entrants were still in power. At the end of the first year the shares were ${y(kalan(I, 1))} and ${y(kalan(R, 1))}.`)],
      [L("Asker kökenli liderlerin payı düştü.", "Fewer leaders have a military past."), L(
        `Askerlik yapmış liderlerin payı 1940’larda göreve gelenlerde ${y(as(1940, 1949))}, 1970’lerde ${y(as(1970, 1979))}, 1990’larda ${y(as(1990, 1999))}.`,
        `The share of leaders with military service was ${y(as(1940, 1949))} among those who took office in the 1940s, ${y(as(1970, 1979))} in the 1970s and ${y(as(1990, 1999))} in the 1990s.`)],
      [L("Kadın liderler hâlâ istisna.", "Women leaders remain the exception."), L(
        `140 yılda kadınların görev dönemi ${kad.length}, yani bütün dönemlerin ${G.en ? "" : "%"}${fmt(100 * kad.length / O.length, 1)} kadarı. Aynı anda görevde olan kadın lider sayısı 1985 ortasında ${k85}, 2015 ortasında ${k15}.`,
        `In 140 years women held ${kad.length} terms, ${fmt(100 * kad.length / O.length, 1)}% of the total. The number in office at the same time was ${k85} in mid-1985 and ${k15} in mid-2015.`)],
      [L(`${otuz.length} lider 30 yıldan uzun iktidarda kaldı.`, `${otuz.length} leaders were in power for 30 years or more.`), L(
        `İlk üç sıra: ${top.slice(0, 3).map((o) => `${o.k.ad} (${o.k.ua}, ${fmt(o.yil)} yıl)`).join("; ")}.`,
        `The top three are ${top.slice(0, 3).map((o) => `${o.k.ad} (${o.k.ua}, ${fmt(o.yil)} years)`).join("; ")}.`)],
      [L("Cumhuriyet Türkiye’sinde en çok göreve gelen Demirel.", "In republican Türkiye, Demirel took office most often."), L(
        `1923–2015 arasında ${cum.length} görev dönemi ve ${trd.size} farklı lider var; ${cokAd} ${cok[1]} kez göreve geldi. Kaynak ${trK.length} dönemin kural dışı bittiğini söylüyor: ${trK.map((k) => `${k.ad} (${k.z})`).join(", ")}.`,
        `There are ${cum.length} terms and ${trd.size} different leaders in 1923–2015; ${cokAd} took office ${cok[1]} times. The source says ${trK.length} terms ended irregularly: ${trK.map((k) => `${k.ad} (${k.z})`).join(", ")}.`)],
      ...darbeler(),
    ];
    $("bulgular").innerHTML = f.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }

  // Kural dışı gidişlerin kaçında Darbeler Atlası aynı ülkede, 31 gün içinde gerçekleşmiş bir darbe gösteriyor?
  function darbeler() {
    if (!DRB) return [];
    const g = DRB.filter((o) => o.o === "G"), l = O.filter((k) => k.c === "I" && k.b >= "1946-01-01");
    const n = l.filter((k) => g.some((o) => o.u === k.u && Math.abs(Date.parse(o.g) - k.B) <= 31 * 864e5)).length;
    return [[L("İki atlas büyük ölçüde aynı olayları görüyor.", "The two atlases largely see the same events."), L(
      `1946–2015 arasında kural dışı biten ${l.length} görev döneminin ${n} tanesi (${yuzde(100 * n / l.length)}), <a href="/darbe/">Darbeler Atlası</a>’ndaki gerçekleşmiş bir darbenin en çok 31 gün yakınında. Kalanlar suikastları, tarihi farklı verilen olayları ve iki kaynağın ayrı değerlendirdiği durumları içerir.`,
      `Of the ${l.length} terms that ended irregularly in 1946–2015, ${n} (${yuzde(100 * n / l.length)}) fall within 31 days of a realised coup in the <a href="/darbe/">Coups Atlas</a>. The rest include assassinations, events dated differently and cases the two sources judge differently.`), n / l.length]].filter((x) => x[2] > .6);
  }

  // ---------- Dizin ----------
  const EN_COK = 300;   // tablo telefonda ağırlaşmasın
  function dizin() {
    const kucuk = (s) => s.toLocaleLowerCase(G.en ? "en" : "tr"), q = kucuk($("ara").value.trim()), g = $("fGiris").value, c = $("fCikis").value;
    const l = O.filter((k) => (!g || k.g === g) && (!c || k.c === c) && (!q || kucuk([k.ad, k.ua, D.ad(k.u), k.y, k.z].join(" ")).includes(q))).reverse();
    $("say").textContent = `${fmt(l.length)} ${L("görev dönemi", "terms")}${l.length > EN_COK ? L(`, en yeni ${EN_COK} tanesi gösteriliyor`, `, showing the latest ${EN_COK}`) : ""}`;
    $("liste").innerHTML = `<table><thead><tr><th>${L("Lider", "Leader")}</th><th>${L("Ülke", "Country")}</th><th>${L("Görev dönemi", "Term")}</th><th>${L("Geliş", "Entry")}</th><th>${L("Gidiş", "Exit")}</th></tr></thead><tbody>${l.slice(0, EN_COK).map((k) =>
      `<tr><td>${esc(k.ad)}${k.nt ? `<div class="not">${esc(G.en ? k.ne : k.nt)}</div>` : ""}</td><td><a href="#${k.u}">${esc(k.ua)}</a></td><td class="no">${G.tarih(k)}</td><td class="no"><i style="background:var(${GIRIS[k.g].c})"></i>${GIRIS[k.g].ad}</td><td>${k.c === "S" ? "–" : `<i style="background:var(${CIKIS[k.c].c})"></i>${G.gidis(k)}`}</td></tr>`).join("")}</tbody></table>`;
  }
})();
