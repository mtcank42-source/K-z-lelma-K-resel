# Gayrinizami Harp Atlası veri seti (sürüm 0.4)

1808'den bugüne seçilmiş gayrinizami çatışmalar. Kızılelma derlemesidir; eksiksiz bir döküm değildir. 1946 sonrası, UCDP verisindeki (1946–2017) kayıtlarla eşleştirildi. Yıl ve sonuçlar UCDP kayıtlarına ya da açık kaynaklara dayanır; doğrulanmayanlar işaretlidir. COW verisi içermez.

An editorial selection of irregular conflicts since 1808, compiled by Kızılelma. It is not a complete list. Conflicts after 1946 are matched to records in the UCDP data (1946–2017). Years and outcomes rest on UCDP records or open sources; unverified ones are marked. It contains no Correlates of War (COW) data.

## Dosyalar / Files

- `gayrinizami_catismalar.csv`: her satır bir çatışma / one row per conflict
- `gayrinizami_yil.csv`: yıllık sayılar / yearly counts

## Sütunlar / Columns

| Sütun | Türkçe | English |
|---|---|---|
| `start`, `end` | Başlangıç ve bitiş yılı; boşsa sürüyor | Start and end year; empty means ongoing |
| `countries_iso3` | Bugünkü sınırlara göre ülke | Country by today's borders |
| `aim` | `isgal` işgale karşı, `somurge` sömürge yönetimine karşı, `ayrilik` ayrılma ya da özerklik, `rejim` hükümete karşı, `cihat` cihatçı | `isgal` against occupation, `somurge` against colonial rule, `ayrilik` separatist or autonomist, `rejim` against the government, `cihat` jihadist |
| `opponent` | `y` yabancı ordu ya da sömürge yönetimi, `h` ülkenin kendi devleti | `y` foreign army or colonial rule, `h` the country's own state |
| `outcome` | `D` devlet kazandı, `I` isyancı hedefine ulaştı, `U` uzlaşı ya da karma, `X` kazanan yok, çatışma duruldu, `S` sürüyor | `D` state won, `I` insurgents reached their goal, `U` settlement or mixed, `X` no winner, fighting faded, `S` ongoing |
| `state_support` | İsyancıya devlet desteği: `yes`, `no` (bilinen destek yok), `disputed` (iddialı ya da sınırlı) | State support for the insurgents: `yes`, `no` (none known), `disputed` (alleged or limited) |
| `part_of_larger_war` | 1: büyük bir savaşın parçası, oran hesaplarına girmez | 1: part of a larger war, left out of the percentages |
| `years_basis`, `outcome_basis` | Yılın ve sonucun dayanağı: `UCDP`, `open source` (bağlantı `source_url` sütununda), `unverified` (doğrulanmadı) | Basis for years and outcome: `UCDP`, `open source` (link in `source_url`), `unverified` |
| `ucdp_conflict_ids` | Eşleşen UCDP çatışma kimlikleri | Matched UCDP conflict ids |
| `ucdp_first_year`, `ucdp_last_year`, `ucdp_active_years` | UCDP'nin etkin saydığı ilk ve son yıl, etkin yıl sayısı (yılda en az 25 ölüm; en geç 2017) | First and last year UCDP counts as active and number of active years (25+ deaths a year; up to 2017) |
| `ucdp_state_support_years` | İsyancıya teyitli devlet desteği görülen yıl sayısı | Years with confirmed state support for the rebels |

UCDP kaynakları / UCDP sources: UCDP Dyadic v26.1, UCDP External Support v18.1, UCDP Conflict Termination v4-2024 (CC BY 4.0); 1946–1974 desteği / support: NSA v3.4. Ayrıntı / details: `/vekalet/indir/OKUBENI.md`.

Çatışma seçimi, amaçlar ve notlar editoryal değerlendirmedir. Hata görürseniz bildirin. / Selection, aims and notes are an editorial judgement. Please report errors.

Haritadaki ülke kırılganlık puanları (`/assets/kirilganlik.json`) The Fund for Peace, Fragile States Index 2006–2023 dosyalarından alındı ve CC BY-NC-SA 4.0 lisanslıdır; yukarıdaki CSV dosyalarında yer almaz. / Country fragility scores on the map (`/assets/kirilganlik.json`) come from The Fund for Peace, Fragile States Index 2006–2023, licensed CC BY-NC-SA 4.0; they are not part of the CSV files above.
