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
    surum: "Version 0.3 · conflicts after 1946 matched to UCDP (1946–2017) · 1808–1945 compiled by Kızılelma and compared with COW · a selection, not a complete list",
    ac: "Open the interactive map →",
    bolge: "Region", donem: "Period",
    h1: "How many conflicts were under way at once?",
    p1: "Irregular conflicts active in each year, by the insurgents’ aim. Recent years are better documented, so the 19th century looks quieter than it was.",
    h2: "Who won?",
    p2: "Outcomes of ended conflicts (%). Resistance movements that were part of larger wars, such as the world wars, are left out because regular armies decided how those ended.",
    h2b: "Outcomes in the UCDP data",
    p2b: "The outcomes above are our own assessment. This chart comes directly from UCDP: <span data-say=\"epizot\"></span> rebel–government conflict episodes that began after 1975 and have ended (%). UCDP counts each group separately and opens a new episode if fighting stops and restarts, so the percentages are not directly comparable with those above, but they show the direction.",
    h3: "Each line is a conflict",
    p3: "Line length shows how long the conflict lasted and colour shows the outcome. Hover over or tap a line for details.",
    h4: "Key findings",
    uyari: "These are raw percentages and do not show cause and effect: states often back insurgents who already have a chance of winning. In the more detailed 1946–2017 model in the <a href=\"/vekalet/\">Proxy Wars Atlas</a>, outside support makes government victory harder but does not bring rebel victory on its own. Famous conflicts are also more likely to be on this list.",
    h5: "A short history of the concept",
    h6: "Conflict index",
    h7: "Method",
    y1: "The list includes organised struggles in which an irregular armed force used methods such as guerrilla warfare, sabotage, assassination, bombing or parallel government against a state or an occupier. Coups, short riots and protests, civil wars fought entirely as conventional wars, and criminal groups without a political aim are left out.",
    y2: "<b>Outcome</b> is coded by whether the insurgents reached their main political goal. If they reached it through a negotiated deal, it counts as an insurgent win; autonomy, power-sharing and partial gains fall under “settlement or mixed”. <b>Outside support</b> means a state gave the insurgents arms, money, bases, training or troops; support that is denied or weakly evidenced is marked “disputed”. Countries are shown by today’s borders.",
    y3: "<b>After 1946: UCDP.</b> Of the <span data-say=\"sonra\"></span> conflicts that began in this period, <span data-say=\"ucdp\"></span> were matched to records in the UCDP data (1946–2017) behind the <a href=\"/vekalet/\">Proxy Wars Atlas</a>. Cards show the years UCDP counts the conflict as active and the number of years with confirmed state support. UCDP counts a conflict as active when at least 25 people are killed in a year, so its dates can be shorter than ours. Support confirmed by UCDP was added; support found only in our compilation was kept. Most of those without a match are colonial wars, such as Algeria and Kenya, that our UCDP file does not cover, and conflicts that began after 2017.",
    y3b: "<b>1808–1945: our compilation.</b> UCDP starts in 1946. The dates, outcomes and support coded for earlier conflicts are compiled by Kızılelma from general historical knowledge. The list was compared with the <a href=\"https://correlatesofwar.org/data-sets/cow-war/\" rel=\"noopener\" target=\"_blank\">Correlates of War</a> (COW) war list: 107 of the <span data-say=\"once\"></span> conflicts in this period also appear there, and wars found to be missing were added. Most of the rest are resistance to occupation, which COW treats as part of an interstate war, or conflicts below its threshold of 1,000 deaths a year. COW does not flag irregular wars, so the selection is ours. COW data may not be redistributed without permission, so none is published here. Our outcome codes differ from COW for some wars: COW counts the Ten Years’ War in Cuba, which ended in a compromise, as a government victory.",
    y4: "Limitations: which conflicts are listed, their aims and their outcomes are a single editorial judgement for every period. Start and end years can differ by a few years between sources. Death tolls are not included because they cannot be compared reliably.",
    h8: "Download the data",
    d1: "all conflicts, in both languages", d2: "yearly counts, 1808–2026", d3: "column descriptions",
    h9: "Sources and further reading",
    k0: "The selection, notes and outcome codes are compiled by Kızılelma. UCDP active years and support years were calculated from the UCDP files below (CC BY 4.0). Developments in 2026 come from the sources in the <a href=\"/kuresel/#catisma\">Kızılelma Global</a> files and the news reports below.",
    k1: "286 insurgencies, 1800–2005", k2: "intra-state and extra-state wars since 1816", k3: "matching for 1946–2017 and the outcome chart",
    k4: "Ministry of Foreign Affairs of Türkiye: the KCK and linked groups",
    alt: "Irregular Warfare Atlas · dataset v0.2 · Kızılelma · 2026",
    mBaslik: "Irregular Warfare Map",
    mGiris: "Irregular conflicts since 1808, by today’s borders. Tap a country for details.",
    mRenk: "Colour countries by", mHedef: "Conflicts there", mDestek: "Support given",
    mDonem: "Period", mTum: "All", mOnce: "Before 1946", mSoguk: "Cold War", mSonra: "After 1990",
    mOyna: "▶ Play in 10-year steps", mAmac: "Insurgents’ aim",
    mYay: "Lines of state support", mSuren: "Ongoing conflicts only",
    mAnahtar: "From supporting state to conflict (thickness = number of conflicts)",
    mKaynak: "Source: UCDP (matched for 1946–2017), Kızılelma compilation, Natural Earth. The map shows today’s borders, including for past conflicts. <a href=\"../\">Method, findings and data →</a>",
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
    kaynak: (o) => {
      if (!o.uc) return L("Kaynak: Kızılelma derlemesi", "Source: Kızılelma compilation");
      const { a, b, n, k, d } = o.uc, yil = a === b ? a : `${a}–${b}`;
      return L(`UCDP: ${yil}, ${n} yıl etkin`, `UCDP: ${yil}, active in ${n} ${n === 1 ? "year" : "years"}`)
        + (!k ? L(" · destek kodlanmamış", " · support not coded")
          : d ? L(` · ${d} yılında teyitli devlet desteği`, ` · confirmed state support in ${d}`)
            : L(" · teyitli devlet desteği yok", " · no confirmed state support"));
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
  window.GNH = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Gayrinizami Harp Atlası", EN.baslik).replace("Gayrinizami Harp Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
