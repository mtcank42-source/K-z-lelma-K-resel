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
    surum: "Version 0.4 · years and outcomes from UCDP and open sources, unverified ones marked · support after 1946 from UCDP · a selection, not a complete list",
    ac: "Open the interactive map →",
    bolge: "Region", donem: "Period",
    h1: "How many conflicts were under way at once?",
    p1: "Irregular conflicts active in each year, by the insurgents’ aim. Recent years are better documented, so the 19th century looks quieter than it was.",
    h2: "Who won?",
    p2: "Outcomes of ended conflicts (%). Only <span data-say=\"dayanakli\"></span> conflicts whose outcome rests on UCDP or an open source are counted; <span data-say=\"dayanaksiz\"></span> unverified outcomes are left out. Resistance movements that were part of larger wars, such as the world wars, are left out because regular armies decided how those ended.",
    h2b: "Outcomes in the UCDP data",
    p2b: "The chart above combines UCDP and open sources. This chart comes directly from UCDP: <span data-say=\"epizot\"></span> rebel–government conflict episodes that began after 1975 and have ended (%). UCDP counts each group separately and opens a new episode if fighting stops and restarts, so the percentages are not directly comparable with those above, but they show the direction.",
    h3: "Each line is a conflict",
    p3: "Line length shows how long the conflict lasted and colour shows the outcome. Hover over or tap a line for details.",
    h4: "Key findings",
    uyari: "These are raw percentages and do not show cause and effect: states often back insurgents who already have a chance of winning. In the more detailed 1946–2017 model in the <a href=\"/vekalet/\">Proxy Wars Atlas</a>, outside support makes government victory harder but does not bring rebel victory on its own. Famous conflicts are also more likely to be on this list.",
    h5: "A short history of the concept",
    h6: "Conflict index",
    h7: "Method",
    y1: "The list includes organised struggles in which an irregular armed force used methods such as guerrilla warfare, sabotage, assassination, bombing or parallel government against a state or an occupier. Coups, short riots and protests, civil wars fought entirely as conventional wars, and criminal groups without a political aim are left out.",
    y2: "<b>Outcome</b> after 1946 is taken from the UCDP record of the group that fought longest, provided it ends within two years of the conflict: government victory, rebel victory, peace deal or ceasefire (“settlement or mixed”), or no winner because fighting faded or the group dissolved. Some of the conflicts UCDP does not cover were checked against an open source. The rest are marked “unverified” and left out of the percentages. <b>Outside support</b> means a state gave the insurgents arms, money, bases, training or troops; support that is denied or weakly evidenced is marked “disputed”. Countries are shown by today’s borders.",
    y3: "<b>After 1946: UCDP.</b> Of the <span data-say=\"sonra\"></span> conflicts that began in this period, <span data-say=\"ucdp\"></span> were matched to records in the UCDP data (1946–2017) behind the <a href=\"/vekalet/\">Proxy Wars Atlas</a>. Cards show the years UCDP counts the conflict as active and the number of years with confirmed state support. UCDP counts a conflict as active when at least 25 people are killed in a year, so its dates can be shorter than ours. Support confirmed by UCDP was added; support found only in our compilation was kept. Most of those without a match are colonial wars, such as Algeria and Kenya, that our UCDP file does not cover, and conflicts that began after 2017.",
    y3b: "<b>Years.</b> After 1946, start and end years come from UCDP where they are within two years of ours; some wars UCDP does not cover were checked against an open source. Of the <span data-say=\"once\"></span> conflicts before 1946, <span data-say=\"onceAcik\"></span> were checked against the open source linked on the card. The remaining years are our own compilation and are marked “unverified”. The <a href=\"https://correlatesofwar.org/data-sets/cow-war/\" rel=\"noopener\" target=\"_blank\">Correlates of War</a> (COW) war list was also consulted to find missing wars. COW data may not be redistributed without permission, so no year or outcome here is taken from COW.",
    y4: "Limitations: which conflicts are listed, their aims and the short notes are still an editorial judgement. Before 1946, outside support has not been checked separately. Whether supporters are neighbours was worked out from today’s land borders (Natural Earth); past borders may differ, sea neighbours are not counted, and records where the supporting state no longer exists are left out. Death tolls are not included because they cannot be compared reliably.",
    h8: "Download the data",
    d1: "all conflicts, in both languages", d2: "yearly counts, 1808–2026", d3: "column descriptions",
    h9: "Sources and further reading",
    k0: "Links to the open sources used before 1946 are on the cards. Selection, aims and notes are editorial. UCDP active years and support years were calculated from the UCDP files below (CC BY 4.0). Developments in 2026 come from the sources in the <a href=\"/kuresel/#catisma\">Kızılelma Global</a> files and the news reports below.",
    k1: "286 insurgencies, 1800–2005", k2: "consulted only to find missing wars; its data is not used", k5: "country fragility scores, 2006–2023 (CC BY-NC-SA 4.0)", k3: "matching for 1946–2017 and the outcome chart",
    k4: "Ministry of Foreign Affairs of Türkiye: the KCK and linked groups",
    alt: "Irregular Warfare Atlas · dataset v0.4 · Kızılelma · 2026",
    mBaslik: "Irregular Warfare Map",
    mGiris: "Irregular conflicts since 1808, by today’s borders. Tap a country for details.",
    mRenk: "Colour countries by", mHedef: "Conflicts there", mDestek: "Support given", mKirik: "Fragility",
    mDonem: "Period", mTum: "All", mOnce: "Before 1946", mSoguk: "Cold War", mSonra: "After 1990",
    mOyna: "▶ Play in 10-year steps", mAmac: "Insurgents’ aim",
    mYay: "Lines of state support", mSuren: "Ongoing conflicts only",
    mAnahtar: "From supporting state to conflict (thickness = number of conflicts)",
    mKaynak: "Source: UCDP (matched for 1946–2017), open sources, Kızılelma compilation, <a href=\"https://fragilestatesindex.org/\" target=\"_blank\" rel=\"noopener\">Fragile States Index</a> (The Fund for Peace, CC BY-NC-SA 4.0), Natural Earth. The map shows today’s borders, including for past conflicts. <a href=\"../\">Method, findings and data →</a>",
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
    X: { c: "--s5", ad: L("Kazanan yok, çatışma duruldu", "No winner, fighting faded") },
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
    dayanak: { k: L("açık kaynak", "open source"), d: L("doğrulanmadı", "unverified") },
    kaynak: (o) => {   // yıl ve sonucun dayanağı, varsa UCDP kaydı
      const ad = (d) => (d === "u" ? "UCDP" : d === "k" ? `<a href="${esc(o.ks)}" target="_blank" rel="noopener">${G.dayanak.k}</a>` : G.dayanak.d);
      let t = !o.s ? L("Yıl: ", "Years: ") + ad(o.yd) : o.yd === o.sd ? L("Yıl ve sonuç: ", "Years and outcome: ") + ad(o.yd) : L("Yıl: ", "Years: ") + ad(o.yd) + L(" · Sonuç: ", " · Outcome: ") + ad(o.sd);
      return o.uc ? t + "<br>" + G.ucdp(o) : t;
    },
    ucdp: (o) => {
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
