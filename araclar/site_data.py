import sys, json, pandas as pd, numpy as np
B, O = sys.argv[1], sys.argv[2]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet.csv"); ep = pd.read_csv(f"{B}/out/dyad_epizotlari.csv")
tri = pd.read_csv(f"{B}/out/proxy_triadlari.csv")
REG = {1: "Avrupa", 2: "Orta Doğu", 3: "Asya", 4: "Afrika", 5: "Amerika"}
first = lambda s: int(float(str(s).split(",")[0].strip())) if pd.notna(s) else None
dy["bolge"] = dy.region.map(first).map(REG); ep["bolge"] = ep.region.map(first).map(REG)
yr = dy.groupby(["bolge", "year"]).agg(n=("dyad_id", "size"), sup=("state_sup_rebel", "sum"),
     proxy=("proxy_strict", "sum"), comp=("competitive_intervention", "sum")).reset_index()
yearly = {b: g.drop(columns="bolge").to_dict("records") for b, g in yr.groupby("bolge")}
f = ep[ep.ended == 1]
out = f.groupby(["bolge", "grup", "sonuc"]).size().reset_index(name="n").to_dict("records")
t = tri[tri.proxy_strict == 1].copy()
t["destekci"] = t.ext_name.str.replace("Government of ", "", regex=False)
t["bolge"] = t.dyad_id.map(dy.drop_duplicates("dyad_id").set_index("dyad_id").bolge)
rel = t.groupby(["destekci", "location", "bolge", "rivalry_name"]).agg(
    bas=("year", "min"), son=("year", "max"), yil=("year", "nunique"),
    isyancilar=("actor_name", lambda s: ", ".join(sorted(set(map(str.strip, s)))))).reset_index()
rel = rel.sort_values("yil", ascending=False).to_dict("records")
meta = {"dyad_yil": len(dy), "dyad": int(dy.dyad_id.nunique()), "catisma": int(dy.conflict_id.nunique()),
        "epizot": len(ep), "vekalet_orani": round(dy.proxy_strict.mean() * 100, 1),
        "rakip_payi": round(dy.proxy_strict.sum() / dy.state_sup_rebel.sum() * 100, 1)}
json.dump({"meta": meta, "yearly": yearly, "outcomes": out, "relations": rel},
          open(O, "w"), ensure_ascii=False, default=lambda x: int(x) if isinstance(x, np.integer) else str(x))
print(meta, len(rel))
