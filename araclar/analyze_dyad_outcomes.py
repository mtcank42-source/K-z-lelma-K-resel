"""Dyad (isyancı) düzeyinde epizot sonuçları ve vekalet. Kullanım: python3 analyze_dyad_outcomes.py <proje> <dyad_term.csv>"""
import sys, json, warnings
import pandas as pd, numpy as np
from scipy import stats
from lifelines import CoxPHFitter, KaplanMeierFitter
warnings.filterwarnings("ignore")
B, TERM = sys.argv[1], sys.argv[2]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet.csv")
term = pd.read_csv(TERM)
term = term[term.type_of_conflict.isin([3, 4])][["dyad_id", "year", "d_epid", "d_ep_startyear", "d_ep_endyear",
                                                 "d_epterm", "d_outcome", "d_peagdate", "d_cfiredate"]]
d = dy.merge(term, on=["dyad_id", "year"], how="inner")
LAB = {1: "Barış anlaşması", 2: "Ateşkes", 3: "Hükümet zaferi", 4: "İsyancı zaferi",
       5: "Düşük aktivite", 6: "Aktör sona erdi"}

ep = d.groupby("d_epid").agg(
    dyad_id=("dyad_id", "first"), dyad_name=("dyad_name", "first"), location=("location", "first"),
    start=("d_ep_startyear", "first"), end=("d_ep_endyear", "first"), ended=("d_epterm", "max"),
    outcome=("d_outcome", "max"), duration=("year", "nunique"),
    proxy=("proxy_strict", "max"), proxy_share=("proxy_strict", "mean"), proxy_heavy=("proxy_heavy", "max"),
    sup_reb=("state_sup_rebel", "max"), sup_gov=("state_sup_gov", "max"),
    comp=("competitive_intervention", "max"), kin=("kin_support", "max"),
    ethnic=("ethnic_dyad", "max"), excluded=("grp_excluded", "max"),
    toprak=("incompatibility", lambda s: int((s == 1).any())), region=("region", "first")).reset_index()
ep = ep[ep.start >= 1975].copy()
ep.loc[ep.end > 2017, "ended"] = 0          # ESD sonrası: sansürlü
ep["outcome"] = np.where(ep.ended == 1, ep.outcome, np.nan)
ep["soguk_savas"] = (ep.start < 1990).astype(int)
ep["sonuc"] = ep.outcome.map(LAB)
# vekalet tipi: yok / sadece isyancıya rakip destek / rekabetçi (iki taraf da rakip destekli)
ep["grup"] = np.select([ep.comp == 1, ep.proxy == 1, ep.sup_reb == 1],
                       ["Rekabetçi müdahale", "Vekalet", "Rakip olmayan dış destek"], "Dış destek yok")
ep.to_csv(f"{B}/out/dyad_epizotlari.csv", index=False, encoding="utf-8-sig")

R = {"n_epizot": len(ep), "n_biten": int(ep.ended.sum())}
fin = ep[ep.ended == 1]
order = ["Dış destek yok", "Rakip olmayan dış destek", "Vekalet", "Rekabetçi müdahale"]
ct = pd.crosstab(fin.sonuc, fin.grup)[order]
R["sonuc_yuzde"] = (ct / ct.sum() * 100).round(1).to_dict()
R["sonuc_n"] = ct.sum().to_dict()
chi2, p, *_ = stats.chi2_contingency(pd.crosstab(fin.sonuc, fin.proxy))
R["chi2_vekalet_var_yok"] = {"chi2": round(chi2, 2), "p": round(p, 4)}

# Süre: grup bazında Kaplan-Meier medyanları
R["medyan_sure"] = {}
for g in order:
    s = ep[ep.grup == g]
    R["medyan_sure"][g] = {"n": len(s), "medyan": float(KaplanMeierFitter().fit(s.duration, s.ended).median_survival_time_)}

# Rekabet eden riskler: her sonuç türü için ayrı (cause-specific) Cox
X = ep[["duration", "proxy", "sup_reb", "excluded", "toprak", "soguk_savas"]].copy()
X["excluded"] = X.excluded.fillna(0)
risks = {"Anlaşma (barış+ateşkes)": [1, 2], "Hükümet zaferi": [3], "İsyancı zaferi": [4], "Düşük aktivite": [5]}
R["cox_cause_specific"] = {}
for name, codes in risks.items():
    X["e"] = ep.outcome.isin(codes).astype(int)
    if X.e.sum() < 8:
        R["cox_cause_specific"][name] = f"az olay ({int(X.e.sum())})"; continue
    c = CoxPHFitter(penalizer=0.01).fit(X, "duration", "e")
    R["cox_cause_specific"][name] = {"olay": int(X.e.sum()),
        **{k: {"HR": round(v["exp(coef)"], 2), "p": round(v["p"], 3)} for k, v in
           c.summary[["exp(coef)", "p"]].loc[["proxy", "sup_reb", "excluded"]].iterrows()}}
json.dump(R, open(f"{B}/out/sonuclar_dyad.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))
print(fin[(fin.outcome == 4)][["dyad_name", "start", "end", "grup"]].to_string())
