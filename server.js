import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// 15-minute in-memory cache for live global feeds
const liveCache = {
  data: null,
  fetchedAt: 0,
  ttlMs: 15 * 60 * 1000,
};

function stripTags(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function parseFeedItems(xml, sourceName, maxItems = 6) {
  const items = [];
  const blocks = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of blocks.slice(0, maxItems)) {
    const titleM = block.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkHrefM = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    const linkTagM = block.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const dateM = block.match(/<(pubDate|updated|published)[^>]*>([\s\S]*?)<\/\1>/i);
    const title = decodeXmlEntities(stripTags(titleM?.[1] || ''));
    const link = decodeXmlEntities(stripTags(linkHrefM?.[1] || linkTagM?.[1] || '')).trim();
    const date = stripTags(dateM?.[2] || '');
    if (title && /^https?:\/\//i.test(link)) {
      items.push({ source: sourceName, title, link, date });
    }
  }
  return items;
}

async function fetchWithTimeout(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Kizilelma-Global-Monitor/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(id);
  }
}

async function collectLiveFeeds() {
  const feeds = [
    { name: 'UK FCDO Travel', url: 'https://www.gov.uk/foreign-travel-advice.atom' },
    { name: 'US State Dept', url: 'https://travel.state.gov/_res/rss/TAsTWs.xml' },
    { name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
    { name: 'VeryansınTV Dünya', url: 'https://www.veryansintv.com/dunya/feed' },
    // Erdem Atay'ın kendi kanalı (@erdemataytv); haber değil, yorum yayını
    { name: 'Erdem Atay (YouTube, yorum)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCVhWR97enMxtBuxXk5GiwsA',
      // YouTube akışı 503 verirse kanalın kendisine bağlantı gösterilir
      yedek: { title: 'Erdem Atay’ın son yayınları', link: 'https://www.youtube.com/@erdemataytv/videos' } },
    { name: 'War on the Rocks (analiz)', url: 'https://warontherocks.com/feed/' },
    { name: 'Small Wars Journal (analiz)', url: 'https://smallwarsjournal.com/feed/' },
  ];

  const results = await Promise.allSettled(
    feeds.map(async (f) => {
      const xml = await fetchWithTimeout(f.url);
      return parseFeedItems(xml, f.name, 5);
    })
  );

  const items = [];
  const sources = [];
  results.forEach((r, idx) => {
    if (r.status === 'fulfilled' && r.value.length) {
      sources.push({ name: feeds[idx].name, ok: true, count: r.value.length });
      items.push(...r.value);
    } else {
      sources.push({ name: feeds[idx].name, ok: false, count: 0 });
    }
  });

  const online = items.length > 0;
  if (online) {
    feeds.forEach((f, idx) => {
      if (f.yedek && !sources[idx].ok) items.push({ source: f.name, ...f.yedek, date: '' });
    });
  }

  return {
    fetchedAt: new Date().toISOString(),
    online,
    sources,
    items,
  };
}

app.get('/api/kuresel/live', async (req, res) => {
  const force = req.query.refresh === '1';
  const now = Date.now();
  if (!force && liveCache.data && now - liveCache.fetchedAt < liveCache.ttlMs) {
    return res.json({ ...liveCache.data, cached: true });
  }
  try {
    const payload = await collectLiveFeeds();
    liveCache.data = payload;
    liveCache.fetchedAt = now;
    res.json({ ...payload, cached: false });
  } catch (err) {
    res.json({
      fetchedAt: new Date().toISOString(),
      online: false,
      cached: false,
      sources: [],
      items: [],
      error: 'Live feeds unavailable',
    });
  }
});

app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (/\.(csv|zip)$/i.test(filePath)) {
        res.setHeader('Content-Disposition', 'attachment');
      }
    },
  })
);

app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
