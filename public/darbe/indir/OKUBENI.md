# Darbeler Atlası veri seti v0.1 (30 Aralık 2026)

Cline Center Coup d'État Project veri setinin (v2.2.2) ülke kodlarına bağlanmış hâli. Olay eklenmedi, çıkarılmadı. Kapsam: 1945 – Ocak 2026 başı.

The Cline Center Coup d'État Project dataset (v2.2.2), matched to country codes. No events were added or removed. Coverage: 1945 to early January 2026.

## Dosyalar / Files

- `darbeler.csv`: bütün olaylar / all events
- `darbe_yil.csv`: yıllık sayılar / yearly counts
- `darbe_ulke.csv`: bugünkü ülkelere göre toplamlar / totals by present-day country

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `coup_id`, `source_country`, `date`, `event_type` | Kaynaktaki değerler | Values from the source |
| `iso3`, `region` | Bugünkü ülke ve bölge (Kızılelma) | Present-day country and region (Kızılelma) |
| `name_tr`, `name_en` | Ülke adı; eski devletlerde dönemin adı | Country name; the name at the time for former states |
| `date_corrected` | Kaynaktaki gün yanlışsa düzeltilmiş tarih | Corrected date where the source has the wrong day |
| `military` … `other` | Darbe türleri, 1 = evet; bir olay birden çok türe girebilir | Coup types, 1 = yes; an event can have several |
| `noharm` | Yönetici öldürülmedi ya da yaralanmadı | The leader was not killed or injured |
| `killed` … `exile` | Hedef alınan yöneticinin akıbeti (`harrest`: ev hapsi) | Fate of the targeted leader (`harrest`: house arrest) |
| `note_tr`, `note_en` | Kızılelma notu, kaynağa ait değildir | Kızılelma note, not part of the source |

Tür ve sonuç tanımları kaynağın kod kitabındadır. / The source's codebook defines types and outcomes.

## Kaynak ve lisans / Source and licence

Peyton, Buddy, Joseph Bajjalieh, Michael Martin, and Andrea Gerald. 2026. Cline Center Coup d'État Project Dataset. Cline Center for Advanced Social Research. V.2.2.2. February 17. University of Illinois Urbana-Champaign. https://doi.org/10.13012/B2IDB-9651987_V10 (CC BY)

Değişiklikler: ülke kodları, bölge, Türkçe adlar, bir tarih düzeltmesi ve notlar eklendi; kaynağın denetim sütunları çıkarıldı.
Changes: country codes, regions, Turkish names, one date correction and notes were added; the source's checking columns were removed.
