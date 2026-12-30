"""Güç Geçişi Atlası verisini derler.

Girdi (betik indirir, depoda tutulmaz): datahub'ın GitHub'daki sabit sürümlü kopyaları
        Maddison Project Database 2023 (CC BY 4.0), UN World Population Prospects 2024 (CC BY 3.0 IGO),
        World Bank WDI, GSYH cari dolar (CC BY 4.0).
        Yeni sürümde DOSYA tablosundaki işleme kimliği (commit) ve md5 güncellenir.
        gecisler.csv: seçilmiş güç geçişleri ve kısa notlar (yılları betik hesaplar).
        ulkeler_ek.csv: öteki atlasların ülke listelerinde bulunmayan ülkeler.
Çıktı : public/guc/data/guc.json ve public/guc/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/guc/derle.py
"""
import csv
import hashlib
import io
import json
import math
import sys
import urllib.request
from collections import defaultdict
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
HEDEF = KOK / "public" / "guc"
TABAN = "https://raw.githubusercontent.com/datasets/"
DOSYA = {
    "maddison": ("gdp-per-capita-long-run/92263f79a249059bedf9d1e35014aa16f656fe8e/data/maddison-gdp-per-capita.csv", "8b69eeb0d5a02da099ec3164bd5c4d60"),
    "dunya": ("gdp-per-capita-long-run/92263f79a249059bedf9d1e35014aa16f656fe8e/data/maddison-regions.csv", "fee77150f491a1182e92e6bb999d03c5"),
    "nufus": ("world-population-prospects/fa90dc98bf2a8f253d2a3249b4c9e349d09d4b0e/data/population-indicators.csv", "68a5c519d37a759f945fbe7e4e405ac6"),
    "cari": ("gdp/079bcf960f830accb133890ee90b33f6e9dba49f/data/gdp.csv", "0e582d0c351672de31992e83dcc06b1e"),
}
# Üretim yılları, cari dolar yılları, nüfus yılları (2024'ten itibaren BM orta senaryosu)
UY, CY, NY = range(1950, 2023), range(1960, 2026), range(1950, 2101)
ESKI = [1870, 1900, 1920, 1940]          # Maddison'un dünya toplamı verdiği, 1950 öncesi yıllar
GUCLER = ["USA", "CHN", "IND", "SUN", "JPN", "TUR", "DEU", "GBR"]
DAGILAN = {   # dağılan devlet -> ardılları; aynı yıl ikisi birden toplanmaz
    "SUN": "RUS UKR BLR KAZ UZB TKM KGZ TJK ARM AZE GEO EST LVA LTU MDA".split(),
    "CSK": "CZE SVK".split(),
    "YUG": "SRB HRV SVN BIH MKD MNE XKX".split(),
}
ARDIL = {a for l in DAGILAN.values() for a in l}


def indir(ad):
    yol, md5 = DOSYA[ad]
    with urllib.request.urlopen(TABAN + yol, timeout=60) as y:
        ham = y.read()
    if hashlib.md5(ham).hexdigest() != md5:
        sys.exit(f"{ad}: beklenen sürüm değil")
    return list(csv.DictReader(io.StringIO(ham.decode("utf-8-sig"))))


def oku(yol):
    with open(yol, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f, delimiter="|"))


def yaz(ad, baslik, satirlar):
    with open(HEDEF / "indir" / ad, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(baslik)
        w.writerows(satirlar)


def r2(cift):
    """log(üretim) farklarının log(nüfus) ile açıklanan payı"""
    x, y = [math.log(a) for a, _ in cift], [math.log(b) for _, b in cift]
    mx, my = sum(x) / len(x), sum(y) / len(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    return sxy ** 2 / sum((a - mx) ** 2 for a in x) / sum((b - my) ** 2 for b in y)


def main():
    ulkeler = {}
    for yol in (KOK / "araclar/gayrinizami/ulkeler.csv", KOK / "araclar/hibrit/ulkeler_ek.csv",
                KOK / "araclar/darbe/ulkeler_ek.csv", BURASI / "ulkeler_ek.csv"):
        for r in oku(yol):
            ulkeler.setdefault(r["iso3"], r)

    gsyh, mnuf = defaultdict(dict), defaultdict(dict)
    for r in indir("maddison"):
        if r["gdp_per_capita"] and r["population"]:
            k, y = r["country_code"], int(r["year"])
            mnuf[k][y] = float(r["population"])
            gsyh[k][y] = mnuf[k][y] * float(r["gdp_per_capita"])
    dunya = {int(r["year"]): float(r["gdp_per_capita"]) * float(r["population"]) for r in indir("dunya")
             if r["region"].lower().startswith("world") and r["population"] and r["gdp_per_capita"]}
    nufus, gost, dnuf = defaultdict(dict), {}, {}
    for r in indir("nufus"):
        y = int(r["year"])
        if r["location"] == "World":
            dnuf[y] = int(r["population"])
        elif r["iso3"]:
            nufus[r["iso3"]][y] = int(r["population"])
            gost[r["iso3"], y] = (float(r["median_age"]), float(r["fertility_rate"]))
    cari = defaultdict(dict)
    for r in indir("cari"):
        cari[r["Country Code"]][int(r["Year"])] = float(r["Value"])

    bilinmeyen = [k for k in gsyh if k not in ulkeler and k not in DAGILAN]
    if bilinmeyen:
        sys.exit(f"adı olmayan ülkeler: {bilinmeyen}")
    for y in CY:
        if y not in cari["WLD"]:
            sys.exit(f"Dünya Bankası dünya toplamı yok: {y}")

    # Dünya üretimi: 1991'e kadar dağılan devletler, sonrasında ardılları toplanır
    def sayilan(y):
        return [k for k in gsyh if y in gsyh[k] and k not in (ARDIL if y <= 1991 else DAGILAN)]
    toplam = {y: sum(gsyh[k][y] for k in sayilan(y)) for y in UY}
    for y in set(UY) & set(dunya):       # kaynağın kendi dünya toplamıyla sağlama
        if abs(toplam[y] / dunya[y] - 1) > .01:
            sys.exit(f"{y}: ülke toplamı dünya toplamından sapıyor")
    toplam.update({y: dunya[y] for y in ESKI})
    pay = lambda k, y: round(100 * gsyh[k][y] / toplam[y], 3) if y in gsyh.get(k, {}) else None

    def dizi(kaynak, yillar, carpan=1, basamak=None):
        l = [round(kaynak[y] * carpan, basamak) if y in kaynak else None for y in yillar]
        return l if any(v is not None for v in l) else None

    kayit = {}
    for iso, u in ulkeler.items():
        if iso not in nufus:
            continue
        k = {"iso": iso, "tr": u["tr"], "en": u["en"], "b": u["bolge"], "n": dizi(nufus[iso], NY, 1e-3),
             "y": [gost[iso, y][0] for y in (1950, 2025, 2050, 2100)], "d": [round(gost[iso, y][1], 2) for y in (1950, 2025, 2050, 2100)]}
        if u.get("enlem"):
            k["k"] = [float(u["boylam"]), float(u["enlem"])]
        for ad, d in (("g", dizi(gsyh.get(iso, {}), UY, 1e-9, 2)), ("c", dizi(cari.get(iso, {}), CY, 1e-9, 2)),
                      ("kb", dizi({y: v / mnuf[iso][y] for y, v in gsyh.get(iso, {}).items()}, UY))):
            if d:
                k[ad] = d
        kayit[u["no"]] = k

    guc = {}
    for k in GUCLER:
        s = [[y, pay(k, y)] for y in [*ESKI, *UY] if pay(k, y) is not None and not (k == "SUN" and y > 1991)]
        guc[k] = s
    guc["RUS"] = [[y, pay("RUS", y)] for y in UY if y > 1991]

    # Nüfus üretim farkını ne kadar açıklıyor? Aynı ülke kümesi, bütün yıllar
    kume = [k for k in gsyh if k not in DAGILAN and all(y in gsyh[k] for y in UY)]
    buyuk = [k for k in kume if mnuf[k][1950] > 1e7]
    acik = {"n": [len(kume), len(buyuk)], "hepsi": [round(100 * r2([(mnuf[k][y], gsyh[k][y]) for k in kume]), 1) for y in UY],
            "buyuk": [round(100 * r2([(mnuf[k][y], gsyh[k][y]) for k in buyuk]), 1) for y in UY]}

    # Geçişler: "ilk" ilk öne geçiş yılı, "kalici" o günden sonra hep önde olduğu yıl (SSCB için 1991'e kadar)
    gecis = []
    for r in oku(BURASI / "gecisler.csv"):
        a, b = r["gecen"], r["gecilen"]
        son = 1991 if "SUN" in (a, b) else 2022
        yl = [y for y in sorted(set(gsyh[a]) & set(gsyh[b])) if int(r["bas"]) <= y <= son]
        onde = [gsyh[a][y] > gsyh[b][y] for y in yl]
        if onde[0] or not onde[-1]:
            sys.exit(f"{a}-{b}: beklenen yönde geçiş yok")
        ilk = yl[onde.index(True)]
        kalici = yl[len(onde) - onde[::-1].index(False)]
        gecis.append({"a": a, "b": b, "ilk": ilk, "kal": kalici, "s": int(r["savas"]), "nt": r["not_tr"], "ne": r["not_en"]})
    gecis.sort(key=lambda g: g["ilk"])

    # Organski'nin ilk on listesiyle karşılaştırma için: 1960'ta en büyük on ekonomi
    on1960 = sorted(sayilan(1960), key=lambda k: -gsyh[k][1960])[:10]
    sira = lambda k, y: sorted(sayilan(y), key=lambda x: -gsyh[x][y]).index(k) + 1
    for ad in ("data", "indir"):
        (HEDEF / ad).mkdir(parents=True, exist_ok=True)
    veri = {"uy": [1950, 2022], "cy": [1960, 2025], "ny": [1950, 2100], "topU": [round(toplam[y] / 1e9, 1) for y in UY],
            "topC": [round(cari["WLD"][y] / 1e9, 1) for y in CY], "topN": [round(dnuf[y] / 1e3) for y in NY],
            "guc": guc, "acik": acik, "gecis": gecis, "on1960": on1960,
            "trSira": {y: sira("TUR", y) for y in (1950, 1980, 2000, 2022)}, "ulke": kayit}
    with open(HEDEF / "data" / "guc.json", "w", encoding="utf-8") as f:
        json.dump(veri, f, ensure_ascii=False, separators=(",", ":"))

    ad = {k: (u["tr"], u["en"]) for k, u in ulkeler.items()}
    ad.update(SUN=("Sovyetler Birliği", "Soviet Union"), CSK=("Çekoslovakya", "Czechoslovakia"), YUG=("Yugoslavya", "Yugoslavia"))
    satir = []
    for k in sorted(set(gsyh) | {i for i in cari if i in ulkeler}):
        for y in [*ESKI, *range(1950, 2026)]:
            g, c = gsyh.get(k, {}).get(y), cari.get(k, {}).get(y) if y in CY else None
            if (g is None and c is None) or (g is None and y < 1950):
                continue
            satir.append([k, *ad[k], y, round(g / 1e6, 1) if g else "", pay(k, y) if g else "", round(g / mnuf[k][y]) if g else "",
                          round(c / 1e6, 1) if c else "", round(100 * c / cari["WLD"][y], 3) if c else ""])
    yaz("guc_uretim.csv", ["iso3", "name_tr", "name_en", "year", "gdp_ppp2011_musd", "gdp_ppp_world_share_pct", "gdp_per_capita_ppp2011",
                           "gdp_current_musd", "gdp_current_world_share_pct"], satir)
    yaz("guc_nufus.csv", ["iso3", "name_tr", "name_en", "year", "population", "world_share_pct", "median_age", "fertility_rate", "status"],
        [[k["iso"], k["tr"], k["en"], y, nufus[k["iso"]][y], round(100 * nufus[k["iso"]][y] / dnuf[y], 4), *(round(v, 2) for v in gost[k["iso"], y]),
          "estimate" if y < 2024 else "projection"] for k in sorted(kayit.values(), key=lambda k: k["iso"]) for y in NY])
    yaz("guc_gecis.csv", ["overtaking", "overtaken", "first_year", "lasting_from", "war_within_10_years", "note_tr", "note_en"],
        [[g["a"], g["b"], g["ilk"], g["kal"], g["s"], g["nt"], g["ne"]] for g in gecis])
    print(f"{len(kayit)} ülke, {sum('g' in k for k in kayit.values())} üretim verili; açıklama kümesi {acik['n']}; 1960: {on1960}; TR sıra {veri['trSira']}")
    for g in gecis:
        print(g["a"], g["b"], g["ilk"], g["kal"], g["s"])


if __name__ == "__main__":
    main()
