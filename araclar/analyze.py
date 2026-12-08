"""İlk istatistikler. Kullanım: python3 analyze.py <proje_klasörü>"""
import sys, json
import pandas as pd, numpy as np
from scipy import stats
from lifelines import KaplanMeierFitter, CoxPHFitter
from lifelines.statistics import logrank_test

B = sys.argv[1]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet.csv")
ep = pd.read_csv(f"{B}/out/catisma_epizotlari.csv")
R = {}

# 1. Zaman içinde oranlar (dyad-yıl)
dy["donem"] = (dy.year // 5) * 5
tr = dy.groupby("donem").agg(n=("dyad_id", "size"), dis_destek=("state_sup_rebel", "mean"),
                             vekalet=("proxy_strict", "mean"), rekabetci=("competitive_intervention", "mean"))
R["trend"] = tr.round(3).reset_index().to_dict("records")
R["genel"] = {"dyad_yil": len(dy), "dyad": dy.dyad_id.nunique(), "catisma": dy.conflict_id.nunique(),
              "dis_destek_orani": round(dy.state_sup_rebel.mean(), 3),
              "vekalet_orani": round(dy.proxy_strict.mean(), 3),
              "vekalet_dis_destek_icinde": round(dy.proxy_strict.sum() / dy.state_sup_rebel.sum(), 3),
              "rekabetci_orani": round(dy.competitive_intervention.mean(), 3),
              "agir_destek_vekalet_icinde": round(dy[dy.proxy_strict == 1].proxy_heavy.mean(), 3)}

# 2. Epizot sonuçları: vekalet var/yok
ended = ep[ep.ended == 1].copy()
lab = {1: "Barış anlaşması", 2: "Ateşkes", 3: "Hükümet zaferi", 4: "İsyancı zaferi", 5: "Düşük aktivite", 6: "Aktör sona erdi"}
ended["sonuc"] = ended.outcome.map(lab)
ct = pd.crosstab(ended.sonuc, ended.any_proxy)
chi2, p, dof, _ = stats.chi2_contingency(ct)
R["sonuc"] = {"tablo_yuzde": (pd.crosstab(ended.sonuc, ended.any_proxy, normalize="columns") * 100).round(1).to_dict(),
              "n": ended.any_proxy.value_counts().to_dict(), "chi2": round(chi2, 2), "p": round(p, 4)}

# 3. Süre: Kaplan-Meier + Cox
km = {}
for g in [0, 1]:
    s = ep[ep.any_proxy == g]
    k = KaplanMeierFitter().fit(s.duration, s.ended)
    km[g] = {"n": len(s), "medyan_yil": float(k.median_survival_time_),
             "5_yil_sonra_suren": round(float(k.predict(5)), 3)}
lr = logrank_test(ep[ep.any_proxy == 0].duration, ep[ep.any_proxy == 1].duration,
                  ep[ep.any_proxy == 0].ended, ep[ep.any_proxy == 1].ended)
cx = ep[["duration", "ended", "any_proxy", "any_sup_reb", "incompat", "region"]].copy()
cx["toprak"] = (cx.incompat == 1).astype(int)
cx = pd.get_dummies(cx.drop(columns="incompat"), columns=["region"], drop_first=True, dtype=int)
cph = CoxPHFitter().fit(cx, "duration", "ended")
R["sure"] = {"km": km, "logrank_p": round(lr.p_value, 4),
             "cox": cph.summary[["exp(coef)", "p"]].loc[["any_proxy", "any_sup_reb", "toprak"]].round(3).to_dict("index")}

# 4. Sivillere yönelik şiddet (1989-2013)
o = dy[dy.year.between(1989, 2013)]
osv = {}
for col in ["osv_rebel", "osv_gov"]:
    a, b = o[o.proxy_strict == 0][col], o[o.proxy_strict == 1][col]
    osv[col] = {"var_mi_vekalet_yok": round((a > 0).mean(), 3), "var_mi_vekalet": round((b > 0).mean(), 3),
                "ortalama_yok": round(a.mean(), 1), "ortalama_var": round(b.mean(), 1),
                "mannwhitney_p": round(stats.mannwhitneyu(a, b).pvalue, 4)}
osv["etnik_hedefleme_isyanci"] = {"yok": round(o[o.proxy_strict == 0].osv_rebel_ethnic.mean(), 3),
                                  "var": round(o[o.proxy_strict == 1].osv_rebel_ethnic.mean(), 3)}
R["osv"] = osv
json.dump(R, open(f"{B}/out/sonuclar.json", "w"), ensure_ascii=False, indent=1, default=str)
print(json.dumps(R, ensure_ascii=False, indent=1, default=str))
