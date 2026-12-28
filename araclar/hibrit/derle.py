"""Hibrit Harp Atlası verisini derler.

Beş açık veri seti Zenodo'dan indirilir (md5 denetimiyle), ortak ülke kodlarına
bağlanır ve sayfanın okuduğu JSON ile indirilebilir CSV'lere yazılır. Olay
eklenmez, çıkarılmaz; yalnızca alan adları ve ülke kodları ortaklaştırılır.

Çıktı : public/hibrit/data/hibrit.json ve public/hibrit/indir/*.csv
Çalıştırma (depo kökünden): pip install openpyxl && python3 araclar/hibrit/derle.py
"""
import csv
import hashlib
import io
import json
import re
import sys
import urllib.parse
import urllib.request
import zipfile
from datetime import datetime
from pathlib import Path

import openpyxl

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
ONBELLEK = BURASI / ".onbellek"
HEDEF = KOK / "public" / "hibrit"
csv.field_size_limit(10**9)

DOSYA = {
    "siber": (14965395, "eurepoc_global_dataset_1_3.csv", "46d5006f6211d15c87fccb5a38b66626"),
    "bilgi": (25599837, "DECONSPIRATOR_D4.2_v2.4.3_Zenodo_Submission.zip", "473d89ee3baeb6d6944d31eab01416d8"),
    "hava": (22303031, "dataset.xlsx", "7d6c1c8157342f10874ec8611fa23402"),
    "gemi": (24800401, "Shadow fleet boardings tracker v1.1.csv", "ce7a14051303d0906d3a77cda06144ff"),
    "sabotaj": (23701529, "recruitment_channels_corpus_v1.2.csv", "1591c96e5175ffdbc1d601015999ea79"),
}

# Kaynaklardaki ad -> atlastaki İngilizce ad
ES_AD = {
    "Turkey": "Türkiye", "Czech Republic": "Czechia", "Iran, Islamic Republic of": "Iran",
    "Korea, Democratic People's Republic of": "North Korea", "Korea, Republic of": "South Korea",
    "Republic of Korea": "South Korea", "Moldova, Republic of": "Moldova", "Republic of Moldova": "Moldova",
    "Congo, the Democratic Republic of the": "DR Congo", "Democratic Republic of the Congo": "DR Congo",
    "Russian Federation": "Russia", "Bosnia": "Bosnia and Herzegovina", "Swaziland": "Eswatini",
    "Holy See (Vatican City State)": "Vatican City", "Virgin Islands, British": "British Virgin Islands",
    "Cote d'Ivoire": "Côte d’Ivoire", "Côte d’Ivoire": "Côte d’Ivoire",
}
VIRGULLU = [k for k in ES_AD if "," in k]
# Tek ülkeye bağlanamayan hedefler (bölge, kurum, bilinmeyen): haritada yer almaz
ULKE_DEGIL = re.compile(
    r"\(region\)|\(institutions\)|^Not a|^Unknown$|^(North|South) America$|^Africa$|^Caucasus$|^(Eastern|Western|Northern) Europe$"
    r"|^European Union$|^Soviet Union$|^ISIS$|United Nations|^UNICEF$|^Interpol$|Organization for Security|Athletics|Anti-Doping|^$")


def indir(ad):
    kayit, dosya, md5 = DOSYA[ad]
    yol = ONBELLEK / f"{kayit}_{dosya.replace(' ', '_')}"
    if not yol.exists():
        ONBELLEK.mkdir(exist_ok=True)
        url = f"https://zenodo.org/records/{kayit}/files/{urllib.parse.quote(dosya)}?download=1"
        with urllib.request.urlopen(url, timeout=180) as r:
            yol.write_bytes(r.read())
    veri = yol.read_bytes()
    if hashlib.md5(veri).hexdigest() != md5:
        sys.exit(f"{dosya}: md5 uyuşmuyor, dosya değişmiş ya da eksik inmiş")
    return veri


def ulke_tablosu():
    tablo = {}
    for yol in (KOK / "araclar" / "gayrinizami" / "ulkeler.csv", BURASI / "ulkeler_ek.csv"):
        with open(yol, encoding="utf-8") as f:
            for r in csv.DictReader(f, delimiter="|"):
                tablo[r["en"]] = r
    return tablo


ULKE = ulke_tablosu()
eksik = set()


def kodlar(metin):
    """Noktalı virgülle (bazen virgülle) ayrılmış ülke adlarından yinelenmeyen kod listesi."""
    for k in VIRGULLU:
        metin = metin.replace(k, ES_AD[k])
    out = []
    for ad in re.split(r"[;,]", metin):
        ad = ad.strip()
        ad = ES_AD.get(ad, ad)
        if ad in ULKE:
            if ULKE[ad]["no"] not in out:
                out.append(ULKE[ad]["no"])
        elif not ULKE_DEGIL.search(ad):
            eksik.add(ad)
    return out


def turkiye(s):
    return re.sub(r"\bT(?:urkey|URKEY)\b", "Türkiye", " ".join(s.split()))


def ilk_url(s):
    m = re.search(r"https?://[^\s;,]+", s or "")
    return m.group(0).rstrip(").") if m else ""


# ---------- Siber: EuRepoC ----------
def yontem(tur):
    t = set(tur.split(";"))
    if "Ransomware" in t:
        return "F"
    if "Data theft & Doxing" in t:
        return "S"
    if "Disruption" in t:
        return "K"
    if "Data theft" in t:
        return "V"
    if t & {"Hijacking with Misuse", "Hijacking without Misuse"}:
        return "E"
    return "-"


def fail(kat, alt):
    if kat == "State":
        return "D"
    if kat == "State affiliated actor" or alt.startswith("Non-state-group, state-affiliation suggested"):
        return "B"
    if alt == "Hacktivist(s)":
        return "H"
    if alt == "Criminal(s)":
        return "S"
    if kat in ("Non-state-group", "Individual hacker(s)"):
        return "O"
    return "N"


SEKTOR = {
    "Government / ministries": "dev", "Civil service / administration": "dev", "Legislative": "dev", "Judiciary": "dev",
    "Military": "sav", "Defence industry": "sav", "Police": "sav", "Intelligence agencies": "sav",
    "Finance": "fin", "Health": "sag", "Telecommunications": "tel", "Energy": "ene", "Transportation": "ula",
}


def siber():
    satirlar = csv.reader(io.StringIO(indir("siber").decode("utf-8-sig")))
    bas = next(satirlar)
    s = {a: bas.index(a) for a in dict.fromkeys(bas)}  # yinelenen adda ilk sütun
    out = []
    for r in satirlar:
        al = lambda a: r[s[a]]
        g, a, y = al("start_date").split(".") if al("start_date")[:1].isdigit() else ("", "", "")
        # Kaynak, günü ya da ayı bilinmeyen tarihleri ayın/yılın ilk gününe yazıyor
        tarih = "" if not y else y if (g, a) == ("01", "01") else f"{y}-{a}" if g == "01" else f"{y}-{a}-{g}"
        failler = [(fail(k, t), kodlar(u)) for k, t, u in zip(
            al("initiator_category").split(";"), al("initiator_subcategory").split(";"),
            al("initiator_country").replace("Iran, Islamic Republic of", "Iran").split(";"))]
        kim = min((f[0] for f in failler), key="DBHSON".index)
        kaynak = list(dict.fromkeys(n for f in failler if f[0] == kim for n in f[1]))
        siddet = al("weighted_intensity")
        out.append({
            "id": int(al("incident_id")), "a": turkiye(al("name")), "t": tarih, "h": kodlar(al("receiver_country")),
            "k": kaynak, "f": kim, "y": yontem(al("incident_type")),
            "s": sorted({SEKTOR[x] for x in al("receiver_subcategory").split(";") if x in SEKTOR}),
            "g": int(siddet) if siddet.isdigit() else None, "u": ilk_url(al("source_url")),
            "ka": int("critical infrastructure" in al("inclusion_criterion")),
        })
    return out


# ---------- Bilgi: DE-CONSPIRATOR ----------
OLAY = {
    "Crisis narrative contestation": "kriz", "Institutional trust erosion": "guven", "Trust erosion": "guven",
    "Political signaling": "sinyal", "Policy debate distortion": "politika", "Political debate distortion": "politika",
    "Election-related discourse anomaly": "secim", "Electoral interference": "secim", "Platform governance failure": "platform",
}


def bilgi():
    with zipfile.ZipFile(io.BytesIO(indir("bilgi"))) as z:
        metin = z.read("UPLOAD_TO_ZENODO/DCFIMIEvent_v2_4_3.csv").decode("utf-8-sig")
    out = []
    for r in csv.DictReader(io.StringIO(metin)):
        if r["is_primary"] != "1":
            continue
        kes = {"1": 10, "3": 7, "5": 4}.get(r["date_prec"], 0)
        out.append({
            "id": r["incident_uid"], "a": turkiye(r["event_title"]), "t": r["date_start"][:kes],
            # Hedefi kesinleşmemiş kayıtlarda hedef boş bırakılır (veri setinin kendi kuralı)
            "h": kodlar(r["target_information_space"]) if r["analysis_include_target"] == "1" else [],
            "k": kodlar(r["actor_state"]),
            "y": sorted({OLAY[x] for x in r["event_type"].split("; ") if x in OLAY}),
            "p": [x for x in r["primary_platform"].split("; ") if x not in ("Unknown", "Mixed", "")],
            "b": turkiye(r["source_identity"]), "d": r["source_doc_id"], "g": r["source_confidence"][:1],
        })
    return out


# ---------- Hava sahası ihlalleri ----------
CISIM = [("missile", "fuze"), ("projectile", "fuze"), ("jet", "ucak"), ("aircraft", "ucak"), ("helicopter", "ucak"), ("dron", "iha")]


def hava():
    ws = openpyxl.load_workbook(io.BytesIO(indir("hava")), read_only=True)["data"]
    out = []
    for i, r in enumerate(ws.iter_rows(min_row=3, max_col=9, values_only=True), 1):
        if not r[0]:
            continue
        t = r[4]
        t = t.strftime("%Y-%m-%d") if isinstance(t, datetime) else str(t).strip().replace("/", "-")
        t = re.sub(r"-H[12]$", "", t)  # "2025-H1" gibi yarıyıl kayıtlarında yalnız yıl kalır
        if not re.fullmatch(r"\d{4}(-\d\d){0,2}", t):
            sys.exit(f"hava sahası satır {i}: tarih okunamadı {t!r}")
        mensei = str(r[3]).strip().lower()
        etki = str(r[5] or "none").strip()
        out.append({
            "id": i, "t": t, "h": kodlar(r[0].strip()), "c": next(v for k, v in CISIM if k in r[1].lower()),
            "m": {"russia": "R", "ukraine": "U"}.get(mensei, "?"),
            "e": int(etki not in ("none", "transit flight", "incursion")), "u": ilk_url(str(r[8])),
        })
    return out


def gemi():
    out = []
    for r in csv.DictReader(io.StringIO(indir("gemi").decode("utf-8-sig"))):
        out.append({"id": r["Case ID"], "t": r["Date"], "a": r["Vessel"], "d": r["Acting state"],
                    "y": r["Legal route (coded)"], "s": r["Outcome type (coded)"], "o": int(r["Status"] == "Ongoing"),
                    "u": ilk_url(r["Sources"])})
    return out


def sabotaj():
    kod = {r["iso3"]: r["no"] for r in ULKE.values()}
    iki = {"UA": "UKR", "PL": "POL", "CZ": "CZE", "LT": "LTU", "LV": "LVA", "EE": "EST", "DE": "DEU", "UK": "GBR", "FR": "FRA", "NL": "NLD"}
    out = []
    for r in csv.DictReader(io.StringIO(indir("sabotaj").decode("utf-8-sig"))):
        if r["record_type"] != "case":  # yalnız tamamlanmış devşirmeler
            continue
        out.append({"id": r["id"], "h": [kod[iki[r["country"]]]], "t": re.search(r"20\d\d", r["date"]).group(0),
                    "i": r["first_contact_class"], "u": ilk_url(r["url"])})
    return out


def yaz(ad, bas, satirlar):
    with open(HEDEF / "indir" / ad, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(bas)
        w.writerows(satirlar)


def main():
    v = {"siber": siber(), "bilgi": bilgi(), "hava": hava(), "gemi": gemi(), "sabotaj": sabotaj()}
    if eksik:
        sys.exit("Eşleşmeyen ülke adları: " + "; ".join(sorted(eksik)))
    kullanilan = {n for l in ("siber", "bilgi", "hava", "sabotaj") for o in v[l] for n in o["h"] + o.get("k", [])}
    ulke = {}
    for r in ULKE.values():
        if r["no"] in kullanilan:
            ulke[r["no"]] = {"tr": r["tr"], "en": r["en"], "b": r["bolge"]}
            if r.get("enlem"):
                ulke[r["no"]]["k"] = [float(r["boylam"]), float(r["enlem"])]
    iso = {r["no"]: r["iso3"] for r in ULKE.values()}
    (HEDEF / "data").mkdir(parents=True, exist_ok=True)
    (HEDEF / "indir").mkdir(parents=True, exist_ok=True)
    with open(HEDEF / "data" / "hibrit.json", "w", encoding="utf-8") as f:
        json.dump({"ulke": ulke, **v}, f, ensure_ascii=False, separators=(",", ":"))

    I = lambda l: ";".join(iso[n] for n in l)
    FAIL = {"D": "state", "B": "state_linked", "H": "hacktivist", "S": "criminal", "O": "other_non_state", "N": "unknown_or_unattributed"}
    YON = {"F": "ransomware", "S": "hack_and_leak", "K": "disruption", "V": "data_theft", "E": "system_access", "-": "not_available"}
    yaz("hibrit_siber.csv", ["eurepoc_incident_id", "title", "start", "targets_iso3", "initiators_iso3", "initiator_type", "method", "weighted_intensity", "source"],
        [[o["id"], o["a"], o["t"], I(o["h"]), I(o["k"]), FAIL[o["f"]], YON[o["y"]], o["g"], o["u"]] for o in v["siber"]])
    yaz("hibrit_bilgi.csv", ["incident_uid", "title", "start", "target_iso3", "attributed_state_iso3", "publisher", "source_document"],
        [[o["id"], o["a"], o["t"], I(o["h"]), I(o["k"]), o["b"], o["d"]] for o in v["bilgi"]])
    yaz("hibrit_hava_sahasi.csv", ["row", "date", "country_iso3", "object", "origin", "physical_impact", "source"],
        [[o["id"], o["t"], I(o["h"]), {"iha": "drone", "ucak": "aircraft", "fuze": "missile"}[o["c"]],
          {"R": "Russia", "U": "Ukraine", "?": "unclear"}[o["m"]], o["e"], o["u"]] for o in v["hava"]])

    say = {}
    for l in ("siber", "bilgi", "hava"):
        for o in v[l]:
            for n in o["h"]:
                say.setdefault(n, dict.fromkeys(("siber", "siber_devlet", "bilgi", "hava"), 0))[l] += 1
                if l == "siber" and o["f"] in "DB":
                    say[n]["siber_devlet"] += 1
    yaz("hibrit_ulke.csv", ["iso3", "country_tr", "country_en", "cyber", "cyber_state_linked", "information", "airspace"],
        [[iso[n], ulke[n]["tr"], ulke[n]["en"], *say[n].values()] for n in sorted(say, key=lambda n: iso[n])])
    print({k: len(x) for k, x in v.items()}, len(ulke), "ülke")


if __name__ == "__main__":
    main()
