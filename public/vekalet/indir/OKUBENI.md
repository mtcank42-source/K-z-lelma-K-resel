# Vekalet Savaşları Veri Seti — v0.5 (1946–2017)

## Kaynaklar
- UCDP External Support Dataset (ESD) TY v18.1 — Meier ve ark. (2022)
- UCDP Dyadic Dataset v26.1
- UCDP Conflict Termination Dataset v4-2024 (çatışma ve dyad düzeyi) — Kreutz (2010)
- Ethnic One-Sided Violence (EOSV) — Fjelde ve ark. (2019), 1989–2013
- Strategic Rivalries 1494–2020 — Thompson, Sakuwa ve Suhas (2021), `peacesciencer` paketi üzerinden
- EPR Core, ACD2EPR, EPR-TEK 2021 — Vogt ve ark. (2015); Wucherpfennig ve ark. (2012)
- GeoEPR 2021 (etnik yerleşim poligonları); Natural Earth 1:110m ülke sınırları
- COW–GW eşleme tablosu (Gleditsch-Ward ve COW devlet listelerinden türetildi)

## Vekalet tanımı
Bir dyad-yıl **vekalet** sayılır, eğer o yıl aktif bir iç çatışmada (civil=1, active=1)
isyancı tarafa **teyitli** ve **resmî** (alleged=0, elements=0) destek veren bir **devlet**,
çatışmanın yaşandığı ülke hükümetinin o yıl **stratejik rakibi** ise.

- `proxy_broad`: aynı tanım, iddia edilen (alleged) destek ve devlet unsurları (elements) dahil.
- `competitive_intervention`: isyancıyı destekleyen devlet ile hükümeti destekleyen devlet birbirinin rakibi.
- `proxy_heavy`: vekalet desteği asker (X/P), silah (W), toprak (L) ya da altyapı/ortak operasyon (Y) içeriyor.

## Dosyalar
| Dosya | Birim | Satır |
|---|---|---|
| dyad_yil_vekalet.csv | dyad-yıl | 2.164 |
| proxy_triadlari.csv | destekçi–isyancı–hükümet–yıl (sadece rakip destekçiler) | 1.007 |
| devlet_destek_triadlari.csv | isyancıya verilen tüm teyitli resmî devlet destekleri | 1.885 |
| dyad_epizotlari.csv | isyancı–hükümet epizodu | 606 |
| catisma_epizotlari.csv | çatışma epizotu (1975 sonrası başlayan) | 336 |

## dyad_yil_vekalet.csv değişkenleri
- `dyad_id, year, conflict_id, dyad_name, location, gwno_a` — UCDP kimlikleri
- `state_sup_rebel` / `state_sup_gov` — isyancıya / hükümete teyitli devlet desteği (0/1)
- `proxy_strict`, `proxy_broad`, `competitive_intervention`, `proxy_heavy` — yukarıda
- `n_rival_supporters` — isyancıyı destekleyen rakip devlet sayısı
- `incompatibility` (1 toprak, 2 hükümet, 3 ikisi), `intensity_level` (1 küçük, 2 savaş), `type_of_conflict`, `region` — Dyadic v26.1
- `osv_rebel`, `osv_gov` — isyancının / hükümetin o yıl öldürdüğü sivil sayısı (EOSV en iyi tahmin; 1989–2013, kayıt yoksa 0 = 25 altı)
- `osv_rebel_ethnic`, `osv_gov_ethnic` — etnik hedefleme göstergesi (EOSV Int=1)

## Etnik değişkenler (v0.2 — EPR Core, ACD2EPR, EPR-TEK 2021)
İsyancı–etnik grup bağı: ACD2EPR'de `claim` 1/2 (doğrudan/örtük iddia) ya da `recruitment` = 1.
Grup durumu EPR Core'dan, ilgili yılın 1 Ocak durumuna göre alındı.
- `acd2epr_kapsam` — dyad ACD2EPR'de var mı (%98)
- `ethnic_dyad` — isyancı en az bir etnik grupla bağlantılı
- `grp_excluded` — bağlı grup dışlanmış (POWERLESS, DISCRIMINATED, SELF-EXCLUSION)
- `grp_discriminated` — bağlı grup ayrımcılığa uğruyor
- `grp_size` — grubun nüfus payı; `grp_reg_aut` — bölgesel özerkliği var
- `grp_tek` — grubun sınır ötesi akrabası var (EPR-TEK)
- `kin_support` — isyancıyı, grubun akrabalarının yaşadığı bir devlet destekliyor
- `kin_power_support` — destekleyen devlette o akraba grup iktidarda (MONOPOLY, DOMINANT, SENIOR/JUNIOR PARTNER)

devlet_destek_triadlari.csv: isyancılara verilen tüm teyitli resmî devlet destekleri; her satırda
`sup_rival_of_loc` (destekçi rakip mi), `kin_in_supporter`, `kin_in_power`.

## dyad_epizotlari.csv (v0.3 — Termination Dyad v4-2024)
Birim: isyancı–hükümet epizodu (1975 sonrası başlayan, 606 epizot). 2017 sonrası biten epizotlar sansürlü.
- `outcome` 1 barış anlaşması, 2 ateşkes, 3 hükümet zaferi, 4 isyancı zaferi, 5 düşük aktivite, 6 aktör sona erdi
- `grup`: Dış destek yok / Rakip olmayan dış destek / Vekalet / Rekabetçi müdahale (epizotta en az bir yıl)
- `proxy`, `proxy_share`, `proxy_heavy`, `sup_reb`, `sup_gov`, `comp`, `kin`, `ethnic`, `excluded`, `toprak`, `soguk_savas`

## Coğrafi değişkenler (v0.4)
Uzaklıklar Natural Earth 1:110m sınırları üzerinden, enleme göre düzeltilmiş yaklaşık km cinsinden.
- devlet_destek_triadlari.csv: `sup_gw`, `loc_gw`, `sinir_km` (destekçi–hedef sınırlar arası), `komsu` (≤25 km = sınır komşusu), `merkez_km` (merkezler arası)
- dyad_yil_vekalet.csv: `rakip_var` (hükümetin o yılki rakip sayısı), `komsu_rakip_var` (komşu rakibi var mı),
  `yurt_rakip_sinirinda` (isyancının bağlı olduğu etnik grubun GeoEPR yurdu bir rakip devlete ≤100 km; "Statewide" yurtlar hariç)

Kullanılmayanlar:
EPR-ER (etnik mülteci akışları), EPR-ED (din/dil/fenotip bileşimi).

## 1946–1974 uzantısı (v0.5 — NSA v3.4)
Dosyalar: `dyad_yil_vekalet_1946_2017.csv` (birleşik, `kaynak` = NSA/ESD), `proxy_triadlari_nsa_1946_1974.csv`,
`dyad_epizotlari_1946_2017.csv`, `nsa_dyad_eslesme.csv` (NSA satırı → güncel UCDP dyad_id, benzerlik puanıyla).
- NSA dyad dönemleri yıllara açıldı; destek dönem boyunca sürüyor varsayıldı.
- Destek: `rebel.support` explicit/alleged ve `rtypesup` military/troops. `proxy_strict` yalnız explicit; askerî olmayan destek hariç.
- `rsupname`/`gsupname` serbest metni ülke kodlarına çevrildi; "Arab states", "OAU", "NATO" gibi grup adları atlandı.
- `nsa_kapsam` = 0 olan erken dyad-yıllar (eşleşmeyen isyancılar, ~%20) analizlerden çıkarıldı.
- Uyum (1975–2011, 1.601 dyad-yıl): vekalet kodlamasında %86 örtüşme, κ=0,68; dış destekte κ=0,50.
- Etnik (EPR) ve coğrafi değişkenler 1946–1974 satırlarında boş.

## Bilinen sınırlamalar
- ESD 2017'de bitiyor; sonrası için veri yok.
- catisma_epizotlari.csv çatışma düzeyinde sonuç kullanır; isyancı bazlı analiz için dyad_epizotlari.csv kullanılmalı.
- EOSV eski UCDP kimlikleri kullanıyor; isyancılar adla eşleştirildi, milis/kartel gibi devlet-dışı
  çatışma aktörleri eşleşmez. Hükümet OSV'si ülke toplamıdır, dyad'a özgü değildir.
- Coğrafi eşikler (25 km komşuluk, 100 km yurt yakınlığı) varsayımdır; 1:110m sınırlar küçük adaları ve mikro devletleri içermez.
- Rivalry listesi devletlerarası rekabetle sınırlı; rakip olmayan büyük güç müdahaleleri (ör. ABD–Nikaragua Kontralar) vekalet sayılmaz.
