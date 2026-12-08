"""EPR Core + ACD2EPR + EPR-TEK değişkenlerini vekalet veri setine ekler.
Kullanım: python3 add_epr.py <proje_klasörü> <epr.csv> <acd2epr.csv> <tek.csv>
"""
import sys
import pandas as pd, numpy as np

B, EPR, ACD, TEK = sys.argv[1:5]
OUT = f"{B}/out"
dy = pd.read_csv(f"{OUT}/dyad_yil_vekalet.csv")
tri = pd.read_csv(f"{OUT}/devlet_destek_triadlari.csv")
xw = pd.read_csv(f"{B}/cow_gw_crosswalk_1946_2024.csv")
epr = pd.read_csv(EPR); acd = pd.read_csv(ACD); tek = pd.read_csv(TEK)

EXCL = {"POWERLESS", "DISCRIMINATED", "SELF-EXCLUSION"}
INCL = {"MONOPOLY", "DOMINANT", "SENIOR PARTNER", "JUNIOR PARTNER"}

# EPR grup-yıl (1975-2017)
rows = []
for r in epr.itertuples():
    for y in range(max(r._3, 1975), min(r.to, 2017) + 1):   # _3 = from
        rows.append((r.gwid, r.gwgroupid, y, r.status, r.size, r.reg_aut))
gy = pd.DataFrame(rows, columns=["gwid", "gwgroupid", "year", "status", "size", "reg_aut"])
gy = gy.drop_duplicates(["gwgroupid", "year"])

# ACD2EPR: isyancı–etnik grup bağı = açık/örtük iddia veya yalnız isyancının adam toplaması
link = acd[(acd.claim.isin([1, 2])) | (acd.recruitment == 1)].dropna(subset=["gwgroupid"])
link = link[["dyadid", "gwgroupid", "claim", "recruitment", "support"]].rename(columns={"dyadid": "dyad_id"})

# TEK: grubun sınır ötesi akrabaları
tek_groups = set(tek.gwgroupid)
kin = tek.merge(tek, on="tekid", suffixes=("", "_kin"))
kin = kin[kin.gwid != kin.gwid_kin][["gwgroupid", "gwid_kin", "gwgroupid_kin"]].drop_duplicates()

# ---- Dyad-yıl etnik değişkenler ----
dl = dy[["dyad_id", "year"]].merge(link, on="dyad_id").merge(gy, on=["gwgroupid", "year"], how="left")
dl["excluded"] = dl.status.isin(EXCL).astype(int)
dl["discriminated"] = (dl.status == "DISCRIMINATED").astype(int)
dl["has_tek"] = dl.gwgroupid.isin(tek_groups).astype(int)
dl["reg_aut_b"] = (dl.reg_aut.astype(str).str.lower() == "true").astype(int)
eth = dl.groupby(["dyad_id", "year"]).agg(
    ethnic_dyad=("gwgroupid", "size"), grp_excluded=("excluded", "max"),
    grp_discriminated=("discriminated", "max"), grp_size=("size", "max"),
    grp_reg_aut=("reg_aut_b", "max"),
    grp_tek=("has_tek", "max")).reset_index()
eth["ethnic_dyad"] = 1
dy = dy.drop(columns=[c for c in eth.columns if c in dy.columns and c not in ("dyad_id", "year")])
dy = dy.merge(eth, on=["dyad_id", "year"], how="left")
covered = dy.dyad_id.isin(acd.dyadid)
for c in ["ethnic_dyad", "grp_excluded", "grp_discriminated", "grp_reg_aut", "grp_tek"]:
    dy.loc[covered, c] = dy.loc[covered, c].fillna(0)
dy["acd2epr_kapsam"] = covered.astype(int)

# ---- Triad düzeyi: destekçi devlette etnik akraba var mı, iktidarda mı? ----
cow2gw = xw.dropna(subset=["gwcode", "ccode"]).drop_duplicates(["ccode", "year"])
cow2gw = cow2gw.set_index(["ccode", "year"]).gwcode.astype(int).to_dict()
tri["sup_gw"] = [cow2gw.get((c, y), np.nan) for c, y in zip(tri.sup_cow, tri.year)]
tl = tri.merge(link[["dyad_id", "gwgroupid"]], on="dyad_id")
tl = tl.merge(kin, on="gwgroupid")
tl = tl[tl.gwid_kin == tl.sup_gw]
tl = tl.merge(gy[["gwgroupid", "year", "status"]].rename(columns={"gwgroupid": "gwgroupid_kin"}),
              on=["gwgroupid_kin", "year"], how="left")
tl["kin_in_power"] = tl.status.isin(INCL).astype(int)
kk = tl.groupby(["dyad_id", "year", "ext_name"]).agg(kin_in_supporter=("gwgroupid_kin", "size"),
                                                     kin_in_power=("kin_in_power", "max")).reset_index()
kk["kin_in_supporter"] = 1
tri = tri.merge(kk, on=["dyad_id", "year", "ext_name"], how="left")
tri[["kin_in_supporter", "kin_in_power"]] = tri[["kin_in_supporter", "kin_in_power"]].fillna(0).astype(int)
tri["acd2epr_kapsam"] = tri.dyad_id.isin(acd.dyadid).astype(int)
tri.to_csv(f"{OUT}/devlet_destek_triadlari.csv", index=False, encoding="utf-8-sig")

kin_dy = tri.groupby(["dyad_id", "year"]).agg(kin_support=("kin_in_supporter", "max"),
                                              kin_power_support=("kin_in_power", "max")).reset_index()
dy = dy.drop(columns=[c for c in ["kin_support", "kin_power_support"] if c in dy.columns])
dy = dy.merge(kin_dy, on=["dyad_id", "year"], how="left")
dy[["kin_support", "kin_power_support"]] = dy[["kin_support", "kin_power_support"]].fillna(0).astype(int)
dy.to_csv(f"{OUT}/dyad_yil_vekalet.csv", index=False, encoding="utf-8-sig")

print("ACD2EPR kapsamı (dyad-yıl):", round(covered.mean(), 3),
      "| etnik dyad-yıl oranı:", round(dy.ethnic_dyad.mean(), 3))
print("Devlet destek triadı:", len(tri), "| destekçide akraba:", tri.kin_in_supporter.sum(),
      "| akraba iktidarda:", tri.kin_in_power.sum())
