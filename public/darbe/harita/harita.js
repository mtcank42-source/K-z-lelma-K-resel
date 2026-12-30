(() => {
  const G = window.DRB, { L, TUR, SONUC, esc, fmt } = G, S = Object.keys(SONUC);
  const BASLA = G.BAS, BIT = G.SON, ESIK = [1, 3, 6, 11, 21];
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"];
  const ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  const st = { mod: "sayi", y0: BASLA, y1: BIT, tur: "", sonuc: new Set(S), sec: null };
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const renkler = () => (document.documentElement.getAttribute("data-theme") === "light" ? ACIK : KOYU);

  Promise.all([fetch("data/darbe.json").then((r) => r.json()), KIRIK.yukle()]).then(([D]) => basla(G.hazirla(D)));

  function basla(D) {
    const O = D.olay, host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Darbeler dünya haritası", "World map of coups"));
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

    let liste = [], sayi = new Map();
    function hesapla() {
      liste = O.filter((o) => o.y >= st.y0 && o.y <= st.y1 && st.sonuc.has(o.o) && (!st.tur || o.t.includes(+st.tur)));
      sayi = new Map(); liste.forEach((o) => sayi.set(o.u, (sayi.get(o.u) || 0) + 1));
    }
    const kirik = () => st.mod === "kirilgan";
    const renk = (n) => {
      if (kirik()) return KIRIK.renk(n, st.y1, renkler(), css("--bos"));
      const v = sayi.get(n) || 0; if (!v) return css("--bos"); let i = 0; while (i < ESIK.length - 1 && v >= ESIK[i + 1]) i++; return renkler()[i];
    };
    const dagilim = (l) => S.map((s) => [s, l.filter((o) => o.o === s).length]).filter((x) => x[1]).map(([s, n]) => `${n} ${SONUC[s].ad.toLocaleLowerCase(G.en ? "en" : "tr")}`).join(", ");
    const etkiles = (s) => s
      .on("pointermove", (ev, f) => {
        if (ev.pointerType === "touch") return;
        const l = liste.filter((o) => o.u === f.id);
        G.ipucu(`<b>${esc(fAd(f.id))}</b>${kirik() ? `<div class="muted">${KIRIK.metin(f.id, st.y1)}</div>` : ""}<div class="muted">${dagilim(l) || L("Olay yok", "No events")} · ${st.y0}–${st.y1}</div>`, ev);
      })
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
      $("scaleL").innerHTML = (kirik() ? KIRIK.olcek() : ["0", "1–2", "3–5", "6–10", "11–20", "21+"]).map((t) => `<span>${t}</span>`).join("");
      $("kNot").hidden = !kirik(); $("kNot").textContent = KIRIK.not(st.y1);
      panel();
    }

    function serit(l) {   // ülkenin bütün olayları, her sonuç ayrı satırda; seçili dönem gölgeli
      const W = 310, H = 74, X = (t) => 6 + (t - BASLA) / (BIT + 1 - BASLA) * (W - 12), yil = (o) => o.y + (+o.g.slice(5, 7) - 1) / 12;
      return `<div style="margin:12px 0"><div class="small muted" style="margin-bottom:4px">${L("1945–2026, renkler sonucu gösterir", "1945–2026, colours show the outcome")}</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px" aria-hidden="true">
        <rect x="${X(st.y0)}" y="2" width="${Math.max(2, X(st.y1 + 1) - X(st.y0))}" height="${H - 18}" fill="var(--accent)" opacity=".12"/>
        ${l.map((o) => `<circle cx="${X(yil(o)).toFixed(1)}" cy="${12 + S.indexOf(o.o) * 17}" r="4" fill="var(${SONUC[o.o].c})" stroke="var(--page)"/>`).join("")}
        ${[1950, 1970, 1990, 2010].map((y) => `<text x="${X(y)}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${y}</text>`).join("")}</svg></div>`;
    }
    function panel() {
      const p = $("panel");
      if (!st.sec) {
        const ilk = [...sayi].sort((a, b) => b[1] - a[1]).slice(0, 12);
        p.innerHTML = `<h2>${st.y0}–${st.y1}</h2><div class="small">${fmt(liste.length)} ${L("olay", "events")} · ${sayi.size} ${L("ülke", "countries")}</div>
          ${ilk.length ? `<h2>${L("En çok olay görülen", "Most events")}</h2><div>${ilk.map(([n, v]) => `<button type="button" class="ghost" data-u="${n}" style="margin:0 6px 6px 0">${esc(D.ad(n))} · ${v}</button>`).join("")}</div>` : ""}`;
      } else {
        const hepsi = O.filter((o) => o.u === st.sec), l = liste.filter((o) => o.u === st.sec).reverse();
        p.innerHTML = `<h2>${esc(fAd(st.sec))}</h2>
          <div class="small muted">${dagilim(l) || L("Olay yok", "No events")} · ${st.y0}–${st.y1} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>
          ${hepsi.length ? serit(hepsi) : ""}
          ${KIRIK.kutu(st.sec)}
          ${l.length ? `<h2>${L("Olaylar", "Events")}</h2>` + l.map((o) => `<div class="rel"><b>${G.gun(o.g)}</b>${o.dt ? ` <span class="muted">· ${esc(o.ad)}</span>` : ""}${G.ayrinti(o)}</div>`).join("")
            : `<div class="rel muted">${hepsi.length ? L("Bu seçimde kayıtlı olay yok.", "No events recorded for this selection.") : L("Bu ülke için 1945’ten beri kayıtlı olay yok.", "No events recorded for this country since 1945.")}</div>`}`;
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
      let y = 1945; oynat.textContent = L("■ Durdur", "■ Stop");
      const adim = () => { y0.value = y; y1.value = Math.min(BIT, y + 4); yillar(); if (y + 4 >= BIT) return dur(); y += 5; };
      sayac = setInterval(adim, 1300); adim();
    };
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      st.mod = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b)); ciz();
    }));
    $("sonuclar").innerHTML = S.map((s) => `<label class="chk"><input type="checkbox" data-s="${s}" checked> <i style="background:var(${SONUC[s].c})"></i>${SONUC[s].ad}</label>`).join("");
    $("sonuclar").onchange = (e) => { const s = e.target.dataset.s; if (e.target.checked) st.sonuc.add(s); else st.sonuc.delete(s); ciz(); };
    $("tur").innerHTML = `<option value="">${L("Bütün türler", "All types")}</option>` + TUR.map((t, i) => `<option value="${i}">${t.ad}</option>`).join("");
    $("tur").onchange = (e) => { st.tur = e.target.value; ciz(); };
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => kimlik.has(ilk) || D.ulke[ilk];
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    boyutla();
  }
})();
