"""Gayrinizami Harp Atlası verisini derler.

Girdi : olaylar.csv (çatışmalar) ve ulkeler.csv (ülke kodu, ad, bölge); ayraç "|".
        UCDP: public/vekalet/indir/ altındaki dyad-yıl ve dyad epizodu dosyaları (1946–2017).
        olaylar.csv'nin "ucdp" sütunu eşleşen UCDP çatışmalarını verir: conflict_id[:taraf], ayraç ";".
        Taraf bir düzenli ifadedir; seçenekler "/" ile ayrılır (ör. 333:Taleban/Taliban).
        komsular.csv: kara sınırı olan ülkeler (Natural Earth, world-atlas 2.0.2, bugünkü sınırlar).
Çıktı : public/gayrinizami/data/atlas.json ve public/gayrinizami/indir/*.csv
Çalıştırma (depo kökünden): python3 araclar/gayrinizami/derle.py
"""
import csv
import json
import re
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
HEDEF = KOK / "public" / "gayrinizami"

TUR = {"isgal", "somurge", "ayrilik", "rejim", "cihat"}
SONUC = {"D", "I", "U", "X", "S"}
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


DAYANAK = {"u": "UCDP", "k": "open source", "d": "unverified"}


def ucdp_oku(ad):
    with open(KOK / "public" / "vekalet" / "indir" / ad, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def ucdp_ozet(tanim, bas, son, yillar):
    """Eşleşen UCDP kayıtlarının etkin yılları ve teyitli devlet desteği görülen yıl sayısı."""
    satirlar = []
    for parca in tanim.split(";"):
        kimlik, _, taraf = parca.partition(":")
        satirlar += [d for d in yillar if d["conflict_id"] == kimlik and bas <= int(d["year"]) <= son
                     and (not taraf or re.search(taraf.replace("/", "|"), d["side_b"]))]
    if not satirlar:
        return None
    etkin = {int(d["year"]) for d in satirlar}
    # nsa_kapsam 0: o yılın dış desteği kaynakta kodlanmamış
    kapsam = [d for d in satirlar if d["kaynak"] == "ESD" or d["nsa_kapsam"] == "1.0"]
    return {"a": min(etkin), "b": max(etkin), "n": len(etkin), "k": len({d["year"] for d in kapsam}),
            "d": len({d["year"] for d in kapsam if d["state_sup_rebel"] == "1"})}


def ucdp_sonuc(epizotlar):
    """Biten UCDP epizotlarının sonuçları: döneme ve isyancıya devlet desteğine göre sayılar."""
    grup = {"once": lambda e: int(e["start"]) < 1990, "sonra": lambda e: int(e["start"]) >= 1990,
            "var": lambda e: e["sup_reb"] == "1", "yok": lambda e: e["sup_reb"] == "0"}
    # 1 barış anlaşması, 2 ateşkes, 3 hükümet zaferi, 4 isyancı zaferi, 5 düşük aktivite, 6 aktör sona erdi
    tur = {"3.0": "D", "4.0": "I", "1.0": "U", "2.0": "U", "5.0": "X", "6.0": "X"}
    biten = [e for e in epizotlar if e["outcome"]]
    return {g: {t: sum(f(e) and tur[e["outcome"]] == t for e in biten) for t in "DIUX"} for g, f in grup.items()}


def main():
    ulkeler = {u["iso3"]: u for u in oku("ulkeler.csv")}
    olaylar = oku("olaylar.csv")
    komsular = {k["no"]: set(k["komsular"].split(",")) - {""} for k in oku("komsular.csv")}
    yillar = ucdp_oku("dyad_yil_vekalet_1946_2017.csv")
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

    def komsu_isaretle(ds, u):
        """Haritada yeri olan ve çatışma ülkelerinden biri olmayan destekçiye k ekler: 1 kara komşusu, 0 değil."""
        cevre = set().union(*(komsular.get(n, set()) for n in u)) - set(u)
        for x in ds:
            if x["n"] in komsular and x["n"] not in u:
                x["k"] = int(x["n"] in cevre)
        return len(cevre) / (len(komsular) - len(u))

    taban = []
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
        # Dayanak: u UCDP, k açık kaynak, d derleme (doğrulanmadı)
        if r["yil_d"] not in DAYANAK or r["sonuc_d"] not in DAYANAK:
            hatalar.append(f"{r['id']}: geçersiz dayanak")
        if "u" in (r["yil_d"], r["sonuc_d"]) and not r["ucdp"]:
            hatalar.append(f"{r['id']}: UCDP dayanağı var, eşleşme yok")
        if "k" in (r["yil_d"], r["sonuc_d"]) and not r["kaynak"].startswith("http"):
            hatalar.append(f"{r['id']}: kaynak bağlantısı eksik")
        uc = ucdp_ozet(r["ucdp"], bas, son or 2026, yillar) if r["ucdp"] else None
        if r["ucdp"] and not uc:
            hatalar.append(f"{r['id']}: UCDP eşleşmesi boş")
        if uc and uc["d"] and r["destek"] != "1":
            hatalar.append(f"{r['id']}: UCDP teyitli destek gösteriyor, destek sütunu güncel değil")
        if hatalar:
            continue
        u, ds = [ulkeler[k]["no"] for k in kod], [destekci(k, bas) for k in des]
        beklenen = komsu_isaretle(ds, u)
        if any("k" in x for x in ds):
            taban.append(beklenen)
        kayitlar.append({
            "id": r["id"], "tr": r["ad_tr"], "en": r["ad_en"], "b": bas, "s": son,
            "u": u, "bo": ulkeler[kod[0]]["bolge"],
            "t": r["tur"], "g": r["guc"], "o": r["sonuc"], "d": r["destek"],
            "ds": ds, "w": int(r["buyuk"]),
            "nt": r["not_tr"], "ne": r["not_en"], "uc": uc,
            "yd": r["yil_d"], "sd": r["sonuc_d"], "ks": r["kaynak"],
        })
    if hatalar:
        sys.exit("\n".join(hatalar))

    (HEDEF / "data").mkdir(parents=True, exist_ok=True)
    (HEDEF / "indir").mkdir(parents=True, exist_ok=True)
    adlar = {u["no"]: {"tr": u["tr"], "en": u["en"]} for u in ulkeler.values()}
    with open(HEDEF / "data" / "atlas.json", "w", encoding="utf-8") as f:
        json.dump({"y0": 1808, "y1": 2026, "ulke": adlar, "olay": kayitlar, "kt": round(sum(taban) / len(taban), 4),
                   "ucdp": ucdp_sonuc(ucdp_oku("dyad_epizotlari.csv"))}, f, ensure_ascii=False, separators=(",", ":"))

    with open(HEDEF / "indir" / "gayrinizami_catismalar.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "name_tr", "name_en", "start", "end", "countries_iso3", "region", "aim", "opponent",
                    "outcome", "state_support", "supporters", "part_of_larger_war", "note_tr", "note_en",
                    "years_basis", "outcome_basis", "source_url", "ucdp_conflict_ids", "ucdp_first_year", "ucdp_last_year", "ucdp_active_years", "ucdp_state_support_years"])
        for r, k in zip(olaylar, kayitlar):
            w.writerow([r["id"], r["ad_tr"], r["ad_en"], r["bas"], r["son"], r["ulke"].replace(",", ";"), k["bo"],
                        r["tur"], r["guc"], r["sonuc"], {"1": "yes", "0": "no", "?": "disputed"}[r["destek"]],
                        "; ".join(d["en"] for d in k["ds"]), r["buyuk"], r["not_tr"], r["not_en"],
                        DAYANAK[r["yil_d"]], DAYANAK[r["sonuc_d"]], r["kaynak"], ";".join(x.split(":")[0] for x in r["ucdp"].split(";")),
                        *([k["uc"][x] for x in ("a", "b", "n", "d")] if k["uc"] else [""] * 4)])

    with open(HEDEF / "indir" / "gayrinizami_yil.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["year", "active", "started", "ended", "active_with_state_support"])
        for y in range(1808, 2027):
            aktif = [k for k in kayitlar if k["b"] <= y <= (k["s"] or 2026)]
            w.writerow([y, len(aktif), sum(k["b"] == y for k in kayitlar), sum(k["s"] == y for k in kayitlar),
                        sum(k["d"] == "1" for k in aktif)])
    print(f"{len(kayitlar)} çatışma yazıldı, {sum(bool(k['uc']) for k in kayitlar)} tanesi UCDP ile eşleşti")


if __name__ == "__main__":
    main()
