const express = require('express');
const path = require('path');
const links = require('./store');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── helpers ──────────────────────────────────────────────────────────────────

function isValidUrl(str) {
  try {
    const u = new URL(str);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function randomCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// ── API routes ────────────────────────────────────────────────────────────────

// POST /api/shorten
app.post('/api/shorten', (req, res) => {
  const { url, customAlias } = req.body;

  if (!url || !isValidUrl(url)) {
    return res.status(400).json({ error: 'Invalid or missing URL. Must start with http:// or https://' });
  }

  let shortCode;
  if (customAlias !== undefined && customAlias !== '') {
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(customAlias)) {
      return res.status(400).json({ error: 'Custom alias may only contain letters, numbers, hyphens, and underscores (max 32 chars)' });
    }
    if (links.has(customAlias)) {
      return res.status(409).json({ error: `Alias "${customAlias}" is already taken` });
    }
    shortCode = customAlias;
  } else {
    // Generate unique 6-char code
    let attempts = 0;
    do {
      shortCode = randomCode();
      attempts++;
      if (attempts > 100) {
        return res.status(500).json({ error: 'Could not generate a unique short code' });
      }
    } while (links.has(shortCode));
  }

  const entry = {
    shortCode,
    originalUrl: url,
    createdAt: new Date().toISOString(),
    clickCount: 0,
  };
  links.set(shortCode, entry);

  return res.status(201).json(entry);
});

// GET /api/links
app.get('/api/links', (req, res) => {
  const all = Array.from(links.values()).sort((a, b) => b.clickCount - a.clickCount);
  return res.json(all);
});

// DELETE /api/links/:shortCode
app.delete('/api/links/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  if (!links.has(shortCode)) {
    return res.status(404).json({ error: 'Short link not found' });
  }
  links.delete(shortCode);
  return res.status(204).send();
});

// GET /:shortCode  — must come last so it doesn't shadow API routes
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const entry = links.get(shortCode);
  if (!entry) {
    return res.status(404).json({ error: 'Short link not found' });
  }
  entry.clickCount += 1;
  return res.redirect(302, entry.originalUrl);
});

module.exports = app;
