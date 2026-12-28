# Hibrit Harp Atlası veri seti (28 Aralık 2026)

Beş açık veri setinin ortak ülke kodlarına bağlanmış ve kategorileri gruplanmış hâli. Kaynaklara olay eklenmedi, çıkarılmadı.

Five open datasets, matched to common country codes and grouped into broader categories. No incidents were added or removed.

## Dosyalar / Files

- `hibrit_siber.csv`: siber olaylar / cyber incidents (EuRepoC)
- `hibrit_bilgi.csv`: bilgi manipülasyonu olayları / information manipulation incidents (DE-CONSPIRATOR)
- `hibrit_hava_sahasi.csv`: hava sahası ihlalleri / airspace violations (Pleines)
- `hibrit_ulke.csv`: hedef ülkeye göre toplamlar / totals by target country

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `start`, `date` | Tarih; kaynak yalnız ay ya da yıl veriyorsa kısaltılmıştır | Date; shortened when the source gives only a month or year |
| `targets_iso3`, `initiators_iso3` | Ülke kodları, `;` ile ayrılır; bölge ve kurumlar yazılmaz | Country codes separated by `;`; regions and institutions are left out |
| `initiator_type` | Atfedilen failin türü; birden çok fail varsa devlete en yakın olanı | Type of attributed initiator; the one closest to a state if there are several |
| `method` | Tek yönteme indirgenmiş olay türü (öncelik: fidye, çalıp sızdırma, kesinti, veri hırsızlığı, sızma) | Incident type reduced to one method (priority: ransomware, hack and leak, disruption, data theft, access) |
| `weighted_intensity` | EuRepoC şiddet puanı | EuRepoC intensity score |
| `target_iso3` | Bilgi olayının hedefi; kaynak kesinleştirmediyse boş | Target of the information incident; empty if the source had not settled it |
| `origin` | Cismin menşei; ihlalin kasıtlı olduğu anlamına gelmez | Origin of the object; does not imply intent |

Atıflar yayımlayan kurumların iddiasıdır. / Attributions are the claims of the publishing institutions.

Kaynakta "Turkey" geçen olay başlıkları "Türkiye" olarak yazıldı. / "Turkey" in incident titles is written "Türkiye".

## Kaynaklar ve lisanslar / Sources and licences

| Kaynak / Source | Lisans / Licence |
|---|---|
| EuRepoC, Global Dataset of Cyber Incidents 1.3.2, https://doi.org/10.5281/zenodo.14965395 | CC BY-NC 4.0 (ticari olmayan / non-commercial) |
| DE-CONSPIRATOR Consortium (2026), FIMI Attribution Event Dataset 2.4.3, https://doi.org/10.5281/zenodo.25599837 | CC BY 4.0 |
| Heiko Pleines, Violations of non-combatant airspace during the Russo-Ukrainian war 1.2, https://doi.org/10.5281/zenodo.22303031 | ODC-BY |
| Farzaneh Javadi, Shadow fleet boardings and detentions 1.1, https://doi.org/10.5281/zenodo.24800401 | CC BY 4.0 |
| Oleksandr Verholias, Online recruitment of civilians for sabotage 1.2, https://doi.org/10.5281/zenodo.23701529 | CC BY 4.0 |
