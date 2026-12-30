/* Atlas sayfalarının ortak harita davranışı. Harita, altında bulguların olduğu uzun bir sayfada durur:
   sayfayı kaydıran tekerlek ve tek parmak haritaya takılmamalı. */
(() => {
  const en = !!window.getLang && window.getLang() === "en", L = (tr, ing) => (en ? ing : tr);
  const app = document.getElementById("harita"), yan = app.querySelector("aside");

  window.ATLAS = {
    zoom(host) {
      const ipucu = document.createElement("div");
      ipucu.className = "ipucu"; host.appendChild(ipucu);
      const mac = /Mac/.test(navigator.platform);
      ipucu.textContent = L(`Yakınlaştırmak için ${mac ? "⌘" : "Ctrl"} tuşuyla kaydır`, `Hold ${mac ? "⌘" : "Ctrl"} and scroll to zoom`);
      let t;
      const goster = () => { ipucu.classList.add("acik"); clearTimeout(t); t = setTimeout(() => ipucu.classList.remove("acik"), 1200); };
      const svg = () => host.querySelector("svg");
      const z = d3.zoom()
        .filter((ev) => {
          if (ev.type === "wheel") { if (ev.ctrlKey || ev.metaKey) return true; goster(); return false; }
          // Uzaktan bakışta tek parmak sayfayı, iki parmak haritayı oynatır; yakınlaşınca tek parmak da haritayı gezdirir
          if (ev.type.startsWith("touch")) return ev.touches.length > 1 || d3.zoomTransform(svg()).k > 1;
          return !ev.button && !ev.ctrlKey;
        })
        .wheelDelta((ev) => -ev.deltaY * (ev.deltaMode === 1 ? .05 : .002) * (ev.ctrlKey && Math.abs(ev.deltaY) < 50 ? 10 : 1));
      z.on("zoom.dokunma", (ev) => svg().classList.toggle("yakin", ev.transform.k > 1));
      return z;
    },
    // Telefonda adres çubuğu gizlenince de "resize" gelir; harita yalnızca kendi boyutu değişince çizilir
    boyut(host, ciz) {
      let t, w = host.clientWidth, h = host.clientHeight;
      addEventListener("resize", () => {
        clearTimeout(t);
        t = setTimeout(() => {
          if (host.clientWidth === w && host.clientHeight === h) return;
          w = host.clientWidth; h = host.clientHeight; ciz();
        }, 150);
      });
    },
    // Aşağıdaki grafik ve tablolarda "#792" gibi bir ülke bağlantısı, üstteki haritada o ülkeyi açar
    ulke(varMi, sec) {
      const git = (n) => { sec(n); scrollTo({ top: 0, behavior: "smooth" }); };
      document.addEventListener("click", (e) => {
        const a = e.target.closest('a[href^="#"]'), n = a && a.getAttribute("href").slice(1);
        if (n && varMi(n)) { e.preventDefault(); git(n); }
      });
      addEventListener("hashchange", () => { const n = location.hash.slice(1); if (varMi(n)) git(n); });
    },
  };

  // Sayfa içi kısa yollar
  const nav = document.createElement("nav");
  nav.className = "atla"; nav.setAttribute("aria-label", L("Sayfa bölümleri", "Page sections"));
  nav.innerHTML = [["bulgu", L("Bulgular", "Findings")], ["kapsam", L("Grafikler", "Charts")], ["veri", L("Veri", "Data")]]
    .map(([id, ad]) => `<a href="#${id}">${ad} ↓</a>`).join("");
  nav.onclick = (e) => {
    const a = e.target.closest("a"); if (!a) return;
    e.preventDefault(); document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView({ behavior: "smooth" });
  };
  yan.querySelector("h1 + p").after(nav);
  if (en) document.getElementById("kapsam").textContent = "What does this atlas cover?";

  // Telefonda yalnızca renk seçimi ve ölçek açık durur, süzgeçler ve sıralamalar düğmeyle açılır
  const dugme = document.createElement("button");
  dugme.type = "button"; dugme.className = "ghost ayar";
  const yaz = () => {
    const acik = yan.classList.contains("acik");
    dugme.setAttribute("aria-expanded", acik);
    dugme.textContent = acik ? L("Süzgeçleri gizle", "Hide filters") : L("Dönem, süzgeçler ve sıralama", "Period, filters and rankings");
  };
  dugme.onclick = () => { yan.classList.toggle("acik"); yaz(); };
  const ctl = [...yan.querySelectorAll(".ctl")], renk = ctl.find((c) => c.querySelector(".scale"));
  ctl.filter((c) => c !== renk).forEach((c) => c.classList.add("ek"));
  const panel = document.getElementById("panel");
  for (let n = panel; n; n = n.nextElementSibling) n.classList.add("ek");
  yaz(); panel.before(dugme);
})();
