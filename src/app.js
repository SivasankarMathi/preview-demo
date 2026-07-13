const express = require('express');
const path = require('path');
const links = require('./store');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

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
    return res.status(400).json({ error: 'Invalid URL. Must be a valid http/https URL.' });
  }

  let shortCode = customAlias ? customAlias.trim() : null;

  if (shortCode) {
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(shortCode)) {
      return res.status(400).json({ error: 'Custom alias must be 1–32 alphanumeric, hyphen, or underscore characters.' });
    }
    if (links.has(shortCode)) {
      return res.status(409).json({ error: `Alias "${shortCode}" is already taken.` });
    }
  } else {
    // Generate a unique 6-char code
    let attempts = 0;
    do {
      shortCode = generateCode();
      attempts++;
      if (attempts > 100) {
        return res.status(500).json({ error: 'Could not generate a unique short code.' });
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
  const sorted = Array.from(links.values()).sort((a, b) => b.clickCount - a.clickCount);
  res.json(sorted);
});

// DELETE /api/links/:shortCode
app.delete('/api/links/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  if (!links.has(shortCode)) {
    return res.status(404).json({ error: 'Short code not found.' });
  }
  links.delete(shortCode);
  res.status(204).send();
});

// GET /:shortCode — redirect (must be last to avoid swallowing API routes)
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const entry = links.get(shortCode);
  if (!entry) {
    return res.status(404).json({ error: 'Short code not found.' });
  }
  entry.clickCount += 1;
  res.redirect(302, entry.originalUrl);
});

module.exports = app;
