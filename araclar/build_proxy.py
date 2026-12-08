"""Vekalet savaşı veri seti: UCDP ESD TY + Thompson rivalries + UCDP Dyadic + Termination + EOSV.
Kullanım: python3 build_proxy.py <proje_klasörü>
"""
import sys, re
import pandas as pd
import numpy as np

B = sys.argv[1]
ESD = f"{B}/raw/esd/ucdp-esd-ty-181.dta"
DYAD = f"{B}/raw/dyad/Dyadic_v26_1.csv"
TERM = "/mnt/user-data/uploads/78fd24da-UCDPConflictTerminationDataset_v4_2024_Conflict.csv"
EOSV = f"{B}/raw/eosv/EOSV Dataset.dta"
RIV = f"{B}/strategic_rivalries_tss_1494_2020.csv"
XW = f"{B}/cow_gw_crosswalk_1946_2024.csv"
OUT = f"{B}/out"

xw = pd.read_csv(XW)
riv = pd.read_csv(RIV)

# ---------- 1. Destekçi devlet adı -> COW kodu ----------
alias = {
    "DR Congo (Zaire)": 490, "Ivory Coast": 437, "East Germany": 265, "Italy": 325,
    "Kyrgyzstan": 703, "North Korea": 731, "South Korea": 732, "North Macedonia": 343,
    "Romania": 360, "Russia (Soviet Union)": 365, "Serbia (Yugoslavia)": 345,
    "South Yemen": 680, "Vietnam (North Vietnam)": 816, "Tanzania": 510, "Turkey": 640,
    "Iran": 630, "Belarus": 370, "Burkina Faso": 439, "Myanmar (Burma)": 775,
    "Sri Lanka": 780, "Zimbabwe (Rhodesia)": 552, "Cambodia (Kampuchea)": 811,
    "Czechoslovakia": 315, "Federated States of Micronesia": 987, "Marshall Islands": 983,
    "Palau": 986, "Tonga": 955, "Bosnia-Herzegovina": 346,
}
adjective = {  # "X elements" -> ülke
    "Bangladeshi": 771, "Bhutanese": 760, "Congolese": 490, "Cuban": 40, "Emirati": 696,
    "Indian": 750, "Malaysian": 820, "Myanmarese": 775, "Nepalese": 790, "Russian": 365,
    "South African": 560, "Sudanese": 625, "Thai": 800,
}
cow_by_name = (xw.dropna(subset=["cow_name"]).drop_duplicates("cow_name")
               .set_index("cow_name").ccode.astype(int).to_dict())

def supporter_cow(name, year):
    if pd.isna(name) or name == "":
        return np.nan
    m = re.match(r"(.+) elements$", name)
    if m:
        return adjective.get(m.group(1), np.nan)
    n = name.replace("Government of ", "")
    if n == "Germany":
        return 260 if year <= 1990 else 255
    if n == "Yemen (North Yemen)":
        return 678 if year <= 1989 else 679
    if n in alias:
        return alias[n]
    return cow_by_name.get(n, np.nan)

# ---------- 2. ESD triad-year ----------
t = pd.read_stata(ESD)
t = t[(t.civil == 1) & (t.active == 1)].copy()          # aktif iç çatışma yılları
t["ext_name"] = t.ext_name.replace("", np.nan)
t["sup_cow"] = [supporter_cow(n, y) for n, y in zip(t.ext_name, t.year)]
state_sup = t[(t.ext_nonstate == 0)]
unmapped = state_sup[state_sup.sup_cow.isna()].ext_name.unique()
assert len(unmapped) == 0, f"Eşleşmeyen destekçi: {unmapped}"

# hedef/konum hükümeti: GW -> COW
gw2cow = xw.dropna(subset=["gwcode", "ccode"]).drop_duplicates(["gwcode", "year"])
gw2cow = gw2cow.set_index(["gwcode", "year"]).ccode.astype(int).to_dict()
t["loc_cow"] = [gw2cow.get((g, y), np.nan) for g, y in zip(t.gwno_a, t.year)]
assert t.loc_cow.isna().sum() == 0, "Konum ülkesi COW'a çevrilemedi"

# rivalry: yıl bazında sırasız ülke çiftleri
riv_pairs = set()
riv_type = {}
for r in riv.itertuples():
    for y in range(int(r.start), int(r.end) + 1):
        if y < 1975:
            continue
        k = (min(r.ccode1, r.ccode2), max(r.ccode1, r.ccode2), y)
        riv_pairs.add(k)
        riv_type[k] = r.rivalry

def is_rival(a, b, y):
    if pd.isna(a) or pd.isna(b) or a == b:
        return False
    return (min(a, b), max(a, b), y) in riv_pairs

t["sup_rival_of_loc"] = [is_rival(a, b, y) for a, b, y in zip(t.sup_cow, t.loc_cow, t.year)]
t["rivalry_name"] = [riv_type.get((min(a, b), max(a, b), y)) if r else None
                     for a, b, y, r in zip(t.sup_cow, t.loc_cow, t.year, t.sup_rival_of_loc)]

is_state = t.ext_nonstate == 0
confirmed = (t.ext_sup == 1) & (t.ext_alleged == 0)
official = t.ext_elements == 0
to_rebel = t.actor_nonstate == 1
to_gov = t.actor_nonstate == 0

# Vekalet üçlüsü: devlet, hükümetin stratejik rakibi, isyancıya destek veriyor
t["proxy_strict"] = (is_state & confirmed & official & to_rebel & t.sup_rival_of_loc).astype(int)
t["proxy_broad"] = (is_state & ((t.ext_sup == 1) | (t.ext_alleged == 1)) & to_rebel & t.sup_rival_of_loc).astype(int)
t["state_sup_rebel"] = (is_state & confirmed & official & to_rebel).astype(int)
t["state_sup_gov"] = (is_state & confirmed & official & to_gov).astype(int)
t["heavy"] = ((t.ext_x == 1) | (t.ext_p == 1) | (t.ext_w == 1) | (t.ext_l == 1) | (t.ext_y == 1)).astype(int)

os_ = __import__("os"); os_.makedirs(OUT, exist_ok=True)
triads = t[t.proxy_broad == 1][["year", "dyad_id", "dyad_name", "conflict_id", "location", "actor_name",
        "oppo_name", "ext_name", "sup_cow", "loc_cow", "rivalry_name", "ext_alleged", "ext_elements",
        "proxy_strict", "ext_x", "ext_p", "ext_y", "ext_w", "ext_m", "ext_t", "ext_f", "ext_i", "ext_l",
        "ext_o", "ext_u", "ext_sum"]].sort_values(["year", "location", "ext_name"])
triads.to_csv(f"{OUT}/proxy_triadlari.csv", index=False, encoding="utf-8-sig")
# İsyancıya verilen tüm teyitli resmî devlet destekleri (rakip olsun olmasın) — EPR/TEK analizi için
t[is_state & confirmed & official & to_rebel][["year", "dyad_id", "conflict_id", "location", "actor_name",
    "ext_name", "sup_cow", "loc_cow", "sup_rival_of_loc", "ext_x", "ext_w", "ext_l", "ext_f", "ext_t"]] \
    .to_csv(f"{OUT}/devlet_destek_triadlari.csv", index=False, encoding="utf-8-sig")

# Karşı müdahale: hükümeti destekleyen devlet ile isyancıyı destekleyen devlet birbirinin rakibi mi?
reb = t[is_state & confirmed & official & to_rebel][["dyad_id", "year", "sup_cow"]]
gov = t[is_state & confirmed & official & to_gov][["dyad_id", "year", "sup_cow"]]
pair = reb.merge(gov, on=["dyad_id", "year"], suffixes=("_reb", "_gov"))
pair["comp"] = [is_rival(a, b, y) for a, b, y in zip(pair.sup_cow_reb, pair.sup_cow_gov, pair.year)]
comp = pair.groupby(["dyad_id", "year"]).comp.max().astype(int).rename("competitive_intervention")

# ---------- 3. Dyad-year ----------
g = t.groupby(["dyad_id", "year"])
dy = g.agg(conflict_id=("conflict_id", "first"), dyad_name=("dyad_name", "first"),
           location=("location", "first"), gwno_a=("gwno_a", "first"),
           proxy_strict=("proxy_strict", "max"), proxy_broad=("proxy_broad", "max"),
           state_sup_rebel=("state_sup_rebel", "max"), state_sup_gov=("state_sup_gov", "max")).reset_index()
rebel_id = t[to_rebel].groupby(["dyad_id", "year"]).actor_id.first().rename("rebel_id")
gov_id = t[to_gov].groupby(["dyad_id", "year"]).actor_id.first().rename("gov_id")
n_proxy = (t[t.proxy_strict == 1].groupby(["dyad_id", "year"]).sup_cow.nunique().rename("n_rival_supporters"))
heavy = (t[t.proxy_strict == 1].groupby(["dyad_id", "year"]).heavy.max().rename("proxy_heavy"))
for s in [rebel_id, gov_id, n_proxy, heavy, comp]:
    dy = dy.merge(s, left_on=["dyad_id", "year"], right_index=True, how="left")
dy[["n_rival_supporters", "proxy_heavy", "competitive_intervention"]] = \
    dy[["n_rival_supporters", "proxy_heavy", "competitive_intervention"]].fillna(0).astype(int)

d = pd.read_csv(DYAD)
d = d[["dyad_id", "year", "side_b", "incompatibility", "intensity_level", "type_of_conflict", "region"]]
dy = dy.merge(d, on=["dyad_id", "year"], how="left")
dyad_match = dy.intensity_level.notna().mean()

# EOSV: isyancı ve hükümetin sivillere yönelik şiddeti (1989-2013)
e = pd.read_stata(EOSV)
ints = [c for c in e.columns if re.fullmatch(r"Int\d", c)]
e["ethnic_targeting"] = (e[ints] == 1).any(axis=1).astype(int)
# EOSV eski UCDP kimlikleri kullanıyor: hükümetler = GW kodu, isyancılar = ad eşleştirmesi
norm = lambda s: re.sub(r"[^a-z0-9]", "", str(s).lower())
eosv_alias = {"Republic of Nagorno-Karabakh": "Republic of Artsakh", "SPLM/A In Opposition": "SPLM/A - IO",
              "Lashkar-e-Taiba": "Kashmir insurgents", "SPM/SNA": "SPM", "MFDC - FN": "MFDC",
              "Serbian Rebublic of Bosnia and Hercegovina, Serbian irregulars": "Serbian Republic of Bosnia-Herzegovina"}
e["k"] = e.ActorName.replace(eosv_alias).map(norm)
egov = (e[e.IsGovernmentActor == 1].groupby(["ActorId", "Year"])
        .agg(osv_gov=("BestFatalityEstimate", "sum"), osv_gov_ethnic=("ethnic_targeting", "max")).reset_index()
        .rename(columns={"ActorId": "gwno_a", "Year": "year"}))
ereb = (e[e.IsGovernmentActor == 0].groupby(["k", "Year"])
        .agg(osv_rebel=("BestFatalityEstimate", "sum"), osv_rebel_ethnic=("ethnic_targeting", "max")).reset_index()
        .rename(columns={"Year": "year"}))
rebel_name = t[to_rebel].groupby(["dyad_id", "year"]).actor_name.first().map(norm).rename("k")
dy = dy.merge(rebel_name, left_on=["dyad_id", "year"], right_index=True, how="left")
dy = dy.merge(ereb, on=["k", "year"], how="left").drop(columns="k")
dy = dy.merge(egov, on=["gwno_a", "year"], how="left")
in_eosv = dy.year.between(1989, 2013)
for c in ["osv_rebel", "osv_gov", "osv_rebel_ethnic", "osv_gov_ethnic"]:
    dy.loc[in_eosv, c] = dy.loc[in_eosv, c].fillna(0)   # EOSV döneminde kayıt yoksa = 25 altı
dy = dy.sort_values(["dyad_id", "year"])
dy.to_csv(f"{OUT}/dyad_yil_vekalet.csv", index=False, encoding="utf-8-sig")

# ---------- 4. Çatışma-epizot düzeyi (Termination) ----------
term = pd.read_csv(TERM)
term = term[term.type_of_conflict.isin([3, 4])]
cy = dy.groupby(["conflict_id", "year"]).agg(proxy=("proxy_strict", "max"),
        comp=("competitive_intervention", "max"), sup_reb=("state_sup_rebel", "max")).reset_index()
tc = term.merge(cy, on=["conflict_id", "year"], how="inner")
ep = tc.groupby("c_epid").agg(conflict_id=("conflict_id", "first"), location=("location", "first"),
        start=("c_ep_startyear", "first"), end=("c_ep_endyear", "first"),
        ended=("c_epterm", "max"), outcome=("c_outcome", "max"),
        years_obs=("year", "nunique"), proxy_years=("proxy", "sum"), any_proxy=("proxy", "max"),
        any_comp=("comp", "max"), any_sup_reb=("sup_reb", "max"),
        intensity_max=("intensity_level", "max"), incompat=("incompatibility", "first"),
        region=("region", "first")).reset_index()
ep = ep[ep.start >= 1975]                         # soldan sansürü önle: 1975 sonrası başlayanlar
ep["duration"] = ep.years_obs
ep.loc[ep.end > 2017, "ended"] = 0                # ESD 2017'de bitiyor: sonrası sansürlü
ep.to_csv(f"{OUT}/catisma_epizotlari.csv", index=False, encoding="utf-8-sig")

print("Triad (aktif iç çatışma):", len(t), "| proxy_strict triad:", t.proxy_strict.sum(),
      "| proxy_broad triad:", t.proxy_broad.sum())
print("Dyad-yıl:", len(dy), "| Dyadic v26.1 eşleşme oranı:", round(dyad_match, 3))
print("Epizot (1975+ başlayan):", len(ep))
