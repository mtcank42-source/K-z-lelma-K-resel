"""NSA v3.4 ile 1946-1974 vekalet verisi + 1975-2011 ESD ile karşılaştırma.
Kullanım: python3 build_nsa.py <proje> <nsa.asc>
"""
import sys, re, json
import pandas as pd, numpy as np

B, NSA = sys.argv[1], sys.argv[2]
OUT = f"{B}/out"
n = pd.read_csv(NSA, sep="\t", dtype=str)
n.columns = [c.replace(".", "_") for c in n.columns]
xw = pd.read_csv(f"{B}/cow_gw_crosswalk_1946_2024.csv")
riv = pd.read_csv(f"{B}/strategic_rivalries_tss_1494_2020.csv")
dyad = pd.read_csv(f"{B}/raw/dyad/Dyadic_v26_1.csv")

# ---- Destekçi adı -> COW kodu ----
COW = {"afghanistan": 700, "albania": 339, "algeria": 615, "angola": 540, "armenia": 371, "australia": 900,
       "bangladesh": 771, "belgium": 211, "bhutan": 760, "botswana": 571, "burkina faso": 439, "bukina faso": 439,
       "burma": 775, "myanmar": 775, "burundi": 516, "chad": 483, "china": 710, "congo": 484, "congo-brazz": 484,
       "republic of congo": 484, "costa rica": 94, "cote d'ivoire": 437, "cuba": 40, "drc": 490, "zaire": 490,
       "djibouti": 522, "east germany": 265, "egypt": 651, "eritrea": 531, "ethiopia": 530, "france": 220,
       "gambia": 420, "georgia": 372, "germany": 255, "ghana": 452, "greece": 350, "guinea": 438,
       "guinea-bissau": 404, "honduras": 91, "hungary": 310, "india": 750, "india/tamil nadhu": 750,
       "indonesia": 850, "iran": 630, "iraq": 645, "ireland": 205, "israel": 666, "italy": 325, "jamaica": 51,
       "japan": 740, "jordan": 663, "kenya": 501, "kuwait": 690, "liberia": 450, "libya": 620, "malaysia": 820,
       "mali": 432, "mauritania": 435, "morocco": 600, "n. korea": 731, "north korea": 731, "n. vietnam": 816,
       "vietnam": 816, "namibia": 565, "netherlands": 210, "new zealand": 920, "nicaragua": 93, "niger": 436,
       "pakistan": 770, "panama": 95, "poland": 290, "portugal": 235, "qatar": 694, "rhodesia": 552,
       "zimbabwe": 552, "romania": 360, "russia": 365, "soviet union": 365, "ussr": 365, "rwanda": 517,
       "s. africa": 560, "south africa": 560, "s. arabia": 670, "saudi arabia": 670, "senegal": 433,
       "singapore": 830, "slovenia": 349, "solomon islands": 940, "somalia": 520, "south sudan": 626,
       "south yemen": 680, "spain": 230, "sudan": 625, "syria": 652, "tanzania": 510, "thailand": 800,
       "tunisia": 616, "turkey": 640, "uae": 696, "uk": 200, "united kingdom": 200, "us": 2, "usa": 2,
       "united states": 2, "uganda": 500, "uzbekistan": 704, "venezuela": 101, "yemen": 678,
       "yugoslavia": 345, "zambia": 551}
DROP = re.compile(r"\((non-military|endorsement|troops|military|military only|until \d+)\)", re.I)

def parse(s, year):
    """Metni ülke kodlarına çevirir; (kodlar, iddia_mı) listesi döner. Tanınmayan grup adları atlanır."""
    out = []
    if not isinstance(s, str) or s.strip() in ("", ".", "no", "NA"):
        return out
    s = s.replace("Other military support:", ";").replace(" and ", ";")
    for p in re.split(r"[;,]", s):
        p = p.strip()
        alleged = bool(re.match(r"(alleged:?|allegedly|possibly)\s", p, re.I))
        p = re.sub(r"^(alleged:?|allegedly|possibly)\s+", "", p, flags=re.I)
        p = DROP.sub("", p).strip().rstrip(".").lower()
        if "provided diplomatic" in p or "(non-military)" in p:
            continue
        c = COW.get(p)
        if c is None:
            continue
        if c == 816 and p == "vietnam" and year >= 1976: c = 816
        if c == 255 and year <= 1990: c = 260
        if c == 678 and year >= 1990: c = 679
        if c == 345 and year >= 2006: c = 345
        out.append((c, alleged))
    return out

# ---- NSA dönemlerini yıllara aç ----
n["sy"] = n.startdate.str[:4].astype(int)
n["ey"] = n.enddate.str[:4].astype(int)
mt = pd.read_csv(f"{OUT}/nsa_dyad_eslesme.csv").set_index("obsid").dyad_id_v26
n["dyad_id"] = n.obsid.map(mt)
n = n[n.dyad_id.notna()].copy(); n["dyad_id"] = n.dyad_id.astype(int)
rows = []
for r in n.itertuples():
    for y in range(r.sy, r.ey + 1):
        rows.append(r._asdict() | {"year": y})
ny = pd.DataFrame(rows)
# Aynı dyad-yılda birden fazla dönem: herhangi birinde destek varsa var
reb_mil = ny["rebel_support"].isin(["explicit", "alleged"]) & ny.rtypesup.fillna("").str.contains("military|troops") \
          & ~ny.rtypesup.fillna("").str.fullmatch("non-military")
ny["reb_explicit"] = (ny["rebel_support"] == "explicit") & reb_mil
ny["reb_any"] = reb_mil
ny["gov_mil"] = ny["gov_support"].isin(["explicit"]) & ny.gtypesup.fillna("").str.contains("military|troops") \
                & ~ny.gtypesup.fillna("").str.fullmatch("non-military")
ny["reb_troops"] = ny.rtypesup.fillna("") == "troops"

# ---- Rekabet ve kodlar ----
riv_pairs = {}
for r in riv.itertuples():
    for y in range(int(r.start), int(r.end) + 1):
        riv_pairs[(min(r.ccode1, r.ccode2), max(r.ccode1, r.ccode2), y)] = r.rivalry
gw2cow = xw.dropna(subset=["gwcode", "ccode"]).drop_duplicates(["gwcode", "year"]).set_index(["gwcode", "year"]).ccode.astype(int).to_dict()
def rival(a, b, y):
    return riv_pairs.get((min(a, b), max(a, b), y)) if a != b else None

# ---- UCDP Dyadic iskeleti (iç çatışma, 1946-2011) ----
d = dyad[dyad.type_of_conflict.isin([3, 4]) & (dyad.year <= 2011)].copy()
d["gwno_a"] = d.gwno_a.astype(str).str.split(",").str[0].astype(int)
d["loc_cow"] = [gw2cow.get((g, y)) for g, y in zip(d.gwno_a, d.year)]
m = d.merge(ny[["dyad_id", "year", "rsupname", "gsupname", "reb_explicit", "reb_any", "gov_mil", "reb_troops",
                "rebel_support"]], on=["dyad_id", "year"], how="left")
m["nsa_kapsam"] = m["rebel_support"].notna().astype(int)

tri, dyrows = [], []
for (did, y), g in m.groupby(["dyad_id", "year"]):
    lc = g.loc_cow.iloc[0]
    rec = dict(dyad_id=did, year=y, conflict_id=g.conflict_id.iloc[0], dyad_name=f"{g.side_a.iloc[0]} - {g.side_b.iloc[0]}",
               location=g.location.iloc[0], gwno_a=g.gwno_a.iloc[0], incompatibility=g.incompatibility.iloc[0],
               intensity_level=g.intensity_level.iloc[0], type_of_conflict=g.type_of_conflict.iloc[0],
               region=g.region.iloc[0], side_b=g.side_b.iloc[0], nsa_kapsam=int(g.nsa_kapsam.max()))
    reb_sup, gov_sup = set(), set()
    for r in g.itertuples():
        if r.reb_any is True:
            for c, alleged in parse(r.rsupname, y):
                strict = bool(r.reb_explicit) and not alleged
                reb_sup.add((c, strict))
                rv = rival(c, lc, y) if lc else None
                tri.append(dict(year=y, dyad_id=did, location=rec["location"], actor_name=rec["side_b"],
                                sup_cow=c, loc_cow=lc, rivalry_name=rv, strict=int(strict),
                                troops=int(bool(r.reb_troops))))
        if r.gov_mil is True:
            for c, _ in parse(r.gsupname, y):
                gov_sup.add(c)
    strict_sups = {c for c, s in reb_sup if s}
    rec["state_sup_rebel"] = int(bool(strict_sups))
    rec["state_sup_gov"] = int(bool(gov_sup))
    rivals = {c for c in strict_sups if lc and rival(c, lc, y)}
    rec["proxy_strict"] = int(bool(rivals))
    rec["proxy_broad"] = int(any(lc and rival(c, lc, y) for c, _ in reb_sup))
    rec["n_rival_supporters"] = len(rivals)
    rec["competitive_intervention"] = int(any(rival(a, b, y) for a in strict_sups for b in gov_sup))
    dyrows.append(rec)
nd = pd.DataFrame(dyrows)
tri = pd.DataFrame(tri)
tri = tri[tri.rivalry_name.notna()].drop_duplicates()
tri["proxy_strict"] = tri.strict

# ---- 1975-2011 karşılaştırma: NSA vs ESD ----
esd = pd.read_csv(f"{OUT}/dyad_yil_vekalet.csv")
cmp_ = nd[(nd.year.between(1975, 2011)) & (nd.nsa_kapsam == 1)].merge(
    esd[["dyad_id", "year", "proxy_strict", "state_sup_rebel"]], on=["dyad_id", "year"], suffixes=("_nsa", "_esd"))
from sklearn.metrics import cohen_kappa_score
R = {"karsilastirma_1975_2011": {
    "n_dyad_yil": len(cmp_),
    "vekalet_orani_nsa": round(cmp_.proxy_strict_nsa.mean() * 100, 1),
    "vekalet_orani_esd": round(cmp_.proxy_strict_esd.mean() * 100, 1),
    "vekalet_uyum_yuzde": round((cmp_.proxy_strict_nsa == cmp_.proxy_strict_esd).mean() * 100, 1),
    "vekalet_kappa": round(cohen_kappa_score(cmp_.proxy_strict_nsa, cmp_.proxy_strict_esd), 2),
    "destek_orani_nsa": round(cmp_.state_sup_rebel_nsa.mean() * 100, 1),
    "destek_orani_esd": round(cmp_.state_sup_rebel_esd.mean() * 100, 1),
    "destek_kappa": round(cohen_kappa_score(cmp_.state_sup_rebel_nsa, cmp_.state_sup_rebel_esd), 2)}}

# ---- 1946-1974'ü ana veri setine ekle ----
early = nd[nd.year <= 1974].copy()
early["kaynak"] = "NSA"
esd["kaynak"] = "ESD"
early["proxy_heavy"] = 0
for c in esd.columns:
    if c not in early.columns:
        early[c] = np.nan
cols = list(esd.columns) + ["nsa_kapsam"]
esd["nsa_kapsam"] = np.nan
full = pd.concat([early[cols], esd[cols]], ignore_index=True).sort_values(["dyad_id", "year"])
full.to_csv(f"{OUT}/dyad_yil_vekalet_1946_2017.csv", index=False, encoding="utf-8-sig")
tri_e = tri[tri.year <= 1974].copy()
tri_e.to_csv(f"{OUT}/proxy_triadlari_nsa_1946_1974.csv", index=False, encoding="utf-8-sig")

e = early
R["erken_donem_1946_1974"] = {"dyad_yil": len(e), "nsa_kapsam": round(e.nsa_kapsam.mean() * 100, 1),
    "dis_destek_orani": round(e.state_sup_rebel.mean() * 100, 1), "vekalet_orani": round(e.proxy_strict.mean() * 100, 1),
    "rekabetci_orani": round(e.competitive_intervention.mean() * 100, 1)}
eli = tri_e[tri_e.proxy_strict == 1]
R["erken_en_uzun_iliskiler"] = (eli.groupby(["sup_cow", "location", "rivalry_name"]).year.nunique()
                                .sort_values(ascending=False).head(12).reset_index().values.tolist())
json.dump(R, open(f"{OUT}/sonuclar_nsa.json", "w"), ensure_ascii=False, indent=1, default=str)
print(json.dumps(R, ensure_ascii=False, indent=1, default=str))
print("eşleşmeyen dyad-yıl (NSA kapsamı dışı, 1946-74):", int((e.nsa_kapsam == 0).sum()))
