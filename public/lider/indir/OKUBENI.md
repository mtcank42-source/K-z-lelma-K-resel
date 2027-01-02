# Liderler Atlası veri seti v0.1 (2 Ocak 2027)

Archigos 4.1 ve LEAD veri setlerinin, CRAN'daki `peacesciencer` 1.2.0 paketinde dağıtılan sütunlarının ülke kodlarına bağlanmış hâli. Lider eklenmedi. Kapsam: 1875 – 31 Aralık 2015.

Columns of the Archigos 4.1 and LEAD datasets as distributed in the `peacesciencer` 1.2.0 package on CRAN, matched to country codes. No leaders were added. Coverage: 1875 to 31 December 2015.

## Dosyalar / Files

- `liderler.csv`: bütün görev dönemleri / all terms in office
- `lider_ulke.csv`: bugünkü ülkelere göre toplamlar / totals by present-day country

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `obsid`, `gwcode`, `source_leader`, `yrborn`, `startdate`, `enddate`, `entry`, `exit`, `exitcode` | Archigos'taki değerler; `gwcode` Gleditsch-Ward devlet kodu | Values from Archigos; `gwcode` is the Gleditsch-Ward state code |
| `source_gender`, `gender` | Kaynaktaki ve düzeltilmiş cinsiyet (8 kayıtta farklı) | Gender in the source and as corrected (they differ in 8 records) |
| `milservice`, `combat`, `rebel` | LEAD: askerlik, muharebe deneyimi, silahlı hareket geçmişi; 1 = evet, boş = bilinmiyor | LEAD: military service, combat experience, part of a rebel group; 1 = yes, blank = unknown |
| `iso3`, `country_tr`, `country_en`, `region` | Bugünkü ülke ve bölge (Kızılelma) | Present-day country and region (Kızılelma) |
| `period_name_tr`, `period_name_en` | Artık var olmayan devletlerde dönemin adı | The name at the time for former states |
| `name_tr`, `name_en` | Okunaklı ad; verilmemişse kaynaktaki ad | Readable name, or the source's name where none is given |
| `days` | Görev süresi, gün; 2015'te görevde olanlarda 31.12.2015'e kadar | Length of the term in days, to 31 Dec 2015 for those still in office |
| `note_tr`, `note_en` | Kızılelma notu, kaynağa ait değildir | Kızılelma note, not part of the source |

## Kaynak ve lisans / Source and licence

- Goemans, Henk E., Kristian Skrede Gleditsch, and Giacomo Chiozza. 2009. "Introducing Archigos: A Dataset of Political Leaders." *Journal of Peace Research* 46(2): 269–283.
- Ellis, Cali Mortenson, Michael C. Horowitz, and Allan C. Stam. 2015. "Introducing the LEAD Data Set." *International Interactions* 41(4): 718–741.
- Miller, Steven V. `peacesciencer` 1.2.0. https://cran.r-project.org/package=peacesciencer (GPL-2)

Bu dosyalar paketten türetildiği için GPL-2 ile dağıtılır: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html. Archigos sayfası ayrı bir lisans belirtmez, makalesine atıf ister. / These files are derived from the package and are distributed under GPL-2. The Archigos page states no separate licence and asks users to cite its article.

Değişiklikler (2 Ocak 2027): ülke kodları, Türkçe adlar, notlar ve sekiz cinsiyet düzeltmesi eklendi; 1871'de biten Bavyera kaydı çıkarıldı. / Changes (2 January 2027): country codes, Turkish names, notes and eight gender corrections were added; the Bavaria record, which ended in 1871, was removed.
