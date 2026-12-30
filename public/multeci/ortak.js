/* Mülteci Akışları Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);

  const EN = {
    baslik: "Refugee Flows Atlas",
    giris: "Who fled from where to where since 1951? By mid-2026, <span data-say=\"toplam\"></span> refugees and other people in need of international protection were living outside their country.",
    surum: "Version 0.1 · Source: UNHCR Refugee Population Statistics Database (CC BY 4.0) · Coverage: 1951 to mid-2026",
    tanim: "<b>The numbers count people living in a country on a given date, not border crossings.</b> Each figure is for the end of the year; 2026 is for the end of June. About 6 million Palestine refugees registered with <a href=\"https://www.unhcr.org/europe/mid-year-trends\" target=\"_blank\" rel=\"noopener\">UNRWA</a> are kept in a separate system and are not in these figures.",
    ac: "Open the interactive map →",
    yil: "Year", kapsam: "Count",
    h1: "How many people lived outside their country as refugees?",
    p1: "World total by year. The “other people in need of international protection” group has only been counted separately since 2018 and is mostly Venezuelans; asylum-seekers are in the source from 1993.",
    h2: "Where do they come from?", p2: "The 15 countries of origin with the most people in the selected year.",
    h3: "Where do they live?", p3: "The 15 host countries with the most people in the selected year.",
    h4: "The largest flows", p4: "The 20 largest origin–host pairs in the selected year.",
    h5: "Do they stay in their own region?", p5: "Share of people from each region of origin by the region where they live. Rows add up to 100%.",
    h6: "One country up close", p6: "Pick a country: whom it hosts, and where its own people went. Asylum-seekers are always included here.",
    ulke: "Country", gA: "People it hosts, by origin", gB: "People from this country, by host",
    h7: "Key findings",
    uyari: "These are raw counts and percentages and do not show cause and effect. They are not adjusted for population or income.",
    h8: "Turning points", h8p: "The numbers come from the dataset; the short descriptions are ours.",
    h9: "Flow index",
    h10: "Method",
    y1: "All figures come from the <a href=\"https://api.unhcr.org/docs/refugee-statistics.html\" target=\"_blank\" rel=\"noopener\">UNHCR population statistics</a>, downloaded on 30 December 2026. No figure was added or changed. For every year, the sum of the country pairs matches the source’s world total.",
    y2: "<b>Groups.</b> Refugees: people recognised as refugees or under temporary protection, including those in refugee-like situations. Other people in need of international protection: people outside their country who need protection but are not in the refugee or asylum figures. Asylum-seekers: people waiting for a decision on their claim.",
    y3: "<b>Our additions.</b> Turkish country names, regions, the turning-point descriptions and the comparison with other Kızılelma data.",
    y4: "Limitations: origin is mostly unknown until the 1960s, and for around half or more of refugees in much of the 1970s. Some mass movements, such as those from Hungary in 1956, Algeria before 1962 and East Bengal in 1971, therefore do not appear under those countries. People who left and returned within the same year are not visible either. UNHCR reports Kosovo together with Serbia. The page lists flows that reached at least 100 people in some year; country totals and the downloadable files cover every record. Sudden jumps can also come from changes in how people are recorded, as may be the case for people from Türkiye in Germany in 2002. Very small numbers are less reliable.",
    h11: "Download the data",
    d1: "every origin–host pair by year", d2: "yearly totals by country, returns and internally displaced people", d4: "column descriptions",
    h12: "Sources",
    k1: "main source, CC BY 4.0", k2: "country fragility scores, 2006–2023 (CC BY-NC-SA 4.0)", k3: "mid-2026 totals and the UNRWA figure", k5: "ongoing irregular conflicts, for the overlap finding",
    alt: "Refugee Flows Atlas · dataset v0.1 · Kızılelma · 2026",
    mBaslik: "Refugee Flows Map",
    mGiris: "Lines run from the country people fled to the country where they live, and get stronger towards the destination. Tap a country to see its own flows.",
    mYil: "Year", mOyna: "▶ Play from 1951",
    mRenk: "Colour countries by", mGelen: "People hosted", mGiden: "People who left", mKirik: "Fragility",
    mGrup: "Groups counted",
    mKaynak: "Source: <a href=\"https://www.unhcr.org/terms-use-datasets\" target=\"_blank\" rel=\"noopener\">UNHCR Refugee Population Statistics Database</a> (CC BY 4.0; 2026 is mid-year), <a href=\"https://fragilestatesindex.org/\" target=\"_blank\" rel=\"noopener\">Fragile States Index</a> (The Fund for Peace, CC BY-NC-SA 4.0), Natural Earth. Palestine refugees registered with UNRWA are not included. Lines link the middle of each country and do not show routes. <a href=\"../\">Method, findings and data →</a>",
  };

  // Sıra derle.py içindeki ALAN ile aynıdır
  const GRUP = [
    { c: "--s1", ad: L("Mülteci", "Refugees") },
    { c: "--s2", ad: L("Uluslararası koruma ihtiyacı olan diğer kişiler", "Other people in need of international protection") },
    { c: "--s3", ad: L("Sığınmacı (kararı bekleyen)", "Asylum-seekers (awaiting a decision)") },
  ];
  const BOLGE = { "Afrika": "Africa", "Amerika": "Americas", "Asya ve Okyanusya": "Asia and Oceania", "Orta Doğu": "Middle East", "Avrupa": "Europe" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (x, d = 0) => x.toLocaleString(en ? "en-GB" : "tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });

  const G = {
    en, L, GRUP, esc, fmt, BOLGELER: Object.keys(BOLGE), bolgeAd: (b) => (en ? BOLGE[b] : b),
    kisa: (x) => (x >= 1e6 ? `${fmt(x / 1e6, 1)} ${L("milyon", "million")}` : x >= 1e4 ? L(`${Math.round(x / 1e3)} bin`, fmt(Math.round(x / 1e3) * 1e3)) : fmt(x)),
    yuzde: (x) => { const s = x > 0 && x < 1 ? "<1" : String(Math.round(x)); return en ? s + "%" : "%" + s; },
    hazirla(D) {
      const Y = D.y1 - D.y0 + 1;
      const ac = (k) => { const d = new Array(Y).fill(0); if (k) k[1].forEach((v, i) => (d[k[0] + i] = v)); return d; };
      const bos = [0, 0, 0];
      for (const u of Object.values(D.ulke)) { u.g = (u.g || bos).map(ac); u.c = (u.c || bos).map(ac); u.i = ac(u.i); u.d = ac(u.d); }
      D.akis = D.akis.map(([o, a, ...s]) => ({ o, a, s: s.map(ac) }));
      D.ad = (n) => (en ? D.ulke[n].en : D.ulke[n].tr);
      D.yilAd = (y) => (D.yarim && y === D.y1 ? L(`${y} ortası`, `mid-${y}`) : String(y));
      // s: üç grubun yıllık dizileri; gr: sayılan grupların sıraları
      D.say = (s, y, gr) => gr.reduce((t, i) => t + s[i][y - D.y0], 0);
      D.gercek = (n) => !n.startsWith("X-");   // bilinmeyen köken ve vatansızlar ülke değildir
      return D;
    },
    ipucu(html, ev) {
      const tip = document.getElementById("tip");
      if (!html) { tip.style.display = "none"; return; }
      tip.innerHTML = html; tip.style.display = "block"; tip.style.maxWidth = "min(320px, calc(100vw - 16px))";
      const r = tip.getBoundingClientRect();
      let x = ev.clientX + 14, y = ev.clientY + 14;
      if (x + r.width > innerWidth - 8) x = Math.max(8, ev.clientX - r.width - 14);
      if (y + r.height > innerHeight - 8) y = Math.max(8, ev.clientY - r.height - 14);
      tip.style.left = x + "px"; tip.style.top = y + "px";
    },
    // Grup onay kutuları; en az bir grup seçili kalır
    gruplar(kutu, secili, degisti) {
      kutu.innerHTML = GRUP.map((g, i) => `<label class="chk"><input type="checkbox" data-g="${i}"${secili.has(i) ? " checked" : ""}> <i style="background:var(${g.c})"></i>${g.ad}</label>`).join("");
      kutu.onchange = (e) => {
        const i = +e.target.dataset.g;
        if (e.target.checked) secili.add(i); else if (secili.size > 1) secili.delete(i); else e.target.checked = true;
        degisti();
      };
    },
  };
  window.MLT = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Mülteci Akışları Atlası", EN.baslik).replace("Mülteci Akışları Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
