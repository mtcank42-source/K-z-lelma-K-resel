/* Güç Geçişi Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);

  const EN = {
    baslik: "Power Transition Atlas",
    giris: "Who has held how much of the world’s output and people since 1870, who overtook whom, and where is population heading by 2100? Two classic books made forecasts about this. We checked them against today’s data.",
    surum: "Version 0.1 · Sources: Maddison Project 2023, UN World Population Prospects 2024, World Bank · Coverage: output 1870–2025, population 1950–2100",
    tanim: "<b>“Power” here means economic weight and population.</b> Military strength, technology, alliances and the quality of government are not measured. The way output is compared also changes the ranking: adjusted for price differences (PPP), China is first; in current dollars, the United States is.",
    ac: "Open the interactive map →",
    h1: "How is power shared out?",
    p1: "Each line is a country’s share of the world total. Pick a measure and the countries. The source gives a world total for only four years before 1950; those points are joined by straight lines.",
    h2: "Who overtook whom?",
    p2: "The year one country’s output, adjusted for prices, first passed the other’s. The Organskis argue that the danger of war is greatest when power changes hands like this. We picked these pairs from the powers the books discuss; the list is not complete, so no rate can be drawn from it.",
    h3: "Forecast scorecard",
    p3: "What the two books expected, in our own words, and what the data shows. Page numbers refer to the editions listed under Sources.",
    h4: "Does population make power?",
    p4: "How much of the difference in output between countries is explained by population alone? At 100%, the most populous country would always be the largest economy.",
    h5: "Where Türkiye stands",
    p5: "On the left, Türkiye’s share of world output, adjusted for prices. On the right, its population; the dashed part is the UN’s medium projection.",
    h6: "Key findings",
    uyari: "These are shares and rankings and do not show cause and effect. Estimates before 1950 are rough, and population projections for 2100 are very uncertain.",
    h7: "What we could not measure",
    y0: "Kennedy’s best-known idea is “imperial overstretch”: a state whose commitments outgrow its economy weakens over time. Testing it needs long series on military spending and overseas commitments. We found no source we are free to republish, so there is no overstretch score here.",
    h8: "Method",
    y1: "<b>Output (PPP).</b> GDP from the Maddison Project Database 2023, in 2011 prices and adjusted for price differences between countries. The world total is the sum of the countries with data and is within 1% of the source’s own total. Up to 1991 the Soviet Union, Czechoslovakia and Yugoslavia count as single states, and after that their successors do.",
    y2: "<b>Output (current dollars).</b> World Bank GDP at market exchange rates, 1960–2025. Exchange-rate swings can move shares without any change in real output.",
    y3: "<b>Population.</b> UN World Population Prospects 2024: estimates up to 2023, medium projection from 2024. Russia’s population is for today’s borders in every year.",
    y4: "<b>Our additions.</b> Shares, ranks, overtaking years, the “explained by population” figure and the scorecard verdicts are ours. We read the data from datahub’s copies on GitHub and compared twelve Maddison figures with the copy at Our World in Data; they matched.",
    y5: "Limitations: borders differ between sources and periods; Germany in 1950–1990 is East and West combined. When two economies are close, the overtaking year can shift with small changes in the estimates.",
    h9: "Download the data",
    d1: "output, world shares and output per person by country and year", d2: "population, median age and fertility, 1950–2100", d3: "overtakings and notes", d4: "column descriptions",
    h10: "Sources",
    k1: "the main source of the scorecard; we use its ideas, not its text or tables", k2: "GDP and population, CC BY 4.0", k3: "population, CC BY 3.0 IGO", k4: "GDP in current dollars, CC BY 4.0", k5: "for the list of nuclear-armed states", k6: "copies of the data we read",
    alt: "Power Transition Atlas · dataset v0.1 · Kızılelma · 2026",
    mBaslik: "Power Map",
    mGiris: "Output and population from 1950 to 2100. Tap a country for details.",
    mRenk: "Colour countries by", mPay: "Share of output", mNufus: "Share of population", mKisi: "Output per person", mDeg: "Population change",
    mYil: "Year", mOyna: "▶ Play in 5-year steps",
    mKaynak: "Sources: <a href=\"https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023\" target=\"_blank\" rel=\"noopener\">Maddison Project 2023</a> (CC BY 4.0), <a href=\"https://population.un.org/wpp/\" target=\"_blank\" rel=\"noopener\">UN World Population Prospects 2024</a> (CC BY 3.0 IGO), World Bank (CC BY 4.0), Natural Earth. Past years are also shown on today’s borders. <a href=\"../\">Method, findings and data →</a>",
  };

  // Renk ülkeye bağlıdır, sıraya göre değişmez
  const GUC = {
    USA: { no: "840", c: "--s1", ad: L("ABD", "United States") },
    CHN: { no: "156", c: "--s2", ad: L("Çin", "China") },
    IND: { no: "356", c: "--s3", ad: L("Hindistan", "India") },
    SUN: { no: "643", c: "--s4", ad: L("SSCB / Rusya", "USSR / Russia") },
    JPN: { no: "392", c: "--s5", ad: L("Japonya", "Japan") },
    TUR: { no: "792", c: "--s6", ad: "Türkiye" },
    DEU: { no: "276", c: "--s8", ad: L("Almanya", "Germany") },
    GBR: { no: "826", c: "--s7", ad: L("İngiltere", "United Kingdom") },
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (x, d = 0) => x.toLocaleString(en ? "en-GB" : "tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const G = {
    en, L, GUC, esc, fmt,
    yuzde: (x, d = 1) => (en ? fmt(x, d) + "%" : "%" + fmt(x, d)),
    // Nüfus dosyada bin kişi olarak durur
    kisi: (bin) => (bin >= 1e6 ? fmt(bin / 1e6, 2) + L(" milyar", " billion") : bin >= 1e3 ? fmt(bin / 1e3, 1) + L(" milyon", " million") : fmt(bin) + L(" bin", " thousand")),
    hazirla(D) {
      D.ad = (n) => (en ? D.ulke[n].en : D.ulke[n].tr);
      const al = (dizi, bas, y) => (dizi && dizi[y - bas] !== undefined ? dizi[y - bas] : null);
      D.deger = (n, tur, y) => {
        const u = D.ulke[n]; if (!u) return null;
        if (tur === "g") { const v = al(u.g, 1950, y); return v === null ? null : 100 * v / D.topU[y - 1950]; }
        if (tur === "c") { const v = al(u.c, 1960, y); return v === null ? null : 100 * v / D.topC[y - 1960]; }
        if (tur === "n") { const v = al(u.n, 1950, y); return v === null ? null : 100 * v / D.topN[y - 1950]; }
        if (tur === "kb") return al(u.kb, 1950, y);
        if (tur === "nm") return al(u.n, 1950, y);
        return null;
      };
      D.sira = (n, tur, y) => {
        const v = D.deger(n, tur, y); if (v === null) return null;
        return 1 + Object.keys(D.ulke).filter((m) => (D.deger(m, tur, y) ?? -1) > v).length;
      };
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
  };
  window.GUCA = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Güç Geçişi Atlası", EN.baslik).replace("Güç Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
