"""1946-2017 isyancı epizotları: sonuç dağılımı ve süre (NSA+ESD birleşik)."""
import sys, json, warnings
import pandas as pd, numpy as np
from scipy import stats
from lifelines import CoxPHFitter, KaplanMeierFitter
warnings.filterwarnings("ignore")
B, TERM = sys.argv[1:3]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet_1946_2017.csv")
dy = dy[(dy.kaynak == "ESD") | (dy.nsa_kapsam == 1)]
t = pd.read_csv(TERM)
t = t[t.type_of_conflict.isin([3, 4])][["dyad_id", "year", "d_epid", "d_ep_startyear", "d_ep_endyear", "d_epterm", "d_outcome"]]
d = dy.merge(t, on=["dyad_id", "year"])
ep = d.groupby("d_epid").agg(start=("d_ep_startyear", "first"), end=("d_ep_endyear", "first"), ended=("d_epterm", "max"),
    outcome=("d_outcome", "max"), duration=("year", "nunique"), proxy=("proxy_strict", "max"), sup_reb=("state_sup_rebel", "max"),
    comp=("competitive_intervention", "max"), toprak=("incompatibility", lambda s: int((s == 1).any())),
    kaynak=("kaynak", "first")).reset_index()
ep.loc[ep.end > 2017, "ended"] = 0
ep["soguk_savas"] = (ep.start < 1990).astype(int)
ep["grup"] = np.select([ep.comp == 1, ep.proxy == 1, ep.sup_reb == 1], ["Rekabetçi müdahale", "Vekalet", "Rakip olmayan dış destek"], "Dış destek yok")
LAB = {1: "Barış anlaşması", 2: "Ateşkes", 3: "Hükümet zaferi", 4: "İsyancı zaferi", 5: "Düşük aktivite", 6: "Aktör sona erdi"}
ep["sonuc"] = ep.outcome.map(LAB).where(ep.ended == 1)
ep.to_csv(f"{B}/out/dyad_epizotlari_1946_2017.csv", index=False, encoding="utf-8-sig")
fin = ep[ep.ended == 1]
order = ["Dış destek yok", "Rakip olmayan dış destek", "Vekalet", "Rekabetçi müdahale"]
ct = pd.crosstab(fin.sonuc, fin.grup)[order]
R = {"n_epizot": len(ep), "n_biten": int(len(fin)), "sonuc_yuzde": (ct / ct.sum() * 100).round(1).to_dict(), "n": ct.sum().to_dict(),
     "chi2_p": round(stats.chi2_contingency(pd.crosstab(fin.sonuc, fin.proxy))[1], 4),
     "medyan": {g: float(KaplanMeierFitter().fit(ep[ep.grup == g].duration, ep[ep.grup == g].ended).median_survival_time_) for g in order}}
X = ep[["duration", "proxy", "sup_reb", "toprak", "soguk_savas"]].copy()
R["cox"] = {}
for name, codes in {"Anlaşma": [1, 2], "Hükümet zaferi": [3], "İsyancı zaferi": [4], "Düşük aktivite": [5]}.items():
    X["e"] = ep.outcome.isin(codes).astype(int) * ep.ended
    c = CoxPHFitter(penalizer=0.01).fit(X, "duration", "e")
    R["cox"][name] = {k: {"HR": round(v["exp(coef)"], 2), "p": round(v["p"], 3)} for k, v in c.summary[["exp(coef)", "p"]].loc[["proxy", "sup_reb"]].iterrows()}
json.dump(R, open(f"{B}/out/sonuclar_1946.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))
