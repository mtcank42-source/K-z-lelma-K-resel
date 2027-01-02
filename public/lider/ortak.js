/* Liderler Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);
  const BAG = (u, a) => `<a href="${u}" target="_blank" rel="noopener">${a}</a>`;
  const ARC = BAG("https://rochester.edu/college/faculty/hgoemans/data.htm", "Archigos 4.1"), LEAD = BAG("https://doi.org/10.7910/DVN/SYZZEY", "LEAD"), PS = BAG("https://cran.r-project.org/package=peacesciencer", "peacesciencer");

  const EN = {
    baslik: "Leaders Atlas",
    mGiris: "Who ran each country between 1875 and 2015, how did they come to power and how did they leave? Tap a country for its timeline.",
    mDonem: "Period", mTum: "All", mOyna: "▶ Play in 10-year steps",
    mRenk: "Colour countries by", mKural: "Irregular entries", mSure: "Average tenure", mSayi: "Number of leaders",
    mKaynak: `Source: ${ARC} and ${LEAD}, taken from the ${PS} package (GPL-2); Natural Earth. Past states are shown on today’s borders.`,
    h6: "Key findings",
    uyari: "These are raw counts and percentages and do not show cause and effect. The number of countries grew over time, so compare shares between periods, not counts.",
    giris: "<span data-say=\"kisi\"></span> leaders and <span data-say=\"hepsi\"></span> terms in office between 1875 and 2015, in <span data-say=\"ulke\"></span> present-day countries.",
    surum: "Version 0.1 · Sources: Archigos 4.1 and LEAD · Coverage: 1875 to 31 December 2015",
    tanim: "<b>The data end in 2015, so today’s leaders are not here.</b> A “leader” is the one person the source believes actually ran the country: the prime minister in most parliamentary systems, the president in presidential ones, and in some countries the monarch or party leader. The formal title does not always decide.",
    bolge: "Region",
    h1: "How did they come to power?",
    p1: "Share by the period in which the term began. “Regular” means in line with the country’s own rules at the time, which can be succession or a party appointment as well as an election.",
    h2: "How did they leave?",
    p2: "Share by the period in which the term ended. Leaders still in office at the end of 2015 are not counted.",
    h3: "Who lasted how long?",
    p3: "Percentage still in power by years since taking office. Only terms that began by 1995 are included, so that every leader can be followed for 20 years.",
    h4: "Leaders with a military or armed-movement past",
    p4: "Percentage by the decade in which the term began. “Military service” does not mean a career officer, and conscription may not be counted in every record. LEAD thins out in the 2000s, so the lines stop in 1999.",
    h5: "Longest in power",
    p5: "All terms added up, in years. The colour shows how the leader first came to power. Some terms began before 1875, and those still running in 2015 are cut off there.",
    h7: "Women leaders",
    p7: "Women in office on 1 July of each year. Only the person who actually governs is counted, so ceremonial presidents and queens are not included.",
    h8: "Leader index", h9: "Method",
    y1: `Terms and the ways leaders came and went are from ${ARC}; military and armed-movement background are from ${LEAD}. We took both from the ${PS} package on CRAN, which carries some of the original columns. We added no leaders and left out one record, Bavaria, which ended in 1871.`,
    y2: "<b>Entry and exit.</b> Irregular: ways outside the established rules, such as a coup, rebellion, assassination or forced removal. Foreign intervention: another state installed or removed the leader. Death or illness covers natural death, retirement for health reasons and suicide.",
    y3: "<b>Our additions.</b> Turkish names for countries and periods, matching to today’s borders, readable names for some leaders, and remarks marked “Kızılelma note”. We corrected <span data-say=\"duz\"></span> clear gender errors in the source (Mauricio Macri was listed as a woman and Cixi as a man, for example); the original values are kept in the downloadable file.",
    y4: "Limitations: most names are spelled as in the source, without accents and sometimes with the surname only. Switzerland and Bosnia and Herzegovina have rotating presidencies and therefore many short terms. For Cyprus the source covers only the government of the Republic of Cyprus. LEAD codes are not a verdict on a person; “armed movement” does not separate wars of independence, resistance and rebellion. We left out the education column because it has errors we could spot (it gives Bülent Ecevit, who had no university degree, a graduate degree), and deliberately left out the columns on leaders’ health.",
    h10: "Download the data",
    d1: "all terms, with names and notes in both languages", d3: "totals by country", d4: "column descriptions and licence",
    h11: "Sources",
    k1: "leaders and terms in office", k2: "military and armed-movement background", k3: "the R package the data were taken from, GPL-2",
    k5: "used to compare irregular exits with coup dates",
    alt: "Leaders Atlas · dataset v0.1 · Kızılelma · 2027",
  };

  const GIRIS = {
    R: { c: "--s1", ad: L("Kurallı", "Regular") },
    I: { c: "--s2", ad: L("Kural dışı", "Irregular") },
    F: { c: "--s3", ad: L("Yabancı müdahale", "Foreign intervention") },
    U: { c: "--axis", ad: L("Bilinmiyor", "Unknown") },
  };
  const CIKIS = {
    R: GIRIS.R, D: { c: "--s4", ad: L("Ölüm ya da hastalık", "Death or illness") }, I: GIRIS.I, F: GIRIS.F,
    S: { c: "--s6", ad: L("2015 sonunda görevde", "In office at end of 2015") }, U: GIRIS.U,
  };
  // Sıra derle.py içindeki neden() ile aynıdır
  const NEDEN = { 0: L("ordu indirdi", "removed by the military"), 1: L("isyancılar indirdi", "removed by rebels"), 2: L("yönetim içinden indirildi", "removed from within the government"),
    3: L("halk protestosu", "popular protest"), 4: L("askerî iktidar mücadelesi", "military power struggle"), 5: L("suikast", "assassination"), 6: L("yabancı güç tehdidi", "threat of foreign force"),
    10: L("doğal ölüm", "natural death"), 11: L("sağlık nedeniyle çekildi", "retired for health reasons"), 12: L("intihar", "suicide") };
  const BOLGE = { "Afrika": "Africa", "Amerika": "Americas", "Asya ve Okyanusya": "Asia and Oceania", "Orta Doğu": "Middle East", "Avrupa": "Europe" };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const gunBicim = new Intl.DateTimeFormat(en ? "en-GB" : "tr-TR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const GUN = 864e5;
  const G = {
    en, L, GIRIS, CIKIS, esc, BAS: 1875, SON: 2015,
    BOLGELER: Object.keys(BOLGE), bolgeAd: (b) => (en ? BOLGE[b] : b),
    fmt: (x, d = 0) => x.toLocaleString(en ? "en-GB" : "tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d }),
    yuzde: (x) => (en ? Math.round(x) + "%" : "%" + Math.round(x)),
    gun: (t) => gunBicim.format(new Date(t + "T00:00:00Z")),
    hazirla(D) {
      D.ad = (n) => (en ? D.ulke[n].en : D.ulke[n].tr);
      D.kayit.forEach((k) => {
        k.ad = (en && k.e) || k.t; k.ua = (en ? k.de : k.dt) || D.ad(k.u); k.r = D.ulke[k.u].b;
        k.y = +k.a.slice(0, 4); k.z = +k.b.slice(0, 4); k.A = Date.parse(k.a); k.B = Date.parse(k.b); k.yil = (k.B - k.A) / GUN / 365.25;
      });
      return D;
    },
    sure(y) {
      if (y >= 1) return `${G.fmt(y, y < 10 ? 1 : 0)} ${L("yıl", y < 1.05 ? "year" : "years")}`;
      const g = Math.round(y * 365.25), a = Math.round(y * 12);
      return g < 45 ? `${g} ${L("gün", g === 1 ? "day" : "days")}` : `${a} ${L("ay", "months")}`;
    },
    tarih: (k) => `${G.gun(k.a)} – ${k.c === "S" ? L("2015 sonunda görevde", "in office at end of 2015") : G.gun(k.b)}`,
    gidis: (k) => CIKIS[k.c].ad + (k.n !== undefined ? ` (${NEDEN[k.n]})` : ""),
    gecmis(k) {   // LEAD sütunları
      const l = [], m = k.m || "";
      if (m[1] === "1") l.push(L("askerlik ve muharebe deneyimi", "military service with combat")); else if (m[0] === "1") l.push(L("askerlik", "military service"));
      if (m[2] === "1") l.push(L("silahlı hareket geçmişi", "armed-movement past"));
      return l.join(", ");
    },
    ayrinti(k, notla = true) {
      const g = G.gecmis(k), n = en ? k.ne : k.nt;
      return `<div class="muted">${G.tarih(k)} · ${G.sure(k.yil)}</div>
        <div><i style="background:var(${GIRIS[k.g].c})"></i>${L("Geliş", "Entry")}: ${GIRIS[k.g].ad}</div>`
        + (k.c === "S" ? "" : `<div><i style="background:var(${CIKIS[k.c].c})"></i>${L("Gidiş", "Exit")}: ${G.gidis(k)}</div>`)
        + (g ? `<div class="muted">${L("Geçmiş", "Background")}: ${g}</div>` : "")
        + (n && notla ? `<div style="margin-top:4px">${esc(n)} <span class="muted small">(${L("Kızılelma notu", "Kızılelma note")})</span></div>` : "");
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
  window.LDR = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Liderler Atlası", EN.baslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
