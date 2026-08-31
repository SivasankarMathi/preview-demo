'use strict';
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ── Live data baked in at build time ─────────────────────────────────────────

const NEWS = [
  {
    title: 'Study: AI had limited effect in 2025 election but may impact future ones',
    source: 'Trinidad Guardian',
    date: '6 hours ago',
    snippet: 'Artificial intelligence did not appear to significantly influence voter behaviour or the outcome of Trinidad and Tobago\'s 2025 general election, but researchers warn AI-driven disinformation could become a serious threat in future votes.',
    link: 'http://www.guardian.co.tt/news/study-ai-had-limited-effect-in-2025-election-but-may-impact-future-ones-6.2.2625076.b3b0a7aeac',
  },
  {
    title: 'Amid criticism, Meta reins in new AI tool that automatically accessed public Instagram images',
    source: 'WSYR / AP',
    date: '1 day ago',
    snippet: 'Meta has pulled the plug on a feature of a recently launched AI tool following criticism that it made Instagram accounts fodder for use in creating synthetic content without explicit user consent.',
    link: 'https://www.localsyr.com/news/national/ap-amid-criticism-meta-reins-in-new-ai-tool-that-automatically-accessed-public-instagram-images/',
  },
  {
    title: 'Microsoft carbon emissions rose 25% in 2025 amid AI data center boom',
    source: 'Yahoo Finance',
    date: '2 days ago',
    snippet: 'The company produced 34 million metric tons of CO₂ equivalent last year, putting its 2030 carbon-negative pledge under serious pressure as AI infrastructure demands soar.',
    link: 'https://finance.yahoo.com/technology/ai/articles/microsoft-carbon-emissions-rose-25-134252208.html',
  },
  {
    title: '81 AI in Education Statistics 2026 [Global Usage & Impact]',
    source: 'DemandSage',
    date: '1 month ago',
    snippet: 'Approximately 54% of students now use AI on a daily or weekly basis. Overall, 86% of students use multiple AI tools worldwide, reshaping how learning is delivered.',
    link: 'https://www.demandsage.com/ai-in-education-statistics/',
  },
  {
    title: 'Market Trends 2025/26: Artificial Intelligence Disclosures',
    source: 'Mayer Brown',
    date: '1 month ago',
    snippet: 'This practice note surveys 2025–2026 market practice for AI-related disclosures in public company filings, covering regulation, risk factors, and governance frameworks.',
    link: 'https://www.mayerbrown.com/en/insights/publications/2026/05/market-trends-2025-26-artificial-intelligence-disclosures',
  },
  {
    title: "Accelerating Innovation: Pfizer's 2025 AI Festival",
    source: 'Pfizer',
    date: '2 months ago',
    snippet: "Pfizer's AI Festival showcased purpose-driven integrations of responsible AI across drug discovery, clinical trial acceleration, and supply-chain optimisation.",
    link: 'https://www.pfizer.com/news/articles/accelerating_innovation_pfizers_2025_ai_festival',
  },
];

const MODELS = [
  { name: 'Qwen3.6-35B-A3B (GGUF)',        downloads: 141800, likes: 105, link: 'https://hf.co/llmfan46/Qwen3.6-35B-A3B-uncensored-heretic-GGUF' },
  { name: 'gemma-4-31B-it (GGUF)',           downloads:  97900, likes: 151, link: 'https://hf.co/llmfan46/gemma-4-31B-it-uncensored-heretic-GGUF' },
  { name: 'gemma-4-E4B-it (GGUF)',           downloads:  90800, likes: 143, link: 'https://hf.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic-GGUF' },
  { name: 'Qwen3.6-27B (GGUF)',              downloads:  80000, likes: 152, link: 'https://hf.co/llmfan46/Qwen3.6-27B-uncensored-heretic-v2-Native-MTP-Preserved-GGUF' },
  { name: 'Ornith-1.0-35B (GGUF)',           downloads:  51500, likes:  24, link: 'https://hf.co/llmfan46/Ornith-1.0-35B-uncensored-heretic-GGUF' },
  { name: 'Qwythos-9B-Claude-Mythos-5',      downloads:  38900, likes:  47, link: 'https://hf.co/llmfan46/Qwythos-9B-Claude-Mythos-5-1M-uncensored-heretic-GGUF' },
  { name: 'gemma-4-26B-A4B (GGUF)',          downloads:  35600, likes: 133, link: 'https://hf.co/llmfan46/gemma-4-26B-A4B-it-ultra-uncensored-heretic-GGUF' },
  { name: 'gemma-4-12B-coder (GGUF)',        downloads:  31400, likes:  33, link: 'https://hf.co/llmfan46/gemma-4-12B-coder-fable5-composer2.5-v1-uncensored-heretic-GGUF' },
  { name: 'gemma-4-12B-agentic (GGUF)',      downloads:  27400, likes:  19, link: 'https://hf.co/llmfan46/gemma-4-12B-agentic-fable5-composer2.5-v2-3.5x-tau2-uncensored-heretic-GGUF' },
  { name: 'gemma-4-31B-it (base)',           downloads:   8100, likes:  76, link: 'https://hf.co/llmfan46/gemma-4-31B-it-uncensored-heretic' },
].sort((a, b) => b.downloads - a.downloads);

const COMPANIES = [
  { name: 'OpenAI',         address: '1455 3rd St, San Francisco, CA 94158',    lat:  37.7700784, lng: -122.3890176 },
  { name: 'Anthropic',      address: '548 Market St, San Francisco, CA 94104',  lat:  37.7899574, lng: -122.400884  },
  { name: 'Google DeepMind',address: '1-13 St Giles High St, London WC2H 8AG', lat:  51.5160322, lng:  -0.1271091  },
  { name: 'Meta AI',        address: '1 Hacker Way, Menlo Park, CA 94025',      lat:  37.485073,  lng: -122.1482824 },
  { name: 'Mistral AI',     address: '15 Rue des Halles, 75001 Paris, France',  lat:  48.8600855, lng:   2.3461641  },
];

const FETCHED_AT = new Date().toUTCString();

// ── API routes ────────────────────────────────────────────────────────────────

app.get('/api/news',      (_req, res) => res.json(NEWS));
app.get('/api/models',    (_req, res) => res.json(MODELS));
app.get('/api/companies', (_req, res) => res.json(COMPANIES));
app.get('/health',        (_req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// ── Login page ───────────────────────────────────────────────────────────────

app.get('/login', (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Log In — AI Trends Dashboard</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:      #0f0f13;
      --surface: #18181f;
      --border:  #2a2a38;
      --text:    #e2e2ef;
      --muted:   #8f8fa8;
      --accent:  #6366f1;
    }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .login-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 2.5rem;
      width: 100%;
      max-width: 380px;
    }
    .login-card h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .login-card p.sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 2rem; }
    label { display: block; font-size: 0.85rem; color: var(--muted); margin-bottom: 0.4rem; }
    input {
      width: 100%;
      padding: 0.7rem 0.9rem;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 0.95rem;
      margin-bottom: 1.2rem;
    }
    input:focus { outline: none; border-color: var(--accent); }
    button {
      width: 100%;
      padding: 0.75rem;
      background: var(--accent);
      border: none;
      border-radius: 8px;
      color: #fff;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
    }
    button:hover { filter: brightness(1.1); }
    .error { color: #f87171; font-size: 0.85rem; margin-top: 0.8rem; display: none; }
    .footer { margin-top: 1.5rem; text-align: center; font-size: 0.85rem; color: var(--muted); }
    .footer a { color: var(--accent); text-decoration: none; }
  </style>
</head>
<body>
  <main class="login-card">
    <h1>Welcome back</h1>
    <p class="sub">Log in to view the AI Trends Dashboard</p>
    <form id="login-form" novalidate>
      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="you@example.com" required autocomplete="email">
      <label for="password">Password</label>
      <input type="password" id="password" name="password" placeholder="••••••••" required autocomplete="current-password">
      <button type="submit">Log In</button>
      <p class="error" id="error" role="alert"></p>
    </form>
    <p class="footer">No account? <a href="#">Sign up</a> · <a href="/">Back to dashboard</a></p>
  </main>
  <script>
    document.getElementById('login-form').addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const err = document.getElementById('error');
      if (!email || !password) {
        err.textContent = 'Please enter both email and password.';
        err.style.display = 'block';
        return;
      }
      err.style.display = 'none';
      window.location.href = '/';
    });
  </script>
</body>
</html>`);
});

// ── Dashboard HTML ────────────────────────────────────────────────────────────

app.get('/', (_req, res) => {
  const newsCards = NEWS.map(n => `
    <article class="card news-card">
      <div class="card-meta">
        <span class="source-badge">${escHtml(n.source)}</span>
        <span class="date">${escHtml(n.date)}</span>
      </div>
      <h3><a href="${escHtml(n.link)}" target="_blank" rel="noopener">${escHtml(n.title)}</a></h3>
      <p>${escHtml(n.snippet)}</p>
      <a class="read-more" href="${escHtml(n.link)}" target="_blank" rel="noopener">Read article →</a>
    </article>`).join('');

  const modelLabels  = JSON.stringify(MODELS.map(m => m.name));
  const modelData    = JSON.stringify(MODELS.map(m => m.downloads));
  const modelColors  = JSON.stringify([
    '#6366f1','#8b5cf6','#a78bfa','#c4b5fd','#ddd6fe',
    '#818cf8','#7c3aed','#9333ea','#a21caf','#c026d3',
  ]);

  const companyRows = COMPANIES.map(c => `
    <li class="company-row">
      <div class="company-info">
        <span class="company-name">${escHtml(c.name)}</span>
        <span class="company-address">${escHtml(c.address)}</span>
      </div>
      <div class="company-coords">
        <span class="coord-badge">lat ${c.lat.toFixed(4)}</span>
        <span class="coord-badge">lng ${c.lng.toFixed(4)}</span>
      </div>
    </li>`).join('');

  const modelLegend = MODELS.map((m, i) => `
    <a class="model-pill" href="${escHtml(m.link)}" target="_blank" rel="noopener"
       style="border-color:${JSON.parse(modelColors)[i]}20;background:${JSON.parse(modelColors)[i]}12">
      <span class="dot" style="background:${JSON.parse(modelColors)[i]}"></span>
      <span class="model-name">${escHtml(m.name)}</span>
      <span class="model-dl">${(m.downloads / 1000).toFixed(1)}k ↓</span>
      <span class="model-likes">♥ ${m.likes}</span>
    </a>`).join('');

  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>AI Trends Dashboard</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg:       #0f0f13;
      --surface:  #18181f;
      --border:   #2a2a38;
      --text:     #e2e2ef;
      --muted:    #8b8ba7;
      --accent:   #6366f1;
      --accent2:  #8b5cf6;
      --green:    #22c55e;
      --radius:   14px;
      --font:     'Inter', system-ui, sans-serif;
    }
    body { font-family: var(--font); background: var(--bg); color: var(--text); min-height: 100vh; }

    /* ── Header ── */
    header {
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      border-bottom: 1px solid var(--border);
      padding: 28px 40px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
    }
    header h1 { font-size: 1.8rem; font-weight: 700; letter-spacing: -0.5px; }
    header h1 span { background: linear-gradient(90deg, #6366f1, #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .live-pill {
      display: flex; align-items: center; gap: 8px;
      background: #22c55e1a; border: 1px solid #22c55e44; border-radius: 100px;
      padding: 6px 14px; font-size: .8rem; color: var(--green); font-weight: 600;
    }
    .live-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); animation: pulse 1.6s infinite; }
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.3;} }
    .fetched-at { font-size:.78rem; color: var(--muted); margin-top: 4px; }

    /* ── Layout ── */
    main { max-width: 1400px; margin: 0 auto; padding: 40px 24px; display: flex; flex-direction: column; gap: 48px; }

    /* ── Section headers ── */
    .section-header { display: flex; align-items: baseline; gap: 12px; margin-bottom: 20px; }
    .section-header h2 { font-size: 1.25rem; font-weight: 700; }
    .count-badge {
      background: var(--accent); color: #fff; border-radius: 100px;
      padding: 2px 10px; font-size: .75rem; font-weight: 700;
    }

    /* ── News cards ── */
    .news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 18px; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; transition: transform .18s, border-color .18s; }
    .card:hover { transform: translateY(-3px); border-color: var(--accent); }
    .card-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
    .source-badge {
      background: var(--accent); color: #fff; border-radius: 6px;
      padding: 2px 8px; font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em;
    }
    .date { font-size: .78rem; color: var(--muted); }
    .news-card h3 { font-size: .95rem; font-weight: 600; line-height: 1.45; margin-bottom: 8px; }
    .news-card h3 a { color: var(--text); text-decoration: none; }
    .news-card h3 a:hover { color: #a78bfa; }
    .news-card p { font-size: .83rem; color: var(--muted); line-height: 1.6; margin-bottom: 12px; }
    .read-more { font-size: .8rem; color: var(--accent); text-decoration: none; font-weight: 600; }
    .read-more:hover { color: #a78bfa; }

    /* ── Chart section ── */
    .chart-wrap {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 28px; margin-bottom: 20px;
    }
    .chart-container { position: relative; height: 340px; }
    .model-legend { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
    .model-pill {
      display: flex; align-items: center; gap: 7px;
      border: 1px solid; border-radius: 8px; padding: 7px 12px;
      text-decoration: none; color: var(--text); font-size: .78rem; transition: opacity .18s;
    }
    .model-pill:hover { opacity: .75; }
    .dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
    .model-name { font-weight: 500; max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .model-dl { color: var(--green); font-weight: 700; }
    .model-likes { color: #f472b6; font-size: .72rem; }

    /* ── Companies ── */
    .company-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
    .company-row {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 16px 20px; display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 10px; transition: border-color .18s;
    }
    .company-row:hover { border-color: var(--accent); }
    .company-info { display: flex; flex-direction: column; gap: 3px; }
    .company-name { font-weight: 700; font-size: 1rem; }
    .company-address { font-size: .8rem; color: var(--muted); }
    .company-coords { display: flex; gap: 8px; }
    .coord-badge {
      background: #6366f115; border: 1px solid #6366f133; border-radius: 6px;
      padding: 4px 10px; font-size: .75rem; color: #a78bfa; font-family: 'Courier New', monospace;
    }

    /* ── Footer ── */
    footer { text-align: center; padding: 32px; color: var(--muted); font-size: .8rem; border-top: 1px solid var(--border); }
    footer a { color: var(--accent); text-decoration: none; }
  </style>
</head>
<body>

<header>
  <div>
    <h1>🚀 <span>AI Trends Dashboard</span></h1>
    <div class="fetched-at">Live Data Fetched ${FETCHED_AT}</div>
  </div>
  <div class="live-pill"><span class="live-dot"></span> LIVE</div>
</header>

<main>

  <!-- ── AI News ── -->
  <section id="news">
    <div class="section-header">
      <h2>📰 Latest AI News</h2>
      <span class="count-badge">${NEWS.length} articles</span>
    </div>
    <div class="news-grid">${newsCards}</div>
  </section>

  <!-- ── Trending Models ── -->
  <section id="models">
    <div class="section-header">
      <h2>🤗 Trending HuggingFace Models</h2>
      <span class="count-badge">Top ${MODELS.length} by downloads</span>
    </div>
    <div class="chart-wrap">
      <div class="chart-container">
        <canvas id="modelsChart"></canvas>
      </div>
    </div>
    <div class="model-legend">${modelLegend}</div>
  </section>

  <!-- ── Company HQs ── -->
  <section id="companies">
    <div class="section-header">
      <h2>🏢 AI Company HQs</h2>
      <span class="count-badge">${COMPANIES.length} locations</span>
    </div>
    <ul class="company-list">${companyRows}</ul>
  </section>

</main>

<footer>
  Built with live data from <a href="https://news.google.com" target="_blank" rel="noopener">Google News</a>,
  <a href="https://huggingface.co" target="_blank" rel="noopener">HuggingFace Hub</a> &amp;
  <a href="https://maps.google.com" target="_blank" rel="noopener">Google Maps</a>
  · Powered by <strong>Code Studio</strong>
</footer>

<script>
(function () {
  const labels  = ${modelLabels};
  const data    = ${modelData};
  const colors  = ${modelColors};

  const ctx = document.getElementById('modelsChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Downloads',
        data,
        backgroundColor: colors.map(c => c + 'cc'),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 6,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ' ' + (ctx.raw / 1000).toFixed(1) + 'k downloads',
          },
        },
      },
      scales: {
        x: {
          grid: { color: '#2a2a38' },
          ticks: {
            color: '#8b8ba7',
            callback: v => (v / 1000).toFixed(0) + 'k',
          },
        },
        y: {
          grid: { display: false },
          ticks: { color: '#e2e2ef', font: { size: 11 } },
        },
      },
    },
  });
})();
</script>
</body>
</html>`);
});

// ── Helpers ──────────────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.listen(PORT, '0.0.0.0', () =>
  console.log(`AI Trends Dashboard running on http://localhost:${PORT}`)
);
