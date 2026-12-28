# Gayrinizami Harp Atlası veri seti (sürüm 0.1)

1808'den bugüne seçilmiş gayrinizami çatışmalar. Kızılelma derlemesidir; eksiksiz bir döküm değildir.

An editorial selection of irregular conflicts since 1808, compiled by Kızılelma. It is not a complete list.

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
| `outcome` | `D` devlet kazandı, `I` isyancı hedefine ulaştı, `U` uzlaşı ya da karma, `S` sürüyor | `D` state won, `I` insurgents reached their goal, `U` settlement or mixed, `S` ongoing |
| `state_support` | İsyancıya devlet desteği: `yes`, `no` (bilinen destek yok), `disputed` (iddialı ya da sınırlı) | State support for the insurgents: `yes`, `no` (none known), `disputed` (alleged or limited) |
| `part_of_larger_war` | 1: büyük bir savaşın parçası, oran hesaplarına girmez | 1: part of a larger war, left out of the percentages |

Kodlama editoryal değerlendirmedir. Hata görürseniz bildirin. / The coding is an editorial judgement. Please report errors.
