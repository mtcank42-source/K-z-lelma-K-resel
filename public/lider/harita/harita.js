(() => {
  const G = window.LDR, { L, GIRIS, esc, fmt } = G;
  const BASLA = G.BAS, BIT = G.SON;
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"];
  const ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  const MOD = {
    kural: { e: [1, 2, 4, 7, 11], o: ["0", "1", "2–3", "4–6", "7–10", "11+"], n: L("Dönemde kural dışı yolla ya da yabancı müdahaleyle göreve gelen lider sayısı.", "Leaders who took office irregularly or through foreign intervention in the period.") },
    sure: { e: [0, 2, 4, 8, 15], o: [L("yok", "none"), "<2", "2–4", "4–8", "8–15", L("15+ yıl", "15+ yrs")], n: L("Dönemde geçen yönetim süresinin görev dönemi sayısına bölümü. Kısa dönem seçilince üst sınır da küçülür.", "Time governed within the period divided by the number of terms. A shorter period also lowers the maximum.") },
    sayi: { e: [1, 3, 6, 11, 21], o: [L("yok", "none"), "1–2", "3–5", "6–10", "11–20", "21+"], n: L("Dönemde iktidarda bulunan farklı kişi sayısı. Eski devletler bugünkü ülkede toplanır.", "Different people in power during the period. Past states are added to today’s country.") },
  };
  const st = { mod: "kural", y0: BASLA, y1: BIT, sec: null };
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const renkler = () => (document.documentElement.getAttribute("data-theme") === "light" ? ACIK : KOYU);

  fetch("data/lider.json").then((r) => r.json()).then((D) => basla(G.hazirla(D)));

  function basla(D) {
    const O = D.kayit, host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Liderler dünya haritası", "World map of leaders"));
    const g = svg.append("g"), gU = g.append("g"), gK = g.append("g");
    const ulkeler = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    ulkeler.forEach((f) => { if (!f.id) f.id = f.properties.name === "Kosovo" ? "XKX" : "X-" + f.properties.name; });
    const kimlik = new Map(ulkeler.map((f) => [f.id, f]));
    // Haritada çizimi olmayan küçük ülkeler nokta olarak gösterilir
    const kucuk = Object.keys(D.ulke).filter((n) => D.ulke[n].k && !kimlik.has(n)).map((n) => ({ id: n, k: D.ulke[n].k }));
    const fAd = (n) => {
      if (D.ulke[n]) return D.ad(n);
      if (D.diger[n]) return D.diger[n][G.en ? 1 : 0];
      const ad = kimlik.get(n).properties.name;
      return ad === "N. Cyprus" ? L("Kuzey Kıbrıs", "Northern Cyprus") : ad;
    };
    const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj);

    let liste = [], ozet = new Map();
    function hesapla() {
      const a = Date.UTC(st.y0, 0, 1), b = Date.UTC(st.y1 + 1, 0, 1);
      liste = O.filter((k) => k.A < b && k.B >= a);
      ozet = new Map();
      liste.forEach((k) => {
        const o = ozet.get(k.u) || { kisi: new Set(), n: 0, gun: 0, kural: 0 }; ozet.set(k.u, o);
        o.kisi.add(k.p); o.n++; o.gun += Math.min(k.B, b) - Math.max(k.A, a);
        if (k.y >= st.y0 && k.y <= st.y1 && (k.g === "I" || k.g === "F")) o.kural++;
      });
    }
    const deger = (n, mod = st.mod) => { const o = ozet.get(n); return !o ? null : mod === "kural" ? o.kural : mod === "sayi" ? o.kisi.size : o.gun / o.n / 864e5 / 365.25; };
    const renk = (n) => {
      const v = deger(n), e = MOD[st.mod].e; if (v === null || v < e[0]) return css("--bos");
      let i = 0; while (i < e.length - 1 && v >= e[i + 1]) i++; return renkler()[i];
    };
    const ozetle = (n) => (ozet.has(n) ? `${deger(n, "sayi")} ${L("lider", deger(n, "sayi") === 1 ? "leader" : "leaders")} · ${deger(n, "kural")} ${L("kural dışı ya da dış müdahaleli geliş", "irregular or foreign-imposed entries")} · ${L("ortalama", "average")} ${G.sure(deger(n, "sure"))}` : L("Bu dönemde kayıt yok", "No records for this period"));
    const etkiles = (s) => s
      .on("pointermove", (ev, f) => { if (ev.pointerType !== "touch") G.ipucu(`<b>${esc(fAd(f.id))}</b><div class="muted">${ozetle(f.id)} · ${st.y0}–${st.y1}</div>`, ev); })
      .on("pointerleave", () => G.ipucu(null))
      .on("click", (ev, f) => sec(st.sec === f.id ? null : f.id, true));
    const uSec = etkiles(gU.selectAll("path").data(ulkeler).join("path").attr("class", "country"));
    const kSec = etkiles(gK.selectAll("circle").data(kucuk).join("circle").attr("class", "country"));

    function sec(n, kaydir) {
      st.sec = n; ciz();
      try { history.replaceState(null, "", n ? "#" + n : location.pathname); } catch (e) {}
      if (n && kaydir && innerWidth <= 820) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    let olcek = 1;
    const nokta = () => kSec.attr("r", (host.clientWidth < 600 ? 2.6 : 3.8) / Math.sqrt(olcek));
    function boyutla() {
      const w = host.clientWidth, h = host.clientHeight;
      svg.attr("viewBox", `0 0 ${w} ${h}`);
      proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: "FeatureCollection", features: ulkeler });
      uSec.attr("d", path); kSec.attr("cx", (x) => proj(x.k)[0]).attr("cy", (x) => proj(x.k)[1]); nokta(); ciz();
    }
    const zoom = ATLAS.zoom(host).scaleExtent([1, 12]).on("zoom", (ev) => { g.attr("transform", ev.transform); if (ev.transform.k !== olcek) { olcek = ev.transform.k; nokta(); } });
    svg.call(zoom);
    $("zin").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
    $("zout").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
    $("zreset").onclick = () => svg.transition().call(zoom.transform, d3.zoomIdentity);
    $("zin").setAttribute("aria-label", L("Yakınlaştır", "Zoom in")); $("zout").setAttribute("aria-label", L("Uzaklaştır", "Zoom out")); $("zreset").setAttribute("aria-label", L("Haritayı sıfırla", "Reset map"));

    function ciz() {
      hesapla();
      [uSec, kSec].forEach((s) => s.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec));
      uSec.filter((f) => f.id === st.sec).raise();
      $("scale").innerHTML = [css("--bos"), ...renkler()].map((c) => `<span style="background:${c}"></span>`).join("");
      $("scaleL").innerHTML = MOD[st.mod].o.map((t) => `<span>${t}</span>`).join("");
      $("kNot").textContent = MOD[st.mod].n;
      panel();
    }

    function serit(l) {   // her devlet ayrı satırda; çubuklar görev dönemi, renk geliş biçimi, seçili dönem gölgeli
      const dev = [...new Set(l.map((k) => k.w))], W = 310, sh = 20, H = dev.length * sh + 22;
      const X = (t) => 6 + (Math.max(t, Date.UTC(BASLA, 0, 1)) - Date.UTC(BASLA, 0, 1)) / (Date.UTC(BIT + 1, 0, 1) - Date.UTC(BASLA, 0, 1)) * (W - 12);
      const x0 = X(Date.UTC(st.y0, 0, 1)), x1 = X(Date.UTC(st.y1 + 1, 0, 1));
      const ren = [...new Set(l.map((k) => k.g))];
      return `<div style="margin:12px 0"><div class="small muted" style="margin-bottom:4px">${L("Her çubuk bir görev dönemi, rengi geliş biçimi", "Each bar is a term, coloured by how it began")}</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px" aria-hidden="true">
        <rect x="${x0}" y="2" width="${Math.max(2, x1 - x0)}" height="${H - 18}" fill="var(--accent)" opacity=".12"/>
        ${l.map((k) => { const a = X(k.A), b = X(k.B); return `<rect x="${a.toFixed(1)}" y="${4 + dev.indexOf(k.w) * sh}" width="${Math.max(.8, b - a - .6).toFixed(1)}" height="${sh - 6}" fill="var(${GIRIS[k.g].c})"/>`; }).join("")}
        ${[1900, 1925, 1950, 1975, 2000].map((y) => `<text x="${X(Date.UTC(y, 0, 1))}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${y}</text>`).join("")}</svg>
        <div class="ok">${["R", "I", "F", "U"].filter((k) => ren.includes(k)).map((k) => `<span><i style="background:var(${GIRIS[k].c})"></i>${GIRIS[k].ad}</span>`).join("")}</div></div>`;
    }
    function panel() {
      const p = $("panel");
      if (!st.sec) {
        const ilk = [...ozet.keys()].map((n) => [n, deger(n)]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 12);
        p.innerHTML = `<h2>${st.y0}–${st.y1}</h2><div class="small">${fmt(new Set(liste.map((k) => k.p)).size)} ${L("lider", "leaders")} · ${ozet.size} ${L("ülke", "countries")}</div>
          ${ilk.length ? `<h2>${{ kural: L("En çok kural dışı geliş", "Most irregular entries"), sure: L("Ortalaması en uzun olanlar", "Longest average tenure"), sayi: L("En çok lider değiştirenler", "Most leaders") }[st.mod]}</h2><div>${ilk.map(([n, v]) => `<button type="button" class="ghost" data-u="${n}" style="margin:0 6px 6px 0">${esc(D.ad(n))} · ${st.mod === "sure" ? fmt(v, 1) : v}</button>`).join("")}</div>` : ""}`;
      } else {
        const hepsi = O.filter((k) => k.u === st.sec), l = liste.filter((k) => k.u === st.sec).reverse();
        p.innerHTML = `<h2>${esc(fAd(st.sec))}</h2>
          <div class="small muted">${ozetle(st.sec)} · ${st.y0}–${st.y1} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>
          ${hepsi.length ? serit(hepsi) : ""}
          ${hepsi.length ? `<p class="small"><a href="/darbe/#${st.sec}">${L("Darbeler Atlası’nda bu ülke →", "This country in the Coups Atlas →")}</a></p>` : ""}
          ${l.length ? `<h2>${L("Liderler", "Leaders")}</h2>` + l.map((k) => `<div class="rel"><b>${esc(k.ad)}</b>${k.dt ? ` <span class="muted">· ${esc(k.ua)}</span>` : ""}${G.ayrinti(k)}</div>`).join("")
            : `<div class="rel muted">${hepsi.length ? L("Bu dönemde kayıt yok.", "No records for this period.") : L("Kaynakta bu ülke için kayıt yok.", "The source has no records for this country.")}</div>`}`;
        $("temizle").onclick = (e) => { e.preventDefault(); sec(null); };
      }
      p.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => sec(b.dataset.u)));
    }

    // Denetimler
    const y0 = $("y0"), y1 = $("y1");
    y0.setAttribute("aria-label", L("Başlangıç yılı", "Start year")); y1.setAttribute("aria-label", L("Bitiş yılı", "End year"));
    function yillar(kaynak) {
      let a = +y0.value, b = +y1.value;
      if (a > b) { if (kaynak === y0) b = a; else a = b; }
      y0.value = st.y0 = a; y1.value = st.y1 = b; $("y0l").textContent = a; $("y1l").textContent = b;
      document.querySelectorAll("[data-p]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.p === `${a}-${b}`));
      ciz();
    }
    let sayac = null;
    const oynat = $("oynat"), yaz = oynat.textContent;
    const dur = () => { clearInterval(sayac); sayac = null; oynat.textContent = yaz; };
    y0.oninput = () => { dur(); yillar(y0); }; y1.oninput = () => { dur(); yillar(y1); };
    document.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { dur(); [y0.value, y1.value] = b.dataset.p.split("-"); yillar(); }));
    oynat.onclick = () => {
      if (sayac) return dur();
      let y = BASLA; oynat.textContent = L("■ Durdur", "■ Stop");
      const adim = () => { y0.value = y; y1.value = Math.min(BIT, y + 9); yillar(); if (y + 9 >= BIT) return dur(); y += 10; };
      sayac = setInterval(adim, 1300); adim();
    };
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      st.mod = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b)); ciz();
    }));
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => kimlik.has(ilk) || D.ulke[ilk];
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    boyutla();
  }
})();
