"""Gayrinizami Harp Atlası verisini derler.

Girdi : olaylar.csv (çatışmalar) ve ulkeler.csv (ülke kodu, ad, bölge); ayraç "|".
Çıktı : public/gayrinizami/data/atlas.json ve public/gayrinizami/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/gayrinizami/derle.py
"""
import csv
import json
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
HEDEF = KOK / "public" / "gayrinizami"

TUR = {"isgal", "somurge", "ayrilik", "rejim", "cihat"}
SONUC = {"D", "I", "U", "S"}
# Bugün var olmayan devletler: haritada yeri yok, yalnızca adı gösterilir
ESKI = {
    "DDR": ("Doğu Almanya", "East Germany"),
    "YMD": ("Güney Yemen", "South Yemen"),
    "VAT": ("Papalık Devleti", "Papal States"),
}
# Aynı ülkenin dönemine göre adı: (kod, ilk yıl, son yıl, tr, en)
DONEM_ADI = [
    ("RUS", 1917, 1921, "Sovyet Rusya", "Soviet Russia"),
    ("RUS", 1922, 1991, "Sovyetler Birliği", "Soviet Union"),
    ("TUR", 1800, 1922, "Osmanlı İmparatorluğu", "Ottoman Empire"),
    ("SRB", 1945, 1991, "Yugoslavya", "Yugoslavia"),
    ("ZWE", 1965, 1979, "Rodezya", "Rhodesia"),
    ("COD", 1971, 1996, "Zaire", "Zaire"),
]


def oku(ad):
    with open(BURASI / ad, encoding="utf-8") as f:
        return list(csv.DictReader(f, delimiter="|"))


def main():
    ulkeler = {u["iso3"]: u for u in oku("ulkeler.csv")}
    olaylar = oku("olaylar.csv")
    hatalar, kimlikler, kayitlar = [], set(), []

    def destekci(kod, bas):
        if kod in ESKI:
            tr, en = ESKI[kod]
            return {"n": None, "tr": tr, "en": en}
        u = ulkeler[kod]
        for k, a, b, tr, en in DONEM_ADI:
            if k == kod and a <= bas <= b:
                return {"n": u["no"], "tr": tr, "en": en}
        return {"n": u["no"], "tr": u["tr"], "en": u["en"]}

    for r in olaylar:
        if None in r or None in r.values():
            hatalar.append(f"{r['id']}: sütun sayısı yanlış")
            continue
        kod = r["ulke"].split(",")
        des = [x for x in r["destekci"].split(",") if x]
        bas, son = int(r["bas"]), int(r["son"]) if r["son"] else None
        if r["id"] in kimlikler:
            hatalar.append(f"{r['id']}: kimlik yineleniyor")
        kimlikler.add(r["id"])
        for k in kod + des:
            if k not in ulkeler and k not in ESKI:
                hatalar.append(f"{r['id']}: bilinmeyen ülke {k}")
        if r["tur"] not in TUR or r["sonuc"] not in SONUC or r["guc"] not in "yh":
            hatalar.append(f"{r['id']}: geçersiz kod")
        if son is not None and son < bas:
            hatalar.append(f"{r['id']}: bitiş başlangıçtan önce")
        if (son is None) != (r["sonuc"] == "S"):
            hatalar.append(f"{r['id']}: süren çatışmanın bitiş yılı olmaz")
        if (r["destek"] == "1") != bool(des):
            hatalar.append(f"{r['id']}: destek ile destekçi listesi uyuşmuyor")
        if hatalar:
            continue
        kayitlar.append({
            "id": r["id"], "tr": r["ad_tr"], "en": r["ad_en"], "b": bas, "s": son,
            "u": [ulkeler[k]["no"] for k in kod], "bo": ulkeler[kod[0]]["bolge"],
            "t": r["tur"], "g": r["guc"], "o": r["sonuc"], "d": r["destek"],
            "ds": [destekci(k, bas) for k in des], "w": int(r["buyuk"]),
            "nt": r["not_tr"], "ne": r["not_en"],
        })
    if hatalar:
        sys.exit("\n".join(hatalar))

    (HEDEF / "data").mkdir(parents=True, exist_ok=True)
    (HEDEF / "indir").mkdir(parents=True, exist_ok=True)
    adlar = {u["no"]: {"tr": u["tr"], "en": u["en"]} for u in ulkeler.values()}
    with open(HEDEF / "data" / "atlas.json", "w", encoding="utf-8") as f:
        json.dump({"y0": 1808, "y1": 2026, "ulke": adlar, "olay": kayitlar}, f, ensure_ascii=False, separators=(",", ":"))

    with open(HEDEF / "indir" / "gayrinizami_catismalar.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "name_tr", "name_en", "start", "end", "countries_iso3", "region", "aim", "opponent",
                    "outcome", "state_support", "supporters", "part_of_larger_war", "note_tr", "note_en"])
        for r, k in zip(olaylar, kayitlar):
            w.writerow([r["id"], r["ad_tr"], r["ad_en"], r["bas"], r["son"], r["ulke"].replace(",", ";"), k["bo"],
                        r["tur"], r["guc"], r["sonuc"], {"1": "yes", "0": "no", "?": "disputed"}[r["destek"]],
                        "; ".join(d["en"] for d in k["ds"]), r["buyuk"], r["not_tr"], r["not_en"]])

    with open(HEDEF / "indir" / "gayrinizami_yil.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["year", "active", "started", "ended", "active_with_state_support"])
        for y in range(1808, 2027):
            aktif = [k for k in kayitlar if k["b"] <= y <= (k["s"] or 2026)]
            w.writerow([y, len(aktif), sum(k["b"] == y for k in kayitlar), sum(k["s"] == y for k in kayitlar),
                        sum(k["d"] == "1" for k in aktif)])
    print(f"{len(kayitlar)} çatışma yazıldı")


if __name__ == "__main__":
    main()
