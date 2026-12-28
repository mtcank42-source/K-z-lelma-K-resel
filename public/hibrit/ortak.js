/* Hibrit Harp Atlası: pano ve haritanın ortak dil, etiket ve yardımcıları.
   Sayfa Türkçe yazılır; EN seçiliyse data-i anahtarlı öğelerin içeriği buradan değişir. */
(function () {
  let dil = "tr";
  try { if (localStorage.getItem("salon_lang") === "en") dil = "en"; } catch (e) {}
  document.documentElement.lang = dil;
  window.getLang = () => dil;
  const en = dil === "en";
  const L = (tr, ing) => (en ? ing : tr);

  const EN = {
    baslik: "Hybrid Warfare Atlas",
    giris: "Pressure below the threshold of open war: cyberattacks, information manipulation, airspace violations, the shadow fleet and sabotage. Built on five open datasets.",
    surum: "Main sources: EuRepoC 1.3.2 (cyber, 2000–2024) and DE-CONSPIRATOR 2.4.3 (information, to early 2026)",
    ac: "Open the interactive map →",
    ilgili: "For current events, see the <a href=\"/kuresel/#gribolge\">Grey zone in Europe</a> file. To play through fictional scenarios, open <a href=\"/harp/\">HYBRID-SIM</a>.",
    h1: "How has it changed over the years?",
    h2: "Who targets whom?",
    p2: "Rows show the state an incident was attributed to and columns the country targeted. Attribution is the claim of the institution or company that published it, not a court finding.",
    h3: "By what means, and against what?",
    p3: "The cyber panels cover only state or state-linked incidents. An incident can hit more than one sector or topic, so the shares can add up to more than 100%.",
    h4: "On the ground: airspace, sea and sabotage",
    p4: "These three lists are much smaller than the cyber and information data and cover mainly Europe. Not every airspace violation is deliberate: some are drones that strayed because of jamming.",
    h5: "Türkiye",
    h6: "Key findings",
    uyari: "The five datasets count different things, so they are never added together here. More records can mean more attacks, but also better monitoring.",
    h7: "Incident index",
    p7: "Titles are given in English, as in the source.",
    h8: "Method and limits",
    y1: "<b>Nothing was added to or removed from the sources.</b> The records come from the datasets below; we only matched country names to common codes and grouped the categories. The atlas can be rebuilt from the original files with a single script.",
    y2: "<b>Cyber.</b> EuRepoC covers incidents with a political dimension and attacks on critical infrastructure. All attacks on critical infrastructure have been counted <a href=\"https://eurepoc.eu/methodology/\" target=\"_blank\" rel=\"noopener\">since February 2023</a>, so the rise in the total is partly a change in coverage. “State or state-linked” means the attributed initiator is a state, a state-affiliated group, or a group whose state ties are widely suggested. When an incident has several features, one method is assigned in this order: ransomware, hack and leak, disruption, data theft, system access.",
    y3: "<b>Information.</b> DE-CONSPIRATOR, prepared at Özyeğin University, records information manipulation that institutions have publicly attributed. It does not measure how common such operations are. Most of the publishers are European, NATO or US institutions, so operations by Western states are hardly visible in this data. Where the source had not settled the target, we left it blank.",
    y4: "<b>What is missing.</b> There is no economic coercion or sanctions layer: the best-known dataset, the <a href=\"https://www.globalsanctionsdatabase.com/\" target=\"_blank\" rel=\"noopener\">Global Sanctions Data Base</a>, does not allow its data to be passed on. The cyber data ends in 2024. Sabotage is limited to 40 cases where people were recruited online or through contacts, so it does not show how common sabotage is.",
    h9: "Download the data",
    d1: "cyber incidents", d2: "information manipulation incidents", d3: "airspace violations", d4: "totals by country", d5: "columns, sources and licences",
    h10: "Sources and licences",
    lisans: "The cyber data is licensed for non-commercial use only. Anyone reusing it must credit EuRepoC and follow the same condition.",
    k1: "Cyber incidents · CC BY-NC 4.0", k2: "Information manipulation · CC BY 4.0", k3: "Airspace violations, Feb 2022 – 1 Sep 2026 · ODC-BY",
    k4: "Boardings and detentions of shadow fleet ships, Dec 2024 – Dec 2026 · CC BY 4.0", k5: "Online recruitment for sabotage, 2022–2026 · CC BY 4.0",
    alt: "Hybrid Warfare Atlas · Kızılelma · 2026",
    mBaslik: "Hybrid Warfare Map",
    mGiris: "Tap a country to see the incidents that targeted it and those attributed to it.",
    mKatman: "Layer", mSiber: "Cyber", mBilgi: "Information", mHava: "Airspace",
    mDonem: "Period", mRenk: "Colour countries by", mHedef: "Targeted", mKaynakU: "Attributed to", mKirik: "Fragility",
    mDevlet: "State or state-linked only", mYay: "Lines from source to target",
    mAnahtar: "From source to target (thickness = number of incidents)",
    mKaynak: "Sources: EuRepoC, DE-CONSPIRATOR, H. Pleines (Discuss Data), <a href=\"https://fragilestatesindex.org/\" target=\"_blank\" rel=\"noopener\">Fragile States Index</a> (The Fund for Peace, CC BY-NC-SA 4.0), Natural Earth. Attributions are the claims of the publishing institutions. <a href=\"../\">Findings, method and data →</a>",
  };

  const FAIL = {
    D: { c: "--s2", ad: L("Devlet ya da devlet bağlantılı", "State or state-linked") },
    H: { c: "--s5", ad: L("Hacktivist", "Hacktivist") },
    S: { c: "--s4", ad: L("Suç grubu", "Criminal group") },
    N: { c: "--axis", ad: L("Diğer ya da belirsiz", "Other or unclear") },
  };
  const YONTEM = {
    V: L("Veri hırsızlığı", "Data theft"), E: L("Sisteme sızma", "System access"), K: L("Hizmet kesintisi", "Disruption"),
    S: L("Çalıp sızdırma", "Hack and leak"), F: L("Fidye yazılımı", "Ransomware"), "-": L("Belirtilmemiş", "Not given"),
  };
  const SEKTOR = {
    dev: L("Kamu yönetimi", "Government"), sav: L("Savunma ve güvenlik", "Defence and security"), tel: L("Telekom", "Telecoms"), ene: L("Enerji", "Energy"),
    fin: L("Finans", "Finance"), ula: L("Ulaştırma", "Transport"), sag: L("Sağlık", "Health"),
  };
  const KONU = {
    kriz: L("Kriz anlatısı", "Crisis narratives"), guven: L("Kurumlara güveni aşındırma", "Eroding trust in institutions"), sinyal: L("Siyasi mesaj", "Political signalling"),
    politika: L("Politika tartışmasını çarpıtma", "Distorting policy debate"), secim: L("Seçimler", "Elections"), platform: L("Platform açıkları", "Platform governance failures"),
  };
  const CISIM = { iha: L("İHA", "Drone"), ucak: L("Uçak ya da helikopter", "Aircraft or helicopter"), fuze: L("Füze", "Missile") };
  const MENSEI = {
    R: { c: "--s2", ad: L("Rusya", "Russia") }, U: { c: "--s1", ad: L("Ukrayna", "Ukraine") }, "?": { c: "--axis", ad: L("Belirsiz", "Unclear") },
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const AY = L("Oca Şub Mar Nis May Haz Tem Ağu Eyl Eki Kas Ara", "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec").split(" ");
  const G = {
    en, L, FAIL, YONTEM, SEKTOR, KONU, CISIM, MENSEI, esc,
    devlet: (o) => o.f === "D" || o.f === "B",
    fail: (o) => (o.f === "D" || o.f === "B" ? "D" : o.f === "H" || o.f === "S" ? o.f : "N"),
    yil: (o) => +o.t.slice(0, 4) || null,
    tarih: (t) => { const [y, a, g] = t.split("-"); return !y ? L("tarihsiz", "undated") : [g && +g, a && AY[a - 1], y].filter(Boolean).join(" "); },
    fmt: (x) => x.toLocaleString(en ? "en-GB" : "tr-TR"),
    yuzde: (a, b) => (en ? Math.round(100 * a / b) + "%" : "%" + Math.round(100 * a / b)),
    link: (u, ic) => (/^https?:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${ic}</a>` : ic),
    /* Veriyi yükler; hava sahası kayıtlarına menşe ülkesini ve olay adını ekler */
    yukle: (yol) => fetch(yol).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((D) => {
      D.ad = (n) => (D.ulke[n] ? D.ulke[n][en ? "en" : "tr"] : n);
      D.hava.forEach((o) => { o.k = o.m === "R" ? ["643"] : o.m === "U" ? ["804"] : []; o.a = `${L("Hava sahası ihlali", "Airspace violation")}: ${D.ad(o.h[0])} (${CISIM[o.c]})`; });
      return D;
    }),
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
  window.HBR = G;

  document.addEventListener("DOMContentLoaded", () => {
    if (!en) return;
    document.title = document.title.replace("Hibrit Harp Atlası", EN.baslik).replace("Hibrit Harp Haritası", EN.mBaslik);
    document.querySelectorAll("[data-i]").forEach((n) => { if (EN[n.dataset.i]) n.innerHTML = EN[n.dataset.i]; });
  });
})();
