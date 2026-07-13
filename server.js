const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

// ── HuggingFace trending models ──────────────────────────────────────────────
app.get('/api/trending-models', async (req, res) => {
  try {
    const url = 'https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=10';
    const r = await fetch(url, {
      headers: { 'Accept': 'application/json' }
    });
    if (!r.ok) throw new Error(`HF API ${r.status}`);
    const data = await r.json();
    const models = data.map(m => ({
      id: m.id,
      likes: m.likes || 0,
      downloads: m.downloads || 0,
      trendingScore: Math.round(m.trendingScore || 0),
      pipeline_tag: m.pipeline_tag || 'other'
    }));
    res.json(models);
  } catch (e) {
    // fallback to cached data
    res.json([
      { id: "tencent/Hy3",                        likes: 736,  downloads: 8700,    trendingScore: 599, pipeline_tag: "text-generation" },
      { id: "empero-ai/Qwythos-9B-GGUF",          likes: 2054, downloads: 2000000, trendingScore: 407, pipeline_tag: "image-text-to-text" },
      { id: "zai-org/GLM-5.2",                    likes: 3866, downloads: 441400,  trendingScore: 304, pipeline_tag: "text-generation" },
      { id: "bottlecapai/ThinkingCap-27B",         likes: 272,  downloads: 4500,    trendingScore: 263, pipeline_tag: "image-text-to-text" },
      { id: "conradlocke/krea2-identity-edit",     likes: 218,  downloads: 0,       trendingScore: 217, pipeline_tag: "image-to-image" },
      { id: "InternScience/Agents-A1",             likes: 511,  downloads: 29000,   trendingScore: 200, pipeline_tag: "text-generation" },
      { id: "froggeric/Qwen-Fixed-Chat-Templates", likes: 872,  downloads: 0,       trendingScore: 198, pipeline_tag: "text-generation" },
      { id: "baidu/Unlimited-OCR",                likes: 1951, downloads: 1400000, trendingScore: 178, pipeline_tag: "image-text-to-text" },
      { id: "GnLOLot/MiniCPM5-1B-GGUF",           likes: 206,  downloads: 49300,   trendingScore: 154, pipeline_tag: "text-generation" },
      { id: "unsloth/DeepSeek-V4-Flash-GGUF",     likes: 156,  downloads: 44600,   trendingScore: 150, pipeline_tag: "other" }
    ]);
  }
});

// ── AI News via GNews public RSS ─────────────────────────────────────────────
app.get('/api/news', async (req, res) => {
  try {
    const url = 'https://news.google.com/rss/search?q=artificial+intelligence+AI&hl=en-US&gl=US&ceid=US:en';
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!r.ok) throw new Error(`News ${r.status}`);
    const xml = await r.text();
    const items = [];
    const itemRx = /<item>([\s\S]*?)<\/item>/g;
    let m;
    while ((m = itemRx.exec(xml)) !== null && items.length < 8) {
      const block = m[1];
      const title   = (/<title><!\[CDATA\[(.*?)\]\]><\/title>/.exec(block) || [])[1]
                   || (/<title>(.*?)<\/title>/.exec(block) || [])[1] || '';
      const link    = (/<link>(.*?)<\/link>/.exec(block) || [])[1] || '';
      const pubDate = (/<pubDate>(.*?)<\/pubDate>/.exec(block) || [])[1] || '';
      const source  = (/<source[^>]*>(.*?)<\/source>/.exec(block) || [])[1] || 'Google News';
      const desc    = (/<description><!\[CDATA\[(.*?)\]\]><\/description>/.exec(block) || [])[1]
                   || (/<description>(.*?)<\/description>/.exec(block) || [])[1] || '';
      // strip HTML tags from description
      const snippet = desc.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').slice(0, 180);
      if (title) items.push({ title: title.trim(), source: source.trim(), date: pubDate, snippet, url: link });
    }
    res.json(items);
  } catch (e) {
    res.json([
      { title: "S.Korea flags record 2027 budget as AI chip boom lifts revenues", source: "Reuters", date: "41 min ago", snippet: "South Korea said on Monday it would draw up record budget spending of more than 800 trillion won ($530B) for fiscal 2027, supported by the AI chip boom.", url: "https://www.reuters.com" },
      { title: "Campaign text messages could soon get more effective — and annoying", source: "NPR", date: "22 hours ago", snippet: "Taught to sound like a candidate, AI bots are engaging voters with personalized text messages.", url: "https://www.npr.org" },
      { title: "When managing money, take a chatbot's 'confidence' with a grain of salt", source: "PBS", date: "12 hours ago", snippet: "19% of U.S. adults said they lost more than $100 by following financial advice from an AI chatbot.", url: "https://www.pbs.org" },
      { title: "StockWatch: Insilico Projects Profit as AI-Developed Lead Moves to Phase III", source: "GEN", date: "11 hours ago", snippet: "Insilico Medicine projects profitability as its AI-developed drug candidate moves to Phase III trials.", url: "https://www.genengnews.com" },
      { title: "The Week in Breakingviews: Causes of correlation", source: "Breakingviews", date: "9 hours ago", snippet: "Despite renewed hostilities in the Strait of Hormuz, investors remain obsessed with artificial intelligence.", url: "https://www.breakingviews.com" },
      { title: "For good AI policy, look to this law school", source: "The Princetonian", date: "4 hours ago", snippet: "The University of Chicago Law School released a memo detailing how the school intends to transform its pedagogy with AI.", url: "https://www.dailyprincetonian.com" },
      { title: "Human intelligence and higher education in the AI era", source: "NJBIZ", date: "3 hours ago", snippet: "Caldwell University's president explains why AI makes higher education and ethical leadership more valuable.", url: "https://njbiz.com" },
      { title: "AI-developed drug enters Phase III — Insilico Medicine leads the charge", source: "BioTech Daily", date: "5 hours ago", snippet: "The latest milestone in AI-driven pharmaceutical research shows the technology maturing into clinical settings.", url: "#" }
    ]);
  }
});

// ── HQ Locations (static — coordinates won't change) ────────────────────────
app.get('/api/hq-locations', (_req, res) => {
  res.json([
    { name: "OpenAI",         city: "San Francisco, CA", lat: 37.7749,  lng: -122.4194, color: "#10a37f", founded: 2015 },
    { name: "Anthropic",      city: "San Francisco, CA", lat: 37.7840,  lng: -122.4080, color: "#c76c3f", founded: 2021 },
    { name: "Google DeepMind",city: "London, UK",        lat: 51.5074,  lng: -0.1278,   color: "#4285f4", founded: 2010 },
    { name: "Meta AI",        city: "Menlo Park, CA",    lat: 37.4530,  lng: -122.1817, color: "#0668e1", founded: 2013 },
    { name: "Mistral AI",     city: "Paris, France",     lat: 48.8566,  lng: 2.3522,    color: "#f97316", founded: 2023 }
  ]);
});

app.listen(PORT, () => console.log(`AI Trends Dashboard running on http://localhost:${PORT}`));
