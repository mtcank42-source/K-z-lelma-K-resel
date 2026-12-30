/* Darbeler Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);

  const EN = {
    baslik: "Coups Atlas",
    giris: "Coups, failed attempts and plots since 1945: <span data-say=\"hepsi\"></span> events in <span data-say=\"ulke\"></span> countries. When coups happened, who carried them out, which ones worked and what became of the leader.",
    surum: "Version 0.1 · Source: Cline Center Coup d’État Project v2.2.2 (University of Illinois, CC BY) · Coverage: 1945 to early January 2026",
    tanim: "<b>“Coup” is broad here.</b> The source counts any irregular removal of those in power: not only military coups but also popular revolts that topple a leader, rebel takeovers of the capital and leaders seizing extra powers for themselves. That is why Syria in 2024 and Bangladesh in 2024 are on the list.",
    ac: "Open the interactive map →",
    bolge: "Region", donem: "Period",
    h1: "How many coups each year?",
    p1: "Events by year and outcome. Failed attempts and plots go unrecorded more easily, so their real number is higher.",
    h2: "How many attempts succeed?",
    p2: "Share of launched coups that removed the target from power (%). Plots uncovered at the planning stage are not counted. “Success” only means the leader lost power, not that the plotters formed a lasting government.",
    h3: "Who carried them out, and how?",
    p3: "Number of events by type. One event can have several types, so the rows do not add up to the total.",
    h4: "What became of the leader?",
    p4: "In realised coups, what the source records for the person removed. A leader can have more than one fate, for example arrested and then exiled.",
    h5: "Countries with the most coups",
    p5: "Each dot is an event and its colour shows the outcome. The 25 countries with the most events in the selection. Hover over or tap a dot for details.",
    h6: "Key findings",
    uyari: "These are raw counts and percentages and do not show cause and effect. Successful coups are better recorded than failed ones, so success rates may look higher than they were.",
    h7: "Turning points",
    h8: "Coup index",
    h9: "Method",
    y1: "All events come from the <a href=\"https://doi.org/10.13012/B2IDB-9651987_V10\" target=\"_blank\" rel=\"noopener\">Cline Center Coup d’État Project</a> dataset (v2.2.2, 17 February 2026). No event was added or removed. The source needs an organised effort, outside the law, that directly threatens those who hold national power. Impeachment, no-confidence votes and similar legal changes are not coups.",
    y2: "<b>Outcome.</b> Realised: the target lost power. Attempted: it was launched but failed. Plot: it was uncovered while still being planned. Plots often rest on what governments say, and some may have been invented to jail opponents.",
    y3: "<b>Our additions.</b> We added country names, regions, today’s borders and short notes on <span data-say=\"not\"></span> well-known events, marked “Kızılelma note”. We corrected one date: the source gives 10 September 1980 for the coup in Türkiye, which took place on 12 September. The original date is kept in the downloadable file.",
    y4: "Limitations: the source’s own test found that coders agree well on outcome and on self-coups, but weakly on types such as “dissident group”, “rebel”, “forced resignation” and “other”, and on several leader fates. Read those as indicative. Some events, such as the military’s online statement of 27 April 2007 in Türkiye, are not in the source. Events in states that no longer exist are shown in today’s countries, for example South Vietnam in Vietnam. In the source, “no harm” also covers leaders about whom nothing further was recorded.",
    h10: "Download the data",
    d1: "all events, with types, leader fates and notes in both languages", d2: "yearly counts, 1945–2026", d3: "totals by country", d4: "column descriptions",
    h11: "Sources",
    k1: "dataset, CC BY", k2: "country fragility scores, 2006–2023 (CC BY-NC-SA 4.0)", k3: "outcome of the Balyoz (Sledgehammer) case",
    k4: "the source’s statement on why it counts 6 January 2021 as an attempted coup", k5: "ongoing irregular conflicts, for the overlap finding",
    alt: "Coups Atlas · dataset v0.1 · Kızılelma · 2026",
    mBaslik: "Coups Map",
    mGiris: "Coups, attempts and plots since 1945, by today’s borders. Tap a country for details.",
    mDonem: "Period", mTum: "All",
    mOyna: "▶ Play in 5-year steps",
    mRenk: "Colour countries by", mSayi: "Number of events", mKirik: "Fragility",
    mSonuc: "Include outcomes", mTur: "Type",
    mKaynak: "Source: <a href=\"https://doi.org/10.13012/B2IDB-9651987_V10\" target=\"_blank\" rel=\"noopener\">Cline Center Coup d’État Project v2.2.2</a> (CC BY; data to early January 2026), <a href=\"https://fragilestatesindex.org/\" target=\"_blank\" rel=\"noopener\">Fragile States Index</a> (The Fund for Peace, CC BY-NC-SA 4.0), Natural Earth. Past events are also shown on today’s borders. <a href=\"../\">Method, findings and data →</a>",
  };

  const SONUC = {
    G: { c: "--s2", ad: L("Gerçekleşen darbe", "Realised coup") },
    A: { c: "--s1", ad: L("Başarısız girişim", "Failed attempt") },
    K: { c: "--s3", ad: L("Ortaya çıkarılan komplo", "Uncovered plot") },
  };
  // Sıra derle.py içindeki TUR ve AKIBET listeleriyle aynıdır
  const TUR = [
    [L("Askerî", "Military"), L("Yönetimde olmayan muvazzaf askerler", "Serving soldiers who are not part of the government")],
    [L("Muhalif grup", "Dissident group"), L("Eski subaylar, siyasetçiler, din adamları ya da siviller", "Former officers, politicians, religious leaders or civilians")],
    [L("İsyancı", "Rebel"), L("Devletle çarpışan silahlı örgüt", "An armed group fighting the state")],
    [L("Yönetim içi (saray)", "Palace"), L("Hükümetin ya da cuntanın içinden bir hizip", "A faction inside the government or junta")],
    [L("Dış destekli", "Foreign-backed"), L("Arkasında yabancı bir devlet var", "A foreign power is behind it")],
    [L("Öz darbe", "Self-coup"), L("Yöneticinin meclisi ya da yargıyı hukuk dışı yolla etkisizleştirmesi", "The leader unlawfully sidelines parliament or the courts")],
    [L("Halk ayaklanması", "Popular revolt"), L("Kitlesel ayaklanmayla gelen, kural dışı yönetim değişikliği", "Irregular change of power driven by mass unrest")],
    [L("Zorla istifa", "Forced resignation"), L("Yönetici, hukuk dışı yolla devrilme tehdidi altında istifa eder", "The leader resigns under threat of unlawful removal")],
    [L("Karşı darbe", "Counter-coup"), L("Darbecileri bir ay içinde eski yönetim devirir", "The old regime removes the plotters within a month")],
    [L("Diğer ya da bilinmiyor", "Other or unknown"), L("Öteki türlere girmeyen ya da faili bilinmeyen", "Does not fit the other types, or the actor is unknown")],
  ].map(([ad, ac]) => ({ ad, ac }));
  const AKIBET = [L("öldürüldü", "killed"), L("yaralandı", "injured"), L("tutuklandı ya da hapsedildi", "arrested or jailed"), L("ev hapsine alındı", "put under house arrest"),
    L("yargılandı", "put on trial"), L("ülkeden kaçtı", "fled the country"), L("sürgüne gönderildi", "exiled")];
  const BOLGE = { "Afrika": "Africa", "Amerika": "Americas", "Asya ve Okyanusya": "Asia and Oceania", "Orta Doğu": "Middle East", "Avrupa": "Europe" };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const gunBicim = new Intl.DateTimeFormat(en ? "en-GB" : "tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const buyuk = (s) => s.charAt(0).toLocaleUpperCase(en ? "en" : "tr") + s.slice(1);
  const G = {
    en, L, SONUC, TUR, AKIBET, esc, buyuk, BAS: 1945, SON: 2026,
    BOLGELER: Object.keys(BOLGE), bolgeAd: (b) => (en ? BOLGE[b] : b),
    fmt: (x, d = 0) => x.toLocaleString(en ? "en-GB" : "tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d }),
    yuzde: (x) => (en ? Math.round(x) + "%" : "%" + Math.round(x)),
    gun: (t) => gunBicim.format(new Date(t + "T00:00:00Z")),
    // Veriyi yükler; her olaya yıl ve o dönemki ülke adını ekler
    hazirla(D) {
      D.ad = (n) => (en ? D.ulke[n].en : D.ulke[n].tr);
      D.olay.forEach((o) => { o.y = +o.g.slice(0, 4); o.ad = (en ? o.de : o.dt) || D.ad(o.u); o.b = D.ulke[o.u].b; });
      return D;
    },
    turler: (o) => o.t.map((i) => TUR[i].ad).join(", "),
    akibet: (o) => (o.o === "K" ? "" : o.f.map((i) => AKIBET[i]).join(", ")),
    ayrinti(o) {   // tarih ve ülke dışındaki ortak satırlar
      const a = G.akibet(o), n = en ? o.ne : o.nt;
      return `<div><i style="background:var(${SONUC[o.o].c})"></i>${SONUC[o.o].ad} <span class="muted">· ${G.turler(o)}</span></div>`
        + (a ? `<div class="muted">${L("Hedef alınan yönetici", "Targeted leader")}: ${a}</div>` : "")
        + (n ? `<div style="margin-top:4px">${esc(n)} <span class="muted small">(${L("Kızılelma notu", "Kızılelma note")})</span></div>` : "");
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
  window.DRB = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Darbeler Atlası", EN.baslik).replace("Darbeler Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
