"""Mülteci Akışları Atlası verisini derler.

Kaynak: BM Mülteci Örgütü (UNHCR) Refugee Population Statistics Database, https://api.unhcr.org/population/v1/
        (CC BY 4.0, https://www.unhcr.org/terms-use-datasets). Köken ve sığınma ülkesine göre yıllık sayılar.
        Üçüncü taraf verileri (UNRWA, IDMC) ayrı izne bağlı olduğundan alınmaz.
        ulkeler_ek.csv: öteki atlasların ülke listelerinde bulunmayan ülkeler, bilinmeyen köken ve vatansızlar.
Çıktı : public/multeci/data/multeci.json ve public/multeci/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/multeci/derle.py [--yenile]
        İndirilen yanıtlar .onbellek/ içinde kalır; --yenile hepsini yeniden indirir.
Son yıl yıl ortası verisidir; tam yıl yayımlanınca SON ve YARIM güncellenir.
"""
import csv
import json
import sys
import time
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
ONBELLEK = BURASI / ".onbellek"
HEDEF = KOK / "public" / "multeci"
API = "https://api.unhcr.org/population/v1/population/"
BAS, SON, YARIM = 1951, 2026, True
# Sayfaya giden akışlar: en yüksek yılında bu sayıya ulaşanlar. Ülke toplamları ve CSV'ler bütün kayıtları kapsar
ESIK = 100
ALAN = ("refugees", "oip", "asylum_seekers")   # mülteci, uluslararası koruma ihtiyacı olan, sığınmacı


def cek(ad, **soru):
    yol = ONBELLEK / f"{ad}.json"
    if yol.exists() and "--yenile" not in sys.argv:
        return json.loads(yol.read_text())
    kayit, sayfa = [], 1
    while True:
        url = API + "?" + "&".join(f"{k}={v}" for k, v in {**soru, "limit": 10000, "page": sayfa}.items())
        for deneme in range(4):
            try:
                with urllib.request.urlopen(url, timeout=120) as y:
                    j = json.load(y)
                break
            except OSError:
                if deneme == 3:
                    raise
                time.sleep(3 * 2 ** deneme)
        kayit += j["items"]
        if sayfa >= int(j["maxPages"] or 1):
            break
        sayfa += 1
    ONBELLEK.mkdir(exist_ok=True)
    yol.write_text(json.dumps(kayit))
    return kayit


def n(x):
    return 0 if x in ("-", "", None) else int(x)


def yaz(ad, baslik, satirlar):
    with open(HEDEF / "indir" / ad, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(baslik)
        w.writerows(satirlar)


def main():
    ulkeler = {}
    for yol in ("araclar/gayrinizami/ulkeler.csv", "araclar/hibrit/ulkeler_ek.csv", "araclar/darbe/ulkeler_ek.csv", "araclar/multeci/ulkeler_ek.csv"):
        with open(KOK / yol, encoding="utf-8-sig") as f:
            for r in csv.DictReader(f, delimiter="|"):
                ulkeler.setdefault(r["iso3"], r)

    dilim = [(a, min(a + 4, SON)) for a in range(BAS, SON + 1, 5)]
    with ThreadPoolExecutor(4) as h:
        parca = list(h.map(lambda d: cek(f"cift_{d[0]}_{d[1]}", yearFrom=d[0], yearTo=d[1], coo_all="true", coa_all="true"), dilim))
    ham = [r for p in parca for r in p]
    dunya = {r["year"]: r for r in cek("dunya", yearFrom=BAS, yearTo=SON)}

    eksik = sorted({r[k] for r in ham for k in ("coo_iso", "coa_iso")} - set(ulkeler))
    if eksik:
        sys.exit(f"eşleşmeyen ülke kodları: {eksik}")
    if len({(r["year"], r["coo_iso"], r["coa_iso"]) for r in ham}) != len(ham):
        sys.exit("aynı yıl, köken ve sığınma ülkesi yineleniyor")

    Y = SON - BAS + 1
    top = [[0] * Y for _ in ALAN]
    gelen, giden = (defaultdict(lambda: [[0] * Y for _ in ALAN]) for _ in range(2))
    idp, donen = defaultdict(lambda: [0] * Y), defaultdict(lambda: [0] * Y)
    cift = defaultdict(dict)
    satir = []
    for r in sorted(ham, key=lambda r: (r["year"], r["coo_iso"], r["coa_iso"])):
        o, a, i = r["coo_iso"], r["coa_iso"], r["year"] - BAS
        v = [n(r[x]) for x in ALAN]
        idp[a][i] += n(r["idps"])
        donen[o][i] += n(r["returned_refugees"])
        if any(v):
            for t, x in enumerate(v):
                top[t][i] += x
                gelen[a][t][i] += x
                giden[o][t][i] += x
            cift[o, a][i] = v
            satir.append([r["year"], o, a, *v])
    for i in range(Y):
        d = dunya[BAS + i]
        if [top[t][i] for t in range(3)] != [n(d[x]) for x in ALAN]:
            sys.exit(f"{BAS + i}: ülke çiftlerinin toplamı kaynağın dünya toplamını tutmuyor")

    kirp = lambda d: next(([k, d[k:]] for k in range(Y) if d[k]), 0)   # [ilk dolu yılın sırası, değerler]
    kullanilan = sorted(set(gelen) | set(giden) | {k for k in idp if any(idp[k])})
    adlar = {}
    for iso in kullanilan:
        u = ulkeler[iso]
        x = adlar[u["no"]] = {"tr": u["tr"], "en": u["en"], "b": u["bolge"]}
        if u.get("enlem"):
            x["k"] = [float(u["boylam"]), float(u["enlem"])]
        for ad, d in (("g", gelen), ("c", giden)):
            if iso in d:
                x[ad] = [kirp(s) for s in d[iso]]
        for ad, d in (("i", idp), ("d", donen)):
            if any(d[iso]):
                x[ad] = kirp(d[iso])
    akis = []
    for (o, a), yil in cift.items():
        if max(map(sum, yil.values())) >= ESIK:
            akis.append([ulkeler[o]["no"], ulkeler[a]["no"], *(kirp([yil.get(i, (0, 0, 0))[t] for i in range(Y)]) for t in range(3))])
    diger = {u["no"]: [u["tr"], u["en"]] for i, u in ulkeler.items() if u["no"] not in adlar}

    for ad in ("data", "indir"):
        (HEDEF / ad).mkdir(parents=True, exist_ok=True)
    with open(HEDEF / "data" / "multeci.json", "w", encoding="utf-8") as f:
        json.dump({"y0": BAS, "y1": SON, "yarim": YARIM, "alindi": date.today().isoformat(), "esik": ESIK, "top": top, "ulke": adlar, "diger": diger, "akis": akis},
                  f, ensure_ascii=False, separators=(",", ":"))
    yaz("multeci_akis.csv", ["year", "origin_iso3", "asylum_iso3", *ALAN], satir)
    bos = [[0] * Y for _ in ALAN]
    yaz("multeci_ulke.csv", ["year", "iso3", "name_tr", "name_en", "region", *(f"hosted_{x}" for x in ALAN), *(f"origin_{x}" for x in ALAN), "returned_refugees", "idps_unhcr"],
        [[BAS + i, k, ulkeler[k]["tr"], ulkeler[k]["en"], ulkeler[k]["bolge"], *s] for i in range(Y) for k in kullanilan
         if any(s := [*(x[i] for x in gelen.get(k, bos)), *(x[i] for x in giden.get(k, bos)), donen[k][i], idp[k][i]])])
    print(f"{len(satir)} kayıt, {len(adlar)} ülke, {len(akis)} akış; {SON}:", {x: top[t][-1] for t, x in enumerate(ALAN)})


if __name__ == "__main__":
    main()
