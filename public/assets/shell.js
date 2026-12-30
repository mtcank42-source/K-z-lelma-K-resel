/* Ortak Kızılelma kabuğu: tüm sayfalarda tek tip üst menü, tema (Açık/Koyu) ve dil (TR/EN) kontrolü */
(function () {
  var THEME_KEY = 'kizilelma_theme';
  var root = document.documentElement;

  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function resolvedTheme() {
    var t = getStoredTheme();
    if (t === 'light' || t === 'dark') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme);
    } else {
      root.removeAttribute('data-theme');
    }
    var btn = document.getElementById('klThemeBtn');
    if (btn) {
      var cur = resolvedTheme();
      var lang = window.getLang ? window.getLang() : (root.lang || 'tr');
      btn.textContent = cur === 'dark' ? (lang === 'en' ? 'Light' : 'Açık') : (lang === 'en' ? 'Dark' : 'Koyu');
      btn.setAttribute('aria-label', lang === 'en' ? 'Toggle color theme' : 'Renk temasını değiştir');
    }
  }
  window.setKizilelmaTheme = function (theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    applyTheme(theme);
  };
  applyTheme(getStoredTheme());

  function injectBar() {
    if (document.getElementById('klTopBar')) return;
    var path = location.pathname || '/';
    var lang = window.getLang ? window.getLang() : (root.lang || 'tr');
    var en = lang === 'en';

    var links = [
      { href: '/', label: en ? 'Home' : 'Ana Sayfa', match: function (p) { return p === '/' || p === '/index.html'; } },
      { href: '/kuresel/', label: en ? 'Global' : 'Küresel', match: function (p) { return p.indexOf('/kuresel') === 0; } },
      { href: '/risk/', label: en ? 'Risk Analysis' : 'Risk Analizi', match: function (p) { return p.indexOf('/risk') === 0; } },
      { href: '/vekalet/', label: en ? 'Proxy Atlas' : 'Vekalet Atlası', match: function (p) { return p.indexOf('/vekalet') === 0; } },
      { href: '/gayrinizami/', label: en ? 'Irregular Warfare Atlas' : 'Gayrinizami Harp Atlası', match: function (p) { return p.indexOf('/gayrinizami') === 0; } },
      { href: '/hibrit/', label: en ? 'Hybrid Warfare Atlas' : 'Hibrit Harp Atlası', match: function (p) { return p.indexOf('/hibrit') === 0; } },
      { href: '/darbe/', label: en ? 'Coups Atlas' : 'Darbeler Atlası', match: function (p) { return p.indexOf('/darbe') === 0; } },
      { href: '/guc/', label: en ? 'Power Transition Atlas' : 'Güç Geçişi Atlası', match: function (p) { return p.indexOf('/guc') === 0; } },
      { href: '/multeci/', label: en ? 'Refugee Flows Atlas' : 'Mülteci Akışları Atlası', match: function (p) { return p.indexOf('/multeci') === 0; } },
      { href: '/harp/', label: en ? 'HYBRID-SIM' : 'HİBRİT-SİM', match: function (p) { return p.indexOf('/harp') === 0; } },
      { href: '/wargame/', label: 'Wargaming', match: function (p) { return p.indexOf('/wargame') === 0; } },
    ];

    // Pano ve haritası olan atlaslar üst menüde tek bağlantıdır; ikisi arasında bu alt sekmelerle geçilir
    var atlas = ['/vekalet/', '/gayrinizami/', '/hibrit/', '/darbe/', '/guc/', '/multeci/'].filter(function (a) { return path.indexOf(a) === 0; })[0];
    var haritada = !!atlas && path.indexOf(atlas + 'harita') === 0;
    var tabs = atlas ? [
      { href: atlas, label: en ? 'Overview' : 'Genel bakış', on: !haritada },
      { href: atlas + 'harita/', label: en ? 'Map' : 'Harita', on: haritada },
    ] : [];

    // Remove legacy header.site or floating langBtn if shell replaces it
    var legacyHeader = document.querySelector('header.site');
    if (legacyHeader) legacyHeader.remove();
    var oldBtn = document.getElementById('langBtn');
    if (oldBtn) oldBtn.remove();
    window.I18N_NOBTN = true;

    var style = document.getElementById('klTopBarStyle') || document.createElement('style');
    style.id = 'klTopBarStyle';
    style.textContent = [
      '.kl-topbar{position:sticky;top:0;z-index:900;background:color-mix(in srgb,var(--surface,#18232a) 94%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line,var(--border,#2a3a44));font-family:var(--body,var(--f-body,var(--font,system-ui,sans-serif)))}',
      '.kl-topbar-in{max-width:1240px;margin:0 auto;padding:0 16px;height:52px;display:flex;align-items:center;justify-content:space-between;gap:20px}',
      '.kl-brand{font-weight:700;font-size:17px;letter-spacing:-0.01em;text-decoration:none;color:var(--ink,#eef2ef);white-space:nowrap;flex-shrink:0}',
      '.kl-nav{display:flex;align-items:center;gap:18px;overflow-x:auto;scrollbar-width:none}',
      '.kl-nav::-webkit-scrollbar{display:none}',
      '.kl-nav a{color:var(--muted,var(--ink-2,#a9b7b5));text-decoration:none;font-size:13.5px;font-weight:500;white-space:nowrap;flex-shrink:0;padding:4px 0;border-bottom:2px solid transparent;transition:color .15s,border-color .15s}',
      '.kl-nav a:hover{color:var(--ink,#eef2ef)}',
      '.kl-nav a[aria-current="page"]{color:var(--ink,#eef2ef);border-bottom-color:var(--accent,#e3b23c);font-weight:600}',
      '.kl-tabs{max-width:1240px;margin:0 auto;padding:0 16px;display:flex;gap:4px}',
      '.kl-tabs a{color:var(--muted,var(--ink-2,#a9b7b5));text-decoration:none;font-size:13.5px;font-weight:500;padding:9px 12px;border-bottom:2px solid transparent}',
      '.kl-tabs a:first-child{margin-left:-12px}',
      '.kl-tabs a:hover{color:var(--ink,#eef2ef)}',
      '.kl-tabs a[aria-current="page"]{color:var(--ink,#eef2ef);border-bottom-color:var(--accent,#e3b23c);font-weight:600}',
      '.kl-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}',
      '.kl-btn{border:1px solid var(--line,var(--border,#2a3a44));background:var(--surface-2,var(--surface,#18232a));color:var(--ink,#eef2ef);border-radius:6px;padding:5px 10px;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap;min-height:32px;line-height:1}',
      '.kl-btn:hover{border-color:var(--accent,#e3b23c)}',
      ':root[data-theme="light"] body.kl-site-dark-override{--page:#edf0f3;--surface:#ffffff;--surface-2:#f5f7f9;--ink:#15212c;--ink-2:#56646f;--grid:#dce2e8;--axis:#7e8b95;--border:#d3dae0;--line:#d3dae0;--accent:#9c1730}',
      '@media(max-width:640px){.kl-topbar-in{gap:10px;padding:0 12px}.kl-nav{gap:12px}.kl-brand{font-size:15px}.kl-tabs{padding:0 12px}}'
    ].join('\n');
    document.head.appendChild(style);

    // Ensure vekalet/root dark-first pages also support explicit light theme cleanly
    if (document.querySelector('link[href*="/assets/site.css"]') || location.pathname === '/' || location.pathname === '/index.html') {
      document.body.classList.add('kl-site-dark-override');
    }

    var bar = document.createElement('header');
    bar.id = 'klTopBar';
    bar.className = 'kl-topbar';
    bar.innerHTML =
      '<div class="kl-topbar-in">' +
        '<a class="kl-brand" href="/">Kızılelma</a>' +
        '<nav class="kl-nav" aria-label="Ana gezinme">' +
          links.map(function (l) {
            return '<a href="' + l.href + '"' + (l.match(path) ? ' aria-current="page"' : '') + '>' + l.label + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="kl-actions">' +
          '<button type="button" class="kl-btn" id="klThemeBtn"></button>' +
          '<button type="button" class="kl-btn" id="klLangBtn">' + (en ? 'TR' : 'EN') + '</button>' +
        '</div>' +
      '</div>' +
      (tabs.length ? '<nav class="kl-tabs" aria-label="' + (en ? 'Atlas sections' : 'Atlas bölümleri') + '">' +
        tabs.map(function (t) {
          return '<a href="' + t.href + '"' + (t.on ? ' aria-current="page"' : '') + '>' + t.label + '</a>';
        }).join('') + '</nav>' : '');

    document.body.insertBefore(bar, document.body.firstChild);
    applyTheme(getStoredTheme());

    document.getElementById('klThemeBtn').addEventListener('click', function () {
      var next = resolvedTheme() === 'dark' ? 'light' : 'dark';
      window.setKizilelmaTheme(next);
    });
    document.getElementById('klLangBtn').addEventListener('click', function () {
      if (window.setLang) {
        window.setLang(lang === 'en' ? 'tr' : 'en');
        // Sayfa yenilenmeden dil değiştiren bölümlerde menüyü yeni dille kur; yoksa düğme eski dilde takılı kalır
        bar.remove();
        injectBar();
      } else {
        try { localStorage.setItem('salon_lang', lang === 'en' ? 'tr' : 'en'); } catch (e) {}
        location.reload();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectBar);
  else injectBar();
})();
