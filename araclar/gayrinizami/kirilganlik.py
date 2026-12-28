"""Fragile States Index (The Fund for Peace, CC BY-NC-SA 4.0) toplam puanlarını atlas haritası için derler (üç atlasın haritası kullanır).

Girdi : https://fragilestatesindex.org/excel/ adresindeki yıllık dosyalar, <klasör>/<yıl>.xlsx adıyla
Çıktı : public/assets/kirilganlik.json  {"y0", "y1", "p": {ülke no: [yıl sırasıyla puan ya da null]}, "s": {ülke no: son yılın sırası}}
Kullanım: python3 araclar/gayrinizami/kirilganlik.py <klasör>
"""
import csv
import json
import re
import sys
from pathlib import Path

import openpyxl

KOK = Path(__file__).resolve().parents[2]
Y0, Y1 = 2006, 2023
# FSI'deki yazımlar; İsrail 2006–2020 arasında Batı Şeria ile birlikte puanlanmış
ADLAR = {
    "Congo Democratic Republic": "180", "Congo Republic": "178", "Cote d'Ivoire": "384", "Czech Republic": "203",
    "Guinea Bissau": "624", "Israel and West Bank": "376", "Kyrgyz Republic": "417", "Slovak Republic": "703",
    "Swaziland": "748", "Turkey": "792", "Brunei Darussalam": "096",
    # Yalnızca hibrit haritada nokta olarak çizilen küçük ülkeler
    "Bahrain": "048", "Singapore": "702", "Malta": "470", "Maldives": "462", "Seychelles": "690", "Grenada": "308",
}
# Üç haritada da çizilmeyen küçük ülkeler
HARITADA_YOK = {
    "Antigua and Barbuda", "Barbados", "Cabo Verde", "Cape Verde", "Comoros", "Mauritius", "Micronesia", "Samoa",
    "Sao Tome and Principe",
}


def harita_adlari():
    """Haritadaki ülke adı → ISO sayısal kod; atlasın İngilizce adları önceliklidir."""
    geo = (KOK / "public" / "kuresel" / "geo.js").read_text(encoding="utf-8")
    adlar = {ad: no for no, ad in re.findall(r'"id":"(\d+)","properties":\{"name":"([^"]+)"', geo)}
    with open(Path(__file__).parent / "ulkeler.csv", encoding="utf-8") as f:
        adlar.update({u["en"]: u["no"] for u in csv.DictReader(f, delimiter="|")})
    return {**adlar, **ADLAR}


def main(klasor):
    adlar, puan, sira, bilinmeyen = harita_adlari(), {}, {}, set()
    for yil in range(Y0, Y1 + 1):
        sayfa = openpyxl.load_workbook(Path(klasor) / f"{yil}.xlsx", data_only=True, read_only=True).worksheets[0]
        for ulke, tarih, sr, toplam, *_ in sayfa.iter_rows(min_row=2, values_only=True):
            # 2022 dosyası bütün yılları içerir
            if not ulke or toplam is None or getattr(tarih, "year", tarih) != yil:
                continue
            ulke = str(ulke).strip()
            if ulke in HARITADA_YOK:
                continue
            if ulke not in adlar:
                bilinmeyen.add(ulke)
                continue
            no = adlar[ulke]
            puan.setdefault(no, [None] * (Y1 - Y0 + 1))[yil - Y0] = round(float(toplam), 1)
            if yil == Y1:
                sira[no] = int(re.match(r"\d+", str(sr)).group())
    if bilinmeyen:
        sys.exit(f"Tanınmayan ülke adı: {sorted(bilinmeyen)}")
    hedef = KOK / "public" / "assets" / "kirilganlik.json"
    hedef.write_text(json.dumps({"y0": Y0, "y1": Y1, "p": puan, "s": sira}, separators=(",", ":")), encoding="utf-8")
    print(f"{len(puan)} ülke, {Y0}–{Y1}")


if __name__ == "__main__":
    main(sys.argv[1])
