"""Etnik değişkenlerle dış destek/vekalet analizi. Kullanım: python3 analyze_epr.py <proje_klasörü>"""
import sys, json, warnings
import pandas as pd, numpy as np
import statsmodels.formula.api as smf
warnings.filterwarnings("ignore")
B = sys.argv[1]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet.csv")
tri = pd.read_csv(f"{B}/out/devlet_destek_triadlari.csv")
R = {}

# 1. Destek motivasyonu tipolojisi (triad düzeyi, ACD2EPR kapsamındaki)
t = tri[tri.acd2epr_kapsam == 1].copy()
t["tip"] = np.select([t.sup_rival_of_loc & (t.kin_in_supporter == 1), t.sup_rival_of_loc,
                      t.kin_in_supporter == 1], ["Rakip + akraba", "Sadece rakip", "Sadece akraba"], "İkisi de değil")
R["tipoloji"] = {"n": len(t), "yuzde": (t.tip.value_counts(normalize=True) * 100).round(1).to_dict()}
# ağır destek (asker/silah/toprak) tipe göre
t["agir"] = ((t.ext_x == 1) | (t.ext_w == 1) | (t.ext_l == 1)).astype(int)
R["tipoloji_agir_destek"] = (t.groupby("tip").agir.mean() * 100).round(1).to_dict()

# 2. Hangi isyancılar destek/vekalet alıyor? (dyad-yıl, ACD2EPR kapsamı)
d = dy[dy.acd2epr_kapsam == 1].copy()
d["soguk_savas"] = (d.year < 1990).astype(int)
d["toprak"] = (d.incompatibility == 1).astype(int)
d["grp_size"] = d.grp_size.fillna(0)
d = d.dropna(subset=["region"])
tab = d.assign(grup=np.select([d.ethnic_dyad == 0, d.grp_excluded == 1], ["Etnik değil", "Etnik, dışlanmış grup"],
                              "Etnik, iktidarda pay sahibi"))
R["grup_oranlari"] = (tab.groupby("grup")[["state_sup_rebel", "proxy_strict", "kin_support"]].mean() * 100).round(1).to_dict("index")
R["grup_n"] = tab.grup.value_counts().to_dict()

models = {}
f = "{y} ~ ethnic_dyad + grp_excluded + grp_tek + toprak + soguk_savas + C(region)"
for y in ["state_sup_rebel", "proxy_strict"]:
    m = smf.logit(f.format(y=y), d).fit(disp=0, cov_type="cluster", cov_kwds={"groups": d.conflict_id})
    s = pd.DataFrame({"OR": np.exp(m.params), "p": m.pvalues}).round(3)
    models[y] = s.loc[["ethnic_dyad", "grp_excluded", "grp_tek", "toprak", "soguk_savas"]].to_dict("index")
    models[y + "_n"] = int(m.nobs)
R["logit_odds_ratio"] = models
json.dump(R, open(f"{B}/out/sonuclar_epr.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))
