# Mülteci Akışları Atlası veri seti v0.1 (30 Aralık 2026)

BM Mülteci Örgütü (UNHCR) nüfus istatistiklerinin ülke kodlarına bağlanmış hâli. Sayılar değiştirilmedi. Kapsam: 1951 – 2026 ortası. Her değer yıl sonuna, 2026 haziran sonuna aittir.

UNHCR population statistics matched to country codes. No figures were changed. Coverage: 1951 to mid-2026. Values are for the end of each year; 2026 is for the end of June.

## Dosyalar / Files

- `multeci_akis.csv`: köken ve sığınma ülkesine göre yıllık sayılar / yearly figures by country of origin and asylum
- `multeci_ulke.csv`: ülkelerin yıllık toplamları / yearly totals by country

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `origin_iso3`, `asylum_iso3`, `iso3` | Köken, sığınma ülkesi ve ülke kodu; `UNK` bilinmiyor, `XXA` vatansız | Origin, asylum and country code; `UNK` unknown, `XXA` stateless |
| `refugees` | Mülteciler ve mülteci benzeri durumdakiler | Refugees and people in refugee-like situations |
| `oip` | Uluslararası koruma ihtiyacı olan diğer kişiler (2018’den beri) | Other people in need of international protection (since 2018) |
| `asylum_seekers` | Karar bekleyen sığınmacılar | Asylum-seekers awaiting a decision |
| `hosted_…` | Ülkede yaşayanlar | People living in the country |
| `origin_…` | Bu ülkeden gelip başka yerde yaşayanlar | People from the country living elsewhere |
| `returned_refugees` | O yıl bu ülkeye dönen mülteciler | Refugees who returned to the country that year |
| `idps_unhcr` | UNHCR'nin verisindeki ülke içinde yerinden edilenler | Internally displaced people in UNHCR's data |
| `name_tr`, `name_en`, `region` | Ülke adı ve bölge (Kızılelma) | Country name and region (Kızılelma) |

UNRWA'ya kayıtlı Filistinli mülteciler dahil değildir. Sırbistan'ın sayıları Kosova'yı da kapsar.
Palestine refugees registered with UNRWA are not included. Figures for Serbia include Kosovo.

## Kaynak ve lisans / Source and licence

UNHCR Refugee Population Statistics Database, CC BY 4.0, https://www.unhcr.org/terms-use-datasets (30 Aralık 2026'da indirildi / downloaded 30 December 2026).

Değişiklikler: ülke kodları ortaklaştırıldı; Türkçe adlar, bölgeler ve ülke toplamları eklendi. UNHCR bu çalışmaya katılmamıştır ve onu desteklediği anlamı çıkarılmamalıdır.
Changes: country codes were harmonised; Turkish names, regions and country totals were added. UNHCR did not take part in this work and does not endorse it.
