'use strict';

const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store: shortCode -> { shortCode, originalUrl, createdAt, clickCount }
const store = new Map();

// Helpers
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function generateCode() {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return code;
}

function isValidUrl(str) {
  try {
    const u = new URL(str);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

// POST /api/shorten
app.post('/api/shorten', (req, res) => {
  const { url, customAlias } = req.body;

  if (!url || !isValidUrl(url)) {
    return res.status(400).json({ error: 'Invalid or missing URL. Must be a valid http/https URL.' });
  }

  let shortCode;

  if (customAlias !== undefined && customAlias !== null && customAlias !== '') {
    const alias = String(customAlias).trim();
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(alias)) {
      return res.status(400).json({ error: 'Custom alias may only contain letters, numbers, hyphens and underscores (1–32 chars).' });
    }
    if (store.has(alias)) {
      return res.status(409).json({ error: `Alias "${alias}" is already taken.` });
    }
    shortCode = alias;
  } else {
    // Generate a unique 6-char code
    let attempts = 0;
    do {
      shortCode = generateCode();
      attempts++;
      if (attempts > 100) {
        return res.status(500).json({ error: 'Could not generate a unique short code. Try again.' });
      }
    } while (store.has(shortCode));
  }

  const entry = {
    shortCode,
    originalUrl: url,
    createdAt: new Date().toISOString(),
    clickCount: 0,
  };
  store.set(shortCode, entry);

  return res.status(201).json(entry);
});

// GET /api/links — all links, sorted by clickCount desc
app.get('/api/links', (req, res) => {
  const links = Array.from(store.values()).sort((a, b) => b.clickCount - a.clickCount);
  return res.json(links);
});

// DELETE /api/links/:shortCode
app.delete('/api/links/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  if (!store.has(shortCode)) {
    return res.status(404).json({ error: 'Short code not found.' });
  }
  store.delete(shortCode);
  return res.status(200).json({ message: `Deleted "${shortCode}".` });
});

// GET /:shortCode — redirect
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const entry = store.get(shortCode);
  if (!entry) {
    return res.status(404).json({ error: 'Short code not found.' });
  }
  entry.clickCount += 1;
  return res.redirect(302, entry.originalUrl);
});

// Export for testing; only listen when run directly
const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`URL shortener running on http://localhost:${PORT}`));
}

module.exports = { app, store };
