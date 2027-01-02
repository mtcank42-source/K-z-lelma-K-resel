"""Archigos 4.1 ve LEAD tablolarını CRAN'daki peacesciencer paketinden (GPL-2) çıkarır: kaynak.csv

Değerler değiştirilmez, yalnızca iki tablo obsid ile yan yana yazılır. LEAD'in sağlık sütunları ile
hatalı görünen eğitim ve deneyim yılı sütunları alınmaz. Yalnızca paket sürümü değişince çalıştırılır.
Gerekir: pip install pyreadr. Çalıştırma (depo kökünden): python3 araclar/lider/cikar.py
"""
import hashlib
import io
import sys
import tarfile
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

import pyreadr

SURUM, MD5 = "1.2.0", "22f88d4e7ad120f7af6a30be7bd665c8"
ADRES = [f"https://cran.r-project.org/src/contrib/{x}peacesciencer_{SURUM}.tar.gz" for x in ("", "Archive/peacesciencer/")]
LEAD = ["milservice", "combat", "rebel"]


def indir():
    for a in ADRES:   # yeni sürüm çıkınca eskisi Archive altına taşınır
        try:
            return urllib.request.urlopen(a, timeout=90).read()
        except urllib.error.HTTPError:
            continue
    sys.exit("paket bulunamadı")


def main():
    ham = indir()
    if hashlib.md5(ham).hexdigest() != MD5:
        sys.exit("paket beklenen sürüm değil")
    tablo = {}
    with tarfile.open(fileobj=io.BytesIO(ham)) as t, tempfile.TemporaryDirectory() as d:
        for ad in ("archigos", "LEAD"):
            yol = Path(d) / f"{ad}.rda"
            yol.write_bytes(t.extractfile(f"peacesciencer/data/{ad}.rda").read())
            tablo[ad] = next(iter(pyreadr.read_r(str(yol)).values()))
    a = tablo["archigos"].merge(tablo["LEAD"][["obsid", *LEAD]], on="obsid", how="left", validate="1:1")
    for s in ("gwcode", "yrborn", *LEAD):
        a[s] = a[s].astype("Int64")
    a.to_csv(Path(__file__).with_name("kaynak.csv"), index=False, lineterminator="\n")
    print(len(a), "kayıt")


if __name__ == "__main__":
    main()
