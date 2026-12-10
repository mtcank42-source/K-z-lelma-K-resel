"""Site verisini 1946-2017'ye genişletir: vekalet.json yeniden üretilir, harita.json'a 1946-74 eklenir."""
import sys, json, pandas as pd, numpy as np
import country_converter as coco
B, D = sys.argv[1], sys.argv[2]
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet_1946_2017.csv")
dy = dy[(dy.kaynak == "ESD") | (dy.nsa_kapsam == 1)].copy()
ep = pd.read_csv(f"{B}/out/dyad_epizotlari_1946_2017.csv")
tri = pd.read_csv(f"{B}/out/proxy_triadlari.csv"); tri = tri[tri.proxy_strict == 1]
te = pd.read_csv(f"{B}/out/proxy_triadlari_nsa_1946_1974.csv"); te = te[te.proxy_strict == 1]
xw = pd.read_csv(f"{B}/cow_gw_crosswalk_1946_2024.csv")
REG = {1: "Avrupa", 2: "Orta Doğu", 3: "Asya", 4: "Afrika", 5: "Amerika"}
first = lambda s: int(float(str(s).split(",")[0].strip())) if pd.notna(s) else None
dy["bolge"] = dy.region.map(first).map(REG)
reg_of = dy.drop_duplicates("dyad_id").set_index("dyad_id").bolge
d2e = pd.read_csv(f"{B}/out/dyad_yil_vekalet_1946_2017.csv")
t = pd.read_csv(sys.argv[3]); epdy = t.drop_duplicates("d_epid").set_index("d_epid").dyad_id
ep["bolge"] = ep.d_epid.map(epdy).map(reg_of)
yr = dy.groupby(["bolge", "year"]).agg(n=("dyad_id", "size"), sup=("state_sup_rebel", "sum"),
     proxy=("proxy_strict", "sum"), comp=("competitive_intervention", "sum")).reset_index()
yearly = {b: g.drop(columns="bolge").to_dict("records") for b, g in yr.groupby("bolge")}
out = ep[ep.ended == 1].groupby(["bolge", "grup", "sonuc"]).size().reset_index(name="n").to_dict("records")
cowname = xw.dropna(subset=["cow_name"]).drop_duplicates("ccode").set_index("ccode").cow_name.to_dict()
cowname.update({816: "North Vietnam", 365: "Russia (Soviet Union)", 2: "United States", 200: "United Kingdom"})
a = tri.assign(destekci=tri.ext_name.str.replace("Government of ", "", regex=False))
b = te.assign(destekci=te.sup_cow.map(cowname))
allt = pd.concat([a[["destekci", "location", "dyad_id", "rivalry_name", "year", "actor_name"]],
                  b[["destekci", "location", "dyad_id", "rivalry_name", "year", "actor_name"]]])
allt["bolge"] = allt.dyad_id.map(reg_of)
rel = allt.groupby(["destekci", "location", "bolge", "rivalry_name"]).agg(bas=("year", "min"), son=("year", "max"),
      yil=("year", "nunique"), isyancilar=("actor_name", lambda s: ", ".join(sorted(set(map(str.strip, s)))))).reset_index()
rel = rel.sort_values("yil", ascending=False).to_dict("records")
meta = {"dyad_yil": len(dy), "dyad": int(dy.dyad_id.nunique()), "catisma": int(dy.conflict_id.nunique()), "epizot": len(ep),
        "vekalet_orani": round(dy.proxy_strict.mean() * 100, 1),
        "rakip_payi": round(dy.proxy_strict.sum() / dy.state_sup_rebel.sum() * 100, 1)}
json.dump({"meta": meta, "yearly": yearly, "outcomes": out, "relations": rel}, open(f"{D}/vekalet.json", "w"),
          ensure_ascii=False, default=lambda x: int(x) if isinstance(x, np.integer) else str(x))

# ---- harita.json ----
H = json.load(open(f"{D}/harita.json"))
cc = coco.CountryConverter().data
gw2iso = {}
for r in cc.itertuples():
    try: gw2iso.setdefault(int(r.GWcode), str(int(r.ISOnumeric)).zfill(3))
    except (ValueError, TypeError): pass
gw2iso.update({816: "704", 678: "887", 260: "276", 345: "688", 365: "643"})
cow2gw = xw.dropna(subset=["gwcode", "ccode"]).drop_duplicates(["ccode", "year"]).set_index(["ccode", "year"]).gwcode.astype(int).to_dict()
loc_gw = d2e.drop_duplicates(["dyad_id", "year"]).set_index(["dyad_id", "year"]).gwno_a.to_dict()
iso = lambda gw: gw2iso.get(int(gw)) if pd.notna(gw) else None
te["s"] = [iso(cow2gw.get((c, y), c)) for c, y in zip(te.sup_cow, te.year)]
te["t"] = [iso(loc_gw.get((d, y))) for d, y in zip(te.dyad_id, te.year)]
print("haritada eşleşmeyen:", te[te.s.isna() | te.t.isna()][["sup_cow", "location"]].drop_duplicates().values.tolist())
links = {(l["s"], l["t"]): l for l in H["links"]}
for (s, t_), g in te.dropna(subset=["s", "t"]).groupby(["s", "t"]):
    l = links.get((s, t_))
    if l is None:
        l = links[(s, t_)] = {"s": s, "t": t_, "yrs": [], "sup": cowname.get(g.sup_cow.iloc[0], ""), "loc": g.location.iloc[0],
                              "riv": g.rivalry_name.iloc[0], "reb": [], "heavy": 0}
    l["yrs"] = sorted(set(l["yrs"]) | set(map(int, g.year)))
    l["reb"] = sorted(set(l["reb"]) | set(map(str.strip, g.actor_name)))
    l["heavy"] = int(l["heavy"] or g.troops.max() == 1)
H["links"] = list(links.values())
e = dy[dy.year <= 1974].copy(); e["iso"] = e.gwno_a.map(iso)
for r in e.dropna(subset=["iso"]).groupby(["iso", "year"]).agg(n=("dyad_id", "size"), p=("proxy_strict", "sum"), s=("state_sup_rebel", "sum")).reset_index().itertuples():
    H["cy"].setdefault(r.iso, {})[str(int(r.year))] = [int(r.n), int(r.p), int(r.s)]
H["y0"] = 1946
json.dump(H, open(f"{D}/harita.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(meta, "ilişki:", len(rel), "harita bağlantı:", len(H["links"]))
