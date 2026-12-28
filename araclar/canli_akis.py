#!/usr/bin/env python3
"""
Kızılelma Küresel "Canlı akış" bölümü için başlıkları toplar.

Resmî seyahat uyarısı ve haber akışlarını okuyup public/kuresel/live.json yazar.
Kriz ve risk dosyalarına (data.js, risk.js) ve onların güncelleme tarihlerine
dokunmaz: o tarihler yalnızca içerik gerçekten yenilendiğinde değişir.
Çıktı server.js'teki /api/kuresel/live yanıtıyla aynı biçimdedir.
"""

import datetime
import html
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET

FEEDS = [
    ("UK FCDO Travel", "https://www.gov.uk/foreign-travel-advice.atom"),
    ("US State Dept", "https://travel.state.gov/_res/rss/TAsTWs.xml"),
    ("BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml"),
    ("VeryansınTV Dünya", "https://www.veryansintv.com/dunya/feed"),
    # Erdem Atay'ın kendi kanalı (@erdemataytv); haber değil, yorum yayını
    ("Erdem Atay (YouTube, yorum)", "https://www.youtube.com/feeds/videos.xml?channel_id=UCVhWR97enMxtBuxXk5GiwsA"),
    ("War on the Rocks (analiz)", "https://warontherocks.com/feed/"),
    ("Small Wars Journal (analiz)", "https://smallwarsjournal.com/feed/"),
]
# YouTube'un akış servisi zaman zaman 503 veriyor; o durumda kanalın kendisine bağlantı gösterilir
YEDEK = {
    "Erdem Atay (YouTube, yorum)": ("Erdem Atay’ın son yayınları", "https://www.youtube.com/@erdemataytv/videos"),
}
PER_FEED = 5
OUT = "public/kuresel/live.json"


def local(el):
    """Etiket adını ad alanı olmadan döndürür (RSS ve Atom için ortak)."""
    return el.tag.rsplit("}", 1)[-1]


def parse_feed(xml_data: bytes, source: str) -> list[dict]:
    items = []
    for node in ET.fromstring(xml_data).iter():
        if local(node) not in ("item", "entry"):
            continue
        title = link = date = ""
        for child in node:
            name = local(child)
            text = " ".join((child.text or "").split())
            if name == "title":
                title = html.unescape(text)  # WordPress CDATA içinde &#8217; gibi kodlar bırakabiliyor
            elif name == "link" and child.get("rel", "alternate") == "alternate":
                link = link or child.get("href") or text
            elif name in ("pubDate", "updated", "published"):
                date = date or text
        if title and link.startswith(("https://", "http://")):
            items.append({"source": source, "title": title, "link": link, "date": date})
        if len(items) == PER_FEED:
            break
    return items


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Kizilelma-Global-Monitor/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def main() -> int:
    items, sources = [], []
    for name, url in FEEDS:
        try:
            found = parse_feed(fetch(url), name)
        except Exception as e:  # tek bir kaynağın hatası diğerlerini durdurmasın
            print(f"{name} okunamadı: {e}", file=sys.stderr)
            found = []
        sources.append({"name": name, "ok": bool(found), "count": len(found)})
        items += found

    if not items:
        print("Hiçbir kaynaktan başlık alınamadı; live.json yazılmadı.", file=sys.stderr)
        return 1

    # Yedek bağlantı gerçek başlık sayılmaz: yukarıdaki boşluk denetiminden sonra eklenir
    for s in sources:
        if not s["ok"] and s["name"] in YEDEK:
            title, link = YEDEK[s["name"]]
            items.append({"source": s["name"], "title": title, "link": link, "date": ""})

    now = datetime.datetime.now(datetime.timezone.utc)
    payload = {
        "fetchedAt": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "online": True,
        "sources": sources,
        "items": items,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)
    print(f"{OUT}: {len(items)} başlık")
    return 0


if __name__ == "__main__":
    sys.exit(main())
