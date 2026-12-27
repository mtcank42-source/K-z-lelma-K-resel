#!/usr/bin/env python3
"""
Sitede gösterilen yer adlarını proje yazımına çevirir.

"Turkey" yerine "Türkiye" yazılır; Türkiye için "Kurdistan" yerine "Southeast"
kullanılır. Irak ve İran'da "Kurdistan" resmî bölge/eyalet adı olduğundan kalır.
UCDP/ESD kaynaklı ham adlar (indirilebilir CSV'ler) olduğu gibi kalır; bu betik
yalnızca vekalet sayfalarının okuduğu JSON'ları değiştirir. O dosyalar yeniden
üretildiğinde en son bu çalıştırılır: python3 araclar/yer_adlari.py
"""
import pathlib

DATA = pathlib.Path(__file__).resolve().parent.parent / "public/vekalet/data"
ADLAR = [
    ("Turkey: Kurdistan", "Türkiye: Southeast"),
    ("Turkey", "Türkiye"),
]

for ad in ("harita.json", "vekalet.json", "yurtlar.json"):
    p = DATA / ad
    eski = metin = p.read_text(encoding="utf-8")
    for a, b in ADLAR:
        metin = metin.replace(a, b)
    if "Türkiye: Kurdistan" in metin:
        raise SystemExit(f"{ad}: Türkiye için 'Kurdistan' ifadesi kaldı")
    if metin != eski:
        p.write_text(metin, encoding="utf-8")
    print(ad, "güncellendi" if metin != eski else "değişmedi")
