#!/usr/bin/env python3
"""
Vekalet sayfalarında gösterilen adları proje yazımına çevirir.

"Turkey" yerine "Türkiye" yazılır. UCDP'nin "Ülke: Kurdistan" biçimindeki çatışma
adlarında bölge yerine kayıttaki isyancı örgütler yazılır ("Türkiye: PKK").
İndirilebilir CSV'lerdeki ham adlar olduğu gibi kalır. JSON'lar yeniden
üretildiğinde en son bu çalıştırılır: python3 araclar/yer_adlari.py
"""
import json
import pathlib

DATA = pathlib.Path(__file__).resolve().parent.parent / "public/vekalet/data"


def yaz(ad, veri, ayrac):
    metin = json.dumps(veri, ensure_ascii=False, separators=ayrac).replace("Turkey", "Türkiye")
    if "Kurdistan" in metin:
        raise SystemExit(f"{ad}: 'Kurdistan' ifadesi kaldı")
    (DATA / ad).write_text(metin, encoding="utf-8")


def oku(ad):
    return json.loads((DATA / ad).read_text(encoding="utf-8"))


def orgutle(konum, orgutler):
    ulke, _, bolge = konum.partition(": ")
    return f"{ulke}: {orgutler}" if bolge == "Kurdistan" else konum


harita = oku("harita.json")
for r in harita["links"]:
    r["loc"] = orgutle(r["loc"], ", ".join(r["reb"]))
yaz("harita.json", harita, (",", ":"))

vekalet = oku("vekalet.json")
for r in vekalet["relations"]:
    r["location"] = orgutle(r["location"], r["isyancilar"])
yaz("vekalet.json", vekalet, (", ", ": "))

yaz("yurtlar.json", oku("yurtlar.json"), (",", ":"))
