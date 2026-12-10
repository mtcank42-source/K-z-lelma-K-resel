"""NSA dönemlerini UCDP Dyadic v26.1 dyad_id'lerine ad+ülke+yıl ile eşleştirir."""
import sys, re, difflib
import pandas as pd
NSA, DY, OUT = sys.argv[1:4]
n = pd.read_csv(NSA, sep="\t", dtype=str)
d = pd.read_csv(DY)
d = d[d.type_of_conflict.isin([3, 4])]
norm = lambda s: re.sub(r"[^a-z0-9]", "", str(s).lower())
loc_alias = {"democraticrepublicofcongozaire": "drcongozaire", "congozaire": "drcongozaire", "yemennorth": "yemennorthyemen",
             "yemensouth": "southyemen", "ivorycoast": "ivorycoast", "cotedivoire": "ivorycoast", "sovietunion": "russiasovietunion",
             "russia": "russiasovietunion", "bosniaandherzegovina": "bosniaherzegovina", "myanmarburma": "myanmarburma",
             "myanmar": "myanmarburma", "cambodia": "cambodiakampuchea", "southvietnam": "southvietnam", "zimbabwe": "zimbabwerhodesia",
             "rhodesia": "zimbabwerhodesia", "yugoslavia": "serbiayugoslavia", "surinam": "suriname", "congobrazzaville": "congo",
             "macedonia": "northmacedonia", "hyderabad": "hyderabad", "usa": "unitedstatesofamerica"}
dd = d.groupby("dyad_id").agg(loc=("location", "first"), sb=("side_b", "first"), y0=("year", "min"), y1=("year", "max")).reset_index()
dd["lk"] = dd["loc"].map(lambda s: norm(str(s).split(",")[0]))
dd["sk"] = dd.sb.map(norm)
res = []
for r in n.itertuples():
    sy, ey = int(r.startdate[:4]), int(r.enddate[:4])
    lk = norm(str(r.side_a).split(",")[0]); lk = loc_alias.get(lk, lk)
    cand = dd[(dd.y0 <= ey) & (dd.y1 >= sy)]
    cl = cand[cand.lk.apply(lambda x: x == lk or x.startswith(lk) or lk.startswith(x) or difflib.SequenceMatcher(None, x, lk).ratio() > .7)]
    sk = norm(r.side_b)
    words = re.findall(r"[A-Za-z]+", str(r.side_b))
    acro = "".join(w[0] for w in words if w.lower() not in ("of", "the", "and", "for", "de", "la", "faction", "military")).lower()
    best, score = None, 0
    for c in (cl if len(cl) else cand).itertuples():
        s = difflib.SequenceMatcher(None, sk, c.sk).ratio()
        if sk and (sk in c.sk or c.sk in sk): s = max(s, .9)
        if len(acro) >= 2 and (c.sk == acro or c.sk.startswith(acro) or acro.startswith(c.sk) and len(c.sk) >= 3): s = max(s, .85)
        if not len(cl): s -= .25
        if s > score: best, score = c, s
    if len(cl) == 1 and score < .6:
        best, score = next(cl.itertuples()), .6
    res.append(dict(obsid=r.obsid, nsa_side_a=r.side_a, nsa_side_b=r.side_b, sy=sy, ey=ey,
                    dyad_id_v26=best.dyad_id if best is not None and score >= .6 else None,
                    match_side_b=best.sb if best is not None else None, match_loc=best.loc if best is not None else None, score=round(score, 2)))
m = pd.DataFrame(res)
# elle kontrol edilmiş yanlış eşleşmeler
REJECT = {("France", "FLN"), ("Portugal", "FNLA"), ("Lebanon", "Lebanese Army (Aoun)"), ("Central African Republic", "UFDR")}
m.loc[[(a, b) in REJECT for a, b in zip(m.nsa_side_a, m.nsa_side_b)], "dyad_id_v26"] = None
m.to_csv(OUT, index=False)
print("eşleşen:", m.dyad_id_v26.notna().mean().round(3), "| 1975 öncesi başlayan:", m[m.sy < 1975].dyad_id_v26.notna().mean().round(3))
print(m[(m.score < .85)&(m.score>=.6)].sort_values("score")[["nsa_side_a", "nsa_side_b", "match_loc", "match_side_b", "score"]].head(40).to_string())
