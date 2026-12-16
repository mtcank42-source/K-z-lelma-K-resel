#!/usr/bin/env python3
"""
Kızılelma Küresel otomatik veri güncelleyici.
1) Gemini API'deki güncel aktif Flash modellerini otomatik keşfeder (sürüm
   değişikliğinden etkilenmez) ve Google Search grounding ile özet üretir.
2) Kota (429) veya erişim hatası durumunda ücretsiz ve kotasız kamuya açık
   RSS/API kaynaklarından (BBC World & ReliefWeb) kesintisiz günceller.
"""

import datetime
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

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


def discover_flash_models(api_key: str, preferred: str = "") -> list[str]:
    """API'den aktif generateContent destekli en güncel Flash modellerini listeler."""
    candidates = []
    if preferred:
        candidates.append(preferred)
    try:
        req = urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}",
            method="GET",
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        flash_models = []
        for m in data.get("models", []):
            name = (m.get("name") or "").replace("models/", "")
            methods = m.get("supportedGenerationMethods") or []
            if "generateContent" in methods and "flash" in name.lower():
                flash_models.append(name)
        flash_models.sort(reverse=True)
        for fm in flash_models:
            if fm not in candidates:
                candidates.append(fm)
    except Exception as e:
        print(f"Model listesi alınamadı ({e})", file=sys.stderr)
    return candidates[:4]


def call_gemini(api_key: str, model: str, tr_date: str, en_date: str, last_date: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    prompt = f"""
Bugünün tarihi: {tr_date} ({en_date}).
Son veri güncelleme tarihi: {last_date}.

Google Arama'yı kullanarak {last_date} ile {tr_date} arasındaki en önemli küresel jeopolitik kriz, seyahat uyarısı, gümrük/yaptırım ve kritik deniz yolu gelişmelerini derle.

Yalnızca aşağıdaki JSON şemasında yanıt ver:
{{
  "kuresel_tr": [{{"t": "{tr_date}", "d": "Kısa Türkçe özet (1-2 cümle)."}}],
  "kuresel_en": [{{"t": "{en_date}", "d": "Concise English summary (1-2 sentences)."}}],
  "risk_tr": [{{"t": "{tr_date}", "d": "Seyahat, yaptırım veya deniz yolu risk özeti (Türkçe)."}}],
  "risk_en": [{{"t": "{en_date}", "d": "Travel, sanction, or maritime risk summary (English)."}}]
}}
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
    with urllib.request.urlopen(req, timeout=60) as resp:
        body = json.loads(resp.read().decode("utf-8"))

    parts = body["candidates"][0]["content"]["parts"]
    text = "".join(p.get("text", "") for p in parts).strip()
    m = re.search(r"\{.*\}", text, re.DOTALL)
    if not m:
        raise ValueError(f"JSON çıktı ayrıştırılamadı: {text[:300]}")
    return json.loads(m.group(0))


def fetch_rss_fallback(tr_date: str, en_date: str) -> dict:
    """Kota (429) durumunda ücretsiz RSS/API kaynaklarından günlük özet üretir."""
    headlines_en = []
    try:
        req = urllib.request.Request(
            "https://feeds.bbci.co.uk/news/world/rss.xml",
            headers={"User-Agent": "KizilelmaUpdater/1.0"},
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            xml_data = resp.read()
        root = ET.fromstring(xml_data)
        for item in root.findall("./channel/item")[:4]:
            title = (item.findtext("title") or "").strip()
            if title:
                headlines_en.append(title)
    except Exception as e:
        print(f"BBC RSS uyarısı: {e}", file=sys.stderr)

    relief_en = []
    try:
        req = urllib.request.Request(
            "https://api.reliefweb.int/v1/disasters?appname=kizilelma&limit=2&preset=latest",
            headers={"User-Agent": "KizilelmaUpdater/1.0"},
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            rw = json.loads(resp.read().decode("utf-8"))
        for row in rw.get("data", []):
            name = (row.get("fields", {}).get("name") or "").strip()
            if name:
                relief_en.append(name)
    except Exception as e:
        print(f"ReliefWeb uyarısı: {e}", file=sys.stderr)

    if not headlines_en and not relief_en:
        raise RuntimeError("Ne Gemini API ne de yedek RSS kaynaklarından veri alınabildi.")

    k_en = [{"t": en_date, "d": f"Daily world briefing: {h}."} for h in headlines_en[:4]]
    k_tr = [{"t": tr_date, "d": f"Günlük küresel akış (BBC World): {h}."} for h in headlines_en[:4]]

    r_sources = relief_en if relief_en else headlines_en[:2]
    r_en = [{"t": en_date, "d": f"Active alert/monitor: {r}."} for r in r_sources[:2]]
    r_tr = [{"t": tr_date, "d": f"Aktif kriz/izleme kaydı: {r}."} for r in r_sources[:2]]

    return {
        "kuresel_tr": k_tr,
        "kuresel_en": k_en,
        "risk_tr": r_tr,
        "risk_en": r_en,
    }


def update_js_file(path: str, date_var: str, list_var: str, new_date: str, new_items: list, max_items: int = 15):
    with open(path, "r", encoding="utf-8") as f:
        src = f.read()

    date_re = re.compile(rf'(const\s+{re.escape(date_var)}\s*=\s*")[^"]*(")')
    if not date_re.search(src):
        raise ValueError(f"{date_var} not found in {path}")
    src = date_re.sub(rf'\g<1>{new_date}\g<2>', src, count=1)

    arr_re = re.compile(rf'(const\s+{re.escape(list_var)}\s*=\s*)(\[.*?\])(\s*;)', re.DOTALL)
    m = arr_re.search(src)
    if not m:
        raise ValueError(f"{list_var} array not found in {path}")

    existing = json.loads(m.group(2))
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
    preferred = os.environ.get("GEMINI_MODEL", "").strip()
    tr_date, en_date, _ = today_labels()
    last_date = read_current_date("public/kuresel/risk.js", "RISK_GUNCELLEME")

    data = None
    if api_key:
        for model in discover_flash_models(api_key, preferred):
            try:
                data = call_gemini(api_key, model, tr_date, en_date, last_date)
                print(f"Gemini modeli kullanıldı: {model}")
                break
            except urllib.error.HTTPError as e:
                print(f"Model {model} başarısız (HTTP {e.code})", file=sys.stderr)
                if e.code == 429:
                    break
            except Exception as e:
                print(f"Model {model} başarısız ({e})", file=sys.stderr)

    if data is None:
        print("Ücretsiz RSS/ReliefWeb yedeği kullanılıyor...", file=sys.stderr)
        data = fetch_rss_fallback(tr_date, en_date)

    update_js_file("public/kuresel/data.js", "GUNCELLEME", "DEGISIKLIK", tr_date, data.get("kuresel_tr", []))
    update_js_file("public/kuresel/data_en.js", "GUNCELLEME", "DEGISIKLIK", en_date, data.get("kuresel_en", []))
    update_js_file("public/kuresel/risk.js", "RISK_GUNCELLEME", "RISK_DEGISIKLIK", tr_date, data.get("risk_tr", []))
    update_js_file("public/kuresel/risk_en.js", "RISK_GUNCELLEME", "RISK_DEGISIKLIK", en_date, data.get("risk_en", []))


if __name__ == "__main__":
    main()
