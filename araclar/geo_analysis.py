"""Coğrafi analiz: komşuluk, uzaklık ve etnik yurtların rakip sınırına yakınlığı.
Kullanım: python3 geo_analysis.py <proje> <world_topo.json> <GeoEPR.csv> <ACD2EPR.csv> <cikti_klasoru>
"""
import sys, json, math, warnings
import pandas as pd, numpy as np
import country_converter as coco
from shapely.geometry import shape, mapping
from shapely import wkt
from shapely.ops import unary_union
warnings.filterwarnings("ignore")
B, TOPO, GEOEPR, ACD, OUT = sys.argv[1:6]

# ---------- TopoJSON çöz ----------
T = json.load(open(TOPO))
sx, sy = T["transform"]["scale"]; tx, ty = T["transform"]["translate"]
arcs = []
for a in T["arcs"]:
    x = y = 0; pts = []
    for dx, dy in a:
        x += dx; y += dy; pts.append((x * sx + tx, y * sy + ty))
    arcs.append(pts)
def ring(idx):
    out = []
    for i in idx:
        p = arcs[i] if i >= 0 else arcs[~i][::-1]
        out.extend(p if not out else p[1:])
    return out
countries = {}
for g in T["objects"]["countries"]["geometries"]:
    if g["type"] == "Polygon":
        geo = {"type": "Polygon", "coordinates": [ring(r) for r in g["arcs"]]}
    elif g["type"] == "MultiPolygon":
        geo = {"type": "MultiPolygon", "coordinates": [[ring(r) for r in p] for p in g["arcs"]]}
    else:
        continue
    countries[g.get("id")] = {"name": g["properties"]["name"], "geom": shape(geo).buffer(0)}

cc = coco.CountryConverter().data
iso2gw = {}
for r in cc.itertuples():
    try:
        iso2gw[str(int(r.ISOnumeric)).zfill(3)] = int(r.GWcode)
    except (ValueError, TypeError):
        pass
iso2gw.update({"-99": None, "704": 816, "887": 678, "276": 260})  # coco GW kodu düzeltmeleri
gw_geom = {}
for iso, c in countries.items():
    gw = iso2gw.get(iso)
    if gw:
        gw_geom[gw] = gw_geom.get(gw, c["geom"]).union(c["geom"]) if gw in gw_geom else c["geom"]
# Kosova ve Kuzey Kıbrıs gibi ISO kodsuz parçalar ad üzerinden
for iso, c in countries.items():
    if c["name"] == "Kosovo": gw_geom[347] = c["geom"]
# GW tarihsel kodlar: Sırbistan/Yugoslavya, Yemen, Almanya
alias = {345: 340, 678: 679, 260: 255, 816: 816}
ALIAS = {340: 345, 345: 340, 255: 260, 260: 255, 679: 678, 680: 678, 817: 816}
def G(gw):
    gw = int(gw)
    if gw in gw_geom: return gw_geom[gw]
    a = ALIAS.get(gw)
    return gw_geom.get(a) if a else None
gw2iso = {}
for iso, gw in iso2gw.items():
    if gw and iso in countries: gw2iso.setdefault(gw, iso)
for a, b in ALIAS.items():
    if a not in gw2iso and b in gw2iso: gw2iso[a] = gw2iso[b]
for iso, c in countries.items():
    if c["name"] == "Kosovo": gw2iso[347] = iso

def km_dist(a, b):
    """Yaklaşık km: derece uzaklığı x 111, enleme göre boylam düzeltmesi."""
    if a is None or b is None or a.is_empty or b.is_empty: return np.nan
    d = a.distance(b)
    lat = (a.centroid.y + b.centroid.y) / 2
    return d * 111 * (0.5 + 0.5 * math.cos(math.radians(lat)))
def cent_km(a, b):
    if a is None or b is None or a.is_empty or b.is_empty: return np.nan
    p, q = a.representative_point(), b.representative_point()
    la1, lo1, la2, lo2 = map(math.radians, [p.y, p.x, q.y, q.x])
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))

xw = pd.read_csv(f"{B}/cow_gw_crosswalk_1946_2024.csv")
cow2gw = xw.dropna(subset=["gwcode", "ccode"]).drop_duplicates(["ccode", "year"]).set_index(["ccode", "year"]).gwcode.astype(int).to_dict()
tri = pd.read_csv(f"{B}/out/devlet_destek_triadlari.csv")
dy = pd.read_csv(f"{B}/out/dyad_yil_vekalet.csv")
loc_gw = dy.drop_duplicates(["dyad_id", "year"]).set_index(["dyad_id", "year"]).gwno_a.to_dict()
tri["sup_gw"] = [cow2gw.get((c, y)) for c, y in zip(tri.sup_cow, tri.year)]
tri["loc_gw"] = [loc_gw.get((d, y)) for d, y in zip(tri.dyad_id, tri.year)]
pair_cache = {}
def pair(a, b):
    if (a, b) not in pair_cache:
        ga, gb = G(a) if pd.notna(a) else None, G(b) if pd.notna(b) else None
        d = km_dist(ga, gb)
        pair_cache[(a, b)] = (d, int(d <= 25) if pd.notna(d) else np.nan, cent_km(ga, gb))
    return pair_cache[(a, b)]
res = [pair(a, b) for a, b in zip(tri.sup_gw, tri.loc_gw)]
tri["sinir_km"], tri["komsu"], tri["merkez_km"] = zip(*res)

# Karşılaştırma tabanı: o yıl hükümetin TÜM rakipleri (destek verip vermediğine bakmadan)
riv = pd.read_csv(f"{B}/strategic_rivalries_tss_1494_2020.csv")
base = []
for (d_id, y), g in dy.groupby(["dyad_id", "year"]):
    lg = g.gwno_a.iloc[0]
    lc = xw[(xw.gwcode == lg) & (xw.year == y)].ccode
    if lc.empty: continue
    lc = int(lc.iloc[0])
    rv = riv[((riv.ccode1 == lc) | (riv.ccode2 == lc)) & (riv.start <= y) & (riv.end >= y)]
    for r in rv.itertuples():
        other = int(r.ccode2 if r.ccode1 == lc else r.ccode1)
        og = cow2gw.get((other, y))
        if og is None: continue
        d, k, c = pair(og, lg)
        supported = int(((tri.dyad_id == d_id) & (tri.year == y) & (tri.sup_gw == og)).any())
        base.append((d_id, y, og, lg, d, k, c, supported))
base = pd.DataFrame(base, columns=["dyad_id", "year", "rival_gw", "loc_gw", "sinir_km", "komsu", "merkez_km", "destek"])

R = {}
R["komsu_orani"] = {
    "rakip_destekci": round(tri[tri.sup_rival_of_loc].komsu.mean() * 100, 1),
    "rakip_olmayan_destekci": round(tri[~tri.sup_rival_of_loc].komsu.mean() * 100, 1),
    "tum_rakipler_taban": round(base.komsu.mean() * 100, 1)}
R["medyan_merkez_km"] = {
    "rakip_destekci": round(tri[tri.sup_rival_of_loc].merkez_km.median()),
    "rakip_olmayan_destekci": round(tri[~tri.sup_rival_of_loc].merkez_km.median())}
# Rakip komşuysa destek verme olasılığı (dyad-yıl x rakip)
R["rakip_destek_olasiligi"] = {"komsu_rakip": round(base[base.komsu == 1].destek.mean() * 100, 1),
                               "uzak_rakip": round(base[base.komsu == 0].destek.mean() * 100, 1),
                               "n_komsu": int((base.komsu == 1).sum()), "n_uzak": int((base.komsu == 0).sum())}
import statsmodels.formula.api as smf
print("taban NaN komşu:", base.komsu.isna().sum(), "/", len(base), "| triad NaN:", tri.komsu.isna().sum(), "/", len(tri))
bb = base.dropna(subset=["komsu"])
m = smf.logit("destek ~ komsu", bb).fit(disp=0, cov_type="cluster", cov_kwds={"groups": bb.dyad_id})
R["logit_komsu_OR"] = {"OR": round(float(np.exp(m.params["komsu"])), 2), "p": round(float(m.pvalues["komsu"]), 4)}

# ---------- GeoEPR: isyancının etnik yurdu rakip sınırına yakın mı? ----------
ge = pd.read_csv(GEOEPR)
ge = ge[ge.to >= 1975].copy()
ge["geom"] = ge.the_geom.str.replace(r"^SRID=\d+;", "", regex=True).map(lambda s: wkt.loads(s).buffer(0) if isinstance(s, str) and s.strip() else None)
acd = pd.read_csv(ACD)
link = acd[(acd.claim.isin([1, 2])) | (acd.recruitment == 1)].dropna(subset=["gwgroupid"])
link = link[["dyadid", "gwgroupid"]].rename(columns={"dyadid": "dyad_id"})
def homeland(gid, y):
    r = ge[(ge.gwgroupid == gid) & (ge["from"] <= y) & (ge.to >= y)]
    r = r[r.geom.notna() & (r.type != "Statewide")]
    return unary_union(list(r.geom)).simplify(0.02) if len(r) else None
hl_cache = {}
rows = []
for (d_id, y), g in dy.groupby(["dyad_id", "year"]):
    gids = link[link.dyad_id == d_id].gwgroupid.unique()
    if not len(gids): continue
    geoms = []
    for gid in gids:
        k = (gid, y)
        if k not in hl_cache: hl_cache[k] = homeland(gid, y)
        if hl_cache[k] is not None and not hl_cache[k].is_empty: geoms.append(hl_cache[k])
    if not geoms: continue
    hl = unary_union(geoms)
    rv = base[(base.dyad_id == d_id) & (base.year == y)]
    near_rival = 0
    for og in rv.rival_gw.unique():
        if km_dist(hl, G(og)) <= 100: near_rival = 1; break
    rows.append((d_id, y, near_rival))
hv = pd.DataFrame(rows, columns=["dyad_id", "year", "yurt_rakip_sinirinda"])
dy = dy.drop(columns=[c for c in ["yurt_rakip_sinirinda", "yurt_sinirda"] if c in dy.columns]).merge(hv, on=["dyad_id", "year"], how="left")
dy.to_csv(f"{B}/out/dyad_yil_vekalet.csv", index=False, encoding="utf-8-sig")
kr = base.groupby(["dyad_id", "year"]).agg(rakip_var=("rival_gw", "size"), komsu_rakip_var=("komsu", "max")).reset_index()
dy = dy.drop(columns=[c for c in ["rakip_var", "komsu_rakip_var"] if c in dy.columns]).merge(kr, on=["dyad_id", "year"], how="left")
dy[["rakip_var"]] = dy[["rakip_var"]].fillna(0)
dy.to_csv(f"{B}/out/dyad_yil_vekalet.csv", index=False, encoding="utf-8-sig")
h = dy.dropna(subset=["yurt_rakip_sinirinda"])
h = h[h.rakip_var > 0].copy()          # hükümetin en az bir rakibi olan yıllar (vekalet ancak burada mümkün)
h["komsu_rakip_var"] = h.komsu_rakip_var.fillna(0)
R["etnik_yurt"] = {"n_dyad_yil (rakibi olan)": len(h),
    "vekalet_komsu_rakip_var_yurt_sinirda": round(h[(h.komsu_rakip_var == 1) & (h.yurt_rakip_sinirinda == 1)].proxy_strict.mean() * 100, 1),
    "vekalet_komsu_rakip_var_yurt_uzak": round(h[(h.komsu_rakip_var == 1) & (h.yurt_rakip_sinirinda == 0)].proxy_strict.mean() * 100, 1),
    "vekalet_orani_yurt_rakip_sinirinda": round(h[h.yurt_rakip_sinirinda == 1].proxy_strict.mean() * 100, 1),
    "vekalet_orani_degil": round(h[h.yurt_rakip_sinirinda == 0].proxy_strict.mean() * 100, 1),
    "pay_yurt_rakip_sinirinda": round(h.yurt_rakip_sinirinda.mean() * 100, 1)}
h = h.assign(soguk_savas=(h.year < 1990).astype(int))
m2 = smf.logit("proxy_strict ~ yurt_rakip_sinirinda + komsu_rakip_var + grp_excluded + soguk_savas", h).fit(
    disp=0, cov_type="cluster", cov_kwds={"groups": h.conflict_id})
R["logit_yurt"] = {k: {"OR": round(float(np.exp(m2.params[k])), 2), "p": round(float(m2.pvalues[k]), 4)}
                   for k in ["yurt_rakip_sinirinda", "komsu_rakip_var", "grp_excluded", "soguk_savas"]}
tri.to_csv(f"{B}/out/devlet_destek_triadlari.csv", index=False, encoding="utf-8-sig")
json.dump(R, open(f"{B}/out/sonuclar_cografi.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))

# ---------- Harita verisi ----------
REG = {1: "Avrupa", 2: "Orta Doğu", 3: "Asya", 4: "Afrika", 5: "Amerika"}
pt = pd.read_csv(f"{B}/out/proxy_triadlari.csv")
pt = pt[pt.proxy_strict == 1]
pt["sup_gw"] = [cow2gw.get((c, y)) for c, y in zip(pt.sup_cow, pt.year)]
pt["loc_gw"] = [loc_gw.get((d, y)) for d, y in zip(pt.dyad_id, pt.year)]
pt["sup_iso"] = pt.sup_gw.map(gw2iso); pt["loc_iso"] = pt.loc_gw.map(gw2iso)
miss = pt[pt.sup_iso.isna() | pt.loc_iso.isna()][["ext_name", "location"]].drop_duplicates()
print("Haritada eşleşmeyen:", miss.values.tolist())
links = []
for (s, l), g in pt.dropna(subset=["sup_iso", "loc_iso"]).groupby(["sup_iso", "loc_iso"]):
    links.append({"s": s, "t": l, "yrs": sorted(map(int, g.year.unique())),
                  "sup": g.ext_name.iloc[0].replace("Government of ", ""), "loc": g.location.iloc[0],
                  "riv": g.rivalry_name.iloc[0],
                  "reb": sorted(set(map(str.strip, g.actor_name))),
                  "heavy": int(((g.ext_x == 1) | (g.ext_w == 1) | (g.ext_l == 1)).any())})
dy["iso"] = dy.gwno_a.map(gw2iso)
cy = dy.dropna(subset=["iso"]).groupby(["iso", "year"]).agg(n=("dyad_id", "size"), p=("proxy_strict", "sum"),
                                                          s=("state_sup_rebel", "sum")).reset_index()
country_year = {}
for r in cy.itertuples():
    country_year.setdefault(r.iso, {})[int(r.year)] = [int(r.n), int(r.p), int(r.s)]
# Vekalet desteği alan isyancıların etnik yurtları (sadeleştirilmiş)
feats = []
pd_ids = pt.dyad_id.unique()
for gid, g in link[link.dyad_id.isin(pd_ids)].groupby("gwgroupid"):
    yrs = sorted(set(pt[pt.dyad_id.isin(g.dyad_id)].year))
    r = ge[(ge.gwgroupid == gid) & ge.geom.notna() & (ge.type != "Statewide")]
    r = r[(r["from"] <= max(yrs)) & (r.to >= min(yrs))]
    if r.empty: continue
    geom = unary_union(list(r.geom)).simplify(0.08, preserve_topology=True)
    if geom.is_empty: continue
    reb = dy[dy.dyad_id.isin(g.dyad_id) & dy.proxy_strict.eq(1)].dyad_name.str.split(" - ").str[-1].str.strip().unique()
    gm = mapping(geom)
    def rnd(c):
        return [rnd(x) for x in c] if isinstance(c[0], (list, tuple)) else [round(c[0], 2), round(c[1], 2)]
    gm = {"type": gm["type"], "coordinates": rnd(gm["coordinates"])}
    feats.append({"type": "Feature", "geometry": gm,
                  "properties": {"grup": r.group.iloc[0], "ulke": r.statename.iloc[0], "isyanci": list(map(str, reb)),
                                 "bas": int(min(yrs)), "son": int(max(yrs))}})
names = {iso: c["name"] for iso, c in countries.items()}
json.dump({"links": links, "cy": country_year, "names": names, "stats": R},
          open(f"{OUT}/harita.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump({"type": "FeatureCollection", "features": feats},
          open(f"{OUT}/yurtlar.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("bağlantı:", len(links), "ülke:", len(country_year), "yurt poligonu:", len(feats))
