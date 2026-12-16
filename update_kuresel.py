#!/usr/bin/env python3
"""
Kızılelma Küresel otomatik veri güncelleyici.
Gemini API + Google Search grounding ile güncel kriz, seyahat ve ticaret
gelişmelerini alır; public/kuresel/data.js, data_en.js, risk.js, risk_en.js
dosyalarındaki güncelleme tarihini ve değişiklik listesini güvenle günceller.
"""

import datetime
import json
import os
import re
import sys
import urllib.error
import urllib.request

TR_MONTHS = [
    "", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
]
EN_MONTHS = [
    "", "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]


def today_labels():
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
    tr = f"{now.day} {TR_MONTHS[now.month]} {now.year}"
    en = f"{now.day} {EN_MONTHS[now.month]} {now.year}"
    return tr, en, now.strftime("%Y-%m-%d")


def call_gemini(api_key: str, model: str, tr_date: str, en_date: str, last_date: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    prompt = f"""
Bugünün tarihi: {tr_date} ({en_date}).
Son veri güncelleme tarihi: {last_date}.

Google Arama'yı kullanarak {last_date} ile {tr_date} arasındaki en önemli küresel jeopolitik kriz, seyahat uyarısı, gümrük/yaptırım ve kritik deniz yolu (Hürmüz, Kızıldeniz, Süveyş, Malakka vb.) gelişmelerini derle.

Yalnızca aşağıdaki JSON şemasında yanıt ver (ek açıklama veya markdown kod bloğu olmadan):
{{
  "kuresel_tr": [
    {{"t": "{tr_date}", "d": "Kısa, somut, tarihli Türkçe özet (1-2 cümle)."}}
  ],
  "kuresel_en": [
    {{"t": "{en_date}", "d": "Concise, concrete, dated English summary (1-2 sentences)."}}
  ],
  "risk_tr": [
    {{"t": "{tr_date}", "d": "Seyahat uyarısı, gümrük vergisi, yaptırım veya deniz yolu risk özeti (Türkçe)."}}
  ],
  "risk_en": [
    {{"t": "{en_date}", "d": "Travel advisory, tariff, sanction, or maritime chokepoint risk summary (English)."}}
  ]
}}

Kurallar:
- kuresel_tr ve kuresel_en dizilerinde 3 ila 5 madde olsun.
- risk_tr ve risk_en dizilerinde 1 ila 3 madde olsun.
- Doğrulanmamış veya tarih dışı bilgi ekleme.
""".strip()

    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "tools": [{"google_search": {}}],
        "generationConfig": {"temperature": 0.2},
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_text = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Gemini API HTTP {e.code}: {err_text}") from e

    parts = body["candidates"][0]["content"]["parts"]
    text = "".join(p.get("text", "") for p in parts).strip()
    m = re.search(r"\{.*\}", text, re.DOTALL)
    if not m:
        raise ValueError(f"JSON çıktı ayrıştırılamadı: {text[:300]}")
    return json.loads(m.group(0))


def update_js_file(path: str, date_var: str, list_var: str, new_date: str, new_items: list, max_items: int = 15):
    with open(path, "r", encoding="utf-8") as f:
        src = f.read()

    # 1. Update date constant
    date_re = re.compile(rf'(const\s+{re.escape(date_var)}\s*=\s*")[^"]*(")')
    if not date_re.search(src):
        raise ValueError(f"{date_var} not found in {path}")
    src = date_re.sub(rf'\g<1>{new_date}\g<2>', src, count=1)

    # 2. Prepend new items to array constant
    arr_re = re.compile(rf'(const\s+{re.escape(list_var)}\s*=\s*)(\[.*?\])(\s*;)', re.DOTALL)
    m = arr_re.search(src)
    if not m:
        raise ValueError(f"{list_var} array not found in {path}")

    existing = json.loads(m.group(2))
    # Avoid duplicating identical descriptions
    seen = {item.get("d") for item in existing if isinstance(item, dict)}
    fresh = [it for it in new_items if isinstance(it, dict) and it.get("d") and it.get("d") not in seen]
    merged = (fresh + existing)[:max_items]
    formatted = json.dumps(merged, ensure_ascii=False, indent=1)
    src = src[:m.start(2)] + formatted + src[m.end(2):]

    with open(path, "w", encoding="utf-8") as f:
        f.write(src)
    print(f"Updated {path}: +{len(fresh)} items, date={new_date}")


def read_current_date(path: str, var_name: str) -> str:
    with open(path, "r", encoding="utf-8") as f:
        src = f.read()
    m = re.search(rf'const\s+{re.escape(var_name)}\s*=\s*"([^"]*)"', src)
    return m.group(1) if m else "bilinmiyor"


def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("GEMINI_API_KEY tanımlı değil; çıkılıyor.", file=sys.stderr)
        sys.exit(1)

    model = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip()
    tr_date, en_date, _ = today_labels()
    last_date = read_current_date("public/kuresel/risk.js", "RISK_GUNCELLEME")

    data = call_gemini(api_key, model, tr_date, en_date, last_date)

    update_js_file("public/kuresel/data.js", "GUNCELLEME", "DEGISIKLIK", tr_date, data.get("kuresel_tr", []))
    update_js_file("public/kuresel/data_en.js", "GUNCELLEME", "DEGISIKLIK", en_date, data.get("kuresel_en", []))
    update_js_file("public/kuresel/risk.js", "RISK_GUNCELLEME", "RISK_DEGISIKLIK", tr_date, data.get("risk_tr", []))
    update_js_file("public/kuresel/risk_en.js", "RISK_GUNCELLEME", "RISK_DEGISIKLIK", en_date, data.get("risk_en", []))


if __name__ == "__main__":
    main()
