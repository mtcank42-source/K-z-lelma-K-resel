(() => {
  const G = window.GUCA, { L, GUC, esc, fmt, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg", $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const renk = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const OLCU = {
    g: { ad: L("Üretim, SGP", "Output, PPP"), a: 1870, b: 2022, not: L("Dünya üretimindeki pay, fiyat farkları düzeltilmiş (Maddison)", "Share of world output, adjusted for prices (Maddison)") },
    c: { ad: L("Üretim, cari dolar", "Output, current dollars"), a: 1960, b: 2025, not: L("Dünya üretimindeki pay, piyasa kuruyla (Dünya Bankası). Rusya verisi 1988’de başlıyor.", "Share of world output at market exchange rates (World Bank). Data for Russia starts in 1988.") },
    n: { ad: L("Nüfus", "Population"), a: 1950, b: 2100, kes: 2023, not: L("Dünya nüfusundaki pay; kesikli bölüm BM’nin orta senaryosu. Rusya bugünkü sınırlarıyla.", "Share of world population; the dashed part is the UN’s medium projection. Russia in today’s borders.") },
  };
  const st = { olcu: "g", ulke: new Set(["USA", "CHN", "IND", "SUN", "JPN", "GBR"]) };
  let D;

  fetch("data/guc.json").then((r) => r.json()).then((d) => {
    D = G.hazirla(d); kur(); ciz();
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ciz);
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(ciz, 150); });
  });

  function kur() {
    $("olcu").setAttribute("aria-label", L("Ölçü", "Measure"));
    $("olcu").innerHTML = Object.keys(OLCU).map((k) => `<button type="button" data-o="${k}" aria-pressed="${k === st.olcu}">${OLCU[k].ad}</button>`).join("");
    $("olcu").onclick = (e) => {
      const b = e.target.closest("[data-o]"); if (!b) return;
      st.olcu = b.dataset.o; $("olcu").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); paylar();
    };
    $("ulkeSec").setAttribute("aria-label", L("Ülkeler", "Countries"));
    $("ulkeSec").innerHTML = Object.keys(GUC).map((k) => `<button type="button" data-u="${k}" style="--r:var(${GUC[k].c})" aria-pressed="${st.ulke.has(k)}"><i></i>${GUC[k].ad}</button>`).join("");
    $("ulkeSec").onclick = (e) => {
      const b = e.target.closest("[data-u]"); if (!b) return;
      const k = b.dataset.u;
      if (st.ulke.has(k)) { if (st.ulke.size > 1) st.ulke.delete(k); } else st.ulke.add(k);
      b.setAttribute("aria-pressed", st.ulke.has(k)); paylar();
    };
    document.querySelectorAll("[data-tablo]").forEach((b) => {
      const t = $(b.dataset.tablo), yaz = () => (b.textContent = t.hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
      yaz(); b.onclick = () => { t.hidden = !t.hidden; yaz(); };
    });
    kutular(); gecisler(); karne(); bulgular(); turkiyeKutu();
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }
  function ciz() { paylar(); aciklama(); turkiye(); }

  // ---------- Çizgi grafik. seri: [{ad, c, p: [[yıl, değer]…]}]; kes: bu yıldan sonrası kesikli ----------
  function cizgi(kutu, seri, o) {
    const box = $(kutu); box.innerHTML = "";
    const W = box.clientWidth || 800, H = o.H || 340, dar = W < 560, etiket = seri.length > 1 || o.etiket;
    const M = { t: 14, r: etiket ? (dar ? 88 : 128) : 16, b: 28, l: 46 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const enCok = Math.max(...seri.flatMap((s) => s.p.map((q) => q[1])));
    const ham = enCok / 4, us = 10 ** Math.floor(Math.log10(ham)), adim = [1, 2, 2.5, 5, 10].map((k) => k * us).find((k) => k >= ham), tepe = Math.ceil(enCok / adim) * adim;
    const X = (y) => M.l + (y - o.a) / (o.b - o.a) * iw, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, style: "display:block;touch-action:pan-y", "aria-label": o.aria }, box);
    for (let i = 0; i * adim <= tepe + 1e-9; i++) {
      const v = i * adim;
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? renk("--grid") : renk("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: renk("--ink-2") }, svg).textContent = o.eksen(v, adim);
    }
    const ara = (o.b - o.a) / Math.max(2, Math.floor(iw / 70)), ya = [5, 10, 20, 25, 50].find((k) => k >= ara) || 50;
    for (let y = Math.ceil(o.a / ya) * ya; y <= o.b; y += ya) el("text", { x: X(y), y: H - 8, "text-anchor": "middle", "font-size": 12, fill: renk("--ink-2") }, svg).textContent = y;
    if (o.kes) {
      el("line", { x1: X(o.kes), x2: X(o.kes), y1: M.t, y2: M.t + ih, stroke: renk("--axis"), "stroke-dasharray": "2 3" }, svg);
      el("text", { x: X(o.kes) + 5, y: M.t + 8, "font-size": 11, fill: renk("--ink-2") }, svg).textContent = L("projeksiyon", "projection");
    }
    const yol = (p) => p.map((q, i) => (i ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join("");
    seri.forEach((s) => {
      const ort = { fill: "none", stroke: renk(s.c), "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" };
      const once = o.kes ? s.p.filter((q) => q[0] <= o.kes) : s.p, sonra = o.kes ? s.p.filter((q) => q[0] >= o.kes) : [];
      if (once.length) el("path", { d: yol(once), ...ort }, svg);
      if (sonra.length) el("path", { d: yol(sonra), ...ort, "stroke-dasharray": "5 4" }, svg);
      s.p.filter((q) => q[0] < 1950).forEach((q) => el("circle", { cx: X(q[0]), cy: Y(q[1]), r: 4, fill: renk(s.c), stroke: renk("--surface"), "stroke-width": 2 }, svg));
    });
    if (etiket) {   // çizgi sonu etiketleri; çakışanlar aşağı ya da yukarı kaydırılır
      const e = seri.map((s) => ({ s, q: s.p[s.p.length - 1] })).map((x) => ({ ...x, y: Y(x.q[1]) })).sort((a, b) => a.y - b.y);
      const ARA = 15;
      for (let i = 1; i < e.length; i++) e[i].y = Math.max(e[i].y, e[i - 1].y + ARA);
      const tas = e.length ? e[e.length - 1].y - (M.t + ih) : 0;
      if (tas > 0) { e[e.length - 1].y -= tas; for (let i = e.length - 2; i >= 0; i--) e[i].y = Math.min(e[i].y, e[i + 1].y - ARA); }
      e.forEach((x) => {
        const x0 = X(x.q[0]);
        el("path", { d: `M${x0 + 3} ${Y(x.q[1])}L${M.l + iw + 10} ${x.y}`, stroke: renk(x.s.c), "stroke-width": 1, opacity: .6, fill: "none" }, svg);
        el("circle", { cx: x0, cy: Y(x.q[1]), r: 4, fill: renk(x.s.c), stroke: renk("--surface"), "stroke-width": 2 }, svg);
        el("text", { x: M.l + iw + 13, y: x.y + 4, "font-size": dar ? 11 : 12.5, fill: renk("--ink") }, svg).textContent = x.s.kisa && dar ? x.s.kisa : x.s.ad;
      });
    }
    const im = el("line", { y1: M.t, y2: M.t + ih, stroke: renk("--ink-2"), "stroke-width": 1, visibility: "hidden" }, svg);
    const yillar = [...new Set(seri.flatMap((s) => s.p.map((q) => q[0])))].sort((a, b) => a - b), harita = seri.map((s) => new Map(s.p));
    const h = el("rect", { x: M.l - 6, y: M.t, width: iw + 12, height: ih, fill: "transparent" }, svg);
    const goster = (ev) => {
      const t = o.a + (ev.clientX - svg.getBoundingClientRect().left - M.l) / iw * (o.b - o.a);
      const y = yillar.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));
      im.setAttribute("x1", X(y)); im.setAttribute("x2", X(y)); im.setAttribute("visibility", "visible");
      const l = seri.map((s, i) => [s, harita[i].get(y)]).filter((x) => x[1] !== undefined).sort((a, b) => b[1] - a[1]);
      G.ipucu(`<b>${y}</b>${o.kes && y > o.kes ? ` <span class="muted">· ${L("projeksiyon", "projection")}</span>` : ""}` + l.map(([s, v]) => `<div class="row"><span><i style="background:var(${s.c})"></i>${s.ad}</span><span>${o.deger(v)}</span></div>`).join(""), ev);
    };
    h.addEventListener("pointermove", goster); h.addEventListener("pointerdown", goster);
    h.addEventListener("pointerleave", (e) => { im.setAttribute("visibility", "hidden"); if (e.pointerType !== "touch") G.ipucu(null); });
  }

  // ---------- 1. Paylar ----------
  function seriAl(k, olcu) {
    if (olcu === "g") return k === "SUN" ? D.guc.SUN.concat(D.guc.RUS) : D.guc[k];
    const p = [], { a, b } = OLCU[olcu];
    for (let y = a; y <= b; y++) { const v = D.deger(GUC[k].no, olcu, y); if (v !== null) p.push([y, v]); }
    return p;
  }
  function paylar() {
    const o = OLCU[st.olcu], sec = Object.keys(GUC).filter((k) => st.ulke.has(k));
    const seri = sec.map((k) => ({ k, ad: k === "SUN" && st.olcu !== "g" ? L("Rusya", "Russia") : GUC[k].ad, kisa: { SUN: L("Rusya", "Russia"), GBR: L("İngiltere", "UK"), USA: L("ABD", "US") }[k], c: GUC[k].c, p: seriAl(k, st.olcu) }));
    $("olcuNot").textContent = o.not;
    cizgi("g1", seri, { a: o.a, b: o.b, kes: o.kes, H: 380, eksen: (v) => yuzde(v, 0), deger: (v) => yuzde(v), etiket: true, aria: o.not });
    const yl = [...(st.olcu === "g" ? [1870, 1900, 1920, 1940] : [])];
    for (let y = Math.max(1950, o.a); y < o.b; y += 10) yl.push(y);
    yl.push(o.b);
    const m = seri.map((s) => new Map(s.p));
    $("tab1").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th>${seri.map((s) => `<th class="num">${s.ad}</th>`).join("")}</tr></thead><tbody>${yl.map((y) => `<tr><td>${y}</td>${m.map((x) => `<td class="num">${x.has(y) ? yuzde(x.get(y)) : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  const son = (k) => D.guc[k][D.guc[k].length - 1][1];
  const cari = (k, y) => D.deger(GUC[k].no, "c", y), sgp = (k, y) => D.deger(GUC[k].no, "g", y), nuf = (k, y) => D.deger(GUC[k].no, "n", y);
  function kutular() {
    $("tiles").innerHTML = [
      [yuzde(son("CHN")), L("Çin’in 2022’de dünya üretimindeki payı, SGP ile", "China’s share of world output in 2022, PPP")],
      [yuzde(son("USA")), L("ABD’nin aynı ölçüyle payı", "the United States’ share on the same measure")],
      [yuzde(cari("USA", 2025)), L("ABD’nin 2025’te cari dolarla payı", "the United States’ share in 2025 in current dollars")],
      [yuzde(cari("CHN", 2025)), L("Çin’in 2025’te cari dolarla payı", "China’s share in 2025 in current dollars")],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${a}</div></div>`).join("");
  }

  // ---------- 2. Geçişler ----------
  function gecisler() {
    const ad = (k) => (k === "SUN" ? L("SSCB", "USSR") : GUC[k] ? GUC[k].ad : k === "FRA" ? L("Fransa", "France") : k);
    $("gecis").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th><th>${L("Geçen → geçilen", "Overtaking → overtaken")}</th><th>${L("On yıl içinde aralarında savaş", "War between them within ten years")}</th><th>${L("Not", "Note")}</th></tr></thead><tbody>${D.gecis.map((g) =>
      `<tr><td class="yil"><b>${g.ilk}</b>${g.kal !== g.ilk ? `<div class="muted small">${L("kalıcı", "for good")}: ${g.kal}</div>` : ""}</td><td>${ad(g.a)} → ${ad(g.b)}</td><td>${g.s ? `<b>${L("Evet", "Yes")}</b>` : g.ilk + 10 > 2026 ? L("Şimdiye dek hayır", "Not so far") : L("Hayır", "No")}</td><td class="muted">${esc(G.en ? g.ne : g.nt)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---------- 3. Karne ----------
  const SONUC = { T: ["●", L("Tuttu", "Held up")], K: ["◐", L("Kısmen", "Partly")], H: ["○", L("Henüz değil", "Not yet")], Y: ["✕", L("Tutmadı", "Missed")] };
  function karne() {
    const y = yuzde, a = D.acik, O = "Organski, 1961", K = "Kennedy, 1988";
    const buyukAvr = ["276", "250", "826", "380"], cin2020 = D.ulke["156"].c[2020 - 1960], avr2020 = Math.max(...buyukAvr.map((n) => D.ulke[n].c[2020 - 1960]));
    const l = [
      [O, 31, "T", L("On büyük güç hangileri?", "Who are the ten leading powers?"),
        L("Yazarlar dönemin on büyük gücünü milli gelire bakarak tahmin etti. Onu da 1960 verisinde ilk onda; yalnızca sıraları biraz farklı.", "The authors estimated the ten leading powers of their day from national income. All ten are in the 1960 top ten; only the order differs a little.")],
      [O, 40, "K", L("Güç sonunda Çin’e kayar", "Power ends up in China"),
        L(`SGP ile Çin ABD’yi 2014’te geçti (2022: ${y(son("CHN"))}, ABD ${y(son("USA"))}). Cari dolarla ABD hâlâ önde (2025: ${y(cari("USA", 2025))}, Çin ${y(cari("CHN", 2025))}).`, `On PPP, China passed the US in 2014 (2022: ${y(son("CHN"))} against ${y(son("USA"))}). In current dollars the US still leads (2025: ${y(cari("USA", 2025))} against ${y(cari("CHN", 2025))}).`)],
      [O, 36, "H", L("Hindistan bir gün ikinci olur", "India will one day be second"),
        L(`Nüfusta birinci, SGP ile üretimde üçüncü (2022: ${y(son("IND"))}). Cari dolarla 2025’te ${D.sira("356", "c", 2025)}. sırada.`, `First in population and third in output on PPP (2022: ${y(son("IND"))}). In current dollars it ranked number ${D.sira("356", "c", 2025)} in 2025.`)],
      [O, 33, "H", L("Herkes sanayileşince gücü nüfus belirler", "Once all industrialise, population decides power"),
        L(`Şimdilik görünmüyor. Nüfusun üretim farkını açıklama payı 1950’de ${y(a.hepsi[0], 0)} iken 2022’de ${y(a.hepsi[72], 0)}. Büyük ülkelerde ise 2000’den sonra yeniden artıyor.`, `Not visible so far. Population explained ${y(a.hepsi[0], 0)} of the difference in output in 1950 and ${y(a.hepsi[72], 0)} in 2022. Among large countries, though, it has been rising again since 2000.`)],
      [O, 32, "K", L("Avrupa’nın birleşmesi zayıf ihtimal", "A united Europe is unlikely"),
        L("Avrupa Birliği ortak pazar ve ortak para kurdu, ama tek bir devlete ya da tek bir orduya dönüşmedi.", "The European Union built a common market and a common currency, but it has not become a single state or a single army.")],
      [O, 18, "K", L("Nükleer silahı yalnızca büyükler edinir", "Only large nations will go nuclear"),
        L("Çin ve Hindistan’ı doğru bildiler. Almanya ve Japonya nükleer silah edinmedi, buna karşılık İsrail, Pakistan ve Kuzey Kore edindi.", "They were right about China and India. Germany and Japan did not build nuclear weapons, while Israel, Pakistan and North Korea did.")],
      [K, 533, "K", L("ABD’nin payı “doğal” düzeyine, %16–18’e iner", "The US share falls to its “natural” 16–18%"),
        L(`SGP ile ${y(sgp("USA", 1980))} (1980) olan pay ${y(sgp("USA", 2022))} oldu, yani o düzeyin de altına indi. Cari dolarla ise ${y(cari("USA", 1980))} iken ${y(cari("USA", 2025))}: düşmedi.`, `On PPP the share went from ${y(sgp("USA", 1980))} (1980) to ${y(sgp("USA", 2022))}, below even that level. In current dollars it was ${y(cari("USA", 1980))} and is now ${y(cari("USA", 2025))}: no fall.`)],
      [K, 440, "Y", L("Japonya’nın duraklaması beklenmez", "Japan is not expected to stagnate"),
        L(`Japonya 1990’larda durakladı. Cari dolarla payı ${y(cari("JPN", 1987))} (1987) iken ${y(cari("JPN", 2025))} oldu (2025).`, `Japan stagnated in the 1990s. Its share in current dollars went from ${y(cari("JPN", 1987))} (1987) to ${y(cari("JPN", 2025))} (2025).`)],
      [K, 455, "T", L("Çin 2020’de her Avrupa ülkesini çok aşar", "By 2020 China far exceeds any European country"),
        L(`Kennedy bunu The Economist’ten aktarıyor. 2020’de Çin’in ekonomisi, cari dolarla, en büyük Avrupa ekonomisinin ${fmt(cin2020 / avr2020, 1)} katıydı.`, `Kennedy cites this from The Economist. In 2020 China’s economy was ${fmt(cin2020 / avr2020, 1)} times the largest European one in current dollars.`)],
      [K, 538, "K", L("SSCB yakın gelecekte beş büyükten biri kalır", "The USSR stays among the big five for now"),
        L("Kennedy Sovyet ekonomisinin sıkıntısını ve göreli gerilemesini gördü. Ama devlet, kitaptan üç yıl sonra, 1991’de dağıldı.", "Kennedy saw the strain on the Soviet economy and its relative decline. But the state broke up in 1991, three years after this edition.")],
    ];
    $("karne").innerHTML = l.map(([kim, s, d, b, t]) => `<div class="card"><div class="ust"><span>${kim}, ${L("s.", "p.")} ${s}</span><span class="sonuc"><span aria-hidden="true">${SONUC[d][0]}</span> ${SONUC[d][1]}</span></div><h3>${b}</h3><p>${t}</p></div>`).join("");
  }

  // ---------- 4. Nüfusun açıkladığı pay ----------
  function aciklama() {
    const a = D.acik, yl = a.hepsi.map((_, i) => 1950 + i);
    const seri = [
      { ad: L(`${a.n[0]} ülke`, `${a.n[0]} countries`), c: "--s1", p: yl.map((y, i) => [y, a.hepsi[i]]) },
      { ad: L(`${a.n[1]} büyük ülke`, `${a.n[1]} large countries`), c: "--s2", p: yl.map((y, i) => [y, a.buyuk[i]]) },
    ];
    $("leg2").innerHTML = `<span><i style="background:var(--s1)"></i>${L(`Her yıl verisi olan ${a.n[0]} ülke`, `${a.n[0]} countries with data for every year`)}</span><span><i style="background:var(--s2)"></i>${L(`1950’de nüfusu 10 milyonu aşan ${a.n[1]} ülke`, `${a.n[1]} countries with over 10 million people in 1950`)}</span>`;
    cizgi("g2", seri, { a: 1950, b: 2022, H: 280, eksen: (v) => yuzde(v, 0), deger: (v) => yuzde(v, 0), aria: L("Nüfusun üretim farkını açıklama payı, 1950–2022", "Share of the difference in output explained by population, 1950–2022") });
    $("tab2").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th>${seri.map((s) => `<th class="num">${s.ad}</th>`).join("")}</tr></thead><tbody>${yl.filter((y) => y % 10 === 0 || y === 2022).map((y) => `<tr><td>${y}</td>${seri.map((s) => `<td class="num">${yuzde(s.p[y - 1950][1], 0)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 5. Türkiye ----------
  const zirve = (n) => D.ulke[n].n.reduce((z, v, i, l) => (v > l[z] ? i : z), 0) + 1950;
  function turkiyeKutu() {
    const u = D.ulke["792"], z = zirve("792"), s = D.trSira;
    $("trKutu").innerHTML = [
      [s[2022] + ".", L(`2022’de üretimde dünya sırası, SGP ile. 1950’de ${s[1950]}., 1980’de ${s[1980]}. sıradaydı`, `world rank by output in 2022, PPP. It was ${s[1950]}th in 1950 and ${s[1980]}th in 1980`)],
      [D.sira("792", "c", 2025) + ".", L("2025’te cari dolarla dünya sırası", "world rank in current dollars in 2025")],
      [String(z), L(`nüfusun zirve yılı: ${G.kisi(u.n[z - 1950])}. 2100’de ${G.kisi(u.n[150])}`, `population peaks at ${G.kisi(u.n[z - 1950])}. In 2100: ${G.kisi(u.n[150])}`)],
      [`${fmt(u.y[1])} → ${fmt(u.y[3])}`, L("ortanca yaş, 2025’ten 2100’e", "median age, from 2025 to 2100")],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${G.en ? v.replace(/^(\d+)\.$/, (_, n) => n + "th") : v}</div><div class="l">${a}</div></div>`).join("");
    $("trB1").textContent = L("Dünya üretimindeki payı", "Share of world output");
    $("trB2").textContent = L("Nüfusu, milyon", "Population, millions");
  }
  function turkiye() {
    const p = (f, a, b) => { const l = []; for (let y = a; y <= b; y++) l.push([y, f(y)]); return l; };
    const s = { ad: "Türkiye", c: "--s6" };
    cizgi("g3", [{ ...s, p: p((y) => sgp("TUR", y), 1950, 2022) }], { a: 1950, b: 2022, H: 240, eksen: (v) => yuzde(v, 1), deger: (v) => yuzde(v, 2), aria: $("trB1").textContent });
    cizgi("g4", [{ ...s, p: p((y) => D.deger("792", "nm", y) / 1e3, 1950, 2100) }], { a: 1950, b: 2100, kes: 2023, H: 240, eksen: (v) => fmt(v), deger: (v) => fmt(v, 1) + L(" milyon", " million"), aria: $("trB2").textContent });
  }

  // ---------- 6. Bulgular ----------
  function bulgular() {
    const y = yuzde, N = Object.keys(D.ulke).filter((n) => D.ulke[n].n[75] >= 1000), kn = (n, t) => D.ulke[n].n[t - 1950];
    const azalan = N.filter((n) => kn(n, 2050) < kn(n, 2025)).length;
    const ilk = (t) => N.slice().sort((a, b) => kn(b, t) - kn(a, t)).slice(0, 10);
    const i25 = ilk(2025), i00 = ilk(2100), yeni = i00.filter((n) => !i25.includes(n)), afr = (l) => l.filter((n) => D.ulke[n].b === "Afrika").length;
    const afrPay = (t) => 100 * Object.keys(D.ulke).filter((n) => D.ulke[n].b === "Afrika").reduce((s, n) => s + kn(n, t), 0) / D.topN[t - 1950];
    const sav = D.gecis.filter((g) => g.s).length, m = Object.fromEntries(D.guc.SUN), us = Object.fromEntries(D.guc.USA);
    const ikili50 = us[1950] + m[1950], ikili22 = son("CHN") + son("USA");
    const birlik = (l) => l.map((n) => D.ad(n)).join(", ");
    const f = [
      [L("İki kutuplu ekonomi geri döndü, ama ortaklar değişti.", "A two-power economy is back, with a different pair."),
        L(`1950’de ABD ve SSCB dünya üretiminin ${y(ikili50, 0)} kadarını yapıyordu. 2022’de ABD ve Çin’in toplam payı ${y(ikili22, 0)} (SGP ile).`, `In 1950 the US and the USSR produced ${y(ikili50, 0)} of world output. In 2022 the US and China together had ${y(ikili22, 0)} (PPP).`)],
      [L("Ölçü değişince birinci de değişiyor.", "Change the measure and the leader changes."),
        L(`Çin SGP ile ABD’nin ${fmt(son("CHN") / son("USA"), 1)} katı, cari dolarla ${y(100 * cari("CHN", 2025) / cari("USA", 2025), 0)} kadarı.`, `China’s economy is ${fmt(son("CHN") / son("USA"), 1)} times the US on PPP, but ${y(100 * cari("CHN", 2025) / cari("USA", 2025), 0)} of it in current dollars.`)],
      [L("Güç geçişi her zaman savaş getirmedi.", "Overtaking did not always bring war."),
        L(`Seçtiğimiz ${D.gecis.length} geçişin ${sav} tanesinde iki ülke on yıl içinde savaştı. Üçünde de Almanya taraftı.`, `In ${sav} of the ${D.gecis.length} overtakings we picked, the two countries fought within ten years. Germany was one of the two each time.`)],
      [L("Çin’in nüfus ağırlığı eriyor.", "China’s demographic weight is shrinking."),
        L(`Dünya nüfusundaki payı 1950’de ${y(nuf("CHN", 1950), 0)}, 2025’te ${y(nuf("CHN", 2025), 0)}. BM’nin orta senaryosunda 2100’de ${y(nuf("CHN", 2100), 0)}.`, `Its share of world population was ${y(nuf("CHN", 1950), 0)} in 1950 and ${y(nuf("CHN", 2025), 0)} in 2025. In the UN’s medium projection it is ${y(nuf("CHN", 2100), 0)} in 2100.`)],
      [L("Nüfus Afrika’ya kayıyor.", "Population is shifting to Africa."),
        L(`Afrika’nın dünya nüfusundaki payı 2025’te ${y(afrPay(2025), 0)}, 2100’de ${y(afrPay(2100), 0)}. En kalabalık on ülke arasındaki Afrika ülkesi sayısı ${afr(i25)} iken ${afr(i00)} oluyor. Listeye yeni girenler: ${birlik(yeni)}.`, `Africa holds ${y(afrPay(2025), 0)} of the world’s people in 2025 and ${y(afrPay(2100), 0)} in 2100. The number of African countries among the ten most populous goes from ${afr(i25)} to ${afr(i00)}. New to the list: ${birlik(yeni)}.`)],
      [L("Pek çok ülke yüzyıl ortasına varmadan küçülüyor.", "Many countries shrink before mid-century."),
        L(`Nüfusu bir milyonu aşan ${N.length} ülkenin ${azalan} tanesinde nüfus 2050’de 2025’tekinden az olacak.`, `Of the ${N.length} countries with over a million people, ${azalan} will have fewer in 2050 than in 2025.`)],
    ];
    $("bulgular").innerHTML = f.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }
})();
