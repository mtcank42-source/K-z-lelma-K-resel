(() => {
  const G = window.GNH, { L, TUR, SONUC, esc } = G;
  const BASLA = 1808, BIT = 2026;
  const ESIK = [1, 2, 3, 5, 8];
  // Tek renk tonu; koyu temada az → koyu, açık temada az → açık
  const KOYU = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"];
  const ACIK = ["#a9cdf6", "#6aabf1", "#338ced", "#1b64be", "#0f4a96"];
  const st = { mod: "hedef", y0: BASLA, y1: BIT, tur: "", yay: true, suren: false, sec: null };
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const acikMi = () => document.documentElement.getAttribute("data-theme") === "light";

  Promise.all([fetch("data/atlas.json").then((r) => r.json()), KIRIK.yukle()]).then(([D]) => basla(D));

  function basla(D) {
    const O = D.olay;
    O.forEach((o) => { o.son = o.s || G.SON; });
    const ad = (n) => (D.ulke[n] ? (G.en ? D.ulke[n].en : D.ulke[n].tr) : null);
    const host = $("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", L("Gayrinizami çatışmalar dünya haritası", "World map of irregular conflicts"));
    const g = svg.append("g"), gU = g.append("g"), gY = g.append("g");
    const ulkeler = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    ulkeler.forEach((f) => { if (!f.id) f.id = f.properties.name === "Kosovo" ? "XKX" : "X-" + f.properties.name; });
    const fAd = (f) => ad(f.id) || (f.properties.name === "N. Cyprus" ? L("Kuzey Kıbrıs", "Northern Cyprus") : f.properties.name);
    const kimlik = new Map(ulkeler.map((f) => [f.id, f]));
    const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj);
    const merkezler = new Map();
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

    const uyar = (o) => o.b <= st.y1 && o.son >= st.y0 && (!st.tur || o.t === st.tur) && (!st.suren || !o.s);
    let liste = [], hedef = new Map(), veren = new Map(), baglar = [];
    function hesapla() {
      liste = O.filter(uyar); hedef = new Map(); veren = new Map(); const b = new Map();
      liste.forEach((o) => {
        o.u.forEach((n) => hedef.set(n, (hedef.get(n) || 0) + 1));
        new Set(o.ds.map((d) => d.n).filter(Boolean)).forEach((n) => {
          veren.set(n, (veren.get(n) || 0) + 1);
          if (n === o.u[0]) return;
          const k = n + ">" + o.u[0], x = b.get(k) || { k, s: n, t: o.u[0], l: [] };
          x.l.push(o); b.set(k, x);
        });
      });
      baglar = [...b.values()];
    }
    const deger = (n) => (st.mod === "hedef" ? hedef : veren).get(n) || 0;
    const kirik = () => st.mod === "kirilgan";
    const renk = (n) => {
      const R = acikMi() ? ACIK : KOYU; if (kirik()) return KIRIK.renk(n, st.y1, R, css("--bos"));
      const v = deger(n); if (!v) return css("--bos"); let i = 0; while (i < ESIK.length - 1 && v >= ESIK[i + 1]) i++; return R[i];
    };

    const uSec = gU.selectAll("path").data(ulkeler).join("path").attr("class", "country")
      .on("pointermove", (ev, f) => {
        if (ev.pointerType === "touch") return;
        G.ipucu(`<b>${esc(fAd(f))}</b><div class="muted">${kirik() ? KIRIK.metin(f.id, st.y1) : `${deger(f.id)} ${st.mod === "hedef" ? L("çatışma", "conflicts") : L("çatışmada destek", "conflicts supported")} · ${st.y0}–${st.y1}`}</div>`, ev);
      })
      .on("pointerleave", () => G.ipucu(null))
      .on("click", (ev, f) => sec(st.sec === f.id ? null : f.id, true));

    function sec(n, kaydir) {
      st.sec = n; ciz();
      try { history.replaceState(null, "", n ? "#" + n : location.pathname); } catch (e) {}
      if (n && kaydir && innerWidth <= 820) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function boyutla() {
      const w = host.clientWidth, h = host.clientHeight;
      svg.attr("viewBox", `0 0 ${w} ${h}`);
      proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: "FeatureCollection", features: ulkeler });
      uSec.attr("d", path); ciz();
    }
    const zoom = ATLAS.zoom(host).scaleExtent([1, 12]).on("zoom", (ev) => g.attr("transform", ev.transform));
    svg.call(zoom);
    $("zin").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
    $("zout").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
    $("zreset").onclick = () => svg.transition().call(zoom.transform, d3.zoomIdentity);
    $("zin").setAttribute("aria-label", L("Yakınlaştır", "Zoom in")); $("zout").setAttribute("aria-label", L("Uzaklaştır", "Zoom out")); $("zreset").setAttribute("aria-label", L("Haritayı sıfırla", "Reset map"));

    function ciz() {
      hesapla();
      uSec.attr("fill", (f) => renk(f.id)).classed("sel", (f) => f.id === st.sec);
      uSec.filter((f) => f.id === st.sec).raise();
      const ilgili = (l) => !st.sec || l.s === st.sec || l.t === st.sec;
      gY.selectAll("path").data(st.yay ? baglar.filter((l) => merkez(l.s) && merkez(l.t)) : [], (l) => l.k).join("path").attr("class", "arc")
        .attr("d", (l) => {
          const a = merkez(l.s), b = merkez(l.t), dx = b[0] - a[0], dy = b[1] - a[1];
          return `M${a[0]},${a[1]}Q${(a[0] + b[0]) / 2 - dy * .25},${(a[1] + b[1]) / 2 + dx * .25} ${b[0]},${b[1]}`;
        })
        .attr("stroke-width", (l) => (host.clientWidth < 600 ? .6 : 1) * (.8 + Math.sqrt(l.l.length) * .7))
        .style("opacity", (l) => (st.sec ? (ilgili(l) ? .95 : .05) : baglar.length > 60 ? .4 : .75))
        .on("pointermove", (ev, l) => G.ipucu(`<b>${esc(ad(l.s))} → ${esc(ad(l.t))}</b>` + l.l.slice(0, 6).map((o) => `<div>${esc(G.ad(o))} <span class="muted">${G.yillar(o)}</span></div>`).join("") + (l.l.length > 6 ? `<div class="muted">+${l.l.length - 6}</div>` : ""), ev))
        .on("pointerleave", () => G.ipucu(null));
      gY.selectAll("circle").data(st.yay ? baglar.filter((l) => merkez(l.s) && merkez(l.t)) : [], (l) => l.k).join("circle").attr("pointer-events", "none")
        .attr("r", host.clientWidth < 600 ? 1.4 : 2.4).attr("fill", "var(--s2)").attr("cx", (l) => merkez(l.t)[0]).attr("cy", (l) => merkez(l.t)[1]).attr("opacity", (l) => (ilgili(l) ? 1 : .08));
      $("scale").innerHTML = [css("--bos"), ...(acikMi() ? ACIK : KOYU)].map((c) => `<span style="background:${c}"></span>`).join("");
      $("kNot").hidden = !kirik();
      $("kNot").textContent = KIRIK.not(st.y1);
      $("scaleL").innerHTML = (kirik() ? KIRIK.olcek() : ["0", "1", "2", "3–4", "5–7", "8+"]).map((t) => `<span>${t}</span>`).join("");
      panel();
    }

    const satir = (o, ulke) => `<div class="rel"><b>${esc(G.ad(o))}</b> <span class="muted">· ${G.yillar(o)}${ulke ? " · " + esc(o.u.map(ad).join(", ")) : ""}</span><br>
      <i style="background:var(${SONUC[o.o].c})"></i>${G.sonuc(o)} <span class="muted">· ${TUR[o.t].ad}</span><br>${esc(G.not(o))}<br><span class="muted small">${L("Dış destek", "Outside support")}: ${esc(G.destek(o))}<br>${G.kaynak(o)}</span></div>`;
    function serit(n) {
      const l = O.filter((o) => o.u.includes(n)); if (!l.length) return "";
      const W = 310, sh = 8, H = l.length * sh + 24, X = (y) => 4 + (y - BASLA) / (BIT + 1 - BASLA) * (W - 8);
      return `<div style="margin:12px 0"><div class="small muted" style="margin-bottom:4px">${L("1808–2026 zaman şeridi, renkler sonucu gösterir", "1808–2026 timeline, colours show the outcome")}</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px" aria-hidden="true">
        <rect x="${X(st.y0)}" y="2" width="${Math.max(2, X(st.y1 + 1) - X(st.y0))}" height="${H - 18}" fill="var(--accent)" opacity=".12"/>
        ${l.map((o, i) => `<rect x="${X(o.b)}" y="${5 + i * sh}" width="${Math.max(3, X(o.son + 1) - X(o.b))}" height="5" rx="2" fill="var(${SONUC[o.o].c})"/>`).join("")}
        ${[1808, 1900, 1950, 2000].map((y) => `<text x="${X(y)}" y="${H - 4}" font-size="10" fill="var(--ink-2)">${y}</text>`).join("")}</svg></div>`;
    }
    function panel() {
      const p = $("panel");
      if (!st.sec) {
        const sirali = [...hedef].sort((a, b) => b[1] - a[1]).slice(0, 8), ver = [...veren].sort((a, b) => b[1] - a[1]).slice(0, 8);
        const dugme = ([n, v]) => `<button type="button" class="ghost" data-u="${n}" style="margin:0 6px 6px 0">${esc(ad(n))} · ${v}</button>`;
        p.innerHTML = `<h2>${st.y0}–${st.y1}</h2><div class="small">${liste.length} ${L("çatışma", "conflicts")} · ${hedef.size} ${L("ülke", "countries")} · ${veren.size} ${L("destekçi devlet", "supporting states")}</div>
          ${sirali.length ? `<h2>${L("En çok çatışma yaşanan", "Most conflicts")}</h2><div>${sirali.map(dugme).join("")}</div>` : ""}
          ${ver.length ? `<h2>${L("En çok destek veren", "Most frequent supporters")}</h2><div>${ver.map(dugme).join("")}</div>` : ""}`;
      } else {
        const ic = liste.filter((o) => o.u.includes(st.sec)), dis = liste.filter((o) => o.ds.some((d) => d.n === st.sec) && !o.u.includes(st.sec));
        p.innerHTML = `<h2>${esc(fAd(kimlik.get(st.sec)))}</h2>
          <div class="small muted">${ic.length} ${L("çatışma", "conflicts")} · ${dis.length} ${L("çatışmada destek", "conflicts supported")} · ${st.y0}–${st.y1} · <a href="#" id="temizle">${L("seçimi kaldır", "clear selection")}</a></div>
          ${serit(st.sec)}
          ${KIRIK.kutu(st.sec)}
          ${ic.length ? `<h2>${L("Bu ülkedeki çatışmalar", "Conflicts in this country")}</h2>${ic.map((o) => satir(o)).join("")}` : ""}
          ${dis.length ? `<h2>${L("Bu devletin desteklediği isyancılar", "Insurgents this state supported")}</h2>${dis.map((o) => satir(o, true)).join("")}` : ""}
          ${!ic.length && !dis.length ? `<div class="rel muted">${L("Bu seçimde kayıtlı çatışma yok.", "No conflicts recorded for this selection.")}</div>` : ""}`;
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
      let y = 1810; oynat.textContent = L("■ Durdur", "■ Stop");
      const adim = () => { y0.value = y; y1.value = Math.min(BIT, y + 9); yillar(); if (y + 9 >= BIT) return dur(); y += 10; };
      sayac = setInterval(adim, 1300); adim();
    };
    document.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
      st.mod = b.dataset.mode; document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b)); ciz();
    }));
    $("tur").innerHTML = `<option value="">${L("Bütün amaçlar", "All aims")}</option>` + Object.keys(TUR).map((k) => `<option value="${k}">${TUR[k].ad}</option>`).join("");
    $("tur").onchange = (e) => { st.tur = e.target.value; ciz(); };
    $("yaylar").onchange = (e) => { st.yay = e.target.checked; ciz(); };
    $("suren").onchange = (e) => { st.suren = e.target.checked; ciz(); };
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    ATLAS.boyut(host, boyutla);
    const varMi = (ilk) => kimlik.has(ilk);
    ATLAS.ulke(varMi, (n) => sec(n));
    if (varMi(location.hash.slice(1))) st.sec = location.hash.slice(1);
    boyutla();
  }
})();
