"""Liderler Atlası verisini derler.

Girdi : kaynak.csv, Archigos 4.1 ve LEAD'in CRAN'daki peacesciencer paketinde (GPL-2) dağıtılan sütunları; cikar.py üretir.
        ulkeler.csv: Gleditsch-Ward kodu -> bugünkü ülke; artık var olmayan devletlerde dönemin adı.
        adlar.csv: bazı liderlerin okunaklı adı ve Kızılelma notları. Ad, aynı kişinin bütün kayıtlarına uygulanır.
        duzeltme.csv: kaynaktaki açık hatalar; özgün değer indirilebilir dosyada durur.
Çıktı : public/lider/data/lider.json ve public/lider/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/lider/derle.py
"""
import csv
import json
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
HEDEF = KOK / "public" / "lider"
BAS, SON = 1875, 2015

GIRIS = {"Regular": "R", "Irregular": "I", "Foreign Imposition": "F", "Unknown": "U"}
CIKIS = {"Regular": "R", "Irregular": "I", "Foreign": "F", "Natural Death": "D", "Retired Due to Ill Health": "D", "Suicide": "D",
         "Still in Office": "S", "Unknown": "U"}
# Ayrıntı, ortak.js içindeki NEDEN listesiyle aynı sıradadır
NEDEN = ["Removed by Military", "Removed by Rebels", "Removed by Other Government Actors", "Popular Protest",
         "Removed in Military Power Struggle Short of Coup", "Assassination by Unsupported Individual", "Removed through Threat of Foreign Force"]


def oku(yol, ayrac="|"):
    with open(yol, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f, delimiter=ayrac))


def yaz(ad, baslik, satirlar):
    with open(HEDEF / "indir" / ad, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(baslik)
        w.writerows(satirlar)


def neden(r):
    if r["exit"] == "Natural Death":
        return 10
    if r["exit"] == "Retired Due to Ill Health":
        return 11
    if r["exit"] == "Suicide":
        return 12
    return next((i for i, n in enumerate(NEDEN) if r["exitcode"].startswith(n)), None)


def main():
    ham, hatalar = oku(BURASI / "kaynak.csv", ","), []
    kimlik = {r["obsid"]: r for r in ham}
    if len(kimlik) != len(ham):
        hatalar.append("obsid yineleniyor")
    ulkeler = {}
    for yol in ("gayrinizami/ulkeler.csv", "hibrit/ulkeler_ek.csv", "darbe/ulkeler_ek.csv", "guc/ulkeler_ek.csv", "multeci/ulkeler_ek.csv"):
        for r in oku(KOK / "araclar" / yol):
            ulkeler.setdefault(r["iso3"], r)
    esle, donem = {}, defaultdict(list)
    for r in oku(BURASI / "ulkeler.csv"):
        esle[r["gw"]] = r["iso3"]
        if r["donem_tr"]:
            donem[r["gw"]].append(r)

    ozgun = {}
    for d in oku(BURASI / "duzeltme.csv"):
        r = kimlik.get(d["obsid"])
        if not r or r[d["alan"]] != d["eski"]:
            hatalar.append(f"duzeltme.csv: {d['obsid']} kaynakla uyuşmuyor")
            continue
        ozgun[d["obsid"]] = d["eski"]
        r[d["alan"]] = d["yeni"]
    # Kaynak iki ayrı kişiye aynı kimliği vermiş (Kanada'dan King, Dominik'ten Báez): kişi = kimlik + ülke
    kisi = lambda r: r["leadid"] if r["gwcode"] in ("340", "345") else r["leadid"] + "/" + r["gwcode"]
    ad, notlar = {}, {}
    for a in oku(BURASI / "adlar.csv"):
        if a["obsid"] not in kimlik:
            hatalar.append(f"adlar.csv: {a['obsid']} yok")
            continue
        ad[kisi(kimlik[a["obsid"]])] = (a["tr"], a["en"])
        if a["not_tr"]:
            notlar[a["obsid"]] = (a["not_tr"], a["not_en"])

    kisiler, kayitlar, satirlar, kullanilan, disarida = {}, [], [], set(), []
    for r in sorted(ham, key=lambda r: (r["startdate"], r["obsid"])):
        if r["enddate"] < f"{BAS}-01-01":
            disarida.append(r["obsid"])
            continue
        iso = esle.get(r["gwcode"])
        if iso not in ulkeler:
            hatalar.append(f"{r['obsid']}: eşleşmeyen ülke {r['gwcode']}")
            continue
        a, b = date.fromisoformat(r["startdate"]), date.fromisoformat(r["enddate"])
        if b < a:
            hatalar.append(f"{r['obsid']}: bitiş başlangıçtan önce")
        u, kim = ulkeler[iso], kisi(r)
        kullanilan.add(iso)
        orta = (a + (b - a) / 2).isoformat()   # dönem adı, görev süresinin ortasına göre seçilir
        d = next((x for x in donem[r["gwcode"]] if (x["bas"] or "0") <= orta < (x["bit"] or "9")), None)
        tr, en = ad.get(kim, (r["leader"], r["leader"]))
        k = {"u": u["no"], "w": int(r["gwcode"]), "p": kisiler.setdefault(kim, len(kisiler)), "t": tr,
             "a": r["startdate"], "b": r["enddate"], "g": GIRIS[r["entry"]], "c": CIKIS[r["exit"]]}
        if en != tr:
            k["e"] = en
        if neden(r) is not None:
            k["n"] = neden(r)
        if r["yrborn"]:
            k["d"] = int(r["yrborn"])
        if r["gender"] == "F":
            k["f"] = 1
        if r["milservice"] or r["combat"] or r["rebel"]:   # askerlik, çatışma, silahlı hareket; "-" bilinmiyor
            k["m"] = "".join(r[s] or "-" for s in ("milservice", "combat", "rebel"))
        if d:
            k["dt"], k["de"] = d["donem_tr"], d["donem_en"]
        if r["obsid"] in notlar:
            k["nt"], k["ne"] = notlar[r["obsid"]]
        kayitlar.append(k)
        satirlar.append([r["obsid"], r["gwcode"], iso, u["tr"], u["en"], u["bolge"], d["donem_tr"] if d else "", d["donem_en"] if d else "",
                         r["leader"], tr, en, r["yrborn"], ozgun.get(r["obsid"], r["gender"]), r["gender"], r["startdate"], r["enddate"], (b - a).days,
                         r["entry"], r["exit"], r["exitcode"], r["milservice"], r["combat"], r["rebel"], k.get("nt", ""), k.get("ne", "")])
    if hatalar:
        sys.exit("\n".join(hatalar))

    adlar = {}
    for iso in sorted(kullanilan):
        u = ulkeler[iso]
        adlar[u["no"]] = {"tr": u["tr"], "en": u["en"], "b": u["bolge"]}
        if u.get("enlem"):
            adlar[u["no"]]["k"] = [float(u["boylam"]), float(u["enlem"])]
    diger = {u["no"]: [u["tr"], u["en"]] for i, u in ulkeler.items() if i not in kullanilan and not u.get("enlem")}
    with open(HEDEF / "data" / "lider.json", "w", encoding="utf-8") as f:
        json.dump({"y0": BAS, "y1": SON, "ulke": adlar, "diger": diger, "kayit": kayitlar}, f, ensure_ascii=False, separators=(",", ":"))

    yaz("liderler.csv", ["obsid", "gwcode", "iso3", "country_tr", "country_en", "region", "period_name_tr", "period_name_en", "source_leader", "name_tr", "name_en",
                         "yrborn", "source_gender", "gender", "startdate", "enddate", "days", "entry", "exit", "exitcode",
                         "milservice", "combat", "rebel", "note_tr", "note_en"], satirlar)
    iso = {ulkeler[i]["no"]: i for i in kullanilan}
    g, n = Counter((k["u"], k["g"]) for k in kayitlar), Counter((k["u"], k["c"]) for k in kayitlar)
    kisi_say = defaultdict(set)
    for k in kayitlar:
        kisi_say[k["u"]].add(k["p"])
    yaz("lider_ulke.csv", ["iso3", "name_tr", "name_en", "region", "terms", "leaders", *(f"entry_{x}" for x in ("regular", "irregular", "foreign", "unknown")),
                           *(f"exit_{x}" for x in ("regular", "irregular", "foreign", "death_or_health", "in_office_2015", "unknown"))],
        [[iso[u], a["tr"], a["en"], a["b"], sum(g[u, x] for x in "RIFU"), len(kisi_say[u]), *(g[u, x] for x in "RIFU"), *(n[u, x] for x in "RIFDSU")]
         for u, a in sorted(adlar.items(), key=lambda t: iso[t[0]])])
    print(f"{len(kayitlar)} kayıt, {len(kisiler)} kişi, {len(adlar)} ülke; 1875 öncesinde bittiği için dışarıda: {disarida}")
    print("geliş", dict(Counter(k["g"] for k in kayitlar)), "gidiş", dict(Counter(k["c"] for k in kayitlar)))


if __name__ == "__main__":
    main()
