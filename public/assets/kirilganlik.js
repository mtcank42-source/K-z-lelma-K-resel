/* Fragile States Index (The Fund for Peace, CC BY-NC-SA 4.0) katmanı: üç atlas haritasının ortak yardımcıları.
   Veri: /assets/kirilganlik.json, derleyen: araclar/gayrinizami/kirilganlik.py. Puan 0–120, yüksek = daha kırılgan. */
(function () {
  let K = null, en = false;
  const L = (tr, ing) => (en ? ing : tr), ESIK = [0, 30, 60, 75, 90];
  const sayi = (v) => v.toLocaleString(en ? "en-US" : "tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const F = {
    // Dosya yüklenmezse harita katmansız çalışır
    yukle: () => { en = document.documentElement.lang === "en"; return fetch("/assets/kirilganlik.json").then((r) => (r.ok ? r.json() : null)).then((d) => (K = d)).catch(() => null); },
    // Seçilen dönemin son yılı; dizi yalnızca K.y0–K.y1 arasını kapsar
    yil: (son) => (K && son >= K.y0 ? Math.min(son, K.y1) : null),
    puan: (n, son) => { const y = F.yil(son); return y && K.p[n] ? K.p[n][y - K.y0] : null; },
    renk: (n, son, renkler, bos) => { const v = F.puan(n, son); if (v === null) return bos; let i = 0; while (i < 4 && v >= ESIK[i + 1]) i++; return renkler[i]; },
    olcek: () => [L("yok", "none"), "<30", "30–59", "60–74", "75–89", "90+"],
    metin: (n, son) => { const p = F.puan(n, son); return p === null ? L("Kırılganlık puanı yok", "No fragility score") : `${L("Kırılganlık", "Fragility")} ${sayi(p)} / 120 · ${F.yil(son)}`; },
    not: (son) => (!K ? L("Kırılganlık verisi yüklenemedi.", "The fragility data could not be loaded.") : F.yil(son)
      ? L(`${F.yil(son)} puanı, 0–120. Yüksek puan daha kırılgan. Dizi ${K.y0}–${K.y1} arasını kapsar.`, `${F.yil(son)} score, 0–120. Higher means more fragile. The series covers ${K.y0}–${K.y1}.`)
      : L(`Bu dönem için puan yok: dizi ${K.y0}’da başlıyor.`, `No scores for this period: the series starts in ${K.y0}.`)),
    // Ülke panelindeki küçük çizgi grafik
    kutu(n) {
      const d = K && K.p[n]; if (!d) return "";
      const W = 310, H = 74, X = (i) => 26 + i / (d.length - 1) * (W - 36), Y = (v) => 6 + (1 - v / 120) * (H - 24);
      const nk = d.map((v, i) => (v === null ? null : [X(i), Y(v), v, K.y0 + i])).filter(Boolean), son = nk[nk.length - 1];
      return `<h2>${L("Kırılganlık", "Fragility")}</h2><div class="small">${sayi(son[2])} / 120 <span class="muted">· ${son[3]}${son[3] === K.y1 && K.s[n] ? L(` · 179 ülke içinde ${K.s[n]}. sıra`, ` · rank ${K.s[n]} of 179`) : ""}</span></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;margin-top:6px" role="img" aria-label="${L("Yıllara göre kırılganlık puanı", "Fragility score by year")}">
        ${[0, 60, 120].map((v) => `<line x1="26" x2="${W - 10}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)"/><text x="20" y="${Y(v) + 3.5}" text-anchor="end" font-size="10" fill="var(--ink-2)">${v}</text>`).join("")}
        <polyline points="${nk.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="none" stroke="var(--s1)" stroke-width="2"/><circle cx="${son[0]}" cy="${son[1]}" r="4" fill="var(--s1)" stroke="var(--surface)" stroke-width="2"/>
        <text x="26" y="${H - 3}" font-size="10" fill="var(--ink-2)">${K.y0}</text><text x="${W - 10}" y="${H - 3}" text-anchor="end" font-size="10" fill="var(--ink-2)">${K.y1}</text></svg>
        <div class="small muted">Fragile States Index, The Fund for Peace${n === "376" ? L(" · 2020’ye kadar Batı Şeria ile birlikte", " · with the West Bank until 2020") : ""}</div>`;
    },
  };
  window.KIRIK = F;
})();
