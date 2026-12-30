"""Darbeler Atlası verisini derler.

Girdi : coup_data_2.2.2.csv, Cline Center Coup d'État Project Dataset v2.2.2 (CC BY),
        https://doi.org/10.13012/B2IDB-9651987_V10. Dosya değiştirilmeden durur; veri bankası betikle
        indirmeye izin vermediği için yeni sürüm tarayıcıdan indirilip buraya konur, DOSYA ve MD5 güncellenir.
        ulkeler.csv: kaynaktaki ülke adı -> ISO kodu; artık var olmayan devletlerde dönemin adı.
        ulkeler_ek.csv: öteki atlasların ülke listelerinde bulunmayan ülkeler.
        notlar.csv: Kızılelma'nın kısa notları; "tarih" sütunu kaynaktaki yanlış günü düzeltir.
Çıktı : public/darbe/data/darbe.json ve public/darbe/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/darbe/derle.py
"""
import csv
import hashlib
import json
import sys
from collections import Counter
from datetime import date
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
HEDEF = KOK / "public" / "darbe"
DOSYA, MD5 = "coup_data_2.2.2.csv", "e98d9deed94bb8b89cdddb4d267d6beb"

SONUC = {"coup": "G", "attempted coup": "A", "conspiracy": "K"}
TUR = ["military", "dissident", "rebel", "palace", "foreign", "auto", "popular", "resign", "counter", "other"]
AKIBET = ["killed", "injured", "jailed", "harrest", "tried", "fled", "exile"]


def oku(yol, ayrac="|"):
    with open(yol, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f, delimiter=ayrac))


def yaz(ad, baslik, satirlar):
    with open(HEDEF / "indir" / ad, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(baslik)
        w.writerows(satirlar)


def main():
    if hashlib.md5((BURASI / DOSYA).read_bytes()).hexdigest() != MD5:
        sys.exit(f"{DOSYA} beklenen sürüm değil")
    ham = oku(BURASI / DOSYA, ",")
    esle = {r["kaynak"]: r for r in oku(BURASI / "ulkeler.csv")}
    ulkeler = {}
    for yol in (KOK / "araclar/gayrinizami/ulkeler.csv", KOK / "araclar/hibrit/ulkeler_ek.csv", BURASI / "ulkeler_ek.csv"):
        for r in oku(yol):
            ulkeler.setdefault(r["iso3"], r)
    notlar = {r["coup_id"]: r for r in oku(BURASI / "notlar.csv")}
    hatalar, kayitlar, satirlar, kullanilan = [], [], [], set()

    bilinmeyen = set(notlar) - {r["coup_id"] for r in ham}
    if bilinmeyen:
        hatalar.append(f"notlar.csv: kaynakta olmayan kayıtlar {sorted(bilinmeyen)}")
    if len({r["coup_id"] for r in ham}) != len(ham):
        hatalar.append("coup_id yineleniyor")

    for r in ham:
        kim, m = r["coup_id"], esle.get(r["country"])
        if not m or m["iso3"] not in ulkeler:
            hatalar.append(f"{kim}: eşleşmeyen ülke {r['country']}")
            continue
        o = SONUC[r["event_type"]]
        if (r["realized"], r["attempt"], r["conspiracy"]) != tuple("1" if o == x else "0" for x in "GAK"):
            hatalar.append(f"{kim}: sonuç sütunları çelişkili")
        t = [i for i, x in enumerate(TUR) if r[x] == "1"]
        if not t:
            hatalar.append(f"{kim}: tür yok")
        gun = date(int(r["year"]), int(r["month"]), int(r["day"]))
        n = notlar.get(kim, {})
        duz = date.fromisoformat(n["tarih"]) if n.get("tarih") else gun
        u = ulkeler[m["iso3"]]
        kullanilan.add(m["iso3"])
        k = {"id": kim, "u": u["no"], "g": duz.isoformat(), "o": o, "t": t,
             "f": [i for i, x in enumerate(AKIBET) if r[x] == "1"]}
        if duz != gun:
            k["kg"] = gun.isoformat()
        if m["donem_tr"]:
            k["dt"], k["de"] = m["donem_tr"], m["donem_en"]
        if n:
            k["nt"], k["ne"] = n["not_tr"], n["not_en"]
            if n["donum"]:
                k["z"] = 1
        kayitlar.append(k)
        satirlar.append([kim, r["country"], m["iso3"], m["donem_tr"] or u["tr"], m["donem_en"] or u["en"], u["bolge"],
                         gun.isoformat(), duz.isoformat() if duz != gun else "", r["event_type"],
                         *(r[x] for x in TUR), r["noharm"], *(r[x] for x in AKIBET), k.get("nt", ""), k.get("ne", "")])
    if hatalar:
        sys.exit("\n".join(hatalar))

    sirala = sorted(range(len(kayitlar)), key=lambda i: (kayitlar[i]["g"], kayitlar[i]["id"]))
    kayitlar, satirlar = [kayitlar[i] for i in sirala], [satirlar[i] for i in sirala]
    for ad in ("data", "indir"):
        (HEDEF / ad).mkdir(parents=True, exist_ok=True)

    adlar = {}
    for iso in sorted(kullanilan):
        u = ulkeler[iso]
        adlar[u["no"]] = {"tr": u["tr"], "en": u["en"], "b": u["bolge"]}
        if u.get("enlem"):
            adlar[u["no"]]["k"] = [float(u["boylam"]), float(u["enlem"])]
    # Olay görülmeyen ülkelerin adları haritadaki ipucu için gerekir
    diger = {u["no"]: [u["tr"], u["en"]] for i, u in ulkeler.items() if i not in kullanilan and not u.get("enlem")}
    with open(HEDEF / "data" / "darbe.json", "w", encoding="utf-8") as f:
        json.dump({"y0": 1945, "y1": 2026, "ulke": adlar, "diger": diger, "olay": kayitlar}, f, ensure_ascii=False, separators=(",", ":"))

    yaz("darbeler.csv", ["coup_id", "source_country", "iso3", "name_tr", "name_en", "region", "date", "date_corrected", "event_type",
                         *TUR, "noharm", *AKIBET, "note_tr", "note_en"], satirlar)
    yil = Counter((int(k["g"][:4]), k["o"]) for k in kayitlar)
    yaz("darbe_yil.csv", ["year", "realized", "attempted", "conspiracy"], [[y, *(yil[y, o] for o in "GAK")] for y in range(1945, 2027)])
    ulke = Counter((k["u"], k["o"]) for k in kayitlar)
    ilkson = {}
    for k in kayitlar:
        a, b = ilkson.get(k["u"], (k["g"], k["g"]))
        ilkson[k["u"]] = (min(a, k["g"]), max(b, k["g"]))
    iso = {ulkeler[i]["no"]: i for i in kullanilan}
    yaz("darbe_ulke.csv", ["iso3", "name_tr", "name_en", "region", "realized", "attempted", "conspiracy", "first_date", "last_date"],
        sorted(([iso[n], a["tr"], a["en"], a["b"], *(ulke[n, o] for o in "GAK"), *ilkson[n]] for n, a in adlar.items()),
               key=lambda s: (-sum(s[4:7]), s[0])))
    print(f"{len(kayitlar)} kayıt, {len(adlar)} ülke, {sum('nt' in k for k in kayitlar)} not:",
          dict(Counter(k["o"] for k in kayitlar)))


if __name__ == "__main__":
    main()
