(() => {
  const G = window.MLT, { L, GRUP, esc, fmt, kisa, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg", HEP = [0, 1, 2], TR = "792";
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const st = { yil: 0, gr: new Set([0, 1]), ulke: TR };
  let D, K = null, GN = null;   // K: Fragile States Index, GN: gayrinizami çatışmalar

  Promise.all([
    fetch("data/multeci.json").then((r) => r.json()), KIRIK.yukle(),
    fetch("/gayrinizami/data/atlas.json").then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]).then(([d, k, g]) => {
    D = G.hazirla(d); K = k; GN = g && g.olay; st.yil = D.y1;
    document.querySelectorAll('[data-say="toplam"]').forEach((n) => (n.textContent = kisa(D.say(D.top, D.y1, [0, 1]))));
    kur(); ciz();
    new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ciz);
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(ciz, 150); });
  });

  const gr = () => HEP.filter((i) => st.gr.has(i));
  const ulkeler = () => Object.keys(D.ulke).filter(D.gercek);
  const sirali = (alan, y, g) => ulkeler().map((n) => [n, D.say(D.ulke[n][alan], y, g)]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  const akislar = (y, g) => D.akis.map((a) => ({ a, n: D.say(a.s, y, g) })).filter((x) => x.n).sort((p, q) => q.n - p.n);
  const lej = (l) => l.map((s) => `<span><i style="background:var(${s.c})"></i>${esc(s.ad)}</span>`).join("");
  function etkile(n, html) {
    const f = (ev) => G.ipucu(html, ev);
    n.addEventListener("pointermove", f); n.addEventListener("pointerdown", f);
    n.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") G.ipucu(null); });
  }

  function kur() {
    const y = $("yil"); y.min = D.y0; y.max = D.y1; y.value = st.yil; y.oninput = () => { st.yil = +y.value; secimli(); };
    G.gruplar($("gruplar"), st.gr, secimli);
    $("ulke").innerHTML = ulkeler().sort((a, b) => D.ad(a).localeCompare(D.ad(b), G.en ? "en" : "tr")).map((n) => `<option value="${n}"${n === TR ? " selected" : ""}>${esc(D.ad(n))}</option>`).join("");
    $("ulke").onchange = (e) => { st.ulke = e.target.value; yakin(); };
    document.querySelectorAll("[data-tablo]").forEach((b) => {
      const t = $(b.dataset.tablo), yaz = () => (b.textContent = t.hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
      yaz(); b.onclick = () => { t.hidden = !t.hidden; yaz(); };
    });
    $("leg1").innerHTML = lej(GRUP);
    $("ara").placeholder = L("Ülke ara…", "Search country…"); $("ara").setAttribute("aria-label", L("Akış dizininde ara", "Search the flow index")); $("ara").oninput = dizin;
    kutular(); bulgular(); zaman();
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }
  function ciz() { yillar(); secimli(); yakin(); }
  function secimli() {
    $("yilL").textContent = D.yilAd(st.yil); $("yil").setAttribute("aria-valuetext", D.yilAd(st.yil));
    const g = gr(), sat = (ad, s) => ({ ad, v: HEP.map((i) => (st.gr.has(i) ? s[i][st.yil - D.y0] : 0)) });
    cubuklar("g2", "tab2", sirali("c", st.yil, g).slice(0, 15).map(([n]) => sat(D.ad(n), D.ulke[n].c)), L("Köken ülkesi", "Country of origin"), bilinmeyen(g));
    cubuklar("g3", "tab3", sirali("g", st.yil, g).slice(0, 15).map(([n]) => sat(D.ad(n), D.ulke[n].g)), L("Barındıran ülke", "Host country"));
    cubuklar("g4", "tab4", akislar(st.yil, g).filter(({ a }) => D.gercek(a.o) && D.gercek(a.a)).slice(0, 20).map(({ a }) => sat(`${D.ad(a.o)} → ${D.ad(a.a)}`, a.s)), L("Akış", "Flow"));
    matris(g); dizin();
  }
  function bilinmeyen(g) {
    const n = D.say(D.ulke["X-UNK"].c, st.yil, g), t = D.say(D.top, st.yil, g);
    return t && n / t > .05 ? L(`Bu yıl kişilerin ${yuzde(100 * n / t)} kadarının kökeni kaynakta yok; grafikte gösterilmiyorlar.`, `The source gives no origin for ${yuzde(100 * n / t)} of people this year; they are not in the chart.`) : "";
  }

  function kutular() {
    const y = D.y1, i = y - D.y0, o = sirali("c", y, [0, 1])[0], h = sirali("g", y, [0, 1])[0];
    $("tiles").innerHTML = [
      [kisa(D.top[0][i]), L("mülteci", "refugees")], [kisa(D.top[2][i]), L("karar bekleyen sığınmacı", "asylum-seekers awaiting a decision")],
      [esc(D.ad(o[0])), L(`en çok kişinin geldiği ülke, ${kisa(o[1])}`, `main country of origin, ${kisa(o[1])}`)],
      [esc(D.ad(h[0])), L(`en çok kişiyi barındıran ülke, ${kisa(h[1])}`, `largest host, ${kisa(h[1])}`)],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${v}</div><div class="l">${a} · ${D.yilAd(y)}</div></div>`).join("");
  }

  // Yıllara göre yığılmış sütunlar. seri: [{ad, c, d: yıllık dizi}]
  function sutunlar(kutu, seri, etiket, H) {
    const box = $(kutu); box.innerHTML = "";
    const top = D.top[0].map((_, i) => seri.reduce((t, s) => t + s.d[i], 0)), enCok = Math.max(...top);
    if (!enCok) { box.innerHTML = `<p class="small muted">${L("Kayıt yok.", "No records.")}</p>`; return; }
    const W = box.clientWidth || 800, M = { t: 12, r: 8, b: 28, l: 62 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const ham = enCok / 4, us = 10 ** Math.floor(Math.log10(ham)), adim = Math.max(1, [1, 2, 2.5, 5, 10].find((x) => x * us >= ham) * us), tepe = Math.ceil(enCok / adim) * adim;
    const bw = iw / top.length, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": etiket }, box);
    for (let v = 0; v <= tepe + adim / 2; v += adim) {
      el("line", { x1: M.l, x2: M.l + iw, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = tepe >= 4e6 ? (v ? `${fmt(v / 1e6, adim % 1e6 ? 1 : 0)} ${L("mn", "m")}` : 0) : fmt(v, adim % 1 ? 1 : 0);
    }
    const ya = W < 560 ? 20 : 10;
    top.forEach((n, i) => {
      const x = M.l + i * bw, y = D.y0 + i; let alt = 0;
      if (y % ya === 0) el("text", { x: x + bw / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = y;
      seri.forEach((s) => { const v = s.d[i]; if (v) el("rect", { x: x + bw * .1, width: Math.max(1, bw * .8), y: Y(alt + v), height: Math.max(.5, Y(alt) - Y(alt + v)), fill: css(s.c) }, svg); alt += v; });
      etkile(el("rect", { x, y: M.t, width: bw, height: ih, fill: "transparent" }, svg), `<b>${D.yilAd(y)}</b> <span class="muted">· ${fmt(n)} ${L("kişi", "people")}</span>`
        + seri.filter((s) => s.d[i]).map((s) => `<div class="row"><span><i style="background:var(${s.c})"></i>${esc(s.ad)}</span><span>${fmt(s.d[i])}</span></div>`).join(""));
    });
  }
  function yillar() {
    sutunlar("g1", GRUP.map((g, i) => ({ ...g, d: D.top[i] })), L("Yıllara göre dünya toplamı", "World total by year"), 320);
    $("tab1").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th>${GRUP.map((g) => `<th class="num">${g.ad}</th>`).join("")}</tr></thead><tbody>${D.top[0].map((_, i) => `<tr><td>${D.yilAd(D.y0 + i)}</td>${HEP.map((g) => `<td class="num">${fmt(D.top[g][i])}</td>`).join("")}</tr>`).reverse().join("")}</tbody></table>`;
  }
  // Seçilen ülke: en büyük beş karşı ülke, kalanı "diğer"
  function yakin() {
    const RENK = ["--s1", "--s2", "--s3", "--s4", "--s5"], u = D.ulke[st.ulke];
    [["A", "g", "a", "o"], ["B", "c", "o", "a"]].forEach(([k, alan, ben, karsi]) => {
      const top = D.top[0].map((_, i) => HEP.reduce((t, g) => t + u[alan][g][i], 0));
      const l = D.akis.filter((x) => x[ben] === st.ulke).map((x) => ({ n: x[karsi], d: x.s[0].map((_, i) => x.s[0][i] + x.s[1][i] + x.s[2][i]) }));
      l.forEach((x) => (x.t = Math.max(...x.d))); l.sort((p, q) => q.t - p.t);
      const seri = l.slice(0, 5).map((x, i) => ({ ad: D.ad(x.n), c: RENK[i], d: x.d }));
      const kalan = top.map((t, i) => t - seri.reduce((s, x) => s + x.d[i], 0));
      if (kalan.some((v) => v > 0)) seri.push({ ad: L("Diğer", "Other"), c: "--axis", d: kalan });
      $("leg" + k).innerHTML = lej(seri);
      sutunlar("g" + k, seri, D.ad(st.ulke), 220);
    });
  }

  // Yatay yığılmış çubuklar. tab: [{ad, v: üç grubun sayısı}]
  function cubuklar(kutu, tablo, tab, baslik, not = "") {
    const box = $(kutu); box.innerHTML = "";
    const top = (r) => r.v[0] + r.v[1] + r.v[2];
    if (!tab.length) { box.innerHTML = `<p class="small muted">${not || L("Bu yıl için kayıt yok.", "No records for this year.")}</p>`; $(tablo).innerHTML = ""; return; }
    const W = box.clientWidth || 800, dar = W < 640, labW = dar ? 0 : 270, bh = 20, gap = dar ? 26 : 8, H = 6 + tab.length * (bh + gap), iw = W - labW - 84, enCok = Math.max(...tab.map(top));
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": baslik, style: "display:block" }, box);
    tab.forEach((r, i) => {
      const y = 6 + i * (bh + gap) + (dar ? 16 : 0); let x = labW;
      el("text", { x: dar ? 0 : labW - 12, y: dar ? y - 5 : y + bh / 2 + 4, "text-anchor": dar ? "start" : "end", "font-size": 13, fill: css("--ink") }, svg).textContent = r.ad;
      r.v.forEach((v, g) => { if (!v) return; const w = v / enCok * iw; el("rect", { x, y, width: Math.max(w - 1, .5), height: bh, rx: 2, fill: css(GRUP[g].c) }, svg); x += w; });
      el("text", { x: x + 6, y: y + bh / 2 + 4, "font-size": 12, fill: css("--ink-2") }, svg).textContent = fmt(top(r));
      etkile(el("rect", { x: 0, y: y - (dar ? 16 : 0), width: W, height: bh + (dar ? 16 : 0), fill: "transparent" }, svg), `<b>${esc(r.ad)}</b> <span class="muted">· ${D.yilAd(st.yil)}</span>` + r.v.map((v, g) => (v ? `<div class="row"><span><i style="background:var(${GRUP[g].c})"></i>${GRUP[g].ad}</span><span>${fmt(v)}</span></div>` : "")).join(""));
    });
    if (not) box.insertAdjacentHTML("beforeend", `<p class="small muted" style="margin:8px 0 0">${not}</p>`);
    $(tablo).innerHTML = `<table><thead><tr><th>${baslik}</th><th class="num">${L("Kişi", "People")}</th></tr></thead><tbody>${tab.map((r) => `<tr><td>${esc(r.ad)}</td><td class="num">${fmt(top(r))}</td></tr>`).join("")}</tbody></table>`;
  }

  const bolgeler = (y, g) => {
    const m = {}; G.BOLGELER.forEach((b) => (m[b] = Object.fromEntries(G.BOLGELER.map((c) => [c, 0]))));
    akislar(y, g).forEach(({ a, n }) => { const o = D.ulke[a.o].b, h = D.ulke[a.a].b; if (o && h) m[o][h] += n; });
    return m;
  };
  function matris(g) {
    const m = bolgeler(st.yil, g), B = G.BOLGELER;
    $("matris").innerHTML = `<table class="matris"><thead><tr><th>${L("Köken ↓ · yaşadığı bölge →", "Origin ↓ · lives in →")}</th>${B.map((b) => `<th>${G.bolgeAd(b)}</th>`).join("")}<th>${L("Kişi", "People")}</th></tr></thead><tbody>${B.map((o) => {
      const t = B.reduce((s, h) => s + m[o][h], 0);
      return `<tr><th>${G.bolgeAd(o)}</th>${B.map((h) => { const p = t ? 100 * m[o][h] / t : 0; return `<td style="background:color-mix(in srgb, var(--s1) ${Math.round(p * .7)}%, transparent)">${t ? yuzde(p) : "–"}</td>`; }).join("")}<td>${fmt(t)}</td></tr>`;
    }).join("")}</tbody></table>`;
  }

  // ---------- Bulgular (veri üzerinden hesaplanır) ----------
  function bulgular() {
    const y = D.y1, i = y - D.y0, g = [0, 1], top = D.say(D.top, y, g), c = sirali("c", y, g), alti = c.slice(0, 6), tr = D.ulke[TR];
    const m = bolgeler(y, g), hepsi = G.BOLGELER.reduce((s, o) => s + G.BOLGELER.reduce((t, h) => t + m[o][h], 0), 0), ayni = G.BOLGELER.reduce((s, b) => s + m[b][b], 0);
    const trD = tr.g[0], zirve = trD.indexOf(Math.max(...trD)), birinci = [];
    for (let k = D.y0; k <= y; k++) { const s = sirali("g", k, g)[0]; if (s && s[0] === TR) birinci.push(k); }
    const suriye = D.akis.find((a) => a.o === "760" && a.a === TR).s[0];
    const donus = D.top[0].map((_, k) => Object.values(D.ulke).reduce((s, u) => s + u.d[k], 0)), sd = D.ulke["760"].d, p25 = 2025 - D.y0;
    const sira = donus.slice(0, p25).filter((v) => v >= donus[p25]).length;
    const f = [
      [L("Altı ülke, toplamın büyük bölümünü oluşturuyor.", "Six countries account for most of the total."), L(
        `${D.yilAd(y)} itibarıyla mülteci ve uluslararası koruma ihtiyacı olanların ${yuzde(100 * alti.reduce((s, x) => s + x[1], 0) / top)} kadarı altı ülkeden: ${alti.map(([n, v]) => `${D.ad(n)} (${kisa(v)})`).join(", ")}.`,
        `As of ${D.yilAd(y)}, ${yuzde(100 * alti.reduce((s, x) => s + x[1], 0) / top)} of refugees and other people in need of protection came from ${alti.map(([n, v]) => `${D.ad(n)} (${kisa(v)})`).join(", ")}.`)],
      [L("Kaçanların çoğu kendi bölgesinde kalıyor.", "Most people stay in their own region."), L(
        `Kökeni bilinenlerin ${yuzde(100 * ayni / hepsi)} kadarı, geldiği ülkeyle aynı bölgede yaşıyor. Türkiye burada ${G.bolgeAd(tr.b)} bölgesinde sayılır.`,
        `${yuzde(100 * ayni / hepsi)} of those with a known origin live in the region they came from. Türkiye counts as ${G.bolgeAd(tr.b)} here.`)],
      birinci.length && [L("Türkiye yıllarca en çok kişiyi barındıran ülkeydi.", "Türkiye was the largest host for years."), L(
        `${birinci[0]}–${birinci[birinci.length - 1]} arasında ${birinci.length} yıl ilk sıradaydı. Mülteci sayısı ${D.y0 + zirve}’de ${kisa(trD[zirve])} ile zirve yaptı, ${D.yilAd(y)} itibarıyla ${kisa(trD[i])}.`,
        `It ranked first in ${birinci.length} years between ${birinci[0]} and ${birinci[birinci.length - 1]}. Its refugee population peaked at ${kisa(trD[zirve])} in ${D.y0 + zirve} and stood at ${kisa(trD[i])} by ${D.yilAd(y)}.`)],
      [L("Türkiye’deki Suriyelilerin sayısı 2021’den beri azalıyor.", "The number of Syrians in Türkiye has fallen since 2021."), L(
        `2021 sonunda ${kisa(suriye[2021 - D.y0])} idi, ${D.yilAd(y)} itibarıyla ${kisa(suriye[i])}. Azalmanın tamamı dönüş değildir; vatandaşlık, başka ülkeye geçiş ve kayıt güncellemeleri de sayıyı düşürür.`,
        `There were ${kisa(suriye[2021 - D.y0])} at the end of 2021 and ${kisa(suriye[i])} by ${D.yilAd(y)}. Not all of the fall is returns: naturalisation, onward movement and updated records also lower the figure.`)],
      [L("2025’te dönüşler hızlandı.", "Returns picked up in 2025."), L(
        `O yıl ${kisa(donus[p25])} mülteci ülkesine döndü; ${sira ? `bu, 1951’den beri görülen en yüksek ${sira + 1}. sayı` : "bu, verideki en yüksek sayı"}. Bunların ${kisa(sd[p25])} kadarı Suriyeliydi.`,
        `${kisa(donus[p25])} refugees went home that year, ${sira ? `the ${sira === 1 ? "second" : sira === 2 ? "third" : sira + 1 + "th"} highest figure since 1951` : "the highest figure in the data"}. About ${kisa(sd[p25])} of them were Syrians.`)],
      ...catisma(top), ...kirilganlik(),
    ].filter(Boolean);
    $("bulgular").innerHTML = f.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }
  function catisma(top) {
    if (!GN) return [];
    const y = D.y1, s = new Set(); GN.forEach((c) => { if ((c.s || y) >= y) c.u.forEach((u) => s.add(u)); });
    const n = [...s].reduce((t, u) => t + (D.ulke[u] ? D.say(D.ulke[u].c, y, [0, 1]) : 0), 0);
    return [[L("Kaçış ile süren çatışmalar büyük ölçüde örtüşüyor.", "Flight and ongoing conflict largely overlap."), L(
      `Kişilerin ${yuzde(100 * n / top)} kadarı, <a href="/gayrinizami/">Gayrinizami Harp Atlası</a>’nda bugün süren bir çatışma bulunan ülkelerden geliyor.`,
      `${yuzde(100 * n / top)} of people come from countries with an ongoing conflict in the <a href="/gayrinizami/">Irregular Warfare Atlas</a>.`)]];
  }
  function kirilganlik() {
    if (!K) return [];
    const y = K.y1, k = y - K.y0, top = D.say(D.top, y, [0, 1]), l = Object.keys(K.p).filter((n) => K.p[n][k] >= 90 && D.ulke[n]);
    const pay = (a) => yuzde(100 * l.reduce((t, n) => t + D.say(D.ulke[n][a], y, [0, 1]), 0) / top);
    return [[L("Kırılgan ülkeler hem kaynak hem sığınak.", "Fragile countries are both origins and hosts."), L(
      `${y} sonunda kişilerin ${pay("c")} kadarı kırılganlık puanı 90 ve üzeri olan ülkelerden geliyordu, ${pay("g")} kadarı da böyle bir ülkede yaşıyordu. Puan mülteci hareketlerini de ölçtüğü için bu bir neden-sonuç kanıtı değil.`,
      `At the end of ${y}, ${pay("c")} of people came from countries scoring 90 or more on fragility and ${pay("g")} lived in one. The score itself measures refugee movements, so this does not prove cause and effect.`)]];
  }

  function zaman() {
    const c = (n, y) => kisa(D.say(D.ulke[n].c, y, [0, 1])), d = (n, y) => kisa(D.ulke[n].d[y - D.y0]);
    const z = [
      ["1979–1980", "004", L("Afganistan", "Afghanistan"), L(`Sovyet müdahalesiyle kaçış başladı: 1979 sonunda ${c("004", 1979)}, bir yıl sonra ${c("004", 1980)}. Sayı 1990’da ${c("004", 1990)} oldu.`, `Flight grew with the Soviet intervention: ${c("004", 1979)} at the end of 1979 and ${c("004", 1980)} a year later. The figure reached ${c("004", 1990)} in 1990.`)],
      ["1992", "070", L("Bosna-Hersek", "Bosnia and Herzegovina"), L(`Savaşın ilk yılının sonunda ${c("070", 1992)} kişi ülke dışındaydı.`, `${c("070", 1992)} people were abroad at the end of the first year of the war.`)],
      ["1994", "646", L("Ruanda", "Rwanda"), L(`Soykırım ve iç savaş yılında mülteci sayısı ${c("646", 1993)} düzeyinden ${c("646", 1994)} düzeyine çıktı.`, `In the year of the genocide and civil war, the number of refugees rose from ${c("646", 1993)} to ${c("646", 1994)}.`)],
      ["2012–2015", "760", L("Suriye", "Syria"), L(`İç savaş büyüdükçe sayı 2012 sonunda ${c("760", 2012)}, 2015 sonunda ${c("760", 2015)} oldu.`, `As the civil war spread, the figure rose from ${c("760", 2012)} at the end of 2012 to ${c("760", 2015)} at the end of 2015.`)],
      ["2017", "104", L("Myanmar", "Myanmar"), L(`Arakan’daki askerî harekâttan kaçan Rohingyalar Bangladeş’e geçti; Myanmarlı mülteci sayısı bir yılda ${c("104", 2016)} düzeyinden ${c("104", 2017)} düzeyine çıktı.`, `Rohingya fleeing the army’s operation in Rakhine crossed into Bangladesh. Refugees from Myanmar went from ${c("104", 2016)} to ${c("104", 2017)} in a year.`)],
      ["2018", "862", "Venezuela", L(`Kaynak, ülke dışındaki Venezuelalıları ayrı bir grupta saymaya başladı: ${c("862", 2018)}. Tablodaki sıçramanın bir bölümü bu yöntem değişikliğinden.`, `The source began counting Venezuelans abroad in a separate group: ${c("862", 2018)}. Part of the jump comes from this change in method.`)],
      ["2022", "804", L("Ukrayna", "Ukraine"), L(`Rusya’nın geniş çaplı işgaliyle sayı bir yılda ${c("804", 2021)} düzeyinden ${c("804", 2022)} düzeyine çıktı.`, `With Russia’s full-scale invasion, the figure went from ${c("804", 2021)} to ${c("804", 2022)} in a year.`)],
      ["2023", "729", L("Sudan", "Sudan"), L(`Nisanda başlayan savaşla 2022 sonundaki ${c("729", 2022)}, bir yılda ${c("729", 2023)}, ${D.yilAd(D.y1)} itibarıyla ${c("729", D.y1)} oldu.`, `War broke out in April. The figure was ${c("729", 2022)} at the end of 2022, ${c("729", 2023)} a year later and ${c("729", D.y1)} by ${D.yilAd(D.y1)}.`)],
      ["2025", "760", L("Suriye’ye dönüş", "Return to Syria"), L(`Esad yönetiminin Aralık 2024’te devrilmesinden sonra bir yılda ${d("760", 2025)} mülteci döndü.`, `After the Assad government fell in December 2024, ${d("760", 2025)} refugees went back within a year.`)],
    ];
    $("zaman").innerHTML = z.map(([y, n, b, t]) => `<li><b>${y}, <a href="harita/#${n}">${b}</a></b>${t}</li>`).join("");
  }

  function dizin() {
    const kucuk = (s) => s.toLocaleLowerCase(G.en ? "en" : "tr"), q = kucuk($("ara").value.trim());
    const l = akislar(st.yil, gr()).filter(({ a }) => !q || kucuk(D.ad(a.o) + " " + D.ad(a.a)).includes(q)), ILK = 300;
    $("say").textContent = `${D.yilAd(st.yil)} · ${fmt(l.length)} ${L("akış", "flows")}${l.length > ILK ? L(`, en büyük ${ILK} tanesi`, `, largest ${ILK} shown`) : ""}`;
    const ad = (n) => (D.gercek(n) ? `<a href="harita/#${n}">${esc(D.ad(n))}</a>` : esc(D.ad(n)));
    $("liste").innerHTML = `<table><thead><tr><th>${L("Köken", "Origin")}</th><th>${L("Yaşadığı ülke", "Lives in")}</th><th class="num">${L("Kişi", "People")}</th></tr></thead><tbody>${l.slice(0, ILK).map(({ a, n }) => `<tr><td>${ad(a.o)}</td><td>${ad(a.a)}</td><td class="num">${fmt(n)}</td></tr>`).join("")}</tbody></table>`;
  }
})();
