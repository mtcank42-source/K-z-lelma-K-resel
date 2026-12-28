(() => {
  const BINS = [1, 3, 6, 11, 21];
  const COLORS = ["#0f4a96", "#1b64be", "#338ced", "#6aabf1", "#b6d5f8"];
  const ZERO = "#22313a", NODATA = "#1a252b";
  const state = { mode: "hedef", y0: 1946, y1: 2017, arcs: true, heavy: false, yurt: true, sel: null };
  const tip = document.getElementById("tip");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const showTip = (h, ev) => {
    tip.innerHTML = h; tip.style.display = "block";
    const r = tip.getBoundingClientRect();
    let x = ev.clientX + 14, y = ev.clientY + 14;
    if (x + r.width > innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = ev.clientY - r.height - 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  };
  const hideTip = () => (tip.style.display = "none");
  const fmtYrs = (ys) => {           // [1979,1980,1981,1985] -> "1979–1981, 1985"
    const out = []; let a = ys[0], p = ys[0];
    for (let i = 1; i <= ys.length; i++) {
      if (ys[i] === p + 1) { p = ys[i]; continue; }
      out.push(a === p ? a : `${a}–${p}`); a = p = ys[i];
    }
    return out.join(", ");
  };

  Promise.all([fetch("../data/harita.json").then((r) => r.json()), fetch("../data/yurtlar.json").then((r) => r.json()), KIRIK.yukle()])
    .then(([D, Y]) => init(D, Y));

  function init(D, Y) {
    const host = document.getElementById("map");
    const svg = d3.select(host).append("svg").attr("role", "img").attr("aria-label", "Vekalet desteği dünya haritası");
    const g = svg.append("g");
    const gC = g.append("g"), gY = g.append("g"), gA = g.append("g");
    const feats = topojson.feature(WORLD, WORLD.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
    const proj = d3.geoNaturalEarth1();
    const path = d3.geoPath(proj);
    const byIso = new Map(feats.map((f) => [f.id, f]));
    const centroid = (iso) => {
      const f = byIso.get(iso); if (!f) return null;
      if (f.geometry.type === "MultiPolygon") {   // en büyük parçanın merkezi
        const parts = f.geometry.coordinates.map((c) => ({ type: "Polygon", coordinates: c }));
        const big = parts.reduce((a, b) => (d3.geoArea(b) > d3.geoArea(a) ? b : a));
        return proj(d3.geoCentroid(big));
      }
      return proj(d3.geoCentroid(f));
    };

    const countries = gC.selectAll("path").data(feats).join("path").attr("class", "country")
      .on("pointermove", (ev, f) => {
        const v = value(f.id);
        showTip(`<b>${esc(f.properties.name)}</b><div class="muted">${kirik() ? KIRIK.metin(f.id, state.y1) : state.mode === "hedef"
          ? `${v} vekalet dyad-yılı · ${state.y0}–${state.y1}` : `${v} yıl rakip isyancılara destek · ${state.y0}–${state.y1}`}</div>`, ev);
      })
      .on("pointerleave", hideTip)
      .on("click", (ev, f) => { state.sel = state.sel === f.id ? null : f.id; render(); });
    const yurt = gY.selectAll("path").data(Y.features).join("path").attr("class", "yurt")
      .on("pointermove", (ev, f) => showTip(`<b>${esc(f.properties.grup)}</b> <span class="muted">· ${esc(f.properties.ulke)}</span><div>${esc(f.properties.isyanci.join(", "))}</div><div class="muted">Vekalet desteği: ${f.properties.bas}–${f.properties.son}</div>`, ev))
      .on("pointerleave", hideTip);

    function resize() {
      const w = host.clientWidth, h = host.clientHeight;
      svg.attr("viewBox", `0 0 ${w} ${h}`);
      proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: "FeatureCollection", features: feats });
      countries.attr("d", path); yurt.attr("d", path);
      render();
    }
    const zoom = d3.zoom().scaleExtent([1, 12]).on("zoom", (ev) => g.attr("transform", ev.transform));
    svg.call(zoom);
    document.getElementById("zin").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
    document.getElementById("zout").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
    document.getElementById("zreset").onclick = () => svg.transition().call(zoom.transform, d3.zoomIdentity);

    const kirik = () => state.mode === "kirilgan";
    const inRange = (y) => y >= state.y0 && y <= state.y1;
    const linkYears = (l) => l.yrs.filter(inRange);
    const activeLinks = () => D.links.filter((l) => linkYears(l).length && (!state.heavy || l.heavy));
    function value(iso) {
      if (state.mode === "hedef") {
        const c = D.cy[iso]; if (!c) return 0;
        let s = 0; for (const y in c) if (inRange(+y)) s += c[y][1];
        return s;
      }
      return activeLinks().filter((l) => l.s === iso).reduce((a, l) => a + linkYears(l).length, 0);
    }
    const color = (v) => { if (!v) return ZERO; let i = 0; while (i < BINS.length - 1 && v >= BINS[i + 1]) i++; return COLORS[i]; };

    function render() {
      countries.attr("fill", (f) => (kirik() ? KIRIK.renk(f.id, state.y1, COLORS, ZERO) : color(value(f.id)))).classed("sel", (f) => f.id === state.sel);
      yurt.attr("display", (f) => state.yurt && f.properties.son >= state.y0 && f.properties.bas <= state.y1 ? null : "none");
      const L = state.arcs ? activeLinks() : [];
      gA.selectAll("path").data(L, (l) => l.s + ">" + l.t).join("path").attr("class", "arc")
        .attr("d", (l) => {
          const a = centroid(l.s), b = centroid(l.t); if (!a || !b) return null;
          const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
          const mx = (a[0] + b[0]) / 2 - dy * 0.25, my = (a[1] + b[1]) / 2 + dx * 0.25;
          return d < 1 ? null : `M${a[0]},${a[1]}Q${mx},${my} ${b[0]},${b[1]}`;
        })
        .attr("stroke-width", (l) => (host.clientWidth < 600 ? 0.5 : 1) * (1.2 + Math.sqrt(linkYears(l).length) * 0.9))
        .classed("dim", (l) => state.sel && l.s !== state.sel && l.t !== state.sel)
        .on("pointermove", (ev, l) => showTip(`<b>${esc(l.sup)} → ${esc(l.loc)}</b><div>${esc(l.reb.join(", "))}</div><div class="muted">${fmtYrs(linkYears(l))} · ${esc(l.riv)}${l.heavy ? " · ağır destek" : ""}</div>`, ev))
        .on("pointerleave", hideTip);
      // hedef uçları
      gA.selectAll("circle").data(L.filter((l) => centroid(l.t)), (l) => l.s + ">" + l.t).join("circle")
        .attr("r", 2.6).attr("fill", "var(--s2)").attr("cx", (l) => centroid(l.t)[0]).attr("cy", (l) => centroid(l.t)[1])
        .attr("pointer-events", "none").attr("opacity", (l) => (state.sel && l.s !== state.sel && l.t !== state.sel ? 0.12 : 1));
      legend(); panel();
    }

    function legend() {
      const not = document.getElementById("kNot"); not.hidden = !kirik(); not.textContent = KIRIK.not(state.y1);
      document.getElementById("scale").innerHTML = [ZERO, ...COLORS].map((c) => `<span style="background:${c}"></span>`).join("");
      document.getElementById("scaleL").innerHTML = (kirik() ? KIRIK.olcek() : ["0", "1", "3", "6", "11", "21+"]).map((t) => `<span>${t}</span>`).join("");
    }

    function renderCountryTimeline(iso) {
      const yrs = {};
      for (let y = 1946; y <= 2017; y++) yrs[y] = { inC: 0, outC: 0 };
      const cy = D.cy[iso] || {};
      for (const y in cy) if (yrs[+y]) yrs[+y].inC += cy[y][1] || 0;
      D.links.filter((l) => l.s === iso && (!state.heavy || l.heavy)).forEach((l) => {
        l.yrs.forEach((y) => { if (yrs[y]) yrs[y].outC += 1; });
      });
      let maxV = 1;
      for (let y = 1946; y <= 2017; y++) maxV = Math.max(maxV, yrs[y].inC, yrs[y].outC);
      const W = 310, H = 74, padL = 4, padR = 4, barW = (W - padL - padR) / 72;
      const x0 = padL + (state.y0 - 1946) * barW, x1 = padL + (state.y1 - 1945) * barW;
      let bars = `<rect x="${x0.toFixed(1)}" y="4" width="${Math.max(2, x1 - x0).toFixed(1)}" height="${H - 20}" fill="var(--accent)" opacity="0.12"/>`;
      for (let y = 1946; y <= 2017; y++) {
        const x = padL + (y - 1946) * barW;
        const hi = (yrs[y].inC / maxV) * 24, ho = (yrs[y].outC / maxV) * 24;
        if (hi > 0) bars += `<rect x="${x.toFixed(1)}" y="${(32 - hi).toFixed(1)}" width="${Math.max(1.5, barW - 0.6).toFixed(1)}" height="${hi.toFixed(1)}" fill="var(--s2)"><title>${y}: ${yrs[y].inC} vekalet hedefi</title></rect>`;
        if (ho > 0) bars += `<rect x="${x.toFixed(1)}" y="34" width="${Math.max(1.5, barW - 0.6).toFixed(1)}" height="${ho.toFixed(1)}" fill="var(--s1)"><title>${y}: ${yrs[y].outC} isyancıya destek</title></rect>`;
      }
      return `<div style="margin:12px 0"><div class="small muted" style="margin-bottom:4px">1946–2017 zaman şeridi (turuncu: hedef · mavi: destekçi)</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:74px;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px">
          <line x1="${padL}" x2="${W - padR}" y1="33" y2="33" stroke="var(--grid)" stroke-width="1"/>
          ${bars}
          <text x="6" y="${H - 4}" font-size="10" fill="var(--ink-2)">1946</text>
          <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--ink-2)">1989</text>
          <text x="${W - 6}" y="${H - 4}" text-anchor="end" font-size="10" fill="var(--ink-2)">2017</text>
        </svg></div>`;
    }

    function renderCountryNetwork(iso, name, inn, out) {
      if (!inn.length && !out.length) return "";
      const inNodes = new Map(), outNodes = new Map();
      inn.forEach((l) => { const prev = inNodes.get(l.s) || { id: l.s, name: l.sup, yrs: 0 }; prev.yrs += linkYears(l).length; inNodes.set(l.s, prev); });
      out.forEach((l) => { const prev = outNodes.get(l.t) || { id: l.t, name: l.loc.split(":")[0], yrs: 0 }; prev.yrs += linkYears(l).length; outNodes.set(l.t, prev); });
      const ins = [...inNodes.values()].sort((a, b) => b.yrs - a.yrs).slice(0, 6);
      const outs = [...outNodes.values()].sort((a, b) => b.yrs - a.yrs).slice(0, 6);
      const rows = Math.max(ins.length, outs.length, 1);
      const W = 310, H = Math.max(100, rows * 28 + 24), cx = W / 2, cy = H / 2;
      let svgBody = "";
      ins.forEach((n, i) => {
        const y = ((i + 1) / (ins.length + 1)) * (H - 16) + 8;
        const sw = Math.min(4.5, 1 + Math.sqrt(n.yrs) * 0.6);
        svgBody += `<path d="M58,${y} Q${(58 + cx) / 2},${y} ${cx - 18},${cy}" fill="none" stroke="var(--s2)" stroke-width="${sw.toFixed(1)}" opacity="0.8"/>`;
        svgBody += `<g class="net-node" data-jump="${esc(n.id)}" style="cursor:pointer"><circle cx="54" cy="${y}" r="5" fill="var(--s2)"/><text x="46" y="${y + 3}" text-anchor="end" font-size="10" fill="var(--ink)">${esc(n.name.slice(0, 11))}</text></g>`;
      });
      outs.forEach((n, i) => {
        const y = ((i + 1) / (outs.length + 1)) * (H - 16) + 8;
        const sw = Math.min(4.5, 1 + Math.sqrt(n.yrs) * 0.6);
        svgBody += `<path d="M${cx + 18},${cy} Q${(W - 58 + cx) / 2},${y} ${W - 58},${y}" fill="none" stroke="var(--s1)" stroke-width="${sw.toFixed(1)}" opacity="0.8"/>`;
        svgBody += `<g class="net-node" data-jump="${esc(n.id)}" style="cursor:pointer"><circle cx="${W - 54}" cy="${y}" r="5" fill="var(--s1)"/><text x="${W - 46}" y="${y + 3}" text-anchor="start" font-size="10" fill="var(--ink)">${esc(n.name.slice(0, 11))}</text></g>`;
      });
      svgBody += `<rect x="${cx - 34}" y="${cy - 12}" width="68" height="24" rx="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>`;
      svgBody += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">${esc(name.slice(0, 12))}</text>`;
      return `<div style="margin:12px 0"><div class="small muted" style="margin-bottom:4px">İlişki ağı (düğüme tıklayarak geçiş yap)</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px;display:block;background:var(--page);border:1px solid var(--grid);border-radius:6px">${svgBody}</svg></div>`;
    }

    function panel() {
      const el = document.getElementById("panel");
      const L = activeLinks();
      if (!state.sel) {
        const S = D.stats, sups = new Set(L.map((l) => l.s)), tgts = new Set(L.map((l) => l.t));
        el.innerHTML = `<h2>${state.y0}–${state.y1}</h2>
          <div class="small">${L.length} destek ilişkisi · ${sups.size} destekçi ülke · ${tgts.size} hedef ülke</div>
          <h2>Coğrafi bulgular</h2>
          <div class="rel">Rakip destekçilerin <b>%${S.komsu_orani.rakip_destekci.toLocaleString("tr-TR")}</b>'i hedef ülkenin sınır komşusu (rakip olmayan destekçilerde %${S.komsu_orani.rakip_olmayan_destekci.toLocaleString("tr-TR")}).</div>
          <div class="rel">İsyancının etnik yurdu rakip bir devletin sınırına 100 km'den yakınsa vekalet oranı <b>%${S.etnik_yurt.vekalet_orani_yurt_rakip_sinirinda.toLocaleString("tr-TR")}</b>, değilse %${S.etnik_yurt.vekalet_orani_degil.toLocaleString("tr-TR")}.</div>
          <div class="rel muted">Bir ülkeye dokunarak o ülkenin destek verdiği ve aldığı ilişkileri, zaman şeridini ve ilişki ağını görebilirsin.</div>`;
        return;
      }
      const name = byIso.get(state.sel)?.properties.name || "";
      const out = L.filter((l) => l.s === state.sel), inn = L.filter((l) => l.t === state.sel);
      const row = (l, who) => `<div class="rel"><b>${esc(who)}</b> <span class="muted">· ${fmtYrs(linkYears(l))}</span><br>${esc(l.reb.join(", "))}<br><span class="muted small">${esc(l.loc)} · ${esc(l.riv)}</span></div>`;
      el.innerHTML = `<h2>${esc(name)}</h2>
        <div class="small muted">${kirik() ? "" : `${value(state.sel)} ${state.mode === "hedef" ? "vekalet dyad-yılı" : "yıl destek"} · `}${state.y0}–${state.y1} · <a href="#" id="clr">seçimi kaldır</a></div>
        ${renderCountryTimeline(state.sel)}
        ${renderCountryNetwork(state.sel, name, inn, out)}
        ${KIRIK.kutu(state.sel)}
        ${inn.length ? `<h2>Bu ülkedeki isyancılara destek verenler</h2>${inn.map((l) => row(l, l.sup)).join("")}` : ""}
        ${out.length ? `<h2>Bu ülkenin desteklediği isyancılar</h2>${out.map((l) => row(l, "→ " + l.loc.split(":")[0])).join("")}` : ""}
        ${!inn.length && !out.length ? `<div class="rel muted">Bu dönemde kayıtlı vekalet ilişkisi yok.</div>` : ""}`;
      document.getElementById("clr").onclick = (e) => { e.preventDefault(); state.sel = null; render(); };
      el.querySelectorAll("[data-jump]").forEach((n) => { n.onclick = () => { state.sel = n.dataset.jump; render(); }; });
    }

    // kontroller
    document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      state.mode = b.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    }));
    const y0 = document.getElementById("y0"), y1 = document.getElementById("y1");
    const syncYears = (src) => {
      let a = +y0.value, b = +y1.value;
      if (a > b) { if (src === y0) b = a; else a = b; }
      y0.value = state.y0 = a; y1.value = state.y1 = b;
      document.getElementById("y0l").textContent = a; document.getElementById("y1l").textContent = b;
      document.querySelectorAll("[data-p]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.p === `${a}-${b}`));
      render();
    };
    y0.addEventListener("input", () => syncYears(y0)); y1.addEventListener("input", () => syncYears(y1));
    document.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => {
      const [a, c] = b.dataset.p.split("-"); y0.value = a; y1.value = c; syncYears(null);
    }));
    document.getElementById("showArcs").onchange = (e) => { state.arcs = e.target.checked; render(); };
    document.getElementById("onlyHeavy").onchange = (e) => { state.heavy = e.target.checked; render(); };
    document.getElementById("showYurt").onchange = (e) => { state.yurt = e.target.checked; render(); };
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(resize, 150); });
    resize();
  }
})();
