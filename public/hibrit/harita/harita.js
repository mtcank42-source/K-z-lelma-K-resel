(() => {
  const G = window.HBR, { L, esc, fmt } = G;
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"];
  const ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  const KAT = {
    siber: { y0: 2000, y1: 2024, esik: [1, 5, 15, 40, 100], not: L("EuRepoC, 2000–2024. Kaynak ülke, atfedilen failin ülkesidir.", "EuRepoC, 2000–2024. The source country is that of the attributed initiator.") },
    bilgi: { y0: 2004, y1: 2026, esik: [1, 5, 20, 60, 150], not: L("DE-CONSPIRATOR. Kurumların kamuoyu önünde atfettiği bilgi manipülasyonu.", "DE-CONSPIRATOR. Information manipulation publicly attributed by institutions.") },
    hava: { y0: 2022, y1: 2026, esik: [1, 3, 6, 15, 30], not: L("Şubat 2022 – 1 Eylül 2026. Kaynak, cismin menşeidir; ihlallerin bir bölümü kasıtsız.", "February 2022 – 1 September 2026. The source is the object’s origin; some violations were not deliberate.") },
  };
  const YAY_SINIRI = 70, LISTE_SINIRI = 40;
  const st = { kat: "siber", mod: "hedef", y0: 2000, y1: 2024, yay: true, devlet: true, sec: null, hepsi: false };
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const acikMi = () => document.documentElement.getAttribute("data-theme") === "light";

  Promise.all([G.yukle("data/hibrit.json"), KIRIK.yukle()]).then(([D]) => basla(D)).catch(() => { $("panel").textContent = L("Veri yüklenemedi. Sayfayı yenile.", "The data could not be loaded. Please refresh the page."); });

  function basla(D) {
    const host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Hibrit harp olayları dünya haritası", "World map of hybrid warfare incidents"));
    const g = svg.append("g"), gU = g.append("g"), gK = g.append("g"), gY = g.append("g");
    const ulkeler = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    ulkeler.forEach((f) => { if (!f.id) f.id = f.properties.name === "Kosovo" ? "XKX" : "X-" + f.properties.name; });
    const kimlik = new Map(ulkeler.map((f) => [f.id, f]));
    // Haritada çizimi olmayan küçük ülkeler nokta olarak gösterilir
    const kucuk = Object.keys(D.ulke).filter((n) => D.ulke[n].k && !kimlik.has(n)).map((n) => ({ id: n, k: D.ulke[n].k }));
    const fAd = (n) => (D.ulke[n] ? D.ad(n) : kimlik.has(n) ? (kimlik.get(n).properties.name === "N. Cyprus" ? L("Kuzey Kıbrıs", "Northern Cyprus") : kimlik.get(n).properties.name) : n);
    const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj), merkezler = new Map(kucuk.map((x) => [x.id, x.k]));
    const merkez = (n) => {
      if (!merkezler.has(n)) {
        const f = kimlik.get(n); let k = null;
        if (f) {
          const p = f.geometry.type === "MultiPolygon"
            ? f.geometry.coordinates.map((c) => ({ type: "Polygon", coordinates: c })).reduce((a, b) => (d3.geoArea(b) > d3.geoArea(a) ? b : a)) : f;
          k = d3.geoCentroid(p);
        }
        merkezler.set(n, k);
      }
      const k = merkezler.get(n); return k && proj(k);
    };

    let liste = [], hedef = new Map(), kaynak = new Map(), baglar = [];
    function hesapla() {
      const K = KAT[st.kat], tam = st.y0 === K.y0 && st.y1 === K.y1;
      // Tarihsiz (ve başlangıçtan eski) kayıtlar yalnız bütün dönem seçiliyken sayılır
      liste = D[st.kat].filter((o) => { const y = G.yil(o); return (tam || (y >= st.y0 && y <= st.y1)) && (st.kat !== "siber" || !st.devlet || G.devlet(o)); });
      hedef = new Map(); kaynak = new Map(); const b = new Map(), art = (m, k) => m.set(k, (m.get(k) || 0) + 1);
      liste.forEach((o) => {
        o.h.forEach((n) => art(hedef, n)); o.k.forEach((n) => art(kaynak, n));
        o.k.forEach((s) => o.h.forEach((t) => { if (s !== t) art(b, s + ">" + t); }));
      });
      baglar = [...b].map(([k, n]) => ({ k, n, s: k.split(">")[0], t: k.split(">")[1] })).filter((l) => merkez(l.s) && merkez(l.t)).sort((x, y) => y.n - x.n);
    }
    const deger = (n) => (st.mod === "hedef" ? hedef : kaynak).get(n) || 0;
    const kirik = () => st.mod === "kirilgan";
    const renk = (n) => { if (kirik()) return KIRIK.renk(n, st.y1, acikMi() ? ACIK : KOYU, css("--bos")); const v = deger(n), E = KAT[st.kat].esik; if (!v) return css("--bos"); let i = 0; while (i < 4 && v >= E[i + 1]) i++; return (acikMi() ? ACIK : KOYU)[i]; };
    const etkiles = (s) => s
      .on("pointermove", (ev, f) => {
        if (ev.pointerType === "touch") return;
        G.ipucu(`<b>${esc(fAd(f.id))}</b><div class="muted">${kirik() ? KIRIK.metin(f.id, st.y1) + "<br>" : ""}${L("Hedef", "Targeted")}: ${fmt(hedef.get(f.id) || 0)} · ${L("Atfedilen", "Attributed")}: ${fmt(kaynak.get(f.id) || 0)}</div>`, ev);
      })
      .on("pointerleave", () => G.ipucu(null))
      .on("click", (ev, f) => sec(st.sec === f.id ? null : f.id, true));
    const uSec = etkiles(gU.selectAll("path").data(ulkeler).join("path").attr("class", "country"));
    const kSec = etkiles(gK.selectAll("circle").data(kucuk).join("circle").attr("class", "country").attr("r", 3.2));

    function sec(n, kaydir) {
      st.sec = n; st.hepsi = false; ciz();
      try { history.replaceState(null, "", n ? "#" + n : location.pathname); } catch (e) {}
      if (n && kaydir && innerWidth <= 820) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function boyutla() {
      const w = host.clientWidth, h = host.clientHeight;
      svg.attr("viewBox", `0 0 ${w} ${h}`);
      proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: "FeatureCollection", features: ulkeler });
      uSec.attr("d", path); kSec.attr("cx", (d) => proj(d.k)[0]).attr("cy", (d) => proj(d.k)[1]);
      ciz();
    }
    const zoom = ATLAS.zoom(host).scaleExtent([1, 12]).on("zoom", (ev) => { g.attr("transform", ev.transform); kSec.attr("r", 3.2 / Math.sqrt(ev.transform.k)); });
    svg.call(zoom);
    [["zin", L("Yakınlaştır", "Zoom in"), () => svg.transition().call(zoom.scaleBy, 1.6)], ["zout", L("Uzaklaştır", "Zoom out"), () => svg.transition().call(zoom.scaleBy, 1 / 1.6)],
      ["zreset", L("Haritayı sıfırla", "Reset map"), () => svg.transition().call(zoom.transform, d3.zoomIdentity)]].forEach(([id, ad, f]) => { $(id).setAttribute("aria-label", ad); $(id).onclick = f; });

    function ciz() {
      hesapla();
      uSec.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec);
      uSec.filter((f) => f.id === st.sec).raise();
      kSec.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec);
      const yay = !st.yay ? [] : st.sec ? baglar.filter((l) => l.s === st.sec || l.t === st.sec) : baglar.slice(0, YAY_SINIRI);
      const enCok = Math.max(1, ...yay.map((l) => l.n)), dar = host.clientWidth < 600 ? .6 : 1;
      gY.selectAll("path").data(yay, (l) => l.k).join("path").attr("class", "arc")
        .attr("d", (l) => {
          const a = merkez(l.s), b = merkez(l.t), dx = b[0] - a[0], dy = b[1] - a[1];
          return `M${a[0]},${a[1]}Q${(a[0] + b[0]) / 2 - dy * .25},${(a[1] + b[1]) / 2 + dx * .25} ${b[0]},${b[1]}`;
        })
        .attr("stroke-width", (l) => dar * (.7 + 5 * Math.sqrt(l.n / enCok))).style("opacity", st.sec ? .8 : .5)
        .on("pointermove", (ev, l) => G.ipucu(`<b>${esc(fAd(l.s))} → ${esc(fAd(l.t))}</b><div class="muted">${fmt(l.n)} ${L("olay", "incidents")}</div>`, ev))
        .on("pointerleave", () => G.ipucu(null));
      gY.selectAll("circle").data(yay, (l) => l.k).join("circle").attr("pointer-events", "none")
        .attr("r", 2.2 * dar).attr("fill", "var(--s2)").attr("cx", (l) => merkez(l.t)[0]).attr("cy", (l) => merkez(l.t)[1]);
      const E = KAT[st.kat].esik;
      $("kNot").hidden = !kirik(); $("kNot").textContent = KIRIK.not(st.y1);
      $("scale").innerHTML = [css("--bos"), ...(acikMi() ? ACIK : KOYU)].map((c) => `<span style="background:${c}"></span>`).join("");
      $("scaleL").innerHTML = (kirik() ? KIRIK.olcek() : ["0", ...E.map((e, i) => (i === 4 ? e + "+" : E[i + 1] - 1 === e ? e : `${e}–${E[i + 1] - 1}`))]).map((t) => `<span>${t}</span>`).join("");
      panel();
    }

    const alt = (o, ters) => {
      const u = (ters ? o.h : o.k).map(fAd), kim = u.slice(0, 4).join(", ") + (u.length > 4 ? ` +${u.length - 4}` : "");
      const tur = st.kat === "siber" ? G.YONTEM[o.y] : st.kat === "bilgi" ? o.b : o.e ? L("maddi etki var", "physical impact") : L("maddi etki yok", "no physical impact");
      return [G.tarih(o.t), kim ? (ters ? "→ " : "← ") + kim : st.kat === "siber" ? G.FAIL[G.fail(o)].ad : L("kaynak belirtilmemiş", "source not named"), tur].filter(Boolean).map(esc).join(" · ");
    };
    const satir = (ters) => (o) => `<div class="rel">${G.link(o.u || "", esc(o.a))}<br><span class="muted small">${alt(o, ters)}</span></div>`;
    const yeni = (l) => [...l].sort((a, b) => (a.t < b.t ? 1 : a.t > b.t ? -1 : 0));
    function panel() {
      const p = $("panel"), dugme = ([n, v]) => `<button type="button" class="ghost" data-u="${n}" style="margin:0 6px 6px 0">${esc(fAd(n))} · ${fmt(v)}</button>`;
      const ilk = (m) => [...m].sort((a, b) => b[1] - a[1]).slice(0, 8).map(dugme).join("");
      const donem = st.y0 === st.y1 ? st.y0 : `${st.y0}–${st.y1}`;
      if (!st.sec) {
        p.innerHTML = `<h2>${donem}</h2><div class="small">${fmt(liste.length)} ${L("olay", "incidents")} · ${hedef.size} ${L("hedef ülke", "target countries")}</div>
          ${hedef.size ? `<h2>${L("En çok hedef alınan", "Most targeted")}</h2><div>${ilk(hedef)}</div>` : ""}
          ${kaynak.size ? `<h2>${st.kat === "hava" ? L("Cismin menşei", "Origin of the object") : L("En çok atfedilen", "Most often attributed to")}</h2><div>${ilk(kaynak)}</div>` : ""}
          ${st.yay && baglar.length > YAY_SINIRI ? `<p class="small muted">${L(`Haritada en yoğun ${YAY_SINIRI} çizgi var. Bir ülke seçince onun bütün çizgileri görünür.`, `The map shows the ${YAY_SINIRI} busiest lines. Select a country to see all of its lines.`)}</p>` : ""}`;
      } else {
        const ic = yeni(liste.filter((o) => o.h.includes(st.sec))), dis = yeni(liste.filter((o) => o.k.includes(st.sec)));
        const blok = (ad, l, ters) => (l.length ? `<h2>${ad} · ${fmt(l.length)}</h2>${(st.hepsi ? l : l.slice(0, LISTE_SINIRI)).map(satir(ters)).join("")}` : "");
        p.innerHTML = `<h2>${esc(fAd(st.sec))}</h2><div class="small muted">${donem} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>
          ${KIRIK.kutu(st.sec)}
          ${blok(L("Bu ülkeyi hedef alan", "Targeting this country"), ic)}
          ${blok(st.kat === "hava" ? L("Bu ülke menşeli cisimler", "Objects originating here") : L("Bu ülkeye atfedilen", "Attributed to this country"), dis, true)}
          ${!st.hepsi && Math.max(ic.length, dis.length) > LISTE_SINIRI ? `<button type="button" class="ghost" id="tumu" style="margin-top:12px">${L("Bütün olayları göster", "Show all incidents")}</button>` : ""}
          ${!ic.length && !dis.length ? `<div class="rel muted">${L("Bu seçimde kayıtlı olay yok.", "No incidents recorded for this selection.")}</div>` : ""}`;
        $("temizle").onclick = (e) => { e.preventDefault(); sec(null); };
        if ($("tumu")) $("tumu").onclick = () => { st.hepsi = true; panel(); };
      }
      p.querySelectorAll("[data-u]").forEach((b) => (b.onclick = () => sec(b.dataset.u)));
    }

    // Denetimler
    const y0 = $("y0"), y1 = $("y1");
    y0.setAttribute("aria-label", L("Başlangıç yılı", "Start year")); y1.setAttribute("aria-label", L("Bitiş yılı", "End year"));
    function yillar(oynayan) {
      let a = +y0.value, b = +y1.value;
      if (a > b) { if (oynayan === y0) b = a; else a = b; }
      y0.value = st.y0 = a; y1.value = st.y1 = b; $("y0l").textContent = a; $("y1l").textContent = b;
      ciz();
    }
    y0.oninput = () => yillar(y0); y1.oninput = () => yillar(y1);
    function katman(k) {
      st.kat = k; st.hepsi = false; const K = KAT[k];
      [y0, y1].forEach((x) => { x.min = K.y0; x.max = K.y1; }); y0.value = K.y0; y1.value = K.y1;
      $("katNot").textContent = K.not; $("devletSatir").hidden = k !== "siber";
      document.querySelectorAll("[data-kat]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.kat === k));
      yillar();
    }
    document.querySelectorAll("[data-kat]").forEach((b) => (b.onclick = () => katman(b.dataset.kat)));
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      st.mod = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b)); ciz();
    }));
    $("yaylar").onchange = (e) => { st.yay = e.target.checked; ciz(); };
    $("devlet").onchange = (e) => { st.devlet = e.target.checked; ciz(); };
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => D.ulke[ilk] || kimlik.has(ilk);
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    katman("siber"); boyutla();
  }
})();
