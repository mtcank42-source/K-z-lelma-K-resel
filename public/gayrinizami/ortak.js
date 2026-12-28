/* Gayrinizami Harp Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);

  const EN = {
    baslik: "Irregular Warfare Atlas",
    giris: "Guerrilla wars, insurgencies, resistance to occupation and anti-colonial struggles: <span data-say=\"hepsi\"></span> conflicts from 1808, when the word “guerrilla” emerged in Spain, to today.",
    surum: "Version 0.1 · compiled by Kızılelma · a selection of conflicts, not a complete list",
    ac: "Open the interactive map →",
    bolge: "Region", donem: "Period",
    h1: "How many conflicts were under way at once?",
    p1: "Irregular conflicts active in each year, by the insurgents’ aim. Recent years are better documented, so the 19th century looks quieter than it was.",
    h2: "Who won?",
    p2: "Outcomes of ended conflicts (%). Resistance movements that were part of larger wars, such as the world wars, are left out because regular armies decided how those ended.",
    h3: "Each line is a conflict",
    p3: "Line length shows how long the conflict lasted and colour shows the outcome. Hover over or tap a line for details.",
    h4: "Key findings",
    uyari: "These are raw percentages and do not show cause and effect: states often back insurgents who already have a chance of winning. In the more detailed 1946–2017 model in the <a href=\"/vekalet/\">Proxy Wars Atlas</a>, outside support makes government victory harder but does not bring rebel victory on its own. Famous conflicts are also more likely to be on this list.",
    h5: "A short history of the concept",
    h6: "Conflict index",
    h7: "Method",
    y1: "The list includes organised struggles in which an irregular armed force used methods such as guerrilla warfare, sabotage, assassination, bombing or parallel government against a state or an occupier. Coups, short riots and protests, civil wars fought entirely as conventional wars, and criminal groups without a political aim are left out.",
    y2: "<b>Outcome</b> is coded by whether the insurgents reached their main political goal. If they reached it through a negotiated deal, it counts as an insurgent win; autonomy, power-sharing and partial gains fall under “settlement or mixed”. <b>Outside support</b> means a state gave the insurgents arms, money, bases, training or troops; support that is denied or weakly evidenced is marked “disputed”. Countries are shown by today’s borders.",
    y3: "<b>Comparison.</b> Records that overlap 1946–2017 were compared, by country and year, with the UCDP data behind the Proxy Wars Atlas, and missing conflicts were added. Most of those without a match are colonial wars, such as Kenya, Cyprus or the Portuguese colonies, that our downloadable file does not cover. No such comparison has been made yet for the years before 1946.",
    y4: "Limitations: the coding is a single editorial judgement. Start and end years can differ by a few years between sources. Death tolls are not included because they cannot be compared reliably.",
    h8: "Download the data",
    d1: "all conflicts, in both languages", d2: "yearly counts, 1808–2026", d3: "column descriptions",
    h9: "Sources and further reading",
    k0: "The notes and codes are an original compilation based on general historical knowledge; no rows were copied from the datasets below. Developments in 2026 come from the sources in the <a href=\"/kuresel/#catisma\">Kızılelma Global</a> files and the news reports below.",
    k1: "286 insurgencies, 1800–2005", k2: "intra-state and extra-state wars since 1816", k3: "comparison after 1946",
    k4: "Ministry of Foreign Affairs of Türkiye: the KCK and linked groups",
    alt: "Irregular Warfare Atlas · dataset v0.1 · Kızılelma · 2026",
    mBaslik: "Irregular Warfare Map",
    mGiris: "Irregular conflicts since 1808, by today’s borders. Tap a country for details.",
    mRenk: "Colour countries by", mHedef: "Conflicts there", mDestek: "Support given",
    mDonem: "Period", mTum: "All", mOnce: "Before 1946", mSoguk: "Cold War", mSonra: "After 1990",
    mOyna: "▶ Play in 10-year steps", mAmac: "Insurgents’ aim",
    mYay: "Lines of state support", mSuren: "Ongoing conflicts only",
    mAnahtar: "From supporting state to conflict (thickness = number of conflicts)",
    mKaynak: "Source: Kızılelma compilation, Natural Earth. The map shows today’s borders, including for past conflicts. <a href=\"../\">Method, findings and data →</a>",
  };

  const TUR = {
    rejim: { c: "--s1", ad: L("Hükümete karşı", "Against the government") },
    ayrilik: { c: "--s2", ad: L("Ayrılma ya da özerklik", "Separatist or autonomist") },
    somurge: { c: "--s3", ad: L("Sömürge yönetimine karşı", "Against colonial rule") },
    isgal: { c: "--s4", ad: L("İşgale karşı", "Against occupation") },
    cihat: { c: "--s5", ad: L("Cihatçı", "Jihadist") },
  };
  const SONUC = {
    D: { c: "--s1", ad: L("Devlet ya da işgalci kazandı", "State or occupier won") },
    I: { c: "--s2", ad: L("İsyancı ya da direniş kazandı", "Insurgents or resistance won") },
    U: { c: "--s3", ad: L("Uzlaşı ya da karma", "Settlement or mixed") },
    S: { c: "--s4", ad: L("Sürüyor", "Ongoing") },
  };
  const BOLGE = {
    "Avrupa": "Europe", "Orta Doğu": "Middle East", "Asya ve Okyanusya": "Asia and Oceania", "Afrika": "Africa", "Amerika": "Americas",
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const G = {
    en, L, TUR, SONUC, esc, SON: 2026,
    bolgeAd: (b) => (en ? BOLGE[b] : b), BOLGELER: Object.keys(BOLGE),
    fmt: (x, d = 0) => x.toLocaleString(en ? "en-GB" : "tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d }),
    yuzde: (x) => (en ? Math.round(x) + "%" : "%" + Math.round(x)),
    ad: (o) => (en ? o.en : o.tr),
    sonuc: (o) => {   // tek bir çatışma için genel etiketi somutlaştırır
      const direnis = o.t === "isgal" || o.t === "somurge";
      if (o.o === "D") return o.t === "isgal" ? L("İşgalci güç kazandı", "Occupier won") : o.g === "y" ? L("Yönetim kazandı", "Ruling power won") : L("Devlet kazandı", "State won");
      if (o.o === "I") return direnis ? L("Direniş kazandı", "Resistance won") : L("İsyancı kazandı", "Insurgents won");
      return SONUC[o.o].ad;
    },
    not: (o) => (en ? o.ne : o.nt),
    yillar: (o) => (o.s === o.b ? `${o.b}` : `${o.b}–${o.s || ""}`),
    destek: (o) => (o.d === "1" ? o.ds.map((x) => (en ? x.en : x.tr)).join(", ")
      : o.d === "?" ? L("Tartışmalı ya da sınırlı", "Disputed or limited") : L("Bilinen devlet desteği yok", "No known state support")),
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
  window.GNH = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Gayrinizami Harp Atlası", EN.baslik).replace("Gayrinizami Harp Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
