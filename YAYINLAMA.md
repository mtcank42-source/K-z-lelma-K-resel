# Kızılelma — Firebase'de yayınlama

## Yapı
```
public/
  index.html, en.js, i18n.js   ← Kızılelma giriş sayfası (TR/EN)
  kuresel/                     ← Kızılelma Küresel (değiştirilmedi)
  harp/                        ← HİBRİT-SİM Harekât Masası (değiştirilmedi)
  wargame/                     ← Wargaming: kriz dosyalarına dayanan strateji oyunu (durum düzeyini kuresel/data.js'ten okur)
  wargame/harekat/             ← Harekât alanı: Hürmüz (harita.js araclar/harekat_harita.mjs ile üretilir)
  vekalet/                     ← Vekalet Savaşları Atlası: harita, bulgular, grafikler, veri indirme
  vekalet/harita/              ← harita betiği (dünya sınırlarını /kuresel/geo.js'ten alır)
  darbe/, darbe/harita/        ← Darbeler Atlası (veriyi araclar/darbe/derle.py üretir)
  guc/, guc/harita/            ← Güç Geçişi Atlası (veriyi araclar/guc/derle.py üretir)
  multeci/, multeci/harita/    ← Mülteci Akışları Atlası (veriyi araclar/multeci/derle.py indirir ve üretir)
  lider/                       ← Liderler Atlası (veriyi araclar/lider/derle.py üretir)
  assets/site.css              ← atlas sayfalarının genel stili
  assets/atlas.css, atlas.js   ← yedi atlasın ortak düzeni: üstte harita, altında bulgular ve grafikler
  (atlas)/harita/              ← haritanın betiği (harita.js); eski harita adresleri atlas sayfasına yönlenir
araclar/                       ← veriyi yeniden üreten betikler (yayınlanmaz)
firebase.json, .firebaserc
```
Strateji oyunu (`kizilelma/`) kaldırıldı. Giriş sayfasındaki kartı Vekalet Atlası kartıyla değiştirildi.

## Yayınlama
```bash
npm install -g firebase-tools
firebase login
firebase use --add            # Firebase projesini seçin; .firebaserc güncellenir
firebase deploy --only hosting
```
Yerelde denemek için: `firebase emulators:start --only hosting`

## Netlify'dan geçiş
Site kök dizinde çalıştığı için Küresel ve HİBRİT-SİM'de yol değişikliği gerekmiyor. Netlify'da özel alan
adı kullanıyorsanız, Firebase konsolunda Hosting → Özel alan adı ekle adımıyla DNS kayıtlarını taşıyın.

## Veriyi güncellemek
`vekalet/data/` (vekalet.json, harita.json, yurtlar.json) ve `vekalet/indir/` analiz betiklerinden üretilir
(`araclar/site_data.py`, `araclar/geo_analysis.py`). Değiştirdikten sonra yeniden `firebase deploy`.

## Atıf
UCDP verileri CC BY 4.0 ile dağıtılıyor. EPR/GeoEPR ve diğer kaynaklar atıf istiyor; kaynak listeleri
vekalet sayfalarının altında, kaldırmayın.

## Otomatik yayın (GitHub → Firebase)
Bu depo `main` dalına her yeni commit geldiğinde `.github/workflows/firebase-hosting.yml` siteyi Firebase'e yayımlar.
Gerekli gizli anahtar: `FIREBASE_SERVICE_ACCOUNT_KYZYLALMA_25EEF` (bir kez `firebase init hosting:github` ile oluşturulur).
Kızılelma Küresel'in veri dosyaları (`public/kuresel/data.js`, `data_en.js`, `risk.js`, `risk_en.js`) zamanlanmış görevlerle
Claude'daki sayfadan buraya kopyalanır; `public/kuresel/index.html` sitenin ortak dil anahtarını (`salon_lang`) kullandığı için
görevler bu dosyaya dokunmaz.

Aynı iş akışı üç saatte bir de çalışır: `araclar/canli_akis.py` resmî ve haber akışlarından başlıkları toplayıp
`public/kuresel/live.json` dosyasını üretir ve site yeniden yayımlanır. Bu dosya depoya eklenmez. Betik kriz ve risk
verilerine ya da onların güncelleme tarihlerine dokunmaz; bu tarihler yalnızca içerik yenilendiğinde değiştirilir.
