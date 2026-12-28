/* Gayrinizami katmanı. GAYRI anahtarları data.js içindeki dosya id'leridir; DENETIM anahtarları ülke kodlarıdır.
   Denetim düzeyleri kaynaklardan türetilmiş editoryal değerlendirmedir. gayri.js ve gayri_en.js aynı yapıda tutulur. */
const GAYRI_GUNCELLEME = "28 Aralık 2026";

const YONTEM = {
 "gerilla": {
  "ad": "Gerilla ve pusu",
  "d": "Küçük, hareketli birliklerle vur-kaç; cephe tutmak yerine düşmanı yıpratmak."
 },
 "abluka": {
  "ad": "Abluka ve kuşatma",
  "d": "Bir kentin yolunu, yakıtını ya da pazarını keserek yönetimi zorlamak."
 },
 "bomba": {
  "ad": "Bombalı eylem ve mayın",
  "d": "El yapımı patlayıcı, mayın ve bombalı araç."
 },
 "iha": {
  "ad": "Silahlı İHA",
  "d": "Ucuz İHA’larla devlet ordularına ait hava üstünlüğünü aşmak."
 },
 "sabotaj": {
  "ad": "Sabotaj ve kundaklama",
  "d": "Altyapıya, kablolara ve lojistiğe örtülü zarar vermek."
 },
 "vekil": {
  "ad": "Vekil güç",
  "d": "Bir devletin çatışmaya kendi adına savaşan bir örgüt üzerinden girmesi."
 },
 "suc": {
  "ad": "Suç ekonomisi",
  "d": "Haraç, fidye ve kaçakçılıkla finansman."
 },
 "paralel": {
  "ad": "Paralel yönetim",
  "d": "Vergi, mahkeme ve kurumlarla devletin yerini almak."
 }
};

const DENETIM_AD = {
 "genis": "Geniş alan denetimi",
 "sinirli": "Sınırlı ya da tartışmalı alan",
 "eylem": "Alan denetimi yok; saldırı ya da sabotaj",
 "surec": "Silah bırakma ya da entegrasyon süreci"
};

const DENETIM = {
 "104": {
  "d": "genis",
  "h": "myanmar",
  "n": "CFR’nin aktardığı tahmine göre direniş ve etnik ordular ülkenin yaklaşık %42’sini, ordu %21’ini tutuyor."
 },
 "120": {
  "d": "eylem",
  "h": "nijerya",
  "n": "Darak’ta sekiz askerin öldüğü bildirildi; Kamerun doğrulamadı."
 },
 "148": {
  "d": "eylem",
  "h": "nijerya",
  "n": "Boko Haram 24 Aralık’ta 56 askeri öldürdü."
 },
 "170": {
  "d": "sinirli",
  "h": "kolombiya",
  "n": "PARES’e göre silahlı gruplar 527 belediyede bulunuyor; bu, varlık göstergesidir, tam denetim değil."
 },
 "180": {
  "d": "genis",
  "h": "kongo",
  "n": "M23’ün yerini alan FRN, doğuda Goma ve Bukavu dahil geniş bir alanı elinde tutuyor."
 },
 "233": {
  "d": "eylem",
  "h": "gribolge",
  "n": "Kasımda bir İHA üreticisine yönelik kundaklama planının önlendiği bildirildi."
 },
 "246": {
  "d": "eylem",
  "h": "gribolge",
  "n": "Finlandiya Körfezi’nde kablolar gölge filo gemilerinin tehdidi altında."
 },
 "275": {
  "d": "sinirli",
  "h": "gazze",
  "n": "Hamas, Gazze’nin İsrail’in denetlemediği kesiminde yönetimi sürdürüyor."
 },
 "276": {
  "d": "eylem",
  "h": "gribolge",
  "n": "IISS verisine göre sabotajın en çok hedef aldığı iki ülkeden biri."
 },
 "332": {
  "d": "genis",
  "h": "haiti",
  "n": "Çeteler başkentin tahminen %90’ını denetliyor."
 },
 "368": {
  "d": "sinirli",
  "h": "iran",
  "n": "Ketaib Hizbullah Curf es-Sahr’ı kapalı bölge olarak tutuyordu; hükümet aralıkta silahlarına el koymaya başladı."
 },
 "422": {
  "d": "sinirli",
  "h": "lubnan",
  "n": "Hizbullah silahlı gücünü koruyor; hükümet askerî faaliyetini yasakladı."
 },
 "428": {
  "d": "eylem",
  "h": "gribolge",
  "n": "Riga’daki kundaklamayı GRU’nun sipariş ettiği değerlendiriliyor."
 },
 "466": {
  "d": "genis",
  "h": "mali",
  "n": "JNIM kırsalın geniş bölümünde ve ana yollarda etkili."
 },
 "562": {
  "d": "sinirli",
  "h": "mali",
  "n": "JNIM ile IŞİD’in Sahel kolu Tillaberi ve Dosso’da çatışıyor."
 },
 "566": {
  "d": "sinirli",
  "h": "nijerya",
  "n": "ISWAP ve Boko Haram kuzeydoğuda, silahlı çeteler kuzeybatıda etkili."
 },
 "586": {
  "d": "sinirli",
  "h": "pakistan",
  "n": "TTP Hayber Pahtunhva’da, Beluç örgütleri Belucistan’da saldırıyor."
 },
 "616": {
  "d": "eylem",
  "h": "gribolge",
  "n": "IISS verisine göre sabotajın en çok hedef aldığı iki ülkeden biri."
 },
 "643": {
  "d": "eylem",
  "h": "ukrayna",
  "n": "Ateş hareketi Rostov’da bir lokomotifi yaktığını öne sürdü."
 },
 "706": {
  "d": "genis",
  "h": "somali",
  "n": "Eş-Şebab güneyde kırsalın çoğunu ve birçok küçük kasabayı elinde tutuyor."
 },
 "729": {
  "d": "genis",
  "h": "sudan",
  "n": "HDK Darfur’un büyük bölümünü ve Kordofan’ın bir kısmını elinde tutuyor."
 },
 "760": {
  "d": "surec",
  "h": "suriye",
  "n": "SDG feshini ilan etti; devlete entegrasyon için 2026 sonu hedeflenmişti."
 },
 "792": {
  "d": "surec",
  "h": "turkiye",
  "n": "PKK’nın silah bıraktığının resmen tespiti bekleniyor."
 },
 "804": {
  "d": "eylem",
  "h": "ukrayna",
  "n": "İşgal altındaki bölgelerde Ukrayna yanlısı direniş hücreleri sabotaj üstleniyor."
 },
 "854": {
  "d": "genis",
  "h": "mali",
  "n": "ACLED uzmanına göre JNIM ülkenin geniş kesimlerinde konumunu pekiştirdi."
 },
 "887": {
  "d": "genis",
  "h": "yemen",
  "n": "Husiler Sana dahil ülkenin bir bölümünü yönetiyor."
 }
};

const GAYRI = {
 "somali": {
  "ozet": "Bölgenin en köklü ayaklanması: Eş-Şebab yalnızca saldırmıyor, elindeki yerlerde vergi toplayıp yönetiyor.",
  "destek": "Husilerin Eş-Şebab’a eğitim ve silah, korsanlara İHA parçası ve GPS verdiği bildiriliyor.",
  "karsi": "Afrika Birliği gücü, ABD’nin hava desteği ve yerel milisler; asıl zayıflık, alınan yerlerin elde tutulamaması.",
  "aktor": [
   {
    "ad": "Eş-Şebab",
    "n": "El Kaide’ye bağlı; güneyde kırsalı yönetiyor."
   },
   {
    "ad": "Laftagareen’e bağlı güçler",
    "n": "Eski Güneybatı eyaleti başkanının savaşçıları; Vacid’i aldı."
   },
   {
    "ad": "Somalili korsanlar",
    "n": "Aden Körfezi’nde gemi kaçırıyor."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "abluka",
   "paralel",
   "suc"
  ],
  "kaynak": []
 },
 "mali": {
  "ozet": "Klasik cephe savaşı değil, ekonomik boğma: JNIM kentleri almak yerine yollarını, yakıtını ve pazarlarını kesiyor.",
  "destek": "Cunta Rus desteğine dayanıyor. İki cihatçı örgüt 2019’dan beri birbiriyle yaklaşık 320 kez çatıştı, 2.200’den fazla savaşçı öldü (ACLED).",
  "karsi": "Refakatli konvoylar ve hava saldırıları; orduya yöneltilen sivil infaz iddiaları halk desteğini aşındırıyor.",
  "aktor": [
   {
    "ad": "JNIM",
    "n": "El Kaide’nin Sahel kolu; Mali ve Burkina Faso’da etkin."
   },
   {
    "ad": "IŞİD Sahel kolu (ISSP)",
    "n": "Menaka merkezli; Nijer’e yayılıyor, JNIM’le de savaşıyor."
   },
   {
    "ad": "FLA",
    "n": "Kuzeyde Tuareg ağırlıklı ayrılıkçı cephe."
   },
   {
    "ad": "Afrika Kolordusu",
    "n": "Mali ordusunun yanında savaşan Rus gücü."
   }
  ],
  "yontem": [
   "abluka",
   "gerilla",
   "bomba",
   "iha",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Eurasia Review: Sahel’de rakip örgütler (12 Kasım)",
    "u": "https://www.eurasiareview.com/12112026-rival-terror-groups-devastate-the-sahel/"
   }
  ]
 },
 "nijerya": {
  "ozet": "Göl adaları ve dört ülkenin sınırı, örgütlere baskından sonra kaçacak yer sağlıyor.",
  "destek": "ISWAP ve Boko Haram’ın arkasında bilinen bir devlet desteği yok; ISWAP IŞİD ağına bağlı.",
  "karsi": "ABD istihbarat desteği sürüyor; Nijer’in ayrılması bölgesel ortak gücü zayıflattı.",
  "aktor": [
   {
    "ad": "ISWAP",
    "n": "IŞİD’in Batı Afrika kolu."
   },
   {
    "ad": "Boko Haram",
    "n": "ISWAP’ın ayrıldığı örgüt; göl çevresinde etkin ve ISWAP’la rakip."
   },
   {
    "ad": "Lakurawa",
    "n": "Kuzeybatıda etkin; IŞİD’in Sahel ve Batı Afrika kolları arasında lojistik bağ sayılıyor."
   },
   {
    "ad": "Kuzeybatının silahlı çeteleri",
    "n": "Köy basma, sığır çalma ve fidye için adam kaçırma."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: Lakurawa ve kuzeybatı (20 Ağustos)",
    "u": "https://www.criticalthreats.org/analysis/sudan-rsf-splm-issp-lakirawa-nigeria-africa-file-august-20-2026"
   }
  ]
 },
 "sudan": {
  "ozet": "Bir milis gücü devletin ordusuna rakip oldu: HDK hem alan tutuyor hem İHA’larla ülke içini vuruyor.",
  "destek": "BM uzmanları ve Batılı yetkililer BAE’yi HDK’ye silah vermekle suçluyor; BAE reddediyor. BM’nin 2841 sayılı kararından İHA tedarikine dair öneriler çıkarıldı.",
  "karsi": "Ordu HDK komutanlarını saf değiştirmeye ikna etmeye ve sınırları kapatmaya çalışıyor.",
  "aktor": [
   {
    "ad": "Hızlı Destek Kuvvetleri (HDK)",
    "n": "Cancavid milislerinden doğan paramiliter güç."
   },
   {
    "ad": "SPLM-N (Hilu kolu)",
    "n": "Güney Kordofan ve Mavi Nil’de HDK’nin müttefiki."
   },
   {
    "ad": "Ordu yanlısı milisler",
    "n": "Darfur grupları ve gönüllü birlikler ordunun yanında."
   }
  ],
  "yontem": [
   "iha",
   "abluka",
   "gerilla",
   "vekil",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: HDK ve SPLM-N (20 Ağustos)",
    "u": "https://www.criticalthreats.org/analysis/sudan-rsf-splm-issp-lakirawa-nigeria-africa-file-august-20-2026"
   },
   {
    "ad": "Critical Threats: HDK’nin denetim alanı (19 Kasım)",
    "u": "https://www.criticalthreats.org/analysis/rsf-saf-sudan-frn-fardc-drc"
   }
  ]
 },
 "kongo": {
  "ozet": "Asi ittifakı kent alıp paralel kurumlar kuruyor; arkasındaki devlet desteği tartışması savaşın merkezinde.",
  "destek": "Kinşasa, Ruanda’nın asker ve zırhlı araç soktuğunu öne sürüyor; Ruanda silahlı gruplara destek verdiğini reddediyor.",
  "karsi": "ABD ve bölge ülkeleri ateşkes için baskı yapıyor; Burundi birlikleri Kongo ordusuna destek veriyor.",
  "aktor": [
   {
    "ad": "FRN",
    "n": "Eski cumhurbaşkanı Kabila’nın ekimde kurduğu cephe; Goma ve Bukavu’yu alan M23’ün yerini aldı."
   },
   {
    "ad": "Wazalendo",
    "n": "Kongo ordusunun yanında savaşan yerel milisler."
   }
  ],
  "yontem": [
   "gerilla",
   "iha",
   "vekil",
   "paralel",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: FRN ve HDK (19 Kasım)",
    "u": "https://www.criticalthreats.org/analysis/rsf-saf-sudan-frn-fardc-drc"
   }
  ]
 },
 "yemen": {
  "ozet": "Bir isyan hareketi bölgesel füze gücüne dönüştü: Husiler devlet gibi yönetiyor, uzak menzilden vuruyor.",
  "destek": "BM uzmanları ve Batılı ülkeler İran’ın silah ve teknoloji sağladığını belirtiyor. Husilerin de Somali’deki Eş-Şebab’a silah ve eğitim verdiği bildiriliyor.",
  "karsi": "Hava saldırıları ve liman bombardımanı; Husiler lançerleri dağlık araziye yayarak ayakta kalıyor.",
  "aktor": [
   {
    "ad": "Husiler (Ensarullah)",
    "n": "Sana’yı 2014’ten beri yönetiyor."
   },
   {
    "ad": "Hükümet yanlısı güçler",
    "n": "Suudi koalisyonunun desteklediği dağınık birlikler."
   }
  ],
  "yontem": [
   "iha",
   "abluka",
   "vekil",
   "paralel",
   "bomba"
  ],
  "kaynak": []
 },
 "gazze": {
  "ozet": "Tünel ve hücre savaşı ateşkesle dondu; asıl mücadele artık silahsızlanma ve kimin yöneteceği üzerine.",
  "destek": "İran, Hamas ve İslami Cihad’ı uzun süre finanse etti ve silahlandırdı. İsrail de Hamas karşıtı milislere silah ve para verdi.",
  "karsi": "Barış Kurulu yeniden imarı silahsızlanmaya bağlıyor; İsrail 90 günlük süre verdi.",
  "aktor": [
   {
    "ad": "Hamas ve Kassam Tugayları",
    "n": "Silahların imhasını değil, depolanmasını kabul ettiğini söylüyor."
   },
   {
    "ad": "İslami Cihad",
    "n": "Hamas’la birlikte savaşan ikinci büyük örgüt."
   },
   {
    "ad": "İsrail destekli milisler",
    "n": "İsrail denetimindeki bölgede beş grup; toplam birkaç bin kişi."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "vekil",
   "paralel"
  ],
  "kaynak": [
   {
    "ad": "Long War Journal: silahsızlanma tartışması (Aralık)",
    "u": "https://www.longwarjournal.org/archives/2026/12/new-israeli-pm-moves-to-empower-gaza-board-of-peace-idf-reports-33-ceasefire-violations-nov-25-to-dec-22.php"
   },
   {
    "ad": "Ynet: Gazze’deki milisler, görüş yazısı (Ağustos)",
    "u": "https://www.ynetnews.com/opinions-analysis/article/bja1x7rdme"
   }
  ]
 },
 "lubnan": {
  "ozet": "Devlet içinde silahlı güç: çatışma cepheden sokağa, silahın tekeli tartışmasına taşındı.",
  "destek": "İran’ın bölgedeki en eski ve en donanımlı müttefiki; İran savaşı ikmal hattını zayıflattı.",
  "karsi": "Hükümet askerî faaliyeti yasakladı ve patlayıcı sevkiyatını Adalet Divanı’na gönderdi; UNIFIL’in görevi 31 Aralık’ta bitiyor.",
  "aktor": [
   {
    "ad": "Hizbullah",
    "n": "Siyasi parti, sosyal ağ ve silahlı güç; Emel gösterisine katılmadı."
   }
  ],
  "yontem": [
   "vekil",
   "gerilla",
   "iha",
   "paralel"
  ],
  "kaynak": []
 },
 "iran": {
  "ozet": "İran, konvansiyonel üstünlüğe karşı mayın, hızlı bot, İHA ve Irak’taki müttefik milisleri kullanıyor.",
  "destek": "İran destek alan değil, destek veren taraf: Irak, Lübnan ve Yemen’deki örgütleri silahlandırıyor.",
  "karsi": "Irak hükümeti 18 Aralık’ta Curf es-Sahr’da silahlara el koydu. Ketaib Hizbullah 26 Aralık’ta ABD Büyükelçiliği çevresi için uyarı yayımladı, ordu alarma geçti; örgüt ertesi gün savaşçılarına yeni emre kadar bekleme talimatı verdi.",
  "aktor": [
   {
    "ad": "Devrim Muhafızları Kudüs Gücü",
    "n": "Bölgedeki müttefik örgütlerle ilişkiyi yürütüyor."
   },
   {
    "ad": "Ketaib Hizbullah",
    "n": "Irak hükümetinin aralıkta silahlarına el koyduğu milis."
   },
   {
    "ad": "Halk Seferberlik Güçleri",
    "n": "Irak’ta 2014’te kurulan milis çatısı."
   }
  ],
  "yontem": [
   "vekil",
   "iha",
   "bomba",
   "abluka"
  ],
  "kaynak": [
   {
    "ad": "Al Jazeera: Irak’ta milis gerilimi (26 Aralık)",
    "u": "https://www.aljazeera.com/news/2026/12/26/iraq-deploys-forces-kataib-hezbollah-issues-us-embassy-alert-what-we-know"
   },
   {
    "ad": "Antiwar.com: Ketaib Hizbullah’ın geri adımı (27 Aralık)",
    "u": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
   }
  ]
 },
 "suriye": {
  "ozet": "Eski asi güçler bugün devletin kendisi; soru, kalan silahlı yapıların orduya nasıl katılacağı.",
  "destek": "SDG yıllarca ABD desteğiyle savaştı; Türkiye örgütü PKK’nın uzantısı sayıyor ve entegrasyonun tamamlanmasını istiyor.",
  "karsi": "Silahlı grupları tek ordu altında toplamak; yıl sonu hedefine ulaşılıp ulaşılmadığı doğrulanamadı.",
  "aktor": [
   {
    "ad": "SDG",
    "n": "25 Ağustos’ta feshini ilan etti; komutan atamaları ve konuşlanma çözülmedi."
   },
   {
    "ad": "IŞİD hücreleri",
    "n": "Alan tutmuyor, saldırı düzenliyor."
   }
  ],
  "yontem": [
   "bomba",
   "gerilla"
  ],
  "kaynak": []
 },
 "turkiye": {
  "ozet": "Kırk yılı aşan çatışmada silah bırakma aşaması: yasa çıktı, resmî tespit bekleniyor.",
  "destek": "Örgütün üsleri onlarca yıl Irak’ın kuzeyinde kaldı; Suriye’deki SDG ile bağı sürecin en tartışmalı başlıklarından.",
  "karsi": "Ağustosta çıkan çerçeve yasa, düzenlemeleri güvenlik kurumlarının silah bırakmayı tespit etmesine bağlıyor. MGK’nın 26 Kasım bildirisinde böyle bir tespit yer almadı.",
  "aktor": [
   {
    "ad": "PKK",
    "n": "Türkiye, ABD ve AB’nin terör örgütü saydığı örgüt; Mayıs 2025’te feshini açıkladı."
   },
   {
    "ad": "Güvenlik kurumları ve MGK",
    "n": "Silah bırakmanın tespiti onların kararına bağlı."
   },
   {
    "ad": "Meclis İzleme Komisyonu",
    "n": "İlk toplantısını 4 Aralık’ta yaptı; ikincisi ocağa kaldı."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba"
  ],
  "kaynak": [
   {
    "ad": "Milli Gazete: silah bırakmanın teyidi bekleniyor (6 Aralık)",
    "u": "https://www.milligazete.com.tr/pkknin-silah-birakmasina-iliskin-teyit-bekleniyor-izleme-komisyonu-goreve-basladi"
   }
  ]
 },
 "pakistan": {
  "ozet": "İki ayrı ayaklanma aynı anda sürüyor: batıda TTP, güneybatıda Beluç örgütleri.",
  "destek": "Pakistan, TTP’nin Afganistan’dan, Beluç örgütlerinin Hindistan’dan destek gördüğünü öne sürüyor; Kabil ve Yeni Delhi reddediyor.",
  "karsi": "PICSS kasımda 135 saldırı saydı; yılın ilk 11 ayında 1.522, 2025’in tamamında 1.066. Sınır ötesi hava saldırıları Taliban’la gerilimi artırıyor.",
  "aktor": [
   {
    "ad": "Pakistan Talibanı (TTP)",
    "n": "BM raporunun en aktif grup olarak tanımladığı örgüt."
   },
   {
    "ad": "Belucistan Kurtuluş Cephesi (BLF)",
    "n": "Reko Diq madenine saldırıyı üstlendi."
   },
   {
    "ad": "Belucistan Kurtuluş Ordusu (BLA)",
    "n": "Ayrılıkçı örgüt; Çin yatırımlarını da hedef alıyor."
   }
  ],
  "yontem": [
   "gerilla",
   "bomba",
   "iha",
   "sabotaj"
  ],
  "kaynak": [
   {
    "ad": "The Terrorism Count: PICSS verileri (Aralık)",
    "u": "https://davidfiresterphd.substack.com/p/the-terrorism-count-no-2-lull-or"
   }
  ]
 },
 "myanmar": {
  "ozet": "Dünyanın en parçalı ayaklanması: kent direnişi ile onlarca yıllık etnik ordular aynı orduya karşı savaşıyor.",
  "destek": "Çin hem orduyu hem sınırındaki etnik ordularla ilişkisini koruyor; Rusya orduya silah sağlıyor.",
  "karsi": "Ordu alan kaybını hava saldırılarıyla telafi etmeye çalışıyor, aynı anda bir barış planı öne sürüyor.",
  "aktor": [
   {
    "ad": "Halk Savunma Güçleri",
    "n": "2021 darbesinden sonra kurulan direniş birlikleri."
   },
   {
    "ad": "Arakan Ordusu",
    "n": "Rakhine’in 17 ilçesinden 14’ünü aldı (Şubat 2025)."
   },
   {
    "ad": "Etnik ordular",
    "n": "Kaçin, Karen, Karenni, MNDAA ve TNLA."
   }
  ],
  "yontem": [
   "gerilla",
   "iha",
   "paralel",
   "suc"
  ],
  "kaynak": [
   {
    "ad": "CFR: Myanmar iç savaşı",
    "u": "https://www.cfr.org/global-conflict-tracker/conflict/rohingya-crisis-myanmar"
   },
   {
    "ad": "Wikipedia: Arakan Ordusu’nun denetimindeki topraklar",
    "u": "https://en.wikipedia.org/wiki/Territory_of_the_Arakan_Army"
   }
  ]
 },
 "ukrayna": {
  "ozet": "Büyük konvansiyonel savaşın gölgesinde cephe gerisi mücadele: direniş hücreleri, sabotaj ve suikast.",
  "destek": "Ukrayna direniş ağlarını devlet eliyle destekliyor. Rusya’ya atfedilen sabotaj için “Avrupa’da gri bölge” dosyasına bakın.",
  "karsi": "Ateş 2–13 Aralık arasında Berdyansk, Kırım ve Rostov’da üç sabotaj duyurdu. Ateşkeslerin bu eylemleri kapsayıp kapsamadığı açık değil.",
  "aktor": [
   {
    "ad": "Ateş hareketi",
    "n": "İşgal altındaki bölgelerde ve Rusya’da sabotaj üstleniyor; iddiaları bağımsız doğrulanmıyor."
   },
   {
    "ad": "Ukrayna özel servisleri",
    "n": "Cephe gerisinde uzun menzilli ve örtülü operasyonlar."
   },
   {
    "ad": "GRU ve FSB",
    "n": "Ukrayna içinde ve Avrupa’da sabotajla suçlanıyor; Moskova reddediyor."
   }
  ],
  "yontem": [
   "sabotaj",
   "bomba",
   "iha"
  ],
  "kaynak": [
   {
    "ad": "Charter97: Rostov’da lokomotif iddiası (13 Aralık)",
    "u": "https://charter97.org/en/news/2026/12/13/708819"
   },
   {
    "ad": "Intent: Kırım’daki üs iddiası (6 Aralık)",
    "u": "https://intent.press/en/news/war/2026/in-crimea-partisans-cut-off-power-to-an-occupiers-base/"
   }
  ]
 },
 "gribolge": {
  "ozet": "Savaş eşiğinin altında kalan baskı: ucuz, inkâr edilebilir ve failine ulaşması zor eylemler.",
  "destek": "Doğrudan devlet eylemi olduğu değerlendiriliyor; aracı olarak suç ağları kullanılıyor.",
  "karsi": "Ortak soruşturmalar, gemilere çıkma ve yaptırım; IISS’e göre bunlar Moskova’nın yaklaşımını değiştirmedi.",
  "aktor": [
   {
    "ad": "GRU’ya atfedilen ağlar",
    "n": "Letonya, Polonya ve Almanya’daki soruşturmaların odağı; Moskova reddediyor."
   },
   {
    "ad": "Tek kullanımlık ajanlar",
    "n": "İnternetten bulunan, kripto parayla ödenen acemi kişiler."
   },
   {
    "ad": "Gölge filo",
    "n": "Yaptırım delen tankerler; kablo hasarıyla da ilişkilendiriliyor."
   }
  ],
  "yontem": [
   "sabotaj",
   "suc",
   "vekil"
  ],
  "kaynak": []
 },
 "kolombiya": {
  "ozet": "İdeolojik gerilladan uyuşturucu, altın ve haraçla beslenen çok aktörlü silahlı rekabete geçiş.",
  "destek": "ELN’nin Venezuela topraklarını yıllardır sığınak olarak kullandığı bildiriliyor; asıl gelir uyuşturucu ve yasa dışı madencilikten.",
  "karsi": "Hükümet hava saldırılarına ve ABD’ye iadeye ağırlık veriyor; İHA’lı saldırılar yüzde 140 arttı.",
  "aktor": [
   {
    "ad": "ELN",
    "n": "7 binden fazla üye (hükümet); Venezuela sınırında güçlü."
   },
   {
    "ad": "FARC’tan kopan kollar (EMC ve diğerleri)",
    "n": "Mordisco ve Calarcá yapılarında yaklaşık 7.500 üye."
   },
   {
    "ad": "Clan del Golfo",
    "n": "10.500’den fazla üyeyle en büyük silahlı grup."
   }
  ],
  "yontem": [
   "iha",
   "bomba",
   "gerilla",
   "suc",
   "paralel"
  ],
  "kaynak": []
 },
 "haiti": {
  "ozet": "Siyasi programı olmayan silahlı güç: çeteler devleti devirmeye değil, yerini doldurup gelirini almaya çalışıyor.",
  "destek": "Bilinen bir devlet desteği yok; gelir haraç, fidye ve liman yollarının denetiminden geliyor.",
  "karsi": "Çete Bastırma Gücü, El Salvador birlikleri ve özel şirket; BM sivil kayıplar konusunda uyarıyor.",
  "aktor": [
   {
    "ad": "Viv Ansanm",
    "n": "Başkentteki rakip çetelerin 2023’te kurduğu ittifak."
   },
   {
    "ad": "Gran Grif",
    "n": "Artibonite’te etkin çete."
   },
   {
    "ad": "Bwa Kale öz savunma grupları",
    "n": "Çetelere karşı silahlanan mahalleliler."
   },
   {
    "ad": "Vectus Global",
    "n": "Hükümetin tuttuğu özel askerî şirket."
   }
  ],
  "yontem": [
   "suc",
   "abluka",
   "paralel"
  ],
  "kaynak": []
 }
};

const GAYRI_TARIH = [
 {
  "t": "1808–1814",
  "d": "İspanyollar Napolyon’un ordusuna küçük birliklerle direndi. “Küçük savaş” anlamındaki “gerilla” sözcüğü buradan yayıldı. Yöntem çok daha eskidir; bu tarih modern kavramın başlangıcı sayılır."
 },
 {
  "t": "1916–1918",
  "d": "Arap İsyanı: Hicaz demiryoluna sabotajlar, dış destekli ayaklanmanın ilk modern örneklerinden biri oldu."
 },
 {
  "t": "1919–1920",
  "d": "Kuvâ-yi Milliye Anadolu’da işgale karşı yerel direnişi yürüttü; 1920 sonunda yerini düzenli orduya bıraktı."
 },
 {
  "t": "1937",
  "d": "Mao gerilla savaşını kuramlaştırdı: önce halk desteği, sonra yıpratma, en son düzenli savaş."
 },
 {
  "t": "1939–1945",
  "d": "Yugoslavya, Fransa ve Sovyet topraklarında partizan ve direniş ağları; İngiltere ve ABD örtülü harekât örgütleri kurdu."
 },
 {
  "t": "1946",
  "d": "Vekalet Savaşları Atlası’ndaki yıllık verinin başlangıcı. Soğuk Savaş’ta rakip devletler isyancıları destekleyerek dolaylı savaştı."
 },
 {
  "t": "1954–1975",
  "d": "Cezayir ve Vietnam: askerî olarak güçlü taraf, siyasi iradesini yitirerek kaybetti."
 },
 {
  "t": "1979–1989",
  "d": "Afganistan’da mücahitler, ABD, Pakistan ve Suudi desteğiyle Sovyet ordusunu yıprattı."
 },
 {
  "t": "2001–2021",
  "d": "11 Eylül’den sonra Afganistan ve Irak’ta ayaklanmaya karşı harekât dönemi; Taliban 2021’de Kabil’e döndü."
 },
 {
  "t": "2014",
  "d": "Kırım’ın ilhakı “gri bölge”yi, IŞİD’in Musul’u alması ise alan tutan örgüt modelini öne çıkardı."
 },
 {
  "t": "2022–2026",
  "d": "Ucuz İHA’lar devlet dışı örgütlere hava gücü verdi; Avrupa’da internetten kiralanan kişilerle sabotaj yaygınlaştı."
 }
];
