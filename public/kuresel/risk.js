const RISK_GUNCELLEME = "2 Ocak 2027";

const RISK_DEGISIKLIK = [
 {
  "t": "2 Ocak 2027",
  "d": "ABD 1 Ocak tarihli duyurularla BAE, Katar, Suudi Arabistan, Kuveyt, Bahreyn, Umman ve Ürdün’ü Seviye 4’e (“seyahat etmeyin”) çıkardı. İngiltere BAE, Katar, Kuveyt, Bahreyn, Ürdün ve İsrail için “zorunlu olmadıkça gitmeyin” uyarısı yayımladı. Hürmüz kaydı 2 Ocak saldırılarıyla güncellendi."
 },
 {
  "t": "2 Ocak 2027",
  "d": "Sabah taraması: ABD akışında henüz değişiklik görünmüyordu. Suhar açığında 31 Aralık’ta vurulan tankerin Liberya bayraklı Al Faya olduğu ve üç mürettebatın kayıp olduğu açıklandı; aynı bölgede bir cisim başka bir tankerin yakınına düştü."
 },
 {
  "t": "1 Ocak 2027",
  "d": "Seyahat uyarılarında değişiklik yok (ABD akışı okundu). 30 Aralık’ta Fuceyre açığında bir araç taşıyıcı gemi vurulup yandı, Cizan’da bir tanker isabet aldı; 31 Aralık’ta Suhar açığında bir tankerin yakınında patlama oldu. EOS Risk’e göre İran aralıkta 49 gemiyi vurdu."
 },
 {
  "t": "30 Aralık 2026",
  "d": "Seyahat uyarılarında yeni değişiklik yok (ABD akışı okundu; Küba’nın 28 Aralık’taki 3. seviyesi haritada zaten vardı). 29 Aralık’ta Hürmüz’de bir tanker vuruldu, Irak’ın Fav açığında bir tankerin yakınında bir cisim patladı."
 },
 {
  "t": "29 Aralık 2026",
  "d": "ABD 28 Aralık’ta Küba uyarısını Seviye 2’den Seviye 3’e çıkardı; İngiltere’nin Küba için “zorunlu olmadıkça gitmeyin” uyarısı sürüyor. Hürmüz’de 28 Aralık’ta iki tanker daha vuruldu; birinde bir mürettebat yaralandı."
 },
 {
  "t": "28 Aralık 2026",
  "d": "Haftalık tarama: ABD akışındaki ilk 28 ülke ve İngiltere’nin Suudi Arabistan, BAE ve Bahreyn sayfaları kontrol edildi, seyahat uyarılarında değişiklik yok. Hürmüz’de 27 Aralık’ta iki tanker daha vuruldu."
 },
 {
  "t": "26 Aralık 2026",
  "d": "Seyahat uyarılarında değişiklik yok (ABD akışı okundu). Körfez’de 25 Aralık gecesi Cübeyl açığında bir tanker vuruldu (mürettebat güvende); İran’ın mayın iddiaları doğrulanmadı."
 },
 {
  "t": "25 Aralık 2026",
  "d": "Seyahat uyarılarında değişiklik yok (ABD akışı ve İngiltere sayfaları okundu; Almanya verisine yalnızca eski önbellek kopyası üzerinden ulaşılabildi). Hürmüz’de 24 Aralık’ta Umman Körfezi’nde Suhar ve Şinas açıklarında iki tanker olayı yaşandı; kayıp ve yaralı sayıları kaynaklara göre farklı."
 },
 {
  "t": "24 Aralık 2026",
  "d": "ABD ve Almanya listeleri yeniden okundu: ABD BAE (21 Aralık) ve Umman (11 Aralık) uyarılarını Seviye 3’te yeniledi; Almanya Nijer, Etiyopya, Kenya ve Kongo Demokratik Cumhuriyeti uyarılarını 11 Aralık’ta güncelledi. Hürmüz’de 21 Aralık’ta Suhar açığında bir ADNOC tankeri vuruldu."
 }
];

const SEYAHAT = {"100":{"a2":"BG","us":{"l":1,"t":"2025-10-09"},"ad":"Bulgaristan"},"104":{"a2":"MM","us":{"l":4,"t":"2026-05-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Chin, Kachin, Rakhine, Sagaing dahil birçok eyalet ve bölgeye seyahat etmeyin; Mandalay dahil bazı bölgelere zorunlu olmadıkça gitmeyin","t":"2026-08-04","u":"https://www.gov.uk/foreign-travel-advice/myanmar"},"tr":{"n":"Myanmar’a yönelik güvenlik ve seyahat duyurusu","t":"1 Kasım 2025","u":"https://www.mfa.gov.tr/myanmar-a-yonelik-guvenlik-ve-seyahat-duyurusu--1-kasim-2025.tr.mfa"},"ad":"Myanmar (Burma)"},"108":{"a2":"BI","us":{"l":3,"t":"2025-04-29"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Burundi"},"112":{"a2":"BY","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-09-10","u":"https://www.gov.uk/foreign-travel-advice/belarus"},"ad":"Beyaz Rusya"},"116":{"a2":"KH","us":{"l":2,"t":"2026-09-15"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Kamboçya"},"120":{"a2":"CM","us":{"l":2,"t":"2026-05-15"},"de":{"w":"kismi","t":"2026-11-11"},"ad":"Kamerun"},"124":{"a2":"CA","us":{"l":1,"t":"2026-06-05"},"ad":"Kanada"},"132":{"a2":"CV","us":{"l":1,"t":"2025-12-18"},"ad":"Cape Verde"},"140":{"a2":"CF","us":{"l":4,"t":"2026-01-15"},"de":{"w":"tam","t":"2026-10-22"},"uk":{"s":"tam","n":"Başkent Bangui dışında tamamına seyahat etmeyin; Bangui’ye zorunlu olmadıkça gitmeyin","t":"2026-12-03","u":"https://www.gov.uk/foreign-travel-advice/central-african-republic"},"ad":"Orta Afrika Cumhuriyeti"},"144":{"a2":"LK","us":{"l":2,"t":"2025-10-14"},"ad":"Sri Lanka"},"148":{"a2":"TD","us":{"l":4,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-27"},"ad":"Çad"},"152":{"a2":"CL","us":{"l":2,"t":"2026-08-19"},"ad":"Şili"},"156":{"a2":"CN","us":{"l":2,"t":"2026-10-19"},"ad":"Çin"},"158":{"a2":"TW","us":{"l":1,"t":"2025-11-25"},"ad":"Tayvan"},"170":{"a2":"CO","us":{"l":3,"t":"2026-03-31"},"de":{"w":"kismi","t":"2026-12-04"},"ad":"Kolombiya","uk":{"s":"kismi","n":"Catatumbo bölgesine seyahat etmeyin; birçok sınır ve Pasifik kıyısı bölgesine zorunlu olmadıkça gitmeyin","t":"2026-12-18","u":"https://www.gov.uk/foreign-travel-advice/colombia"}},"174":{"a2":"KM","us":{"l":2,"t":"2026-01-12"},"ad":"Komorlar"},"178":{"a2":"CG","us":{"l":2,"t":"2024-10-02"},"ad":"Kongo - Brazavil"},"180":{"a2":"CD","us":{"l":4,"t":"2026-07-15"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Doğu illerinin bazılarına seyahat etmeyin; Kinşasa’nın bazı ilçelerine zorunlu olmadıkça gitmeyin","t":"2026-10-08","u":"https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo"},"ad":"Kongo - Kinşasa"},"188":{"a2":"CR","us":{"l":2,"t":"2026-04-02"},"ad":"Kosta Rika"},"191":{"a2":"HR","us":{"l":1,"t":"2026-05-18"},"ad":"Hırvatistan"},"192":{"a2":"CU","us":{"l":3,"t":"2026-12-28"},"uk":{"s":"zorunlu","n":"Ülkenin tamamına zorunlu olmadıkça gitmeyin","t":"2026-12-28","u":"https://www.gov.uk/foreign-travel-advice/cuba"},"ad":"Küba"},"196":{"a2":"CY","us":{"l":1,"t":"2026-06-01"},"ad":"Güney Kıbrıs Rum Kesimi"},"203":{"a2":"CZ","us":{"l":1,"t":"2026-01-08"},"ad":"Çek Cumhuriyeti"},"204":{"a2":"BJ","us":{"l":2,"t":"2026-01-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Benin"},"208":{"a2":"DK","us":{"l":2,"t":"2026-11-23"},"ad":"Danimarka"},"212":{"a2":"DM","us":{"l":1,"t":"2026-05-20"},"ad":"Dominika"},"214":{"a2":"DO","us":{"l":2,"t":"2025-06-12"},"ad":"Dominik Cumhuriyeti"},"218":{"a2":"EC","us":{"l":2,"t":"2026-08-18"},"tr":{"n":"Ekvator’a yönelik güvenlik ve seyahat duyurusu","t":"26 Haziran 2022","u":"https://www.mfa.gov.tr/ekvator-seyahat-duyurusu-hk.tr.mfa"},"ad":"Ekvador"},"222":{"a2":"SV","us":{"l":1,"t":"2026-06-25"},"ad":"El Salvador"},"226":{"a2":"GQ","us":{"l":2,"t":"2025-10-07"},"ad":"Ekvator Ginesi"},"231":{"a2":"ET","us":{"l":3,"t":"2026-08-27"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Tigray, Amhara, Gambela ve sınır bölgelerine seyahat etmeyin; Borena dahil Oromia ile Somali bölgesinin bazı kesimlerine zorunlu olmadıkça gitmeyin","t":"2026-11-30","u":"https://www.gov.uk/foreign-travel-advice/ethiopia"},"ad":"Etiyopya"},"232":{"a2":"ER","us":{"l":2,"t":"2026-12-01"},"de":{"w":"kismi","t":"2026-11-19"},"ad":"Eritre"},"233":{"a2":"EE","us":{"l":1,"t":"2026-03-31"},"ad":"Estonya"},"242":{"a2":"FJ","us":{"l":1,"t":"2024-12-02"},"ad":"Fiji"},"246":{"a2":"FI","us":{"l":1,"t":"2026-03-13"},"ad":"Finlandiya"},"250":{"a2":"FR","us":{"l":2,"t":"2026-10-21"},"ad":"Fransa"},"262":{"a2":"DJ","us":{"l":2,"t":"2026-12-01"},"ad":"Cibuti"},"266":{"a2":"GA","us":{"l":2,"t":"2026-03-30"},"ad":"Gabon"},"268":{"a2":"GE","us":{"l":1,"t":"2025-03-13"},"ad":"Gürcistan"},"270":{"a2":"GM","us":{"l":2,"t":"2026-01-16"},"ad":"Gambiya"},"275":{"a2":"PS","us":{"l":4,"t":"2026-08-26","n":"Gazze Seviye 4, Batı Şeria Seviye 3 (26 Ağustos 2026)."},"de":{"w":"tam","t":"2026-10-29"},"tr":{"n":"İsrail’e ve Filistin’e yönelik güvenlik ve seyahat duyurusu","t":"7 Ekim 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"Filistin Bölgeleri"},"276":{"a2":"DE","us":{"l":2,"t":"2025-05-13"},"ad":"Almanya"},"288":{"a2":"GH","us":{"l":2,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-12-03"},"ad":"Gana"},"296":{"a2":"KI","us":{"l":1,"t":"2024-12-02"},"ad":"Kiribati"},"300":{"a2":"GR","us":{"l":1,"t":"2025-10-23"},"ad":"Yunanistan"},"304":{"a2":"GL","us":{"l":2,"t":"2026-11-23"},"ad":"Grönland"},"308":{"a2":"GD","us":{"l":2,"t":"2026-01-05"},"ad":"Grenada"},"320":{"a2":"GT","us":{"l":3,"t":"2026-12-01"},"ad":"Guatemala"},"324":{"a2":"GN","us":{"l":2,"t":"2026-02-25"},"ad":"Gine"},"328":{"a2":"GY","us":{"l":3,"t":"2026-08-26"},"ad":"Guyana"},"332":{"a2":"HT","us":{"l":4,"t":"2026-12-01"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2025-12-10","u":"https://www.gov.uk/foreign-travel-advice/haiti"},"tr":{"n":"Haiti’ye yönelik güvenlik ve seyahat duyurusu","t":"28 Haziran 2022","u":"https://www.mfa.gov.tr/haiti-seyahat-duyurusu_28-06-2022.tr.mfa"},"ad":"Haiti"},"340":{"a2":"HN","us":{"l":3,"t":"2026-08-25"},"ad":"Honduras"},"344":{"a2":"HK","us":{"l":2,"t":"2026-09-04"},"ad":"Çin Hong Kong ÖYB"},"348":{"a2":"HU","us":{"l":1,"t":"2026-04-15"},"ad":"Macaristan"},"352":{"a2":"IS","us":{"l":1,"t":"2026-05-05"},"ad":"İzlanda"},"356":{"a2":"IN","us":{"l":2,"t":"2025-06-16"},"de":{"w":"kismi","t":"2026-10-14"},"ad":"Hindistan"},"360":{"a2":"ID","us":{"l":2,"t":"2026-07-07"},"ad":"Endonezya"},"364":{"a2":"IR","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/iran"},"tr":{"n":"İran’daki vatandaşlara güvenlik uyarısı: acil durumlar dışında seyahat ertelensin","t":"28 Şubat 2026","u":"https://www.haber7.com/siyaset/haber/3608110-turkiyeden-irandaki-turk-vatandaslarina-uyari"},"ad":"İran"},"368":{"a2":"IQ","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-11-27"},"uk":{"s":"kismi","n":"Federal Irak’ın birçok bölgesine seyahat etmeyin; Bağdat ili dahil diğer bölgelere ve Kürdistan Bölgesi’ne zorunlu olmadıkça gitmeyin","t":"2026-12-22","u":"https://www.gov.uk/foreign-travel-advice/iraq"},"ad":"Irak"},"372":{"a2":"IE","us":{"l":1,"t":"2026-03-20"},"ad":"İrlanda"},"376":{"a2":"IL","us":{"l":3,"t":"2026-10-23","n":"Gazze için ayrıca Seviye 4 uyarısı var."},"uk":{"s":"zorunlu","n":"Gazze, Gazze sınırının 500 m’si, Batı Şeria’da Tulkerim, Cenin ve Tubas ile kuzey sınır bölgesine seyahat etmeyin; İsrail’in geri kalanına zorunlu olmadıkça gitmeyin","t":"2027-01-01","u":"https://www.gov.uk/foreign-travel-advice/israel"},"tr":{"n":"İsrail’e ve Filistin’e yönelik güvenlik ve seyahat duyurusu","t":"7 Ekim 2023","u":"https://www.mfa.gov.tr/israil-ve-filistin-icin-seyahat-uyarisi-7-ekim-2023.tr.mfa"},"ad":"İsrail"},"380":{"a2":"IT","us":{"l":2,"t":"2026-09-10"},"ad":"İtalya"},"384":{"a2":"CI","us":{"l":2,"t":"2026-02-18"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Burkina Faso ve Mali sınırının 40 km’si ile kuzeydeki Zanzan ve Savanes illerine seyahat etmeyin","t":"2026-11-09","u":"https://www.gov.uk/foreign-travel-advice/cote-d-ivoire"},"ad":"Fildişi Sahili"},"388":{"a2":"JM","us":{"l":2,"t":"2026-06-23"},"ad":"Jamaika"},"392":{"a2":"JP","us":{"l":1,"t":"2026-11-30"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Japonya"},"398":{"a2":"KZ","us":{"l":1,"t":"2026-08-18"},"ad":"Kazakistan"},"400":{"a2":"JO","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Suriye sınırının 3 km yakınına seyahat etmeyin; ülkenin geri kalanına zorunlu olmadıkça gitmeyin","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/jordan"},"ad":"Ürdün"},"404":{"a2":"KE","us":{"l":3,"t":"2026-10-19"},"de":{"w":"kismi","t":"2026-12-11"},"uk":{"s":"kismi","n":"Mandera, Garissa’nın çoğu, Lamu’nun bazı kesimleri ve Somali sınırına yakın Wajir bölgelerine seyahat etmeyin; Garissa kenti ve Tana River’ın kuzeyine zorunlu olmadıkça gitmeyin","t":"2026-11-06","u":"https://www.gov.uk/foreign-travel-advice/kenya"},"ad":"Kenya"},"408":{"a2":"KP","us":{"l":4,"t":"2025-04-29"},"ad":"Kuzey Kore"},"410":{"a2":"KR","us":{"l":1,"t":"2025-05-28"},"ad":"Güney Kore"},"414":{"a2":"KW","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Ülkenin tamamına zorunlu olmadıkça gitmeyin","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/kuwait"},"ad":"Kuveyt"},"417":{"a2":"KG","us":{"l":1,"t":"2026-02-10"},"tr":{"n":"Kırgız Cumhuriyeti’ne yönelik güvenlik ve seyahat duyurusu","t":"6 Ekim 2020","u":"https://www.mfa.gov.tr/kirgiz-seyahat-uyarisi-hk-6-10-2020.tr.mfa"},"ad":"Kırgızistan"},"418":{"a2":"LA","us":{"l":2,"t":"2026-07-28"},"ad":"Laos"},"422":{"a2":"LB","us":{"l":4,"t":"2026-10-23"},"de":{"w":"kismi","t":"2026-12-09"},"uk":{"s":"kismi","n":"Güney ve Nebatiye valilikleri, Beyrut’un güney banliyöleri, Bekaa ile Baalbek-Hermel’in bazı bölgeleri ve Filistin mülteci kamplarına seyahat etmeyin; Trablus’un bazı mahalleleri ile Beyrut’ta Tarık el-Cedide, Başura, Mezraa ve Zokak el-Blat gibi mahallelere zorunlu olmadıkça gitmeyin","t":"2026-12-15","u":"https://www.gov.uk/foreign-travel-advice/lebanon"},"tr":{"n":"Lübnan’a yönelik güvenlik ve seyahat duyurusu","t":"4 Ağustos 2024","u":"https://www.mfa.gov.tr/lubnan-icin-seyahat-uyarisi-4-agustos-2024.tr.mfa"},"ad":"Lübnan"},"426":{"a2":"LS","us":{"l":2,"t":"2026-06-17"},"ad":"Lesoto"},"428":{"a2":"LV","us":{"l":1,"t":"2026-04-01"},"ad":"Letonya"},"430":{"a2":"LR","us":{"l":2,"t":"2025-12-11"},"ad":"Liberya"},"434":{"a2":"LY","us":{"l":4,"t":"2026-08-31"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"kismi","n":"Bazı bölgelere seyahat etmeyin; Trablus ve Bingazi’ye zorunlu olmadıkça gitmeyin","t":"2026-07-21","u":"https://www.gov.uk/foreign-travel-advice/libya"},"ad":"Libya"},"438":{"a2":"LI","us":{"l":1,"t":"2026-08-18"},"ad":"Liechtenstein"},"440":{"a2":"LT","us":{"l":1,"t":"2026-04-28"},"ad":"Litvanya"},"442":{"a2":"LU","us":{"l":1,"t":"2026-04-08"},"ad":"Lüksemburg"},"446":{"a2":"MO","us":{"l":3,"t":"2026-09-04"},"ad":"Çin Makao ÖYB"},"450":{"a2":"MG","us":{"l":2,"t":"2025-12-05"},"ad":"Madagaskar"},"454":{"a2":"MW","us":{"l":2,"t":"2026-05-14"},"ad":"Malavi"},"458":{"a2":"MY","us":{"l":1,"t":"2026-02-22"},"ad":"Malezya"},"462":{"a2":"MV","us":{"l":2,"t":"2025-10-07"},"ad":"Maldivler"},"466":{"a2":"ML","us":{"l":4,"t":"2026-06-08"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-07-10","u":"https://www.gov.uk/foreign-travel-advice/mali"},"tr":{"n":"Mali’ye yönelik güvenlik ve seyahat duyurusu","t":"24 Ekim 2025","u":"https://www.mfa.gov.tr/mali-ye-yonelik-guvenlik-ve-seyahat-duyurusu-24-ekim-2025.tr.mfa"},"ad":"Mali"},"470":{"a2":"MT","us":{"l":1,"t":"2026-07-09"},"ad":"Malta"},"478":{"a2":"MR","us":{"l":3,"t":"2026-08-18"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Moritanya"},"480":{"a2":"MU","us":{"l":2,"t":"2025-12-08"},"ad":"Mauritius"},"484":{"a2":"MX","us":{"l":2,"t":"2026-05-29"},"uk":{"s":"kismi","n":"Aralarında Guerrero, Sinaloa ve Tamaulipas’ın da bulunduğu bazı eyaletlerin belirli bölgelerine zorunlu olmadıkça gitmeyin","t":"2026-10-20","u":"https://www.gov.uk/foreign-travel-advice/mexico"},"ad":"Meksika"},"496":{"a2":"MN","us":{"l":1,"t":"2026-07-29"},"ad":"Moğolistan"},"498":{"a2":"MD","us":{"l":2,"t":"2026-07-07"},"ad":"Moldova"},"499":{"a2":"ME","us":{"l":1,"t":"2026-08-27"},"ad":"Karadağ"},"504":{"a2":"MA","us":{"l":2,"t":"2026-09-04"},"ad":"Fas"},"508":{"a2":"MZ","us":{"l":2,"t":"2026-08-21"},"de":{"w":"kismi","t":"2026-12-10"},"ad":"Mozambik"},"512":{"a2":"OM","us":{"l":4,"t":"2027-01-01"},"ad":"Umman"},"516":{"a2":"NA","us":{"l":2,"t":"2026-05-15"},"ad":"Namibya"},"520":{"a2":"NR","us":{"l":1,"t":"2024-12-02"},"ad":"Nauru"},"524":{"a2":"NP","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Nepal’e yönelik güvenlik ve seyahat duyurusu","t":"9 Eylül 2025","u":"https://www.mfa.gov.tr/nepal-e-yonelik-guvenlik-ve-seyahat-duyurusu--9-eylul-2025.tr.mfa"},"ad":"Nepal"},"528":{"a2":"NL","us":{"l":2,"t":"2026-08-18"},"ad":"Hollanda"},"540":{"a2":"NC","us":{"l":2,"t":"2026-05-21"},"ad":"Yeni Kaledonya"},"548":{"a2":"VU","us":{"l":1,"t":"2025-05-22"},"ad":"Vanuatu"},"554":{"a2":"NZ","us":{"l":1,"t":"2026-04-29"},"ad":"Yeni Zelanda"},"558":{"a2":"NI","us":{"l":3,"t":"2026-05-14"},"ad":"Nikaragua"},"562":{"a2":"NE","us":{"l":4,"t":"2026-07-09"},"de":{"w":"tam","t":"2026-12-11"},"uk":{"s":"tam","n":"Başkent Niamey dahil ülkenin tamamına seyahat etmeyin","t":"2026-10-23","u":"https://www.gov.uk/foreign-travel-advice/niger"},"ad":"Nijer"},"566":{"a2":"NG","us":{"l":3,"t":"2026-06-12"},"de":{"w":"kismi","t":"2026-10-21"},"uk":{"s":"kismi","n":"Borno, Yobe, Adamawa, Gombe, Katsina, Zamfara, Sokoto ile güneydeki nehir bölgelerine seyahat etmeyin; Kaduna, Kano, Bauchi ve Benue dahil birçok eyalete zorunlu olmadıkça gitmeyin","t":"2026-11-10","u":"https://www.gov.uk/foreign-travel-advice/nigeria"},"ad":"Nijerya"},"578":{"a2":"NO","us":{"l":1,"t":"2026-07-06"},"ad":"Norveç"},"583":{"a2":"FM","us":{"l":1,"t":"2026-07-07"},"ad":"Mikronezya"},"584":{"a2":"MH","us":{"l":1,"t":"2026-05-21"},"ad":"Marshall Adaları"},"585":{"a2":"PW","us":{"l":1,"t":"2026-01-07"},"ad":"Palau"},"586":{"a2":"PK","us":{"l":3,"t":"2026-06-16"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"kismi","n":"Afganistan sınırının ve Kontrol Hattı’nın 10 mili içine, Belucistan’a ve Hayber Pahtunhva’nın birçok ilçesine seyahat etmeyin; bazı bölgelere zorunlu olmadıkça gitmeyin","t":"2026-12-23","u":"https://www.gov.uk/foreign-travel-advice/pakistan"},"ad":"Pakistan"},"591":{"a2":"PA","us":{"l":2,"t":"2026-08-19"},"ad":"Panama"},"598":{"a2":"PG","us":{"l":3,"t":"2025-04-29"},"uk":{"s":"kismi","n":"Hela, Southern Highlands ve Enga’nın (Wabag hariç) bir kısmına zorunlu olmadıkça gitmeyin","t":"2026-08-17","u":"https://www.gov.uk/foreign-travel-advice/papua-new-guinea"},"ad":"Papua Yeni Gine"},"600":{"a2":"PY","us":{"l":1,"t":"2026-08-19"},"ad":"Paraguay"},"604":{"a2":"PE","us":{"l":2,"t":"2026-09-04"},"tr":{"n":"Peru’ya yönelik güvenlik ve seyahat duyurusu","t":"20 Aralık 2022","u":"https://www.mfa.gov.tr/peru-ya-iliskin-seyahat-duyurusu-20-aralik-2022.tr.mfa"},"ad":"Peru"},"608":{"a2":"PH","us":{"l":2,"t":"2026-09-01"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Filipinler"},"616":{"a2":"PL","us":{"l":1,"t":"2025-06-05"},"ad":"Polonya"},"620":{"a2":"PT","us":{"l":1,"t":"2025-12-23"},"ad":"Portekiz"},"624":{"a2":"GW","us":{"l":3,"t":"2025-12-11"},"ad":"Gine-Bissau"},"626":{"a2":"TL","us":{"l":2,"t":"2026-05-21"},"ad":"Timor-Leste"},"634":{"a2":"QA","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Ülkenin tamamına zorunlu olmadıkça gitmeyin","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/qatar"},"ad":"Katar"},"642":{"a2":"RO","us":{"l":1,"t":"2025-10-14"},"ad":"Romanya"},"643":{"a2":"RU","us":{"l":4,"t":"2025-12-29"},"de":{"w":"tam","t":"2026-10-21"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-12-01","u":"https://www.gov.uk/foreign-travel-advice/russia"},"ad":"Rusya"},"646":{"a2":"RW","us":{"l":3,"t":"2026-06-04"},"ad":"Ruanda"},"659":{"a2":"KN","us":{"l":1,"t":"2026-07-07"},"ad":"Saint Kitts ve Nevis"},"662":{"a2":"LC","us":{"l":2,"t":"2026-07-10"},"ad":"Saint Lucia"},"670":{"a2":"VC","us":{"l":1,"t":"2026-07-07"},"ad":"Saint Vincent ve Grenadinler"},"678":{"a2":"ST","us":{"l":2,"t":"2026-09-04"},"ad":"São Tomé ve Príncipe"},"682":{"a2":"SA","us":{"l":4,"t":"2027-01-01"},"de":{"w":"tam","t":"2026-12-09"},"uk":{"s":"zorunlu","n":"Yemen sınırının 10 km’sine seyahat etmeyin; ülkenin geri kalanına zorunlu olmadıkça gitmeyin","t":"2026-12-15","u":"https://www.gov.uk/foreign-travel-advice/saudi-arabia"},"ad":"Suudi Arabistan"},"686":{"a2":"SN","us":{"l":1,"t":"2025-12-01"},"ad":"Senegal"},"688":{"a2":"RS","us":{"l":2,"t":"2026-08-27"},"ad":"Sırbistan"},"690":{"a2":"SC","us":{"l":1,"t":"2025-12-09"},"ad":"Seyşeller"},"694":{"a2":"SL","us":{"l":2,"t":"2025-09-15"},"ad":"Sierra Leone"},"702":{"a2":"SG","us":{"l":1,"t":"2026-03-09"},"ad":"Singapur"},"703":{"a2":"SK","us":{"l":1,"t":"2026-02-12"},"ad":"Slovakya"},"704":{"a2":"VN","us":{"l":1,"t":"2026-06-24"},"ad":"Vietnam"},"705":{"a2":"SI","us":{"l":1,"t":"2026-05-15"},"ad":"Slovenya"},"706":{"a2":"SO","us":{"l":4,"t":"2026-05-21"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Awdal, Maroodijeh ve Sahil dışında Somaliland dahil tamamına seyahat etmeyin; bu bölgelere zorunlu olmadıkça gitmeyin","t":"2026-06-04","u":"https://www.gov.uk/foreign-travel-advice/somalia"},"ad":"Somali"},"710":{"a2":"ZA","us":{"l":2,"t":"2025-05-27"},"ad":"Güney Afrika"},"716":{"a2":"ZW","us":{"l":2,"t":"2026-12-01"},"ad":"Zimbabve"},"724":{"a2":"ES","us":{"l":2,"t":"2026-08-01"},"ad":"İspanya"},"728":{"a2":"SS","us":{"l":4,"t":"2026-05-17"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-08-25","u":"https://www.gov.uk/foreign-travel-advice/south-sudan"},"tr":{"n":"Güney Sudan’a yönelik güvenlik ve seyahat duyurusu","t":"30 Mart 2025","u":"https://www.mfa.gov.tr/guney-sudan-a-iliskin-seyahat-uyarisi-30-mart-2025.tr.mfa"},"ad":"Güney Sudan"},"729":{"a2":"SD","us":{"l":4,"t":"2026-05-15"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Hala’ib Üçgeni ve Bir Tawil dışında ülkenin tamamına seyahat etmeyin","t":"2026-05-11","u":"https://www.gov.uk/foreign-travel-advice/sudan"},"tr":{"n":"Sudan’a yönelik güvenlik ve seyahat duyurusu","t":"8 Mayıs 2025","u":"https://www.mfa.gov.tr/sudan-a-yonelik-guvenlik-ve-seyahat-duyurusu-8-mayis-2025.tr.mfa"},"ad":"Sudan"},"740":{"a2":"SR","us":{"l":1,"t":"2026-09-08"},"ad":"Surinam"},"748":{"a2":"SZ","us":{"l":2,"t":"2026-07-10"},"ad":"Svaziland"},"752":{"a2":"SE","us":{"l":2,"t":"2026-05-18"},"ad":"İsveç"},"756":{"a2":"CH","us":{"l":1,"t":"2026-08-14"},"ad":"İsviçre"},"760":{"a2":"SY","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-09-02","u":"https://www.gov.uk/foreign-travel-advice/syria"},"ad":"Suriye"},"762":{"a2":"TJ","us":{"l":2,"t":"2026-09-04"},"ad":"Tacikistan"},"764":{"a2":"TH","us":{"l":1,"t":"2026-07-07"},"de":{"w":"kismi","t":"2026-10-26"},"ad":"Tayland"},"768":{"a2":"TG","us":{"l":2,"t":"2026-03-09"},"de":{"w":"kismi","t":"2026-11-18"},"ad":"Togo"},"776":{"a2":"TO","us":{"l":1,"t":"2024-12-02"},"ad":"Tonga"},"780":{"a2":"TT","us":{"l":2,"t":"2026-12-18"},"ad":"Trinidad ve Tobago"},"784":{"a2":"AE","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Ülkenin tamamına zorunlu olmadıkça gitmeyin","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/united-arab-emirates"},"ad":"Birleşik Arap Emirlikleri"},"788":{"a2":"TN","us":{"l":2,"t":"2026-05-21"},"ad":"Tunus"},"792":{"a2":"TR","us":{"l":2,"t":"2026-06-09"},"uk":{"s":"kismi","n":"Suriye sınırının 10 km’sine seyahat etmeyin","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/turkey"},"ad":"Türkiye"},"795":{"a2":"TM","us":{"l":1,"t":"2026-08-21"},"ad":"Türkmenistan"},"798":{"a2":"TV","us":{"l":1,"t":"2024-12-02"},"ad":"Tuvalu"},"800":{"a2":"UG","us":{"l":4,"t":"2026-06-04"},"ad":"Uganda"},"804":{"a2":"UA","us":{"l":4,"t":"2026-08-28"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Batıdaki bazı bölgeler dışında tamamına seyahat etmeyin; bu bölgelere zorunlu olmadıkça gitmeyin","t":"2026-12-03","u":"https://www.gov.uk/foreign-travel-advice/ukraine"},"tr":{"n":"Ukrayna’ya yönelik güvenlik ve seyahat duyurusu","t":"24 Şubat 2022","u":"https://www.mfa.gov.tr/ukrayna-da-yasayan-vatandaslarimiz-icin-duyuru.tr.mfa"},"ad":"Ukrayna"},"807":{"a2":"MK","us":{"l":1,"t":"2026-09-10"},"ad":"Kuzey Makedonya"},"818":{"a2":"EG","us":{"l":2,"t":"2026-11-24"},"de":{"w":"kismi","t":"2026-11-09"},"uk":{"s":"kismi","n":"Libya sınırının 20 km’si ve Kuzey Sina’ya seyahat etmeyin; bazı bölgelere zorunlu olmadıkça gitmeyin","t":"2026-10-27","u":"https://www.gov.uk/foreign-travel-advice/egypt"},"ad":"Mısır"},"826":{"a2":"GB","us":{"l":2,"t":"2026-09-09"},"ad":"Birleşik Krallık"},"834":{"a2":"TZ","us":{"l":2,"t":"2026-10-16"},"ad":"Tanzanya"},"840":{"a2":"US","tr":{"n":"ABD’ye yönelik güvenlik ve seyahat duyurusu","t":"28 Ocak 2023","u":"https://www.mfa.gov.tr/abd-icin-seyahat-uyarisi-28-ocak-2023.tr.mfa"},"ad":"ABD"},"854":{"a2":"BF","us":{"l":4,"t":"2026-05-04"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-10-26","u":"https://www.gov.uk/foreign-travel-advice/burkina-faso"},"ad":"Burkina Faso"},"858":{"a2":"UY","us":{"l":2,"t":"2026-07-28"},"ad":"Uruguay"},"860":{"a2":"UZ","us":{"l":1,"t":"2026-01-26"},"ad":"Özbekistan"},"862":{"a2":"VE","us":{"l":3,"t":"2026-06-27"},"de":{"w":"kismi","t":"2026-10-13"},"uk":{"s":"zorunlu","n":"Amazonas, Arco Minero ve Kolombiya, Brezilya, Guyana sınırlarının 40 km’sine seyahat etmeyin; ülkenin geri kalanına zorunlu olmadıkça gitmeyin","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/venezuela"},"ad":"Venezuela"},"882":{"a2":"WS","us":{"l":1,"t":"2026-07-07"},"ad":"Samoa"},"887":{"a2":"YE","us":{"l":4,"t":"2026-10-23"},"de":{"w":"tam","t":"2026-10-29"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-11-18","u":"https://www.gov.uk/foreign-travel-advice/yemen"},"tr":{"n":"Yemen’e yönelik güvenlik ve seyahat duyurusu","t":"14 Şubat 2022","u":"https://www.mfa.gov.tr/yemen_e-iliskin-seyahat-uyarisi_14-02-2022.tr.mfa"},"ad":"Yemen"},"894":{"a2":"ZM","us":{"l":1,"t":"2023-07-31"},"ad":"Zambiya"},"048":{"a2":"BH","us":{"l":4,"t":"2027-01-01"},"uk":{"s":"zorunlu","n":"Ülkenin tamamına zorunlu olmadıkça gitmeyin","t":"2027-01-02","u":"https://www.gov.uk/foreign-travel-advice/bahrain"},"ad":"Bahreyn"},"064":{"a2":"BT","us":{"l":1,"t":"2026-09-04"},"ad":"Butan"},"076":{"a2":"BR","us":{"l":2,"t":"2026-08-31"},"ad":"Brezilya"},"070":{"a2":"BA","us":{"l":2,"t":"2026-08-27"},"ad":"Bosna Hersek"},"008":{"a2":"AL","us":{"l":2,"t":"2026-08-26"},"ad":"Arnavutluk"},"012":{"a2":"DZ","us":{"l":2,"t":"2026-08-25"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Cezayir"},"-99K":{"a2":"XK","us":{"l":2,"t":"2026-08-25"},"ad":"Kosova"},"040":{"a2":"AT","us":{"l":1,"t":"2026-08-21"},"ad":"Avusturya"},"068":{"a2":"BO","us":{"l":2,"t":"2026-08-18"},"ad":"Bolivya"},"036":{"a2":"AU","us":{"l":1,"t":"2026-08-18"},"ad":"Avustralya"},"050":{"a2":"BD","us":{"l":2,"t":"2026-07-30"},"ad":"Bangladeş"},"044":{"a2":"BS","us":{"l":2,"t":"2026-07-28"},"ad":"Bahamalar"},"056":{"a2":"BE","us":{"l":2,"t":"2026-07-23"},"ad":"Belçika"},"032":{"a2":"AR","us":{"l":1,"t":"2026-07-10"},"ad":"Arjantin"},"072":{"a2":"BW","us":{"l":2,"t":"2026-06-17"},"ad":"Botsvana"},"020":{"a2":"AD","us":{"l":1,"t":"2026-05-21"},"ad":"Andorra"},"028":{"a2":"AG","us":{"l":1,"t":"2026-12-02"},"ad":"Antigua ve Barbuda"},"096":{"a2":"BN","us":{"l":1,"t":"2026-05-14"},"ad":"Brunei"},"031":{"a2":"AZ","us":{"l":3,"t":"2026-04-28"},"de":{"w":"kismi","t":"2026-10-15"},"ad":"Azerbaycan"},"052":{"a2":"BB","us":{"l":2,"t":"2026-12-11"},"ad":"Barbados"},"084":{"a2":"BZ","us":{"l":2,"t":"2026-03-12"},"ad":"Belize"},"024":{"a2":"AO","us":{"l":2,"t":"2026-03-05"},"ad":"Angola"},"004":{"a2":"AF","us":{"l":4,"t":"2026-11-24"},"de":{"w":"tam","t":"2026-10-13"},"uk":{"s":"tam","n":"Ülkenin tamamına seyahat etmeyin","t":"2026-07-30","u":"https://www.gov.uk/foreign-travel-advice/afghanistan"},"ad":"Afganistan"},"051":{"a2":"AM","us":{"l":2,"t":"2025-09-05"},"de":{"w":"kismi","t":"2026-10-13"},"ad":"Ermenistan"},"090":{"a2":"SB","us":{"l":2,"t":"2025-04-29"},"ad":"Solomon Adaları"}};

const TICARET = {"100":{"a2":"BG","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"104":{"a2":"MM","yap":{"k":"hedefli","r":"AB · ABD · BK","n":"Askerî yönetime ve şirketlerine yönelik hedefli önlemler; ABD 19 Kasım’da bir silahlı grubun komutanlarını listeledi."}},"112":{"a2":"BY","yap":{"k":"genis","r":"AB · ABD · BK","n":"Rusya rejimine paralel sektörel önlemler; AB 21. paketle (Temmuz 2026) ayna önlemleri genişletti."}},"116":{"a2":"KH","abd":{"k":"10","v":"%10","n":"Taban oran grubunda. 25 Kasım 2026’da %18’e kadar (en çok %25) aşırı kapasite vergisi önerildi.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"124":{"a2":"CA","abd":{"k":"cok","v":"%10 + listedeki mallarda %50","n":"USMCA malları %10’dan muaf; Section 338 kapsamında belirli mallara %50, 29 Eylül 2026’dan beri bazı ithalat yasakları.","u":"https://trumpinsight.com/trump-tariffs"}},"140":{"a2":"CF","yap":{"k":"hedefli","r":"BM · AB · ABD","n":"Silah ambargosu ve hedefli önlemler."}},"144":{"a2":"LK","abd":{"k":"10","v":"%10","n":"Taban oran grubunda.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"152":{"a2":"CL","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"156":{"a2":"CN","abd":{"k":"cok","v":"%12,5 + %7,5–100","n":"Zorla çalıştırma vergisi eski Section 301 listelerinin üzerine eklenir. Ticaret ateşkesi 23 Aralık’ta altı ay uzatılarak 10 Temmuz 2027’ye taşındı (resmî metin henüz yayımlanmadı). Toplamı %20’ye (alternatifte %40’a) çıkaracak aşırı kapasite vergisi önerisi sürüyor, yürürlükte değil: görüşler 5 Ocak’a kadar, duruşma 25 Ocak’ta.","u":"https://businessupturn.com/trade-policy/china/us-china-truce-extended-july-2027-section-301-january-hearing/"}},"158":{"a2":"TW","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal vergiler dahil tavan. 25 Kasım 2026’da MFN dahil %15 (en çok %25) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"170":{"a2":"CO","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"180":{"a2":"CD","yap":{"k":"hedefli","r":"BM · AB · ABD","n":"Silahlı gruplara yönelik hedefli önlemler."}},"188":{"a2":"CR","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"191":{"a2":"HR","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"192":{"a2":"CU","yap":{"k":"kapsamli","r":"ABD","n":"ABD ambargosu; 2026’da yakıt ablukası ve sıkılaştırılmış kurallar. 5 Kasım’da imalat, teknoloji, elektronik ve denizcilik sektörlerini hedefleyen yeni bir OFAC sektör kararı çıktı; gıda ve ilaç tedarikçileri hedef dışı tutuldu."}},"196":{"a2":"CY","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"203":{"a2":"CZ","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"208":{"a2":"DK","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"214":{"a2":"DO","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"218":{"a2":"EC","abd":{"k":"10","v":"%10","n":"Çoğu ürüne ek %10.","u":"https://ustariffrates.com/tariff-tracker"}},"222":{"a2":"SV","abd":{"k":"10","v":"%10","n":"Taban oran grubunda; CAFTA-DR tekstil ve giyimi muaf.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"233":{"a2":"EE","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"246":{"a2":"FI","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"250":{"a2":"FR","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"276":{"a2":"DE","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"300":{"a2":"GR","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"320":{"a2":"GT","abd":{"k":"10","v":"%10","n":"Çoğu ürüne ek %10.","u":"https://ustariffrates.com/tariff-tracker"}},"328":{"a2":"GY","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"332":{"a2":"HT","yap":{"k":"hedefli","r":"BM · ABD","n":"Çetelere yönelik BM rejimi; 2831 (2026) sayılı kararla bir yıl daha uzatıldı."}},"340":{"a2":"HN","abd":{"k":"10","v":"%10","n":"Taban oran grubunda; CAFTA-DR tekstil ve giyimi muaf.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"344":{"a2":"HK","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"348":{"a2":"HU","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"356":{"a2":"IN","abd":{"k":"10","v":"%10","n":"Rus petrolü nedeniyle eklenen %25 ek vergi 7 Şubat 2026’da kaldırıldı. 25 Kasım 2026’da %25’e kadar (en az %17) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"360":{"a2":"ID","abd":{"k":"10","v":"%10","n":"25 Kasım 2026’da %18’e kadar (en çok %25) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"364":{"a2":"IR","yap":{"k":"kapsamli","r":"BM · AB · ABD · BK","n":"ABD 2026’da İran programını tarihindeki en sıkı hâline getirdi; Kasım’da gölge bankacılık ağları, döviz büroları ve petrol sektörüne yeni listeler eklendi."}},"368":{"a2":"IQ","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"372":{"a2":"IE","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"376":{"a2":"IL","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri). ABD–İsrail STA bu vergiden muafiyet sağlamıyor.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"380":{"a2":"IT","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"392":{"a2":"JP","abd":{"k":"125","v":"%12,5 (toplam, tavanlı)","n":"Otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"398":{"a2":"KZ","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"400":{"a2":"JO","abd":{"k":"10","v":"%10","n":"Taban oran grubunda; ABD–Ürdün STA kapsamındaki tekstil ve giyim muaf.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"408":{"a2":"KP","yap":{"k":"kapsamli","r":"BM · AB · ABD · BK","n":"Kapsamlı ticaret ve finans yasakları."}},"410":{"a2":"KR","abd":{"k":"125","v":"%12,5 (toplam, tavanlı)","n":"Otomobil ve parçalarında %15. 25 Kasım 2026’da MFN dahil %15 (en çok %25) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"414":{"a2":"KW","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"428":{"a2":"LV","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"434":{"a2":"LY","yap":{"k":"hedefli","r":"BM · AB","n":"Silah ambargosu ve hedefli önlemler; BM 24 Kasım’da yasa dışı petrol ihracatı nedeniyle bir tankeri listeledi."},"abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"440":{"a2":"LT","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"442":{"a2":"LU","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"458":{"a2":"MY","abd":{"k":"10","v":"%10","n":"Taban oran grubunda. 25 Kasım 2026’da %18’e kadar (en çok %25) aşırı kapasite vergisi önerildi.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"470":{"a2":"MT","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"484":{"a2":"MX","abd":{"k":"10","v":"%10","n":"USMCA kurallarına uyan mallar muaf. Aşırı kapasite soruşturmasında Meksika için henüz karar verilmedi.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"504":{"a2":"MA","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"512":{"a2":"OM","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"528":{"a2":"NL","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"554":{"a2":"NZ","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"558":{"a2":"NI","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"ABD · AB","n":"Hükümet yetkililerine yönelik hedefli önlemler."}},"566":{"a2":"NG","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"578":{"a2":"NO","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri). Aşırı kapasite soruşturmasında Norveç için henüz karar verilmedi.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"586":{"a2":"PK","abd":{"k":"10","v":"%10","n":"Taban oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"604":{"a2":"PE","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"608":{"a2":"PH","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"616":{"a2":"PL","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"620":{"a2":"PT","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"634":{"a2":"QA","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"642":{"a2":"RO","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"643":{"a2":"RU","yap":{"k":"genis","r":"AB · ABD · BK","n":"Geniş sektörel yaptırımlar, ihracat kontrolleri ve petrol fiyat tavanı. AB 17 Aralık’ta 22. paketi kabul etti: 163 yeni kayıt, 64 banka ve finans kuruluşuna işlem yasağı, toplam 735 gölge filo gemisi; ekonomik yaptırımlar Aralık 2029 sonuna uzatıldı. BK 12 Kasım’da Slavneft’i ekleyerek 10 büyük petrol üreticisinin tamamını yaptırıma aldı."},"abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"682":{"a2":"SA","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"702":{"a2":"SG","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri). 25 Kasım’da %20’ye kadar (en az %10) aşırı kapasite vergisi önerildi.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"703":{"a2":"SK","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"704":{"a2":"VN","abd":{"k":"125","v":"%12,5","n":"25 Kasım 2026’da %35’e kadar (en az %20) aşırı kapasite vergisi önerildi; mevcut Section 301 vergisi mahsup edilir. Fikrî mülkiyet soruşturmasında karar tarihi 28 Şubat 2027’ye uzatıldı.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"705":{"a2":"SI","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"706":{"a2":"SO","yap":{"k":"hedefli","r":"BM · ABD","n":"Eş-Şebab’a yönelik rejim."}},"710":{"a2":"ZA","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"724":{"a2":"ES","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"728":{"a2":"SS","yap":{"k":"hedefli","r":"BM · AB · ABD","n":"Silah ambargosu ve hedefli önlemler."}},"729":{"a2":"SD","yap":{"k":"hedefli","r":"BM · AB · ABD · BK","n":"Darfur rejimi ve savaşan taraflara yönelik önlemler."}},"752":{"a2":"SE","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"756":{"a2":"CH","abd":{"k":"125","v":"%12,5 (toplam, tavanlı)","n":"Normal vergiler dahil tavan. 25 Kasım 2026’da MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"760":{"a2":"SY","yap":{"k":"hedefli","r":"AB · BK (kısmi)","n":"ABD 2025’te kapsamlı yaptırımları kaldırdı, 24 Ağustos 2026’da terörü destekleyen devlet listesinden çıkardı; bireysel listeler sürüyor."}},"764":{"a2":"TH","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri). 25 Kasım’da %18’e kadar (en çok %25) aşırı kapasite vergisi önerildi.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"780":{"a2":"TT","abd":{"k":"10","v":"%10","n":"Taban oran grubunda.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"784":{"a2":"AE","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"792":{"a2":"TR","abd":{"k":"125","v":"%12,5","n":"24 Temmuz 2026’dan beri MFN oranlarının üzerine; istisna listesindeki ürünler hariç. Çelik ve alüminyumda %50, otomobilde %25 Section 232 vergileri ayrıca uygulanır.","u":"https://www.bloomberght.com/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-3783673"}},"818":{"a2":"EG","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"826":{"a2":"GB","abd":{"k":"10","v":"%10","n":"Çelik, alüminyum ve otomobilde daha düşük Section 232 oranları; 4 Aralık’tan itibaren polisilikon türevlerinde %10.","u":"https://www.ghy.com/trade-compliance/us-section-232-polysilicon-tariff/"}},"858":{"a2":"UY","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"862":{"a2":"VE","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"},"yap":{"k":"hedefli","r":"ABD · AB","n":"Maduro sonrası ABD petrol, gaz ve madencilikte genel lisanslarla gevşetiyor; hükümete yönelik bloke etme yaptırımlarının bir kısmı sürüyor."}},"887":{"a2":"YE","yap":{"k":"hedefli","r":"BM · ABD","n":"BM Husi yaptırımları Kasım 2026’da bir yıl uzatıldı."}},"040":{"a2":"AT","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"056":{"a2":"BE","abd":{"k":"10","v":"%10 (toplam, tavanlı)","n":"Normal gümrük vergisiyle birlikte toplam %10’la sınırlı; otomobil ve parçalarında Section 232 kapsamında %15. 25 Kasım 2026’da AB için MFN dahil %15 (en çok %20) aşırı kapasite vergisi önerildi; yürürlükte değil, yorumlar 5 Ocak 2027’ye kadar.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"044":{"a2":"BS","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda.","u":"https://www.cumhuriyet.com.tr/ekonomi/abd-zorla-calistirma-gerekcesiyle-60-ticaret-ortagina-tarife-uygulayacak-2523442"}},"076":{"a2":"BR","abd":{"k":"cok","v":"%12,5 + %25","n":"Brezilya’ya özgü %25 Section 301 vergisi 22 Temmuz 2026’dan beri (istisnalarla). 30 Kasım’da şekerde kilogram başına vergiye geçiş ve uçaklara %10 önerildi; yorumlar 30 Aralık’a kadar.","u":"https://htshero.com/tariff-updates/2026"}},"004":{"a2":"AF","yap":{"k":"hedefli","r":"BM · ABD","n":"Taliban yönetimine yönelik BM rejimi."}},"032":{"a2":"AR","abd":{"k":"10","v":"%10","n":"Taban oran grubunda; ülkeye özel ürün istisnaları var.","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"050":{"a2":"BD","abd":{"k":"10","v":"%10","n":"Taban oran grubunda. 25 Kasım 2026’da %18’e kadar (en çok %20) aşırı kapasite vergisi önerildi.","u":"https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"}},"012":{"a2":"DZ","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"024":{"a2":"AO","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"036":{"a2":"AU","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}},"048":{"a2":"BH","abd":{"k":"125","v":"%12,5","n":"Yüksek oran grubunda (24 Temmuz 2026’dan beri).","u":"https://htshero.com/tariffs/section-301-forced-labor"}}};

const BOGAZLAR = [
 {
  "id": "hurmuz",
  "ad": "Hürmüz Boğazı",
  "kisa": "Hürmüz",
  "lon": 56.4,
  "lat": 26.5,
  "d": "kapali",
  "dosya": "iran",
  "ozet": "2 Ocak’ta ABD ve İsrail’in İran’a yeniden saldırmasının ardından İran Dışişleri Bakanı Arakçi boğazın kapalı olduğunu söyledi. Devrim Muhafızları tankerlerin Körfez ve Umman Denizi’ndeki petrol terminallerine yanaşmasını yasakladı, uymayanları hedef alacağını açıkladı ve sekiz gemiyi vurduğunu öne sürdü (doğrulanmadı). Bloomberg’e göre ABD ordusu ticari gemilere güvenlik desteğini askıya aldı; geçişler durmuş görünüyor. UKMTO’ya göre aynı gün Mina el-Fahal’ın 44 deniz mili kuzeybatısında bir tanker iki cisimle vuruldu, mürettebat güvende. QatarEnergy Ras Laffan ve Mesaid’de liman faaliyetini durdurdu. Önceki gelişmeler: ABD’nin İran limanlarına ablukası sürüyordu, boğaz ticari gemilere fiilen kapalıydı ve geçişler büyük ölçüde ABD refakatiyle yapılıyordu. UKMTO 10–16 Aralık’ta en az 174 geçiş kaydetti; bu, savaş öncesinin yaklaşık %80 altında. 14–20 Aralık’ta bölgede 14 olay bildirildi. 22–23 Aralık’ta Basra açıklarında üç petrol tankeri İHA’larla vuruldu; Irak’ın ihracatı durdurup durdurmadığı tartışmalı. ABD Merkez Kuvvetler Komutanlığı Umman Körfezi’nde Ken G adlı tankeri etkisiz hale getirdi. Devrim Muhafızları’nın mayın iddiaları doğrulanmadı. IMO, savaşın başından 3 Aralık’a kadar en az 150 doğrulanmış gemi olayı kaydetti. 21 Aralık’ta ADNOC’a ait Bani Yas tankeri Suhar’ın 8 deniz mili kuzeyinde vuruldu (mürettebat güvende); gemiden gemiye aktarmalar Fujeyre’den Suhar açığına kaydı. 24 Aralık’ta Umman Körfezi’nde iki olay bildirildi: UKMTO’ya göre Suhar’ın 22 deniz mili kuzeyinde demirli bir tanker kimliği belirsiz bir mermiyle vuruldu ve çok sayıda yaralı var; aynı sabah Şinas açığında Nikaragua bayraklı Al Tarf tankeri olaya karıştı. Hindistan Denizcilik Bakanı iki Hintli denizcinin kayıp, üçünün yaralı olduğunu açıkladı; UKMTO ise önce tankerin vurulduğunu söyleyip sonra isabetin tankere bağlı bir römorköre olduğunu ve tanker mürettebatının güvende olduğunu bildirdi. Al Tarf’tan kayıp iki denizci için Umman Sahil Güvenliği arama sürdürüyor. UKMTO’ya göre 25 Aralık gecesi Suudi Arabistan’ın Cübeyl kentinin 66 deniz mili kuzeydoğusunda bir tanker kimliği belirsiz bir mermiyle vuruldu; yangın söndürüldü, mürettebat güvende. Devrim Muhafızları aynı gün iki tankerin Ganem Adası’nın kuzeyinde mayına çarptığını, İran ordusu da iki günde 14 geminin mayına çarptığını öne sürdü; ABD Hazine Bakanı Bessent bunu reddetti ve boğazın Devrim Muhafızları’na ait olmayan gemilere açık olduğunu söyledi. İddiaların hiçbiri bağımsız olarak doğrulanmadı. Marisks’e göre 22 Aralık’ta Hor Fakkan’ın 10 deniz mili doğusunda demirli Charlotte Maersk konteyner gemisi kimliği belirsiz bir cisimle (büyük olasılıkla enkaz) vuruldu; mürettebat güvende, Maersk hasarın yüzeysel olduğunu söyledi. Devrim Muhafızları 25 Aralık için dört tankerin daha mayına çarptığını öne sürdü (doğrulanmadı). UKMTO 27 Aralık’ta biri Suudi Arabistan açığında, biri Hürmüz’den geçerken iki tankerin daha kimliği belirsiz cisimlerle vurulduğunu bildirdi. UKMTO’ya göre 28 Aralık’ta iki tanker daha vuruldu: boğazdan çıkan bir tankerin köprüüstü isabet aldı ve bir mürettebat yaralandı (yer Kumzar’ın 9 deniz mili doğusu olarak verildi; aynı kaynağın başka bir haberinde Hasab), akşam da Hasab’ın 7 deniz mili kuzeyinde bir tanker vuruldu, mürettebat güvende. Hasab açığında 28 Aralık’ta vurulan tankerde çıkan yangın söndürüldü. 29 Aralık’ta boğazdan giren bir tanker vuruldu (mürettebat güvende); aynı gün Irak’ın Fav limanının 42 deniz mili güneyinde bir tankerin sancak tarafında bir cisim patladı, hasar bildirilmedi. Gulf News aralıkta 11 tanker olayı sayıyor. İran Deniz Kuvvetleri 29–30 Aralık gecesi boğazın doğusundaki yasak bölgede dört tankerin mayına çarptığını, Devrim Muhafızları da 30 Aralık sabahı iki tankerin daha patlayıp yandığını öne sürdü; gemi adı verilmedi, iddialar doğrulanmadı ve ABD bunları reddediyor. 30 Aralık’ta Fuceyre’nin 5 deniz mili doğusunda demirli, yaklaşık 3.000 araç taşıyan Panama bayraklı YT Victory (analistlerin tespiti) kimliği belirsiz bir cisimle vurulup yandı; gövdesinde büyük bir delik açıldı, ilk haberlere göre mürettebat helikopterle tahliye edildi. 31 Aralık gecesi Suhar’ın 9 deniz mili kuzeyinde bir tanker yakınında patlama bildirdi; kayıp bildirilmedi. EOS Risk Group’a göre İran aralıkta 49 gemiyi vurdu; bu, savaşın en kötü ayı. Hindistan Denizcilik Bakanı Sonowal, Suhar açığında vurulan tankerin 13 Hint denizci taşıyan Liberya bayraklı dev ham petrol tankeri Al Faya olduğunu, aralarında iki Hintlinin bulunduğu üç mürettebatın kayıp olduğunu açıkladı; yangınla mücadele ve arama sürüyor. UKMTO’ya göre Suhar’ın yaklaşık 10 deniz mili kuzeyinde bir cisim başka bir tankerin yakınına düştü, hasar yok. İran Deniz Kuvvetleri iki tankerin daha mayına çarpıp yandığını öne sürdü (doğrulanmadı).",
  "rakam": [
   {
    "k": "Geçiş, 10–16 Aralık (UKMTO)",
    "v": "174+"
   },
   {
    "k": "Savaş öncesine göre",
    "v": "~%80 düşük"
   },
   {
    "k": "Bölgede olay, 14–20 Aralık",
    "v": "14"
   },
   {
    "k": "Abluka: geri çevrilen / etkisiz hale getirilen gemi",
    "v": "175 / 8"
   },
   {
    "k": "Brent (31 Aralık kapanışı)",
    "v": "90,33 $"
   }
  ],
  "kaynak": [
   {
    "ad": "Shipping Telegraph: Hürmüz ve tanker yasağı (2 Ocak)",
    "u": "https://shippingtelegraph.com/shipping-reports/hormuz-closed-iran-bans-tanker-berthing-in-gulf-after-us-israeli-attacks/"
   },
   {
    "ad": "ROIC (Bloomberg’den): ABD gemilere güvenlik desteğini askıya aldı (2 Ocak)",
    "u": "https://www.roic.ai/news/hormuz-shipping-freezes-as-us-suspends-security-support-oil-surges-01-02-2027"
   },
   {
    "ad": "The Hawk/IANS: Umman Körfezi’nde tanker vuruldu (2 Ocak)",
    "u": "https://www.thehawk.in/news/world/middle-east/tanker-hit-in-gulf-of-oman-after-renewed-us-israeli-strikes-on-iran"
   },
   {
    "ad": "Gulf News canlı akış: ölü sayıları ve Körfez’deki saldırılar (2 Ocak)",
    "u": "https://gulfnews.com/uae/middle-east-war-us-drops-mother-of-all-bombs-on-iran-uae-issues-missile-warnings-1.500802959"
   },
   {
    "ad": "Anadolu/Express Tribune: Al Faya’da üç denizci kayıp (1 Ocak)",
    "u": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz"
   },
   {
    "ad": "Reuters/Arab News: Suhar açığında iki tanker olayı (1 Ocak)",
    "u": "https://www.arabnews.com/middle-east/two-tanker-incidents-reported-off-omans-sohar-ukmto-says-3018516"
   },
   {
    "ad": "Gulf News: Suhar açığında tanker yakınında patlama (31 Aralık)",
    "u": "https://gulfnews.com/world/gulf/oman/tanker-reports-explosion-off-oman-as-uk-issues-maritime-warning-near-strait-of-hormuz-1.500802186"
   },
   {
    "ad": "The Defense Post: Fuceyre açığında araç taşıyıcı yandı (30 Aralık)",
    "u": "https://thedefensepost.com/2026/12/31/projectile-vehicle-carrier-fujairah/"
   },
   {
    "ad": "The Defense Post: İran’ın yeni mayın iddiaları (30 Aralık)",
    "u": "https://thedefensepost.com/2026/12/30/iran-hormuz-tankers-mines/"
   },
   {
    "ad": "Gulf News: Hürmüz’de bir tanker daha vuruldu (29 Aralık)",
    "u": "https://gulfnews.com/business/energy/another-tanker-hit-in-hormuz-ukmto-issues-fresh-warning-as-gulf-shipping-risks-mount-1.500800033"
   },
   {
    "ad": "Reuters/KFGO: Irak açığında ve Hürmüz’de tanker saldırısı (29 Aralık)",
    "u": "https://kfgo.com/2026/12/29/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says/"
   },
   {
    "ad": "TAFS: Hürmüz’de bir günde iki tanker vuruldu (28 Aralık)",
    "u": "https://tafs.uz/en/2026/12/29/tankers-in-the-strait-of-hormuz-two-hits-by-unidentified-projectiles-in-one-day"
   },
   {
    "ad": "Khaleej Times: 27 Aralık’ta iki tanker vuruldu",
    "u": "https://www.khaleejtimes.com/world/mena/us-israel-iran-saudi-arabia-yemen-war-live-updates-december-27-2026"
   },
   {
    "ad": "Riviera: Maersk gemisi isabet aldı, Cizan’da tanker mürettebatı öldü, ABD Ken G’yi durdurdu (20–22 Aralık)",
    "u": "https://www.rivieramm.com/news-content-hub/maersk-box-ship-reportedly-hit-tanker-crew-killed-and-injured-us-strikes-bulker-90962"
   },
   {
    "ad": "Gulf News canlı akış: Cübeyl açığında tanker, mayın iddiaları ve ABD açıklamaları (25 Aralık)",
    "u": "https://gulfnews.com/uae/middle-east-war-trump-claims-us-controls-irans-oil-and-hormuz-as-tehran-says-three-us-drones-downed-1.500795685"
   },
   {
    "ad": "IBTimes Singapur (UKMTO): Umman açığında iki tanker olayı (24 Aralık)",
    "u": "https://www.ibtimes.sg/oman-tanker-attacks-multiple-casualties-reported-gulf-shipping-crisis-escalates-98022"
   },
   {
    "ad": "Seatrade Maritime: ADNOC tankeri Suhar açığında vuruldu (22 Aralık)",
    "u": "https://seatrade-maritime.com/security/andoc-tanker-attacked-off-sohar"
   },
   {
    "ad": "Straits.live: günlük bülten (23 Aralık)",
    "u": "https://straits.live/briefs/2026-12-23"
   },
   {
    "ad": "Al Jazeera: Basra açıklarında üç tankere saldırı (23 Aralık)",
    "u": "https://www.aljazeera.com/news/2026/12/23/drone-attacks-target-three-oil-tankers-near-basra-iraq-halts-oil-exports"
   },
   {
    "ad": "Zona Militar: Ken G ve abluka verileri (22 Aralık)",
    "u": "https://www.zona-militar.com/en/2026/12/22/centcom-disables-ken-g-gulf-oman"
   },
   {
    "ad": "Palaemon: deniz güvenliği raporu (14–20 Aralık)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "Global Oil Shock: Brent (23 Aralık)",
    "u": "https://globaloilshock.com/en/news/brent-crude-price-trump-iran-tankers-basra-23-december-2026/"
   },
   {
    "ad": "Al Jazeera: IMO verileri (4 Aralık)",
    "u": "https://www.aljazeera.com/news/2026/12/4/why-are-attacks-intensifying-in-the-strait-of-hormuz-and-whats-next"
   },
   {
    "ad": "Kriz dosyası: İran savaşı ve Hürmüz",
    "ic": "iran"
   }
  ]
 },
 {
  "id": "babulmendep",
  "ad": "Babülmendep ve Kızıldeniz",
  "kisa": "Babülmendep",
  "lon": 43.4,
  "lat": 12.6,
  "d": "yuksek",
  "dosya": "yemen",
  "ozet": "Husi–Suudi savaşı sürüyor. 16 Aralık’ta Cibuti’nin kuzeydoğusunda bir tanker, 19 Aralık’ta Ras İsa’da bir LPG tankeri vuruldu; 20 Aralık’ta Cizan’daki terminale saldırıda bir kişi öldü. Husiler 24 Aralık’ta enerji tesislerini vurduklarını öne sürdü, Suudi Arabistan füze ve İHA düşürdüğünü açıkladı. Buna karşın kasımda Babülmendep’ten 1.380 gemi geçti; bu, Aralık 2023’ten beri en yüksek aylık sayı. AB’nin Aspides operasyonu Şubat 2027 sonuna kadar sürüyor. UKMTO 30 Aralık’ta Aramco’nun Cizan rafinerisine bağlı bir tankerin bir cisimle vurulduğunu bildirdi.",
  "rakam": [
   {
    "k": "Babülmendep geçişi, kasım (Lloyd’s List)",
    "v": "1.380"
   },
   {
    "k": "Cizan terminali saldırısında ölü (20 Aralık)",
    "v": "1"
   },
   {
    "k": "Savaş riski primi (Yanbu / güney Kızıldeniz, 26 Kasım)",
    "v": "%3 / %7"
   }
  ],
  "kaynak": [
   {
    "ad": "The Defense Post: Cizan’da tanker vuruldu (30 Aralık)",
    "u": "https://thedefensepost.com/2026/12/31/projectile-vehicle-carrier-fujairah/"
   },
   {
    "ad": "Al Jazeera: Husi saldırıları ve Suudi savunması (24 Aralık)",
    "u": "https://www.aljazeera.com/news/2026/12/24/saudi-forces-down-missile-drones-as-houthis-claim-hits-on-energy-sites"
   },
   {
    "ad": "Palaemon: deniz güvenliği raporu (14–20 Aralık)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "Al Jazeera (Lloyd’s List): Gemiler Babülmendep’ten nasıl geçiyor (5 Aralık)",
    "u": "https://www.aljazeera.com/news/2026/12/5/how-are-ships-getting-through-bab-al-mandeb-despite-houthi-threat"
   },
   {
    "ad": "Lloyd’s List Intelligence, Red Sea Brief 26 Kasım",
    "u": "https://www.lloydslistintelligence.com/resources/blog/red-sea-brief---26-november-2026"
   },
   {
    "ad": "Kriz dosyası: Yemen ve Babülmendep",
    "ic": "yemen"
   }
  ]
 },
 {
  "id": "suveys",
  "ad": "Süveyş Kanalı",
  "kisa": "Süveyş",
  "lon": 32.35,
  "lat": 30.6,
  "d": "toparlaniyor",
  "dosya": null,
  "ozet": "Toparlanma hızlanıyor: 1–15 Aralık’ta kanaldan 726 gemi geçti (geçen yıl aynı dönemde 531, +%36,7). Gelir %100,5 artarak 373 milyon dolara, net tonaj %96,6 artarak 45,6 milyon tona çıktı. HMM ve Yang Ming nisan–mayıs 2027’de Süveyş’e dönmeyi planlıyor. Dönüşler Kızıldeniz’deki güvenliğe bağlı.",
  "rakam": [
   {
    "k": "1–15 Aralık geçişi",
    "v": "726 (geçen yıl 531)"
   },
   {
    "k": "1–15 Aralık geliri",
    "v": "373 mn $ (+%100,5)"
   },
   {
    "k": "1–15 Aralık net tonajı",
    "v": "45,6 mn t (+%96,6)"
   },
   {
    "k": "Kasım geçişi",
    "v": "1.550"
   }
  ],
  "kaynak": [
   {
    "ad": "Container News: aralığın ilk yarısında gelir ikiye katlandı",
    "u": "https://container-news.com/suez-canal-revenues-double-as-vessel-traffic-surges-in-first-half-of-december/"
   },
   {
    "ad": "Ahram Online: kasım geliri ve geçişleri (3 Aralık)",
    "u": "https://english.ahram.org.eg/News/585015.aspx"
   },
   {
    "ad": "Maritime News: Kasım trafiği ve hat dönüşleri (25 Kasım)",
    "u": "https://www.maritimenews.com/suez-canal/suez-canal-traffic-recovery-accelerates-services-return"
   },
   {
    "ad": "gCaptain: Gemini’nin üç hattı Süveyş’e dönüyor (16 Kasım)",
    "u": "https://gcaptain.com/maersk-hapag-lloyd-expand-suez-canal-return-with-three-more-gemini-services/"
   },
   {
    "ad": "SAFETY4SEA: ONE geçişlere başladı (16 Kasım)",
    "u": "https://safety4sea.com/one-resumes-suez-canal-transits-as-premier-alliance-plans-further-returns/"
   },
   {
    "ad": "Rio Times: Sisi–Maersk görüşmesi (26 Kasım)",
    "u": "https://www.riotimesonline.com/maersk-plans-full-return-suez-canal/"
   },
   {
    "ad": "Seatrade Maritime: tam dönüş 2027’nin ilk çeyreğinde",
    "u": "https://www.seatrade-maritime.com/containers/full-suez-return-for-container-carriers-expected-by-q1-2027?linkId=1021102955"
   }
  ]
 },
 {
  "id": "karadeniz",
  "ad": "Türk Boğazları ve Karadeniz",
  "kisa": "Boğazlar",
  "lon": 29.05,
  "lat": 41.15,
  "d": "yuksek",
  "dosya": "ukrayna",
  "ozet": "18 Aralık’ta Romanya sularında üç ticari gemi İHA’larla vuruldu; Panama bayraklı tanker Oris Sofi Sulina’nın 11 kilometre güneyinde yandı. Romanya cumhurbaşkanı Kırım’dan gönderilen Rus İHA’larını sorumlu tuttu, Moskova reddediyor. 14 Aralık’ta Sinop açıklarında vurulan bir dökme yük gemisi 16 Aralık’ta Trabzon açıklarında karaya oturdu, 21 mürettebat kurtuldu. Rusya 13–14 Aralık’ta Odessa yakınlarında yedi yük gemisini vurduğunu öne sürdü; bu iddialar doğrulanmadı. BM Güvenlik Konseyi’nde 23 Kasım’da 2026’da Karadeniz’de 300’den fazla saldırı ve en az 40 ölüm olduğu, Boğazlar’dan geçen tahıl gemilerinin %63 azaldığı bildirilmişti.",
  "rakam": [
   {
    "k": "Romanya sularında vurulan gemi (18 Aralık)",
    "v": "3"
   },
   {
    "k": "2026’da Karadeniz’de gemi saldırısı (BM/WFP, kasım)",
    "v": "300+"
   },
   {
    "k": "Boğazlar’dan geçen tahıl gemisi (ekim ortası, yıllık)",
    "v": "−%63"
   },
   {
    "k": "Bazı seferlerde tekne savaş primi",
    "v": "%20’ye kadar"
   }
  ],
  "kaynak": [
   {
    "ad": "Irish Examiner: Romanya sularındaki gemiler (21 Aralık)",
    "u": "https://www.irishexaminer.com/world/arid-41952874.html"
   },
   {
    "ad": "Palaemon: deniz güvenliği raporu (14–20 Aralık)",
    "u": "https://palaemonmaritime.com/post/maritime-security-report-14th-20th-december-2026"
   },
   {
    "ad": "SAFETY4SEA: Rusya’nın yük gemisi iddiaları (Aralık)",
    "u": "https://safety4sea.com/russia-claims-fresh-strikes-on-cargo-vessels-in-black-sea/"
   },
   {
    "ad": "UkrAgroConsult/AA: Boğazlar’da tahıl gemisi trafiği %63 düştü (24 Kasım)",
    "u": "https://ukragroconsult.com/en/news/grain-vessel-traffic-through-the-bosphorus-falls-63-amid-black-sea-attacks-un/"
   },
   {
    "ad": "Hürriyet Daily News: Türkiye’nin güvenli geçiş planı (24 Kasım)",
    "u": "https://www.hurriyetdailynews.com/turkiye-draws-up-plan-to-secure-black-sea-shipping-229770"
   },
   {
    "ad": "UkrAgroConsult: %20’ye varan savaş primleri (9 Kasım)",
    "u": "https://ukragroconsult.com/en/news/black-sea-vessel-insurance-costs-reach-record-20-amid-fresh-attacks/"
   },
   {
    "ad": "Kriz dosyası: Rusya–Ukrayna",
    "ic": "ukrayna"
   }
  ]
 },
 {
  "id": "kerc",
  "ad": "Kerç Boğazı",
  "kisa": "Kerç",
  "lon": 36.55,
  "lat": 45.3,
  "d": "kapali",
  "dosya": "ukrayna",
  "ozet": "Kerç Köprüsü 20 Aralık’a kadar üç gün içinde iki kez daha vuruldu ve demiryolu trafiği durdu; 21 Aralık’tan itibaren üç vagonlu sınırlı banliyö trenleri çalışıyor. 17 Kasım’da çöken yaklaşık 6 bin tonluk karayolu açıklığı Azak Denizi’ne tek gemi geçidini kapatıyor. Ukrayna savunma bakanı enkazın kaldırılmasının aylar süreceğini öngörüyor. Geçidin açıldığına dair bir bilgi bulunamadı.",
  "rakam": [
   {
    "k": "Ana seyir açıklığı (genişlik / derinlik)",
    "v": "~120 m / ~8 m"
   },
   {
    "k": "Kanala düşen köprü açıklığı",
    "v": "~6.000 t"
   }
  ],
  "kaynak": [
   {
    "ad": "Critical Threats: Ukrayna değerlendirmesi (22 Aralık)",
    "u": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-22-2026"
   },
   {
    "ad": "Maritime Executive: köprü saldırısı Azak ticaretini kesti (18 Kasım)",
    "u": "https://maritime-executive.com/article/kerch-strait-bridge-strike-cuts-off-sea-of-azov-shipping"
   },
   {
    "ad": "Maritime News derlemesi: Kerç Boğazı durumu (25 Kasım)",
    "u": "https://marnewssa.substack.com/p/maritime-news-25-november-2026"
   },
   {
    "ad": "Kyiv Post: Zelenski’nin Kerç Köprüsü emri (28 Kasım)",
    "u": "https://www.kyivpost.com/post/91483"
   },
   {
    "ad": "Hellenic Shipping News / CNBC: denizdeki çatışma alanları",
    "u": "https://www.hellenicshippingnews.com/?p=1142967"
   },
   {
    "ad": "Kriz dosyası: Rusya–Ukrayna",
    "ic": "ukrayna"
   }
  ]
 },
 {
  "id": "panama",
  "ad": "Panama Kanalı",
  "kisa": "Panama",
  "lon": -79.7,
  "lat": 9.1,
  "d": "kisitli",
  "dosya": null,
  "ozet": "Neopanamax kilitlerinde azami su çekimi 27 Aralık’ta 50’den 49 feete (14,94 m) inecek. Kasım 2026 kayıtlardaki en kurak kasım oldu; Gatun Gölü 2 Aralık’ta yaklaşık 86,3 feetti. Günlük 34 rezervasyon yeri aralık boyunca korunuyor, ocak–şubatta 32’ye düşebilir. Kurak mevsimin sonunda su çekiminin 44 feete kadar inebileceği belirtiliyor. El Niño nedeniyle 2027’de yeni kısıtlama riski var.",
  "rakam": [
   {
    "k": "Neopanamax azami su çekimi (27 Aralık’tan itibaren)",
    "v": "49 ft / 14,94 m"
   },
   {
    "k": "Gatun Gölü seviyesi (2 Aralık)",
    "v": "~86,3 ft"
   },
   {
    "k": "Günlük rezervasyon yeri (aralık)",
    "v": "34"
   },
   {
    "k": "Ocak–şubatta olası rezervasyon yeri",
    "v": "32"
   }
  ],
  "kaynak": [
   {
    "ad": "Latin Times: su çekimi ve günlük geçiş sınırları (Aralık)",
    "u": "https://www.latintimes.com/panama-canal-draft-limit-daily-crossings-water-shortage-602761"
   },
   {
    "ad": "ACP: su çekimi ayarlaması, ADV-44-26 (2 Aralık)",
    "u": "https://pancanal.com/en/?p=57388"
   },
   {
    "ad": "Seatrade Maritime: 2027 başı için 66 slot ihalesi",
    "u": "https://seatrade-maritime.com/maritime-transportation/panama-canal-to-auction-66-transit-slots-for-early-2027"
   },
   {
    "ad": "gCaptain: ACP geçiş kapasitesini artırdı (11 Kasım)",
    "u": "https://gcaptain.com/panama-canal-raises-daily-transit-capacity-as-water-conditions-improve/"
   },
   {
    "ad": "Marine Insight: 34 slot ve 50 fit su çekimi (12 Kasım)",
    "u": "https://www.marineinsight.com/panama-canal-raises-daily-transits-to-34-and-restores-50-foot-neopanamax-draft-as-water-levels-recover/"
   },
   {
    "ad": "SAFETY4SEA: El Niño ve 2027 kapasite riski (14 Ekim)",
    "u": "https://safety4sea.com/el-nino-puts-panama-canal-capacity-and-grain-shipments-at-risk-in-2027/"
   }
  ]
 },
 {
  "id": "tayvanbogazi",
  "ad": "Tayvan Boğazı",
  "kisa": "Tayvan Bğz.",
  "lon": 119.6,
  "lat": 24.3,
  "d": "gerilim",
  "dosya": "tayvan",
  "ozet": "Geçiş açık. Çin 24 Aralık’ta Tayvan’ın doğusunda hazirandan beri ikinci “özel deniz kolluk operasyonunu” başlattı; üç devlet gemisine bir sahil güvenlik gemisi eşlik ediyor. Tayvan’a göre gemiler kısıtlı sulara girmedi; Taipei izlemek için iki gemi ve üç devriye botu gönderdi. Savunma Bakanlığı 24 Aralık sabahına kadarki sürede 23 uçak sortisi, 6 savaş gemisi ve 5 resmî gemi tespit etti.",
  "rakam": [
   {
    "k": "Çin uçak sortisi / savaş gemisi (24 Aralık sabahı)",
    "v": "23 / 6"
   },
   {
    "k": "Orta hattı geçen sorti",
    "v": "19"
   },
   {
    "k": "Kasımda ADIZ ihlali (AEI)",
    "v": "203"
   }
  ],
  "kaynak": [
   {
    "ad": "Focus Taiwan: sahil güvenliğin açıklaması (24 Aralık)",
    "u": "https://focustaiwan.tw/politics/202612240009"
   },
   {
    "ad": "The Tribune (ANI): 23 sorti (24 Aralık)",
    "u": "https://www.tribuneindia.com/news/adiz-violations/taiwan-detects-23-pla-sorties-6-chinese-naval-vessels-around-island"
   },
   {
    "ad": "Kriz dosyası: Tayvan Boğazı",
    "ic": "tayvan"
   },
   {
    "ad": "AEI: China & Taiwan Update (1 Aralık)",
    "u": "https://www.aei.org/commentary/china-taiwan-update-december-1-2026/"
   }
  ]
 }
];

const TR_NOTLAR = [
 {
  "b": "ABD’ye ihracat",
  "v": "%12,5 ek vergi",
  "d": "ABD, zorla çalıştırma gerekçesiyle 24 Temmuz 2026’dan beri Türkiye’ye MFN oranlarının üzerine %12,5 uyguluyor; Section 232 kapsamındaki mallar bu vergiden muaf. Çelik ve alüminyumda %50’ye varan, otomobilde %25 Section 232 vergileri ayrıca geçerli; 31 Temmuz’dan beri patentli ilaçlarda genel oran %100 (jenerikler muaf).",
  "u": "https://htshero.com/tariffs/section-301-forced-labor"
 },
 {
  "b": "ABD güneş ürünleri vergisi",
  "v": "%15 + asgari fiyat",
  "d": "4 Aralık 2026’dan itibaren polisilikon, gofret, güneş hücresi ve panellerine Section 232 kapsamında %15 vergi ve asgari ithalat fiyatı (hücrede 0,22 $/W, panelde 0,38 $/W) uygulanıyor. AB, Japonya, Kore, Tayvan ve İsviçre için oran MFN dahil %15, İngiltere için %10; Türkiye için ayrı bir oran belirtilmedi. Bu ürünler çakışan Section 301 vergilerinden muafiyet talep edebiliyor.",
  "u": "https://taxnews.ey.com/news/2026-1695-us-section-232-proclamation-establishes-minimum-import-prices-and-a-15-percent-tariff-on-polysilicon-and-derivative-products"
 },
 {
  "b": "ABD aşırı kapasite önerisi",
  "v": "Türkiye kapsam dışı",
  "d": "ABD’nin 25 Kasım 2026’da AB, Çin, Japonya, Vietnam, Hindistan dahil 14 ekonomiye önerdiği çoğunlukla %15–35’lik yeni vergiler Türkiye’yi kapsamıyor. Çin bildirimi 3 Aralık’ta Federal Register’da yayımlandı; öneri yürürlükte değil, yorumlar 5 Ocak, duruşma 25 Ocak 2027’de.",
  "u": "https://www.aljazeera.com/news/2026/11/25/trump-announces-new-trade-tariffs-which-countries-will-they-target"
 },
 {
  "b": "ABD teneke sac soruşturması",
  "v": "%3,89–42,06 (ön karar)",
  "d": "ABD Ticaret Bakanlığı Türkiye menşeli kalaylı ve krom kaplı yassı çelikte Kasım 2026’da ön antidamping marjları belirledi; kesin karar bekleniyor.",
  "u": "https://steelorbis.com/steel-news/latest-news/us-sets-preliminary-ad-on-tin-mill-products-from-turkey-1490147.htm"
 },
 {
  "b": "AB çelik önlemi",
  "v": "Kota −%47, kota dışı %50",
  "d": "2019’dan beri süren korunma önlemi 1 Temmuz 2026’da yeni bir önlemle değiştirildi: gümrüksüz kota 2024’e göre yaklaşık %47 azaldı, kota dışı vergi %25’ten %50’ye çıktı. Türkiye sıcak rulo sacda 642 bin tonla en yüksek ülke kotasını aldı.",
  "u": "https://www.ekonomigazetesi.com/ekonomi/ab-celikte-kaleyi-guclendiriyor-82315"
 },
 {
  "b": "AB elektrik çeliği kotası",
  "v": "14.161,55 ton",
  "d": "25 Eylül 2026’dan itibaren transformatör çeliği, laminasyon ve çekirdeklerde Türkiye’ye özel kota ve ürün bazında asgari fiyat eşikleri uygulanıyor.",
  "u": "https://www.dunya.com/ekonomi/abden-turk-celigine-yeni-kota-25-eylulde-basliyor-haberi-840918"
 },
 {
  "b": "AB soğuk haddelenmiş çelik vergisi",
  "v": "%3–7,8 antidamping",
  "d": "AB, 17 Kasım 2026’dan itibaren Türkiye, Hindistan, Japonya, Tayvan ve Vietnam menşeli soğuk haddelenmiş yassı çeliğe kesin antidamping vergisi uyguluyor. Türk üreticilerde oran şirkete göre %3 ile %7,8 arasında; Erdemir grubu için %4,9.",
  "u": "https://www.endeks24.com/ab-turk-soguk-haddelenmis-celige-vergi-koydu-erdemir-eregl-kapsamda"
 },
 {
  "b": "AB’ye çelik ihracatı",
  "v": "−%6,7 ile −%23,3 arası",
  "d": "Ocak–Eylül 2026 için Ticaret Bakanı Bolat AB’ye demir-çelik ihracatında %6,7 düşüş açıklarken, Türkiye Çelik Üreticileri Derneği çelik ihracatının %23,3 azalarak 3,7 milyon tona indiğini bildiriyor. Farkın ölçüt ve ürün kapsamından kaynaklandığı tahmin ediliyor; kaynaklar uzlaştırılamadı.",
  "u": "https://www.ekonomigazetesi.com/sektor-haberleri/celik-ihracatinda-4-milyon-tonluk-kayip-riski-kapida-93015"
 },
 {
  "b": "Sınırda karbon düzenlemesi (SKDM)",
  "v": "€82,32/ton (3. çeyrek)",
  "d": "2026 kesin dönem sertifika fiyatları: 1. çeyrek €75,36, 2. çeyrek €75,28, 3. çeyrek €82,32. Sertifikalar 1 Şubat 2027’den itibaren satın alınabilecek, 2026 ithalatı için 30 Eylül 2027’ye kadar teslim edilecek; 2027’de fiyat haftalığa geçiyor. Türkiye Çelik Üreticileri Derneği ton başına yaklaşık 60 € ek maliyet bekliyor.",
  "u": "https://climease.com/en/cbam-certificate-price-2026/"
 },
 {
  "b": "Türkiye Emisyon Ticaret Sistemi",
  "v": "Pilot dönem 2026–2027",
  "d": "Yönetmelik 27 Ağustos 2026’da yayımlandı. Elektrik, çimento, demir-çelik, alüminyum ve gübrede büyük tesisleri kapsayan pilot dönemde 2026 yalnızca raporlama yılı; karbon fiyatı 2027’de devreye girecek, ücretsiz tahsis kıyaslama yöntemiyle hesaplanacak.",
  "u": "https://yesilhaber.net/turkiye-ets-pilotu-karbon-fiyati/"
 },
 {
  "b": "Türkiye’nin ithalatı",
  "v": "%48’e kadar ilave vergi",
  "d": "1 Ocak 2026’dan itibaren AB dışından yapılan 4.344 ürünün ithalatında %48’e kadar ilave gümrük vergisi alınıyor. Son değişiklik 11 Temmuz 2026 tarihli ve 33307 sayılı Resmî Gazete’deki 11508 sayılı kararla yapıldı; muafiyetli ithalatta ilave vergi uygulanmıyor. Bakanlık listesinde sonrasına ait yeni karar yok.",
  "u": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/2-1-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-kararda-degisiklik-yapilmasina-dair-kararlar-2026-yili"
 }
];

const RISK_KAYNAK = {
 "seyahat": [
  {
   "ad": "ABD Dışişleri Bakanlığı",
   "d": "Seviye 1–4 · resmî açık veri servisi (cadataapi.state.gov)",
   "u": "https://travel.state.gov/en/international-travel/travel-advisories.html",
   "t": "2 Ocak 2027"
  },
  {
   "ad": "Almanya Dışişleri (Auswärtiges Amt)",
   "d": "Seyahat uyarısı (tam / kısmi) · resmî açık veri",
   "u": "https://www.auswaertiges-amt.de/opendata/travelwarning",
   "t": "12 Aralık 2026"
  },
  {
   "ad": "İngiltere Dışişleri (FCDO)",
   "d": "“Seyahat etmeyin” / “zorunlu olmadıkça gitmeyin” · GOV.UK ülke sayfaları",
   "u": "https://www.gov.uk/foreign-travel-advice",
   "t": "28 Aralık 2026"
  },
  {
   "ad": "T.C. Dışişleri Bakanlığı",
   "d": "Yurt Dışı Seyahat Duyuruları listesi",
   "u": "https://www.mfa.gov.tr/sub.tr.mfa?b3026181-6b8f-4fc6-9327-a5113446ce95",
   "t": "11 Aralık 2026"
  }
 ],
 "ticaret": [
  {
   "ad": "T.C. Ticaret Bakanlığı: İlave Gümrük Vergisi Kararı (konsolide)",
   "u": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/2-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-karar-karar-sayisi-3351-karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
  },
  {
   "ad": "T.C. Ticaret Bakanlığı: ABD Pazar Bilgileri 2026",
   "u": "https://ticaret.gov.tr/data/5f119b7e13b87614f041ae7c/ABD Pazar Bilgileri-2026.pdf"
  },
  {
   "ad": "ABD Hazinesi OFAC yaptırım programları",
   "u": "https://ofac.treasury.gov/sanctions-programs-and-country-information"
  },
  {
   "ad": "AB yaptırımlar haritası",
   "u": "https://www.sanctionsmap.eu/"
  },
  {
   "ad": "İngiltere yaptırım listesi",
   "u": "https://www.gov.uk/government/publications/the-uk-sanctions-list"
  },
  {
   "ad": "BM Güvenlik Konseyi birleşik yaptırım listesi",
   "u": "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list"
  },
  {
   "ad": "USTR aşırı kapasite Section 301 önerisi (Wiley, 25 Kasım)",
   "u": "https://www.wiley.law/alert-USTR-Announces-Affirmative-Section-301-Determinations-and-Proposes-New-Tariffs-on-14-Trading-Partners-to-Address-Structural-Excess-Capacity"
  },
  {
   "ad": "Section 301 zorla çalıştırma vergisi ülke listesi (HTS Hero)",
   "u": "https://www.htshero.com/tariffs/section-301-forced-labor"
  },
  {
   "ad": "2026 ABD tarife güncellemeleri (HTS Hero)",
   "u": "https://www.htshero.com/tariff-updates/2026"
  },
  {
   "ad": "Kasım 2026 yaptırım listesi değişiklikleri (Globalior)",
   "u": "https://globalior.com/sanctions-list-changes-november-2026/"
  }
 ]
};
