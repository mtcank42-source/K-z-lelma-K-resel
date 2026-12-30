(() => {
  const NS = "http://www.w3.org/2000/svg";
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const fmt = (x, d = 0) => x.toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const tip = document.getElementById("tip");
  const showTip = (html, ev) => {
    tip.innerHTML = html; tip.style.display = "block";
    const r = tip.getBoundingClientRect();
    let x = ev.clientX + 14, y = ev.clientY + 14;
    if (x + r.width > innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = ev.clientY - r.height - 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  };
  const hideTip = () => (tip.style.display = "none");

  const SERIES = [
    { key: "sup", name: "İsyancıya devlet desteği", color: "--s1" },
    { key: "proxy", name: "Vekalet (rakip devlet desteği)", color: "--s2" },
    { key: "comp", name: "Rekabetçi müdahale", color: "--s3" },
  ];
  const GROUPS = ["Dış destek yok", "Rakip olmayan dış destek", "Vekalet", "Rekabetçi müdahale"];
  const OUTCOMES = [
    { k: "Hükümet zaferi", c: "--s1" }, { k: "İsyancı zaferi", c: "--s2" },
    { k: "Barış anlaşması", c: "--s3" }, { k: "Ateşkes", c: "--s4" },
    { k: "Düşük aktivite", c: "--s5" }, { k: "Aktör sona erdi", c: "--s6" },
  ];
  let DATA, CUSTOM_ROWS = null;

  fetch("data/vekalet.json").then((r) => r.json()).then((d) => {
    DATA = d;
    const sel = document.getElementById("region");
    Object.keys(d.yearly).sort((a, b) => a.localeCompare(b, "tr")).forEach((b) => sel.add(new Option(b, b)));
    sel.addEventListener("change", renderAll);
    const per = document.getElementById("period");
    if (per) per.addEventListener("change", renderAll);
    wireCsvExplorer();
    renderAll();
    renderRelations();
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", renderAll);
    new MutationObserver(renderAll).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let t, w = innerWidth; addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(renderAll, 150); });
  });

  document.querySelectorAll("[data-toggle]").forEach((b) => b.addEventListener("click", () => {
    const t = document.getElementById(b.dataset.toggle);
    t.hidden = !t.hidden; b.textContent = t.hidden ? "Tablo olarak göster" : "Tabloyu gizle";
  }));

  function periodBounds() {
    const p = document.getElementById("period")?.value || "all";
    if (p === "cold") return [1946, 1989];
    if (p === "post") return [1990, 2017];
    return [1946, 2017];
  }

  function renderTiles(rows) {
    const tot = rows.reduce((a, r) => ({ n: a.n + r.n, sup: a.sup + r.sup, proxy: a.proxy + r.proxy, comp: a.comp + r.comp }), { n: 0, sup: 0, proxy: 0, comp: 0 });
    const proxyPct = tot.n ? (100 * tot.proxy / tot.n) : 0;
    const rivalShare = tot.sup ? (100 * tot.proxy / tot.sup) : 0;
    const compPct = tot.n ? (100 * tot.comp / tot.n) : 0;
    const tilesEl = document.getElementById("tiles");
    tilesEl.innerHTML = [
      [fmt(tot.n), CUSTOM_ROWS ? "yüklenen dyad-yıl" : "isyancı–hükümet yılı"],
      ["%" + fmt(proxyPct, 1), "vekalet görülen dyad-yıl"],
      ["%" + fmt(rivalShare, 1), "devlet desteğinin hükümetin rakibinden gelen payı"],
      ["%" + fmt(compPct, 1), "rekabetçi müdahale oranı"],
    ].map(([v, l]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${l}</div></div>`).join("");
    const sum = document.getElementById("liveSummary");
    if (sum && rows.length) {
      sum.textContent = `${rows[0].year}–${rows[rows.length - 1].year} · ${fmt(tot.n)} dyad-yıl · ${fmt(tot.proxy)} vekalet`;
    }
  }

  function renderAll() {
    const r = document.getElementById("region").value;
    const rows = trendRows(r);
    renderTiles(rows);
    renderTrend(r, rows);
    renderOutcomes(r);
  }

  // ---------- 1. Çizgi grafik ----------
  function trendRows(region) {
    const [y0, y1] = periodBounds();
    if (CUSTOM_ROWS) {
      return CUSTOM_ROWS.filter((r) => r.year >= y0 && r.year <= y1)
        .map((o) => ({ ...o, p: { sup: 100 * o.sup / o.n, proxy: 100 * o.proxy / o.n, comp: 100 * o.comp / o.n } }));
    }
    const src = region ? [DATA.yearly[region]] : Object.values(DATA.yearly);
    const by = {};
    src.flat().forEach((r) => {
      if (r.year < y0 || r.year > y1) return;
      const o = (by[r.year] ||= { year: r.year, n: 0, sup: 0, proxy: 0, comp: 0 });
      o.n += r.n; o.sup += r.sup; o.proxy += r.proxy; o.comp += r.comp;
    });
    return Object.values(by).sort((a, b) => a.year - b.year)
      .map((o) => ({ ...o, p: { sup: 100 * o.sup / o.n, proxy: 100 * o.proxy / o.n, comp: 100 * o.comp / o.n } }));
  }

  function renderTrend(region, preRows) {
    const rows = preRows || trendRows(region);
    const box = document.getElementById("chart1"); box.innerHTML = "";
    if (!rows.length) { box.innerHTML = `<p class="small muted">Seçilen aralıkta veri bulunamadı.</p>`; return; }
    const W = box.clientWidth || 800, H = 320, M = { t: 14, r: W < 560 ? 16 : 150, b: 30, l: 40 };
    const iw = W - M.l - M.r, ih = H - M.t - M.b;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img",
      "aria-label": "Yıllara göre dış destek, vekalet ve rekabetçi müdahale oranları" }, box);
    const x0 = rows[0].year, x1 = Math.max(rows[rows.length - 1].year, x0 + 1);
    const X = (y) => M.l + (y - x0) / (x1 - x0) * iw;
    const Y = (v) => M.t + ih - v / 100 * ih;
    const g = el("g", {}, svg);
    [0, 25, 50, 75, 100].forEach((v) => {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis"), "stroke-width": 1 }, g);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, g).textContent = v + "%";
    });
    const step = Math.max(5, Math.ceil((x1 - x0) / (W < 560 ? 4 : 7) / 5) * 5);
    for (let y = Math.ceil(x0 / 5) * 5; y <= x1; y += step) {
      el("text", { x: X(y), y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, g).textContent = y;
    }
    if (!CUSTOM_ROWS && x0 <= 1974 && x1 >= 1975) {
      el("line", { x1: X(1974.5), x2: X(1974.5), y1: M.t, y2: M.t + ih, stroke: css("--axis"), "stroke-width": 1, "stroke-dasharray": "3 3" }, g);
      el("text", { x: X(1974.5) - 6, y: M.t + 12, "text-anchor": "end", "font-size": 11, fill: css("--ink-2") }, g).textContent = "NSA";
      el("text", { x: X(1974.5) + 6, y: M.t + 12, "font-size": 11, fill: css("--ink-2") }, g).textContent = "ESD";
    }
    const ends = [];
    SERIES.forEach((s) => {
      const d = rows.map((r, i) => `${i ? "L" : "M"}${X(r.year).toFixed(1)},${Y(r.p[s.key]).toFixed(1)}`).join("");
      el("path", { d, fill: "none", stroke: css(s.color), "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      const last = rows[rows.length - 1];
      ends.push({ s, y: Y(last.p[s.key]), v: last.p[s.key] });
    });
    // Doğrudan etiketler (sağ kenar), çakışmayı önle
    if (M.r > 100) {
      ends.sort((a, b) => a.y - b.y);
      for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
      ends.forEach((e) => {
        const short = { sup: "Devlet desteği", proxy: "Vekalet", comp: "Rekabetçi müdahale" }[e.s.key];
        el("text", { x: M.l + iw + 8, y: e.y + 4, "font-size": 12, fill: css("--ink") }, g).textContent = short;
      });
    }
    document.getElementById("legend1").innerHTML = SERIES.map((s) => `<span><i style="background:var(${s.color})"></i>${s.name}</span>`).join("");
    // Crosshair + tooltip
    const cross = el("line", { y1: M.t, y2: M.t + ih, stroke: css("--axis"), "stroke-width": 1, visibility: "hidden" }, svg);
    const dots = SERIES.map((s) => el("circle", { r: 4.5, fill: css(s.color), stroke: css("--surface"), "stroke-width": 2, visibility: "hidden" }, svg));
    const hit = el("rect", { x: M.l, y: M.t, width: iw, height: ih, fill: "transparent" }, svg);
    hit.addEventListener("pointermove", (ev) => {
      const pt = svg.getBoundingClientRect();
      const yr = Math.round(x0 + (ev.clientX - pt.left - M.l) / iw * (x1 - x0));
      const r = rows.find((o) => o.year === yr); if (!r) return;
      cross.setAttribute("x1", X(yr)); cross.setAttribute("x2", X(yr)); cross.setAttribute("visibility", "visible");
      SERIES.forEach((s, i) => { dots[i].setAttribute("cx", X(yr)); dots[i].setAttribute("cy", Y(r.p[s.key])); dots[i].setAttribute("visibility", "visible"); });
      showTip(`<b>${yr}</b> <span class="muted">· ${r.n} dyad</span>` + SERIES.map((s) =>
        `<div class="row"><span><i style="background:var(${s.color})"></i>${s.name}</span><span>%${fmt(r.p[s.key], 1)}</span></div>`).join(""), ev);
    });
    hit.addEventListener("pointerleave", () => { hideTip(); cross.setAttribute("visibility", "hidden"); dots.forEach((d) => d.setAttribute("visibility", "hidden")); });
    document.getElementById("table1").innerHTML = `<table><thead><tr><th>Yıl</th><th class="num">Dyad</th>${SERIES.map((s) => `<th class="num">${s.name}</th>`).join("")}</tr></thead><tbody>${rows.map((r) =>
      `<tr><td>${r.year}</td><td class="num">${r.n}</td>${SERIES.map((s) => `<td class="num">%${fmt(r.p[s.key], 1)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 2. Yığılmış yatay çubuk ----------
  function renderOutcomes(region) {
    const rows = DATA.outcomes.filter((r) => !region || r.bolge === region);
    const tab = GROUPS.map((g) => {
      const c = {}; OUTCOMES.forEach((o) => (c[o.k] = 0));
      rows.filter((r) => r.grup === g).forEach((r) => (c[r.sonuc] = (c[r.sonuc] || 0) + r.n));
      const n = Object.values(c).reduce((a, b) => a + b, 0);
      return { g, n, c };
    });
    const box = document.getElementById("chart2"); box.innerHTML = "";
    const W = box.clientWidth || 800, narrow = W < 560;
    const labW = narrow ? 0 : 230, barH = 30, gap = narrow ? 34 : 18, top = 6;
    const H = top + tab.length * (barH + gap) + 4;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Dış destek türüne göre çatışma sonuçları" }, box);
    const iw = W - labW - 8;
    tab.forEach((row, i) => {
      const y = top + i * (barH + gap) + (narrow ? 18 : 0);
      const lab = el("text", { x: narrow ? 0 : labW - 12, y: narrow ? y - 6 : y + barH / 2 + 4, "text-anchor": narrow ? "start" : "end", "font-size": 13, fill: css("--ink") }, svg);
      lab.textContent = row.g; const sub = el("tspan", { fill: css("--ink-2"), "font-size": 12 }, lab); sub.textContent = `  n=${row.n}`;
      if (!row.n) return;
      let x = labW;
      OUTCOMES.forEach((o, j) => {
        const v = row.c[o.k] / row.n, w = v * iw; if (w <= 0) return;
        const segW = Math.max(w - 2, 0.5);
        const last = OUTCOMES.slice(j + 1).every((oo) => !row.c[oo.k]);
        const r = el("rect", { x, y, width: segW, height: barH, fill: css(o.c), rx: last ? 4 : 0 }, svg);
        if (!last) { /* iç segmentler köşesiz */ }
        if (v >= 0.08) {
          const dark = o.k === "Ateşkes";
          el("text", { x: x + segW / 2, y: y + barH / 2 + 4, "text-anchor": "middle", "font-size": 12, fill: dark ? "#0b0b0b" : "#ffffff", "pointer-events": "none" }, svg).textContent = Math.round(v * 100) + "%";
        }
        const hitR = el("rect", { x, y: y - 4, width: Math.max(w, 6), height: barH + 8, fill: "transparent" }, svg);
        hitR.addEventListener("pointermove", (ev) => showTip(`<b>${row.g}</b><div class="row"><span><i style="background:var(${o.c})"></i>${o.k}</span><span>%${fmt(v * 100, 1)}</span></div><div class="muted">${row.c[o.k]} / ${row.n} epizot</div>`, ev));
        hitR.addEventListener("pointerleave", hideTip);
        x += w;
      });
    });
    document.getElementById("legend2").innerHTML = OUTCOMES.map((o) => `<span><i style="background:var(${o.c})"></i>${o.k}</span>`).join("");
    document.getElementById("table2").innerHTML = `<table><thead><tr><th>Grup</th><th class="num">n</th>${OUTCOMES.map((o) => `<th class="num">${o.k}</th>`).join("")}</tr></thead><tbody>${tab.map((r) =>
      `<tr><td>${r.g}</td><td class="num">${r.n}</td>${OUTCOMES.map((o) => `<td class="num">${r.n ? "%" + fmt(100 * r.c[o.k] / r.n, 1) : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 3. Vekalet ilişkileri tablosu ----------
  function renderRelations() {
    const q = document.getElementById("q"), box = document.getElementById("rel"), cnt = document.getElementById("qcount");
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const draw = () => {
      const k = q.value.trim().toLocaleLowerCase("tr");
      const rows = DATA.relations.filter((r) => !k || [r.destekci, r.location, r.isyancilar, r.rivalry_name, r.bolge].join(" ").toLocaleLowerCase("tr").includes(k));
      cnt.textContent = `${rows.length} ilişki`;
      box.innerHTML = `<table><thead><tr><th>Destekçi</th><th>Çatışma</th><th>İsyancı(lar)</th><th>Rekabet</th><th class="num">Dönem</th><th class="num">Yıl</th></tr></thead><tbody>${rows.map((r) =>
        `<tr><td>${esc(r.destekci)}</td><td>${esc(r.location)}</td><td>${esc(r.isyancilar)}</td><td class="muted">${esc(r.rivalry_name)}</td><td class="num">${r.bas}–${r.son}</td><td class="num">${r.yil}</td></tr>`).join("")}</tbody></table>`;
    };
    q.addEventListener("input", draw); draw();
  }

  function wireCsvExplorer() {
    const inp = document.getElementById("csvUpload");
    const sampleBtn = document.getElementById("csvSample");
    const resetBtn = document.getElementById("csvReset");
    const status = document.getElementById("csvStatus");
    if (!inp) return;

    const parseCsv = (text) => {
      const lines = text.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) return [];
      const sep = lines[0].includes(";") ? ";" : ",";
      const hdr = lines[0].split(sep).map((h) => h.trim().toLowerCase());
      const yi = hdr.findIndex((h) => h === "year" || h === "yil");
      if (yi < 0) return [];
      const ni = hdr.findIndex((h) => h === "n" || h === "dyad");
      const si = hdr.findIndex((h) => h === "sup" || h === "destek");
      const pi = hdr.findIndex((h) => h === "proxy" || h === "vekalet");
      const ci = hdr.findIndex((h) => h === "comp" || h === "rekabet");
      const by = {};
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(sep).map((c) => c.trim());
        const yr = parseInt(cols[yi], 10);
        if (!Number.isFinite(yr) || yr < 1800 || yr > 2100) continue;
        const o = (by[yr] ||= { year: yr, n: 0, sup: 0, proxy: 0, comp: 0 });
        o.n += ni >= 0 ? (parseFloat(cols[ni]) || 1) : 1;
        o.sup += si >= 0 ? (parseFloat(cols[si]) || 0) : 0;
        o.proxy += pi >= 0 ? (parseFloat(cols[pi]) || 0) : 0;
        o.comp += ci >= 0 ? (parseFloat(cols[ci]) || 0) : 0;
      }
      return Object.values(by).sort((a, b) => a.year - b.year);
    };

    inp.addEventListener("change", () => {
      const file = inp.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const rows = parseCsv(String(reader.result || ""));
        if (!rows.length) {
          status.textContent = "Geçerli bir year/yil sütunu bulunamadı.";
          return;
        }
        CUSTOM_ROWS = rows;
        resetBtn.hidden = false;
        status.textContent = `${file.name} yüklendi (${rows.length} yıl)`;
        renderAll();
      };
      reader.readAsText(file, "utf-8");
    });

    sampleBtn?.addEventListener("click", () => {
      const csv = "year,n,sup,proxy,comp\n2015,40,18,10,4\n2016,42,20,12,5\n2017,45,22,13,6\n2018,43,19,11,5\n2019,41,17,9,4\n2020,44,21,12,6\n";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      a.download = "ornek_vekalet_verisi.csv";
      a.click();
    });

    resetBtn?.addEventListener("click", () => {
      CUSTOM_ROWS = null;
      inp.value = "";
      resetBtn.hidden = true;
      status.textContent = "";
      renderAll();
    });
  }
})();
