const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || '';

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

function readMockJson(filename) {
  const mockPath = path.join(__dirname, 'mock', filename);
  try {
    const content = fs.readFileSync(mockPath, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    return null;
  }
}

function normalizeItems(items) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => {
    const snippet = item.snippet || {};
    const videoId = (item.id && (item.id.videoId || item.id)) || item.videoId || '';
    const thumbnails = snippet.thumbnails || {};
    const thumbnail = (thumbnails.medium && thumbnails.medium.url) || (thumbnails.default && thumbnails.default.url) || '';
    return {
      videoId,
      title: snippet.title || '',
      channelTitle: snippet.channelTitle || '',
      publishedAt: snippet.publishedAt || '',
      thumbnail,
      description: snippet.description || ''
    };
  });
}

async function fetchJson(url) {
  if (!globalThis.fetch) {
    return null;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

app.get('/api/trending', async (req, res) => {
  let data = null;
  if (YOUTUBE_API_KEY && globalThis.fetch) {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=24&regionCode=FR&key=${YOUTUBE_API_KEY}`;
    data = await fetchJson(url);
  }
  if (!data) {
    data = { items: readMockJson('trending.json') || [] };
  }
  const items = normalizeItems(data.items || []);
  res.json({ items });
});

app.get('/api/search', async (req, res) => {
  const q = (req.query.q || '').toString();
  let data = null;
  if (YOUTUBE_API_KEY && globalThis.fetch && q) {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=24&q=${encodeURIComponent(q)}&key=${YOUTUBE_API_KEY}`;
    data = await fetchJson(url);
  }
  if (!data) {
    data = { items: readMockJson('search.json') || [] };
  }
  const items = normalizeItems(data.items || []);
  res.json({ items });
});

app.get('/api/videos/:id', async (req, res) => {
  const id = req.params.id;
  let item = null;
  if (YOUTUBE_API_KEY && globalThis.fetch && id) {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${encodeURIComponent(id)}&key=${YOUTUBE_API_KEY}`;
    const data = await fetchJson(url);
    const first = data && Array.isArray(data.items) ? data.items[0] : null;
    if (first) {
      const [normalized] = normalizeItems([first]);
      item = {
        ...normalized,
        statistics: first.statistics || {},
        contentDetails: first.contentDetails || {}
      };
    }
  }
  if (!item) {
    const mock = readMockJson('video_detail.json') || {};
    item = mock[id] || null;
  }
  if (!item) {
    return res.status(404).json({ error: 'Video not found' });
  }
  res.json(item);
});

// Serve static frontend if present
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
  app.get('*', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
