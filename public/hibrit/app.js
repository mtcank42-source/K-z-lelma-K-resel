(() => {
  const G = window.HBR, { L, FAIL, YONTEM, SEKTOR, KONU, CISIM, MENSEI, esc, fmt, yuzde } = G;
  const NS = "http://www.w3.org/2000/svg";
  const $ = (id) => document.getElementById(id);
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };
  const TR = "792", RUS = "643", CIN = "156";
  const KATMAN = { siber: L("Siber", "Cyber"), bilgi: L("Bilgi", "Information"), hava: L("Hava sahası", "Airspace") };
  // Yıl grafiğinin iki görünümü: dilimler alttan üste yığılır
  const YIL = {
    siber: {
      a: 2010, b: 2024, dilim: FAIL, sinif: G.fail,
      not: L("Siber olaylar, atfedilen faile göre. Kritik altyapıya yönelik bütün saldırılar Şubat 2023’ten beri sayıldığı için eğilimi en alttaki devlet diliminden izlemek daha doğru.",
        "Cyber incidents by attributed initiator. All attacks on critical infrastructure have been counted since February 2023, so the state segment at the bottom is the better guide to the trend."),
    },
    bilgi: {
      a: 2010, b: 2026,
      dilim: {
        R: { c: "--s2", ad: L("Rusya", "Russia") }, C: { c: "--s4", ad: L("Çin", "China") },
        X: { c: "--s3", ad: L("Diğer devletler", "Other states") }, N: { c: "--axis", ad: L("Devlet belirtilmemiş", "No state named") },
      },
      sinif: (o) => (!o.k.length ? "N" : o.k.includes(RUS) ? "R" : o.k.includes(CIN) ? "C" : "X"),
      not: L("Kurumların kamuoyu önünde atfettiği bilgi manipülasyonu olayları, olayın gerçekleştiği yıla göre. Son yıllar eksik: olaylar raporlara çoğu zaman bir iki yıl gecikmeyle giriyor.",
        "Information manipulation incidents publicly attributed by institutions, by the year they took place. Recent years are incomplete: incidents often reach the reports a year or two late."),
    },
  };
  const st = { yil: "siber", matris: "siber", sinir: 100 };
  let D;

  const say = (l, f) => { const m = new Map(); l.forEach((o) => [].concat(f(o)).forEach((k) => m.set(k, (m.get(k) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1]); };
  const lej = (d) => Object.values(d).map((s) => `<span><i style="background:var(${s.c})"></i>${s.ad}</span>`).join("");
  const adlar = (l) => (l.length > 4 ? l.slice(0, 4).map(D.ad).join(", ") + ` +${l.length - 4}` : l.map(D.ad).join(", "));

  G.yukle("data/hibrit.json").then((d) => {
    D = d;
    kutular(); segler(); dagilim(); saha(); turkiye(); bulgular(); dizinKur();
    yillar(); matris();
    new MutationObserver(() => { yillar(); matris(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let t, w = innerWidth;
    addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(t); t = setTimeout(yillar, 150); });
    addEventListener("pointerdown", (e) => { if (!e.target.closest("[data-ip]")) G.ipucu(null); });
    addEventListener("scroll", () => G.ipucu(null), { passive: true });
  }).catch(() => { $("tiles").innerHTML = `<p>${L("Veri yüklenemedi. Sayfayı yenile.", "The data could not be loaded. Please refresh the page.")}</p>`; });

  function kutular() {
    $("tiles").innerHTML = [
      [D.siber.length, L("siber olay, 2000–2024", "cyber incidents, 2000–2024")],
      [D.bilgi.length, L("bilgi manipülasyonu olayı", "information manipulation incidents")],
      [D.hava.length, L("hava sahası ihlali, 2022–2026", "airspace violations, 2022–2026")],
      [D.gemi.length, L("gölge filo gemisine müdahale", "shadow fleet boardings")],
      [D.sabotaj.length, L("sabotaj ya da casusluk için devşirme", "recruitments for sabotage or spying")],
    ].map(([v, a]) => `<div class="card tile"><div class="v">${fmt(v)}</div><div class="l">${a}</div></div>`).join("");
  }

  function segler() {
    const seg = (id, anahtar, ad, ciz) => {
      const yaz = () => ($(id).innerHTML = ["siber", "bilgi"].map((k) => `<button type="button" data-k="${k}" aria-pressed="${st[anahtar] === k}">${KATMAN[k]}</button>`).join(""));
      $(id).setAttribute("aria-label", ad); yaz();
      $(id).onclick = (e) => {
        const b = e.target.closest("[data-k]"); if (!b) return;
        st[anahtar] = b.dataset.k;
        $(id).querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        ciz();
      };
    };
    seg("segYil", "yil", L("Yıl grafiğinin katmanı", "Layer of the yearly chart"), yillar);
    seg("segMatris", "matris", L("Tablonun katmanı", "Layer of the table"), matris);
    const b = $("tabloDugme"), yaz = () => (b.textContent = $("tab1").hidden ? L("Tablo olarak göster", "Show as table") : L("Tabloyu gizle", "Hide table"));
    yaz(); b.onclick = () => { $("tab1").hidden = !$("tab1").hidden; yaz(); };
  }

  // ---------- 1. Yıllar ----------
  function yillar() {
    const V = YIL[st.yil], K = Object.keys(V.dilim), box = $("g1"), satir = [];
    for (let y = V.a; y <= V.b; y++) satir.push({ y, n: 0, ...Object.fromEntries(K.map((k) => [k, 0])) });
    D[st.yil].forEach((o) => { const s = satir[(G.yil(o) || 0) - V.a]; if (s) { s[V.sinif(o)]++; s.n++; } });
    $("yilNot").textContent = V.not; $("leg1").innerHTML = lej(V.dilim); box.innerHTML = "";
    const W = box.clientWidth || 800, H = 300, M = { t: 12, r: 8, b: 28, l: 40 }, iw = W - M.l - M.r, ih = H - M.t - M.b;
    const enCok = Math.max(...satir.map((s) => s.n)), adim = enCok > 400 ? 200 : 100, tepe = Math.ceil(enCok / adim) * adim;
    const gen = iw / satir.length, X = (i) => M.l + i * gen, Y = (v) => M.t + ih - v / tepe * ih;
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img", "data-ip": 1, "aria-label": `${KATMAN[st.yil]}: ${L("yıllara göre olay sayısı", "incidents by year")}` }, box);
    for (let v = 0; v <= tepe; v += adim) {
      el("line", { x1: M.l, x2: W - M.r, y1: Y(v), y2: Y(v), stroke: v ? css("--grid") : css("--axis") }, svg);
      el("text", { x: M.l - 8, y: Y(v) + 4, "text-anchor": "end", "font-size": 12, fill: css("--ink-2") }, svg).textContent = fmt(v);
    }
    satir.forEach((s, i) => {
      let alt = 0;
      K.forEach((k) => {
        if (!s[k]) return;
        const y1 = Y(alt), y0 = Y(alt + s[k]);
        el("rect", { x: X(i) + gen * .14, width: gen * .72, y: y0, height: Math.max(.5, y1 - y0 - (alt ? 1 : 0)), fill: css(V.dilim[k].c) }, svg);
        alt += s[k];
      });
      if (W > 560 || (s.y - V.a) % 4 === 0) el("text", { x: X(i) + gen / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: css("--ink-2") }, svg).textContent = s.y;
      const hit = el("rect", { x: X(i), width: gen, y: M.t, height: ih, fill: "transparent" }, svg);
      const ip = (ev) => G.ipucu(`<b>${s.y}</b> <span class="muted">· ${fmt(s.n)} ${L("olay", "incidents")}</span>` + [...K].reverse().filter((k) => s[k]).map((k) => `<div class="row"><span><i style="background:var(${V.dilim[k].c})"></i>${V.dilim[k].ad}</span><span>${s[k]}</span></div>`).join(""), ev);
      hit.addEventListener("pointermove", ip); hit.addEventListener("pointerdown", ip);
      hit.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") G.ipucu(null); });
    });
    $("tab1").innerHTML = `<table><thead><tr><th>${L("Yıl", "Year")}</th><th class="num">${L("Toplam", "Total")}</th>${K.map((k) => `<th class="num">${V.dilim[k].ad}</th>`).join("")}</tr></thead><tbody>${satir.map((s) => `<tr><td>${s.y}</td><td class="num">${s.n}</td>${K.map((k) => `<td class="num">${s[k]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 2. Kimden kime ----------
  const atfedilen = (k) => (k === "siber" ? D.siber.filter(G.devlet) : D.bilgi).filter((o) => o.k.length && o.h.length);
  function matris() {
    const l = atfedilen(st.matris), sat = say(l, (o) => o.k).slice(0, st.matris === "siber" ? 8 : 6).map((x) => x[0]), sut = say(l, (o) => o.h).slice(0, 12).map((x) => x[0]);
    const c = {}; l.forEach((o) => o.k.forEach((a) => o.h.forEach((b) => { c[a + b] = (c[a + b] || 0) + 1; })));
    const enCok = Math.max(...sat.flatMap((a) => sut.map((b) => c[a + b] || 0)));
    const boya = (v) => { const p = Math.round(12 + 78 * Math.sqrt(v / enCok)); return `background:color-mix(in srgb,var(--s2) ${p}%,transparent);color:${p > 55 ? "#0b0f12" : "var(--ink)"}`; };
    $("matris").innerHTML = `<table><thead><tr><th style="text-align:left">${L("Atfedilen ↓ Hedef →", "Attributed ↓ Target →")}</th>${sut.map((b) => `<th scope="col">${esc(D.ad(b))}</th>`).join("")}</tr></thead><tbody>${sat.map((a) =>
      `<tr><th scope="row">${esc(D.ad(a))}</th>${sut.map((b) => { const v = c[a + b]; return v ? `<td style="${boya(v)}">${v}</td>` : `<td class="muted">·</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
  }

  // ---------- 3. Dağılımlar ----------
  const cubuk = (ad, n, enCok, etiket, parca) => `<span>${esc(ad)}</span><span class="n">${etiket}</span><span class="yol">${(parca || [[n, "--s1"]]).filter((p) => p[0]).map(([v, r]) => `<i style="width:${(100 * v / enCok).toFixed(1)}%;background:var(${r})"></i>`).join("")}</span>`;
  const kart = (baslik, not, ic) => `<div class="card"><h3>${baslik}</h3><p class="small muted" style="margin:0">${not}</p><div class="cubuk">${ic}</div></div>`;
  function dagilim() {
    const dv = D.siber.filter(G.devlet);
    const yap = (baslik, l, f, adl) => { const s = say(l, f).filter(([k]) => adl[k] && k !== "-"); return kart(baslik, `n = ${fmt(l.length)}`, s.map(([k, v]) => cubuk(adl[k], v, s[0][1], yuzde(v, l.length))).join("")); };
    $("dagilim").innerHTML = yap(L("Siber: yöntem", "Cyber: method"), dv, (o) => o.y, YONTEM) + yap(L("Siber: hedef alınan alan", "Cyber: sector targeted"), dv, (o) => o.s, SEKTOR)
      + yap(L("Bilgi: konu", "Information: topic"), D.bilgi, (o) => o.y, KONU);
  }

  // ---------- 4. Saha ----------
  const TEMAS = {
    telegram: "Telegram", audience: L("TikTok, oyun, arkadaşlık sitesi vb.", "TikTok, games, dating sites etc."), mixed: L("Telegram ve başka bir kanal", "Telegram plus another channel"),
    offline: L("Tanıdık ya da aracı", "Acquaintance or go-between"), social_unnamed: L("Adı verilmeyen sosyal medya", "Unnamed social media"), ns: L("Belirtilmemiş", "Not stated"),
  };
  const YETKI = {
    "Coastal state jurisdiction over cable or pollution damage": L("Kablo ya da kirlilik hasarı", "Cable or pollution damage"), "Sanctions law (customs)": L("Yaptırım ve gümrük hukuku", "Sanctions and customs law"),
    "Territorial sea or port measures": L("Karasuyu ya da liman önlemi", "Territorial sea or port measures"), "Art. 110 visit by a state (high seas or EEZ)": L("Bayrak şüphesiyle gemiye çıkma", "Boarding over flag doubts"),
    "Art. 110 visit by EU operation": L("AB harekâtının gemiye çıkması", "Boarding by an EU operation"),
  };
  const SONUC = {
    "Pending": L("Sürüyor", "Pending"), "Released without penalty": L("Cezasız bırakıldı", "Released without penalty"), "Released after fixes": L("Eksikler giderilince bırakıldı", "Released after fixes"),
    "Conviction": L("Mahkûmiyet", "Conviction"), "Fine and release": L("Para cezası, sonra serbest", "Fined and released"), "Confiscated": L("Gemiye el kondu", "Confiscated"),
    "Inspection only, sailed on": L("Yalnız denetim, yola devam", "Inspected only, sailed on"),
  };
  const DEVLET = {
    "Finland": "Finlandiya", "Germany": "Almanya", "Sweden": "İsveç", "Estonia": "Estonya", "France": "Fransa", "Belgium (with French support)": "Belçika (Fransa desteğiyle)",
    "EU (Operation IRINI)": "AB (IRINI Harekâtı)", "France (with UK support)": "Fransa (İngiltere desteğiyle)", "United Kingdom": "Birleşik Krallık",
    "EU (Operation IRINI, Italian Navy)": "AB (IRINI Harekâtı, İtalyan donanması)", "EU (Operation Atalanta, Spanish Navy)": "AB (Atalanta Harekâtı, İspanyol donanması)",
  };
  function saha() {
    const u = say(D.hava, (o) => o.h), M = Object.keys(MENSEI);
    const hava = kart(L("Hava sahası ihlalleri", "Airspace violations"), L("Cismin menşeine göre", "By origin of the object") + `<span class="legend">${lej(MENSEI)}</span>`,
      u.map(([n, v]) => cubuk(D.ad(n), v, u[0][1], v, M.map((m) => [D.hava.filter((o) => o.h[0] === n && o.m === m).length, MENSEI[m].c]))).join(""));
    const s = say(D.sabotaj, (o) => o.h), t = say(D.sabotaj, (o) => o.i);
    $("saha").innerHTML = hava
      + kart(L("Sabotaj için devşirme: ülke", "Recruited for sabotage: country"), L("Rus ya da Belarus istihbaratına atfedilen, basına yansımış 40 vaka", "40 publicly reported cases attributed to Russian or Belarusian services"), s.map(([n, v]) => cubuk(D.ad(n), v, s[0][1], v)).join(""))
      + kart(L("İlk temas nereden kuruldu?", "Where was first contact made?"), L("Aynı 40 vaka", "The same 40 cases"), t.map(([k, v]) => cubuk(TEMAS[k], v, t[0][1], v)).join(""));
    $("gemiBaslik").textContent = L("Gölge filo: Avrupa’nın müdahaleleri", "Shadow fleet: Europe’s interventions");
    $("gemiNot").textContent = L("Yaptırımdan kaçma ya da deniz altı kablosu hasarıyla ilişkilendirilen gemilere çıkma ve alıkoyma. Bunlar saldırı değil, saldırı şüphesine ya da kaçakçılığa verilen yanıttır.",
      "Boardings and detentions of ships linked to sanctions evasion or subsea cable damage. These are responses to suspected sabotage or evasion, not attacks.");
    $("gemiler").innerHTML = `<table><thead><tr><th>${L("Tarih", "Date")}</th><th>${L("Gemi", "Ship")}</th><th>${L("Müdahale eden", "Acting state")}</th><th>${L("Gerekçe", "Basis")}</th><th>${L("Sonuç", "Outcome")}</th></tr></thead><tbody>${[...D.gemi].reverse().map((o) =>
      `<tr><td style="white-space:nowrap">${G.tarih(o.t)}</td><td>${G.link(o.u, esc(o.a.replace("(cargo ship)", L("(yük gemisi)", "(cargo ship)")).replace("(ex ", L("(eski adı ", "(formerly "))))}</td><td>${esc(G.en ? o.d : DEVLET[o.d] || o.d)}</td><td>${esc(YETKI[o.y] || o.y)}</td><td>${esc(SONUC[o.s] || o.s)}</td></tr>`).join("")}</tbody></table>`;
  }

  // ---------- 5. Türkiye ----------
  function turkiye() {
    const s = D.siber.filter((o) => o.h.includes(TR)), dv = s.filter(G.devlet), dis = dv.filter((o) => !o.k.includes(TR)), b = D.bilgi.filter((o) => o.h.includes(TR)), h = D.hava.filter((o) => o.h.includes(TR));
    const kim = say(dis, (o) => o.k).slice(0, 3), atf = D.siber.filter((o) => G.devlet(o) && o.k.includes(TR)).length;
    const liste = kim.map(([n, v]) => `${D.ad(n)} (${v})`).join(", ");
    $("trOzet").innerHTML = L(
      `Türkiye ${s.length} siber olayda hedefler arasında; bunların ${dv.length} tanesi devlet ya da devlet bağlantılı. En sık atfedilen yabancı devletler: ${liste}. Türkiye’ye atfedilen devlet bağlantılı siber olay sayısı ${atf}. Veride ayrıca Türkiye’yi hedef alan ${b.length} bilgi manipülasyonu olayı ve ${h.length} hava sahası ihlali var. Bilgi verisi Türkiye’yi az kapsıyor, bu yüzden düşük sayı düşük tehdit anlamına gelmez.`,
      `Türkiye is among the targets of ${s.length} cyber incidents, ${dv.length} of them state or state-linked. The foreign states named most often are ${liste}. ${atf} state-linked cyber incidents are attributed to Türkiye. The data also has ${b.length} information manipulation incidents aimed at Türkiye and ${h.length} airspace violations. The information data covers Türkiye thinly, so a low count does not mean a low threat.`);
    const son = [...dv, ...b, ...h].filter((o) => o.t).sort((x, y) => (x.t < y.t ? 1 : -1)).slice(0, 12);
    $("trListe").innerHTML = `<h3>${L("Son kayıtlar", "Latest records")}</h3><p class="small muted" style="margin:0 0 6px">${L("Devlet bağlantılı siber, bilgi ve hava sahası olayları", "State-linked cyber, information and airspace incidents")} · <a href="harita/#${TR}">${L("Türkiye’yi haritada aç", "Open Türkiye on the map")}</a></p>`
      + son.map((o) => `<div class="liste-satir"><span class="muted">${G.tarih(o.t)} · ${KATMAN[katman(o)]}${o.k.length ? " · " + esc(adlar(o.k)) : ""}</span><br>${G.link(o.u || "", esc(o.a))}</div>`).join("");
  }
  const katman = (o) => (o.m ? "hava" : o.b ? "bilgi" : "siber");

  // ---------- 6. Bulgular (bütün veri üzerinden hesaplanır) ----------
  function bulgular() {
    const yl = (l, y) => l.filter((o) => G.yil(o) === y), dv = D.siber.filter(G.devlet), suc = D.siber.filter((o) => o.f === "S");
    const d22 = yl(dv, 2022).length, d24 = yl(dv, 2024).length, t22 = yl(D.siber, 2022).length, t24 = yl(D.siber, 2024).length;
    const dort = [CIN, RUS, "408", "364"], dortN = dv.filter((o) => o.k.some((k) => dort.includes(k))).length;
    const oran = (l, y) => yuzde(l.filter((o) => o.y === y).length, l.length);
    const bd = D.bilgi.filter((o) => o.k.length), rus = bd.filter((o) => o.k.includes(RUS)).length;
    const hv = say(D.hava, (o) => o.h), h25 = yl(D.hava, 2025).length, h26 = yl(D.hava, 2026).length, ukr = D.hava.filter((o) => o.m === "U").length;
    $("bulgular").innerHTML = [
      [L("Siber kayıtlardaki artış devlet bağlantılı olaylardan gelmiyor.", "The rise in recorded cyber incidents is not in state-linked ones."), L(
        `Toplam 2022’de ${t22}, 2024’te ${t24}. Aynı dönemde devlet bağlantılı olaylar ${d22}’ten ${d24}’e indi. Artışın büyük kısmı, veri setinin Şubat 2023’ten beri kritik altyapıya yönelik bütün saldırıları saymasından geliyor.`,
        `The total went from ${t22} in 2022 to ${t24} in 2024, while state-linked incidents fell from ${d22} to ${d24}. Most of the rise reflects the dataset counting all attacks on critical infrastructure since February 2023.`)],
      [L("Dört devlet öne çıkıyor.", "Four states stand out."), L(
        `Devlet bağlantılı ${fmt(dv.length)} siber olayın ${yuzde(dortN, dv.length)} kadarı Çin, Rusya, Kuzey Kore ya da İran’a atfedildi.`,
        `China, Russia, North Korea or Iran were named in ${yuzde(dortN, dv.length)} of the ${fmt(dv.length)} state-linked cyber incidents.`)],
      [L("Devletler sızıyor, suç grupları fidye istiyor.", "States spy, criminals extort."), L(
        `Devlet bağlantılı olaylarda en sık yöntem veri hırsızlığı (${oran(dv, "V")}), suç gruplarında fidye yazılımı (${oran(suc, "F")}).`,
        `Data theft is the most common method in state-linked incidents (${oran(dv, "V")}); among criminal groups it is ransomware (${oran(suc, "F")}).`)],
      [L("Bilgi verisinde Rusya ağır basıyor.", "Russia dominates the information data."), L(
        `Bir devletin adının verildiği ${fmt(bd.length)} olayın ${yuzde(rus, bd.length)} kadarı Rusya’ya atfedildi. Bunda raporları yazanların çoğunun Avrupa ve NATO kurumları olmasının da payı var.`,
        `Russia was named in ${yuzde(rus, bd.length)} of the ${fmt(bd.length)} incidents where a state was identified. That partly reflects who writes the reports: mostly European and NATO institutions.`)],
      [L("Hava sahası ihlalleri hızlandı.", "Airspace violations have accelerated."), L(
        `2025’in tamamında ${h25}, 2026’nın ilk sekiz ayında ${h26} ihlal kaydedildi. En çok ${D.ad(hv[0][0])} (${hv[0][1]}) ve ${D.ad(hv[1][0])} (${hv[1][1]}) etkilendi. Kayıtların ${ukr} tanesinde cisim Ukrayna menşeli.`,
        `There were ${h25} in all of 2025 and ${h26} in the first eight months of 2026. ${D.ad(hv[0][0])} (${hv[0][1]}) and ${D.ad(hv[1][0])} (${hv[1][1]}) were hit most. In ${ukr} cases the object was of Ukrainian origin.`)],
    ].map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join("");
  }

  // ---------- 7. Dizin ----------
  function dizinKur() {
    const dil = G.en ? "en" : "tr", kucuk = (s) => s.toLocaleLowerCase(dil);
    const hepsi = ["siber", "bilgi", "hava"].flatMap((k) => D[k].map((o) => ({ o, k, q: [o.a, ...o.h.map(D.ad), ...o.k.map(D.ad), o.b || "", o.t].join(" ") })));
    // Başlıklar İngilizce, ülke adları seçili dilde: ikisi de aransın diye metin iki kurala göre küçültülür
    hepsi.forEach((x) => { x.q = x.q.toLowerCase() + " " + kucuk(x.q); });
    hepsi.sort((x, y) => (x.o.t < y.o.t ? 1 : x.o.t > y.o.t ? -1 : 0));
    $("ara").placeholder = L("Olay, ülke ya da grup ara…", "Search incident, country or group…"); $("ara").setAttribute("aria-label", L("Olay dizininde ara", "Search the incident index"));
    $("fKatman").setAttribute("aria-label", L("Katman", "Layer")); $("fUlke").setAttribute("aria-label", L("Hedef ülke", "Target country"));
    $("fKatman").innerHTML = `<option value="">${L("Bütün katmanlar", "All layers")}</option>` + Object.keys(KATMAN).map((k) => `<option value="${k}">${KATMAN[k]}</option>`).join("");
    const hedef = [...new Set(hepsi.flatMap((x) => x.o.h))].sort((a, b) => D.ad(a).localeCompare(D.ad(b), dil));
    $("fUlke").innerHTML = `<option value="">${L("Bütün hedefler", "All targets")}</option>` + hedef.map((n) => `<option value="${n}">${esc(D.ad(n))}</option>`).join("");
    const ciz = () => {
      const q = $("ara").value.trim(), k = $("fKatman").value, u = $("fUlke").value, a = q.toLowerCase(), b = kucuk(q);
      const l = hepsi.filter((x) => (!k || x.k === k) && (!u || x.o.h.includes(u)) && (!q || x.q.includes(a) || x.q.includes(b)));
      $("say").textContent = `${fmt(l.length)} ${L("olay", "incidents")}`;
      $("liste").innerHTML = `<table><thead><tr><th>${L("Tarih", "Date")}</th><th>${L("Olay", "Incident")}</th><th>${L("Hedef", "Target")}</th><th>${L("Atfedilen", "Attributed to")}</th></tr></thead><tbody>${l.slice(0, st.sinir).map(({ o, k: kt }) =>
        `<tr><td class="no">${G.tarih(o.t)}</td><td>${G.link(o.u || "", esc(o.a))}<div class="muted small">${KATMAN[kt]} · ${esc(kt === "siber" ? YONTEM[o.y] : kt === "bilgi" ? o.b || L("Yayımlayan belirtilmemiş", "Publisher not given") : o.e ? L("maddi etki var", "physical impact") : L("maddi etki yok", "no physical impact"))}</div></td><td>${esc(adlar(o.h)) || "–"}</td><td>${esc(adlar(o.k)) || (kt === "siber" ? FAIL[G.fail(o)].ad : "–")}</td></tr>`).join("")}</tbody></table>`;
      $("daha").hidden = l.length <= st.sinir; $("daha").textContent = L("100 olay daha göster", "Show 100 more");
    };
    const bastan = () => { st.sinir = 100; ciz(); };
    let t; $("ara").oninput = () => { clearTimeout(t); t = setTimeout(bastan, 120); };
    $("fKatman").onchange = $("fUlke").onchange = bastan;
    $("daha").onclick = () => { st.sinir += 100; ciz(); };
    ciz();
  }
})();
