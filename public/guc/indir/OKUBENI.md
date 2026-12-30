# Güç Geçişi Atlası veri seti v0.1 (30 Aralık 2026)

Üç açık veri setinin ülke kodlarına bağlanmış, dünya payları hesaplanmış hâli. Kaynaktaki değerler yalnızca yuvarlandı.

Three open datasets matched to country codes, with world shares added. Source values were only rounded.

## Dosyalar / Files

- `guc_uretim.csv`: üretim / output, 1870, 1900, 1920, 1940, 1950–2025
- `guc_nufus.csv`: nüfus / population, 1950–2100
- `guc_gecis.csv`: seçilmiş güç geçişleri / selected overtakings

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `gdp_ppp2011_musd` | GSYH, 2011 fiyatlarıyla ve SGP ile, milyon dolar (Maddison, 2022'ye kadar) | GDP in 2011 PPP dollars, millions (Maddison, to 2022) |
| `gdp_ppp_world_share_pct` | Dünya üretimindeki pay, % (Kızılelma) | Share of world output, % (Kızılelma) |
| `gdp_per_capita_ppp2011` | Kişi başına GSYH (Maddison) | GDP per person (Maddison) |
| `gdp_current_musd` | GSYH, cari dolar, milyon (Dünya Bankası, 1960–2025) | GDP in current US dollars, millions (World Bank, 1960–2025) |
| `gdp_current_world_share_pct` | Cari dolarla dünya payı, % (Kızılelma) | World share in current dollars, % (Kızılelma) |
| `population`, `median_age`, `fertility_rate` | BM değerleri | UN values |
| `status` | `estimate`: tahmin (2023'e kadar), `projection`: orta senaryo | `estimate` to 2023, `projection`: medium variant |
| `first_year`, `lasting_from` | İlk öne geçiş yılı; o günden sonra hep önde olduğu yıl | First year ahead; year from which it stayed ahead |
| `war_within_10_years` | İlk geçişten sonraki on yılda iki ülke savaştı mı (Kızılelma) | Whether the two fought within ten years of the first year ahead (Kızılelma) |

`SUN`, `CSK` ve `YUG` dağılmış devletlerdir; ardıllarıyla birlikte toplanmamalıdır. Kaynak bu üçü için 2022'ye kadar toplam veriyor.
`SUN`, `CSK` and `YUG` are former states. Do not add them to their successors. The source gives totals for them up to 2022.

## Kaynak ve lisans / Sources and licences

- Bolt, Jutta and Jan Luiten van Zanden (2024), "Maddison style estimates of the evolution of the world economy: A new 2023 update", Journal of Economic Surveys, 1–41. https://doi.org/10.1111/joes.12618 (CC BY 4.0). Ülke verilerinin özgün çalışmaları veri setinin "Sources" sayfasındadır. / The original country studies are listed in the dataset's "Sources" sheet: https://doi.org/10.34894/INZBF2
- United Nations, Department of Economic and Social Affairs, Population Division (2024). World Population Prospects 2024, Online Edition. (CC BY 3.0 IGO)
- World Bank, World Development Indicators, NY.GDP.MKTP.CD (CC BY 4.0)

Veri datahub'ın GitHub kopyalarından okundu / Read from datahub's copies on GitHub: github.com/datasets
