(() => {
  const G = window.GUCA, { L, esc, fmt, yuzde } = G, $ = (id) => document.getElementById(id);
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"], ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  // İki yönlü: azalan → turuncu, artan → mavi, ortada gri
  const YON = { koyu: ["#e76624", "#99502c", "#4d5a61", "#2b66ab", "#6aabf1"], acik: ["#c24a0c", "#eda27c", "#e3e7ea", "#8fbdf3", "#1b64be"] };
  const pay = { esik: [0.1, 0.5, 2, 8], et: ["<0,1", "0,1", "0,5", "2", "8+"] };
  const MOD = {
    g: { ...pay, a: 1950, b: 2022, not: L("Dünya üretimindeki pay, %, fiyat farkları düzeltilmiş (Maddison)", "Share of world output, %, adjusted for prices (Maddison)") },
    n: { ...pay, a: 1950, b: 2100, not: L("Dünya nüfusundaki pay, %. 2024’ten sonrası BM’nin orta senaryosu", "Share of world population, %. From 2024, the UN’s medium projection") },
    kb: { esik: [2500, 6000, 15000, 35000], et: ["<2,5", "2,5", "6", "15", "35+"], a: 1950, b: 2022, not: L("Kişi başına üretim, bin dolar (2011 fiyatları, SGP; Maddison)", "Output per person, thousand dollars (2011 prices, PPP; Maddison)") },
    d: { esik: [-25, -5, 5, 25], et: ["−25", "", "±5", "", "+25"], a: 2026, b: 2100, not: L("2025’e göre nüfus değişimi, %. BM’nin orta senaryosu", "Population change since 2025, %. The UN’s medium projection") },
  };
  const st = { mod: "g", yil: 2022, sec: null };
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim() || getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const acik = () => document.documentElement.getAttribute("data-theme") === "light";
  const renkler = () => (st.mod === "d" ? YON[acik() ? "acik" : "koyu"] : acik() ? ACIK : KOYU);

  fetch("data/guc.json").then((r) => r.json()).then((D) => basla(G.hazirla(D)));

  function basla(D) {
    const host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Üretim ve nüfus dünya haritası", "World map of output and population"));
    const g = svg.append("g"), gU = g.append("g"), gK = g.append("g");
    const ulkeler = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    ulkeler.forEach((f) => { if (!f.id) f.id = f.properties.name === "Kosovo" ? "XKX" : "X-" + f.properties.name; });
    const kimlik = new Map(ulkeler.map((f) => [f.id, f]));
    // Haritada çizimi olmayan küçük ülkeler nokta olarak gösterilir
    const kucuk = Object.keys(D.ulke).filter((n) => D.ulke[n].k && !kimlik.has(n)).map((n) => ({ id: n, k: D.ulke[n].k }));
    const fAd = (n) => {
      if (D.ulke[n]) return D.ad(n);
      const ad = kimlik.get(n).properties.name;
      return ad === "N. Cyprus" ? L("Kuzey Kıbrıs", "Northern Cyprus") : ad === "Fr. S. Antarctic Lands" ? L("Fransız Güney Toprakları", "French Southern Territories") : ad;
    };
    const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj);
    const deg = (n, y) => { const b = D.deger(n, "nm", 2025), v = D.deger(n, "nm", y); return b ? 100 * (v / b - 1) : null; };
    const deger = (n) => (st.mod === "d" ? deg(n, st.yil) : D.deger(n, st.mod, st.yil));
    const isaret = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + yuzde(Math.abs(v), 0);
    const metin = (v) => (v === null ? L("Veri yok", "No data") : st.mod === "kb" ? fmt(v) + L(" dolar", " dollars") : st.mod === "d" ? isaret(v) : yuzde(v, v < 1 ? 2 : 1));
    const renk = (n) => { const v = deger(n); if (v === null) return css("--bos"); return renkler()[MOD[st.mod].esik.filter((e) => v >= e).length]; };

    const etkiles = (s) => s
      .on("pointermove", (ev, f) => { if (ev.pointerType !== "touch") G.ipucu(`<b>${esc(fAd(f.id))}</b> <span class="muted">· ${st.yil}</span><div>${metin(deger(f.id))}</div>`, ev); })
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
    const nokta = () => kSec.attr("r", (host.clientWidth < 600 ? 2.4 : 3.4) / Math.sqrt(olcek));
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
      [uSec, kSec].forEach((s) => s.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec));
      uSec.filter((f) => f.id === st.sec).raise();
      const m = MOD[st.mod];
      $("scale").innerHTML = renkler().map((c) => `<span style="background:${c}"></span>`).join("");
      $("scaleL").innerHTML = m.et.map((t) => `<span>${G.en ? t.replace(",", ".") : t}</span>`).join("");
      $("not").textContent = m.not + L(". Soluk ülkelerde veri yok.", ". Faded countries have no data.");
      $("yl").textContent = st.yil; $("ys").textContent = m.b;
      panel();
    }

    // Küçük çizgi grafik; seçili yıl dikey çizgiyle, projeksiyon kesikli gösterilir
    function mini(baslik, p, bic, kes) {
      const l = p.filter((q) => q[1] !== null); if (l.length < 2) return "";
      const W = 310, H = 96, a = p[0][0], b = p[p.length - 1][0], tepe = Math.max(...l.map((q) => q[1])) * 1.08;
      const X = (y) => 6 + (y - a) / (b - a) * (W - 12), Y = (v) => H - 18 - v / tepe * (H - 26);
      const yol = (q) => q.map((r, i) => (i ? "L" : "M") + X(r[0]).toFixed(1) + " " + Y(r[1]).toFixed(1)).join("");
      const once = kes ? l.filter((q) => q[0] <= kes) : l, sonra = kes ? l.filter((q) => q[0] >= kes) : [];
      const s = l.find((q) => q[0] === st.yil), z = l.reduce((m, q) => (q[1] > m[1] ? q : m));
      return `<div style="margin:14px 0"><div class="small muted" style="margin-bottom:4px">${baslik} · ${L("en yüksek", "highest")}: ${bic(z[1])} (${z[0]})</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px" aria-hidden="true">
        ${st.yil >= a && st.yil <= b ? `<line x1="${X(st.yil)}" x2="${X(st.yil)}" y1="4" y2="${H - 18}" stroke="var(--axis)"/>` : ""}
        <path d="${yol(once)}" fill="none" stroke="var(--s1)" stroke-width="2"/>${sonra.length ? `<path d="${yol(sonra)}" fill="none" stroke="var(--s1)" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
        ${s ? `<circle cx="${X(s[0])}" cy="${Y(s[1])}" r="4" fill="var(--s1)" stroke="var(--page)" stroke-width="2"/>` : ""}
        ${[a, Math.round((a + b) / 2), b].map((y, i) => `<text x="${X(y)}" y="${H - 5}" text-anchor="${["start", "middle", "end"][i]}" font-size="10" fill="var(--ink-2)">${y}</text>`).join("")}</svg></div>`;
    }
    const dizi = (n, t, a, b) => { const l = []; for (let y = a; y <= b; y++) l.push([y, D.deger(n, t, y)]); return l; };

    function panel() {
      const p = $("panel");
      if (!st.sec || !D.ulke[st.sec]) {
        const hepsi = Object.keys(D.ulke).filter((n) => deger(n) !== null && (st.mod !== "d" || D.ulke[n].n[75] >= 1000)).sort((a, b) => deger(b) - deger(a));
        const bas = { g: L("En büyük paylar", "Largest shares"), n: L("En büyük paylar", "Largest shares"), kb: L("En yüksek", "Highest"), d: L("En çok artan", "Fastest growing") }[st.mod];
        const dug = (l) => `<div>${l.map((n) => `<button type="button" class="ghost" data-u="${n}" style="margin:0 6px 6px 0">${esc(D.ad(n))} · ${metin(deger(n))}</button>`).join("")}</div>`;
        p.innerHTML = (st.sec ? `<h2>${esc(fAd(st.sec))}</h2><p class="small muted">${L("Kaynaklarda bu yer için ayrı veri yok.", "The sources have no separate data for this place.")} <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></p>` : "")
          + `<h2>${st.yil} · ${bas}</h2>${dug(hepsi.slice(0, 10))}` + (st.mod === "d" ? `<h2>${L("En çok azalan", "Fastest shrinking")}</h2>${dug(hepsi.slice(-10).reverse())}<p class="small muted">${L("2025’te nüfusu bir milyonu aşan ülkeler.", "Countries with over a million people in 2025.")}</p>` : "");
      } else {
        const n = st.sec, u = D.ulke[n], sr = (t, y) => { const s = D.sira(n, t, y); return s === null ? "–" : G.en ? "#" + s : s + "."; };
        const sat = [
          [L("Üretim payı, SGP, 2022", "Output share, PPP, 2022"), "g", 2022, (v) => yuzde(v, 2)],
          [L("Üretim payı, cari dolar, 2025", "Output share, current dollars, 2025"), "c", 2025, (v) => yuzde(v, 2)],
          [L("Kişi başına üretim, SGP, 2022", "Output per person, PPP, 2022"), "kb", 2022, (v) => fmt(v) + " $"],
          [L("Nüfus, 2025", "Population, 2025"), "nm", 2025, G.kisi], [L("Nüfus, 2050", "Population, 2050"), "nm", 2050, G.kisi], [L("Nüfus, 2100", "Population, 2100"), "nm", 2100, G.kisi],
        ];
        p.innerHTML = `<h2>${esc(D.ad(n))}</h2>
          <div class="small muted">${st.yil}: ${metin(deger(n))} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>
          <table style="margin-top:8px"><thead><tr><th></th><th class="num">${L("Değer", "Value")}</th><th class="num">${L("Sıra", "Rank")}</th></tr></thead><tbody>
          ${sat.map(([a, t, y, f]) => { const v = D.deger(n, t, y); return `<tr><td>${a}</td><td class="num">${v === null ? "–" : f(v)}</td><td class="num">${sr(t, y)}</td></tr>`; }).join("")}
          <tr><td>${L("Ortanca yaş, 2025 → 2100", "Median age, 2025 → 2100")}</td><td class="num">${fmt(u.y[1])} → ${fmt(u.y[3])}</td><td></td></tr>
          <tr><td>${L("Doğurganlık, 1950 → 2025", "Fertility rate, 1950 → 2025")}</td><td class="num">${fmt(u.d[0], 1)} → ${fmt(u.d[1], 1)}</td><td></td></tr></tbody></table>
          ${mini(L("Üretim payı, SGP", "Output share, PPP"), dizi(n, "g", 1950, 2022), (v) => yuzde(v, 2))}
          ${mini(L("Nüfus", "Population"), dizi(n, "nm", 1950, 2100), G.kisi, 2023)}`;
      }
      const t = $("temizle"); if (t) t.onclick = (e) => { e.preventDefault(); sec(null); };
      p.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => sec(b.dataset.u)));
    }

    // Denetimler
    const yil = $("yil"), oynat = $("oynat"), yaz = L("▶ Beşer yıl oynat", "▶ Play in 5-year steps");
    let sayac = null;
    const dur = () => { clearInterval(sayac); sayac = null; oynat.textContent = yaz; };
    const git = (y) => { st.yil = y; yil.value = y; ciz(); };
    yil.oninput = () => { dur(); git(+yil.value); };
    oynat.onclick = () => {
      if (sayac) return dur();
      const { a, b } = MOD[st.mod]; let y = a; oynat.textContent = L("■ Durdur", "■ Stop");
      const adim = () => { git(Math.min(b, y)); if (y >= b) return dur(); y = Math.ceil((y + 1) / 5) * 5; };
      sayac = setInterval(adim, 900); adim();
    };
    const modSec = (m) => {
      dur(); st.mod = m; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.mode === m));
      yil.min = MOD[m].a; yil.max = MOD[m].b; git(m === "d" ? 2100 : m === "n" ? 2025 : 2022);
    };
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => modSec(b.dataset.mode)));
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => kimlik.has(ilk) || D.ulke[ilk];
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    boyutla();
  }
})();
