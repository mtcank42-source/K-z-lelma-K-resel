(() => {
  const G = window.MLT, { L, esc, fmt, kisa } = G, ESIK = [1, 1e4, 1e5, 5e5, 1e6];
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"], ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  const GELEN = "--accent", GIDEN = "--s2";   // seçili ülkeye gelen ve ülkeden giden çizgiler
  // Çizginin bağlandığı nokta: ortası nüfusun uzağında kalan ülkeler
  const YER = { "643": [44, 55], "124": [-90, 51] };
  const st = { mod: "g", yil: 0, gr: new Set([0, 1]), sec: null };
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const renkler = () => (document.documentElement.getAttribute("data-theme") === "light" ? ACIK : KOYU);

  Promise.all([fetch("data/multeci.json").then((r) => r.json()), KIRIK.yukle()]).then(([D]) => basla(G.hazirla(D)));

  function basla(D) {
    st.yil = D.y1;
    const host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Mülteci akışları dünya haritası", "World map of refugee flows"));
    const defs = svg.append("defs"), g = svg.append("g"), gU = g.append("g"), gK = g.append("g"), gA = g.append("g"), gN = g.append("g").attr("pointer-events", "none");
    const ulkeler = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    ulkeler.forEach((f) => { if (!f.id) f.id = f.properties.name === "Kosovo" ? "XKX" : "X-" + f.properties.name; });
    const kimlik = new Map(ulkeler.map((f) => [f.id, f]));
    const kucuk = Object.keys(D.ulke).filter((n) => D.ulke[n].k && !kimlik.has(n)).map((n) => ({ id: n, k: D.ulke[n].k }));
    // Çok parçalı ülkelerde en büyük kara parçasının ortası
    const yer = new Map(kucuk.map((x) => [x.id, x.k]));
    ulkeler.forEach((f) => {
      const p = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates.map((c) => ({ type: "Polygon", coordinates: c })) : [f.geometry];
      yer.set(f.id, YER[f.id] || d3.geoCentroid(p.reduce((a, b) => (d3.geoArea(b) > d3.geoArea(a) ? b : a))));
    });
    const fAd = (n) => {
      if (D.ulke[n]) return D.ad(n);
      if (D.diger[n]) return D.diger[n][G.en ? 1 : 0];
      const ad = kimlik.get(n).properties.name;
      return ad === "N. Cyprus" ? L("Kuzey Kıbrıs", "Northern Cyprus") : ad;
    };
    const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj);
    const gr = () => [0, 1, 2].filter((i) => st.gr.has(i));
    const say = (n, alan) => (D.ulke[n] ? D.say(D.ulke[n][alan], st.yil, gr()) : 0);
    const kirik = () => st.mod === "k";
    const renk = (n) => {
      if (kirik()) return KIRIK.renk(n, st.yil, renkler(), css("--bos"));
      const v = say(n, st.mod); if (!v) return css("--bos");
      let i = 0; while (i < ESIK.length - 1 && v >= ESIK[i + 1]) i++; return renkler()[i];
    };
    const yokNot = (n) => (n === "XKX" ? L("Kaynakta Sırbistan’la birlikte sayılıyor", "Counted with Serbia in the source") : L("Kayıt yok", "No records"));
    const ozet = (n) => { const a = say(n, "g"), b = say(n, "c"); return a || b ? `${L("Barındırdığı", "Hosts")}: ${fmt(a)}<br>${L("Ülkesinden giden", "Left the country")}: ${fmt(b)}` : yokNot(n); };

    const etkiles = (s) => s
      .on("pointermove", (ev, f) => { if (ev.pointerType !== "touch") G.ipucu(`<b>${esc(fAd(f.id))}</b> <span class="muted">· ${D.yilAd(st.yil)}</span>${kirik() ? `<div class="muted">${KIRIK.metin(f.id, st.yil)}</div>` : ""}<div class="muted">${ozet(f.id)}</div>`, ev); })
      .on("pointerleave", () => G.ipucu(null))
      .on("click", (ev, f) => sec(st.sec === f.id ? null : f.id, true));
    const uSec = etkiles(gU.selectAll("path").data(ulkeler).join("path").attr("class", "country"));
    const kSec = etkiles(gK.selectAll("circle").data(kucuk).join("circle").attr("class", "country"));

    function sec(n, kaydir) {
      st.sec = n; ciz(); odakla(true);
      try { history.replaceState(null, "", n ? "#" + n : location.pathname); } catch (e) {}
      if (n && kaydir && innerWidth <= 820) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // ---------- Akış çizgileri ----------
    let olcek = 1;
    const dar = () => host.clientWidth < 600;
    function akislar() {
      const l = D.akis.map((a) => ({ a, n: D.say(a.s, st.yil, gr()) })).filter((x) => x.n && x.a.o !== x.a.a).sort((p, q) => q.n - p.n);
      const cizilir = l.filter((x) => yer.has(x.a.o) && yer.has(x.a.a));
      if (!st.sec) return cizilir.slice(0, 40);
      return [...cizilir.filter((x) => x.a.a === st.sec).slice(0, 25), ...cizilir.filter((x) => x.a.o === st.sec).slice(0, 25)];
    }
    function cizgiler() {
      const l = akislar(), enCok = Math.max(1, ...l.map((x) => x.n)), kalin = dar() ? 6 : 10;
      l.forEach((x, i) => {
        const [a, b] = proj(yer.get(x.a.o)), [c, d] = proj(yer.get(x.a.a)), u = Math.hypot(c - a, d - b);
        x.p = [a, b, c, d]; x.id = "ak" + i; x.r = css(st.sec && x.a.o === st.sec ? GIDEN : GELEN);
        x.w = Math.max(1, Math.sqrt(x.n / enCok) * kalin);
        const e = Math.min(.28 * u, 90) * (c >= a ? 1 : -1);   // yay hep yukarı doğru kavislenir
        x.d = `M${a},${b}Q${(a + c) / 2 + (d - b) / u * e},${(b + d) / 2 - (c - a) / u * e} ${c},${d}`;
      });
      const gd = defs.selectAll("linearGradient").data(l).join("linearGradient").attr("id", (x) => x.id).attr("gradientUnits", "userSpaceOnUse")
        .attr("x1", (x) => x.p[0]).attr("y1", (x) => x.p[1]).attr("x2", (x) => x.p[2]).attr("y2", (x) => x.p[3]);
      gd.selectAll("stop").data((x) => [[0, .12, x.r], [1, 1, x.r]]).join("stop").attr("offset", (s) => s[0]).attr("stop-opacity", (s) => s[1]).attr("stop-color", (s) => s[2]);
      // Küçükler üstte kalsın diye büyükten küçüğe çizilir
      gA.selectAll("path").data(l).join("path").attr("class", "akis").attr("d", (x) => x.d).attr("stroke", (x) => `url(#${x.id})`).attr("stroke-width", (x) => x.w).attr("opacity", .85)
        .on("pointermove", (ev, x) => { if (ev.pointerType !== "touch") G.ipucu(akisMetin(x), ev); }).on("pointerleave", () => G.ipucu(null))
        .on("click", (ev, x) => {   // fare ile çizginin altındaki ülke seçilir; dokununca akışın sayısı görünür
          const u = ev.pointerType === "touch" ? null : document.elementsFromPoint(ev.clientX, ev.clientY).find((e) => e.classList.contains("country"));
          if (u) { const n = d3.select(u).datum().id; sec(st.sec === n ? null : n, true); } else G.ipucu(akisMetin(x), ev);
        });
      gN.selectAll("circle").data(l.filter((x) => x.a.a !== st.sec)).join("circle").attr("cx", (x) => x.p[2]).attr("cy", (x) => x.p[3]).attr("fill", (x) => x.r).attr("stroke", css("--sinir"));
      noktalar();
      $("ok").innerHTML = (st.sec ? [[GELEN, L("Ülkeye gelen", "Into the country")], [GIDEN, L("Ülkeden giden", "Out of the country")]] : [[GELEN, L("Dünyanın en büyük 40 akışı", "The world’s 40 largest flows")]])
        .map(([c, t]) => `<span><i style="background:var(${c})"></i>${t}</span>`).join("");
    }
    const akisMetin = (x) => `<b>${esc(D.ad(x.a.o))} → ${esc(D.ad(x.a.a))}</b><div class="muted">${D.yilAd(st.yil)} · ${fmt(x.n)} ${L("kişi", "people")}</div>`;
    const noktalar = () => {
      kSec.attr("r", (dar() ? 2.6 : 3.8) / Math.sqrt(olcek));
      gN.selectAll("circle").attr("r", (x) => Math.max(2, x.w * .55) / olcek).attr("stroke-width", .8 / olcek);
    };
    function boyutla() {
      const w = host.clientWidth, h = host.clientHeight;
      svg.attr("viewBox", `0 0 ${w} ${h}`);
      proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: "FeatureCollection", features: ulkeler });
      uSec.attr("d", path); kSec.attr("cx", (x) => proj(x.k)[0]).attr("cy", (x) => proj(x.k)[1]); ciz();
    }
    const zoom = ATLAS.zoom(host).scaleExtent([1, 12]).on("zoom", (ev) => { g.attr("transform", ev.transform); if (ev.transform.k !== olcek) { olcek = ev.transform.k; noktalar(); } });
    svg.call(zoom);
    $("zin").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
    $("zout").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
    $("zreset").onclick = () => svg.transition().call(zoom.transform, d3.zoomIdentity);
    $("zin").setAttribute("aria-label", L("Yakınlaştır", "Zoom in")); $("zout").setAttribute("aria-label", L("Uzaklaştır", "Zoom out")); $("zreset").setAttribute("aria-label", L("Haritayı sıfırla", "Reset map"));

    function ciz() {
      $("hYilL").textContent = D.yilAd(st.yil); $("hYil").setAttribute("aria-valuetext", D.yilAd(st.yil));
      [uSec, kSec].forEach((s) => s.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec));
      uSec.filter((f) => f.id === st.sec).raise();
      cizgiler();
      $("scale").innerHTML = [css("--bos"), ...renkler()].map((c) => `<span style="background:${c}"></span>`).join("");
      $("scaleL").innerHTML = (kirik() ? KIRIK.olcek() : ["0", "1+", L("10 bin", "10k"), L("100 bin", "100k"), L("500 bin", "500k"), L("1 mn+", "1m+")]).map((t) => `<span>${t}</span>`).join("");
      $("kNot").hidden = !kirik(); $("kNot").textContent = KIRIK.not(st.yil);
      panel();
    }

    // Seçili ülkeyi ve akışlarının en büyük bölümünü (kişilerin %85'i) görünür alana getirir
    function odakla(yumusak) {
      const w = host.clientWidth, h = host.clientHeight, hedef = yumusak ? svg.transition().duration(500) : svg;
      if (!st.sec) return hedef.call(zoom.transform, d3.zoomIdentity);
      const l = akislar().sort((a, b) => b.n - a.n), t = d3.sum(l, (x) => x.n), nk = [proj(yer.get(st.sec))];
      let s = 0;
      for (const x of l) { if (s > t * .85) break; s += x.n; nk.push(proj(yer.get(x.a.o)), proj(yer.get(x.a.a))); }
      const [x0, x1] = d3.extent(nk, (p) => p[0]), [y0, y1] = d3.extent(nk, (p) => p[1]);
      const k = Math.max(1, Math.min(6, .7 * Math.min(w / Math.max(1, x1 - x0), h / Math.max(1, y1 - y0))));
      hedef.call(zoom.transform, d3.zoomIdentity.translate(w / 2, h / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
    }

    // ---------- Panel ----------
    function cubuk(l, renk) {   // [ülke, sayı] listesi
      const m = l.length ? l[0][1] : 1;
      return l.map(([n, v]) => `<div class="cb">${D.gercek(n) ? `<button type="button" data-u="${n}">${esc(D.ad(n))}</button>` : `<div class="muted">${esc(D.ad(n))}</div>`}<span>${fmt(v)}</span><div class="c" style="width:${Math.max(1, 100 * v / m)}%;background:var(${renk})"></div></div>`).join("");
    }
    function cizgi(u) {   // barındırılan ve giden kişi sayısı, 1951'den bugüne
      const W = 310, H = 100, S = [["g", GELEN], ["c", GIDEN]].map(([k, c]) => [D.top[0].map((_, i) => D.say(u[k], D.y0 + i, gr())), c]);
      const m = Math.max(1, ...S.flatMap((s) => s[0])), X = (i) => 6 + i / (D.y1 - D.y0) * (W - 12), Y = (v) => 16 + (1 - v / m) * (H - 34), s = X(st.yil - D.y0);
      return `<div style="margin:12px 0"><div class="ok" style="margin:0 0 4px"><span><i style="background:var(${GELEN})"></i>${L("Barındırdığı", "Hosts")}</span><span><i style="background:var(${GIDEN})"></i>${L("Ülkesinden giden", "Left the country")}</span></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px" aria-hidden="true">
        <line x1="${s}" x2="${s}" y1="2" y2="${H - 16}" stroke="var(--ink-2)" stroke-dasharray="3 3"/>
        ${S.map(([d, c]) => `<polyline points="${d.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="var(${c})" stroke-width="2"/>`).join("")}
        <text x="6" y="12" font-size="10" fill="var(--ink-2)">${L("en yüksek", "peak")} ${kisa(m)}</text>
        ${[1960, 1980, 2000, 2020].map((y) => `<text x="${X(y - D.y0)}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${y}</text>`).join("")}</svg></div>`;
    }
    function panel() {
      const p = $("panel"), y = st.yil, i = y - D.y0;
      if (!st.sec) {
        const t = D.say(D.top, y, gr()), x = D.say(D.ulke["X-UNK"].c, y, gr());
        const ilk = (alan) => Object.keys(D.ulke).filter(D.gercek).map((n) => [n, say(n, alan)]).filter((a) => a[1]).sort((a, b) => b[1] - a[1]).slice(0, 8);
        const c = ilk("c");
        p.innerHTML = `<h2>${D.yilAd(y)}</h2><div class="small">${fmt(t)} ${L("kişi", "people")}${t && x / t > .05 ? ` <span class="muted">· ${L(`${G.yuzde(100 * x / t)} kadarının kökeni bilinmiyor, çizgisi yok`, `origin unknown for ${G.yuzde(100 * x / t)}, so not drawn`)}</span>` : ""}</div>
          <h2>${L("En çok barındıranlar", "Largest hosts")}</h2>${cubuk(ilk("g"), GELEN)}${c.length ? `<h2>${L("En çok kişinin geldiği ülkeler", "Main countries of origin")}</h2>${cubuk(c, GIDEN)}` : ""}`;
      } else {
        const u = D.ulke[st.sec], n = st.sec;
        const kar = (ben, o) => D.akis.filter((a) => a[ben] === n).map((a) => [a[o], D.say(a.s, y, gr())]).filter((a) => a[1]).sort((a, b) => b[1] - a[1]).slice(0, 10);
        const gel = u ? kar("a", "o") : [], git = u ? kar("o", "a") : [];
        p.innerHTML = `<h2>${esc(fAd(n))}</h2><div class="small muted">${D.yilAd(y)} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>`
          + (u ? `<div class="small" style="margin-top:6px">${ozet(n)}${u.i[i] ? `<br>${L("Ülke içinde yerinden edilen", "Displaced inside the country")}: ${fmt(u.i[i])}` : ""}${u.d[i] ? `<br>${(D.yarim && y === D.y1 ? L("Yılın ilk yarısında ülkesine dönen mülteci", "Refugees who returned in the first half of the year") : L("Yıl içinde ülkesine dönen mülteci", "Refugees who returned during the year"))}: ${fmt(u.d[i])}` : ""}</div>${cizgi(u)}
            ${gel.length ? `<h2>${L("Nereden geldiler?", "Where did they come from?")}</h2>${cubuk(gel, GELEN)}` : ""}${git.length ? `<h2>${L("Nereye gittiler?", "Where did they go?")}</h2>${cubuk(git, GIDEN)}` : ""}` : `<div class="rel muted">${yokNot(n)}</div>`)
          + KIRIK.kutu(n);
        $("temizle").onclick = (e) => { e.preventDefault(); sec(null); };
      }
      p.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => sec(b.dataset.u)));
    }

    // ---------- Denetimler ----------
    const yil = $("hYil"), oynat = $("oynat"), yaz = oynat.textContent;
    yil.min = D.y0; yil.max = D.y1; yil.value = st.yil;
    let sayac = null;
    const dur = () => { clearInterval(sayac); sayac = null; oynat.textContent = yaz; };
    yil.oninput = () => { dur(); st.yil = +yil.value; ciz(); };
    oynat.onclick = () => {
      if (sayac) return dur();
      let y = D.y0; oynat.textContent = L("■ Durdur", "■ Stop");
      const adim = () => { yil.value = st.yil = y; ciz(); if (y >= D.y1) return dur(); y++; };
      sayac = setInterval(adim, 450); adim();
    };
    G.gruplar($("hGruplar"), st.gr, ciz);
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      st.mod = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b)); ciz();
    }));
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => kimlik.has(ilk) || (D.ulke[ilk] && D.gercek(ilk));
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    boyutla(); if (st.sec) odakla(false);
  }
})();
