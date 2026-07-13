const request = require('supertest');
const app     = require('../app');
const store   = require('../store');

// Reset the store before every test for isolation
beforeEach(() => store.clear());

// ─────────────────────────────────────────────
// POST /api/shorten
// ─────────────────────────────────────────────
describe('POST /api/shorten', () => {
  test('201 — creates a short link with auto-generated code', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      originalUrl: 'https://example.com',
      clickCount: 0,
    });
    expect(res.body.shortCode).toHaveLength(6);
    expect(res.body.createdAt).toBeDefined();
  });

  test('201 — creates a short link with a custom alias', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'myAlias' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toBe('myAlias');
  });

  test('400 — rejects a missing URL', async () => {
    const res = await request(app).post('/api/shorten').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/invalid url/i);
  });

  test('400 — rejects a non-http(s) URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'ftp://example.com' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/invalid url/i);
  });

  test('400 — rejects a plain-text non-URL string', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'not-a-url' });
    expect(res.status).toBe(400);
  });

  test('400 — rejects a custom alias with invalid characters', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'bad alias!' });
    expect(res.status).toBe(400);
  });

  test('409 — returns 409 when custom alias already taken', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'taken' });

    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://other.com', customAlias: 'taken' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/alias already taken/i);
  });
});

// ─────────────────────────────────────────────
// GET /:shortCode  (redirect)
// ─────────────────────────────────────────────
describe('GET /:shortCode', () => {
  test('302 — redirects to original URL and increments clickCount', async () => {
    const create = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'redir' });

    expect(create.status).toBe(201);

    const res = await request(app).get('/redir');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://example.com');

    // Verify click count incremented
    const links = await request(app).get('/api/links');
    const entry = links.body.find(l => l.shortCode === 'redir');
    expect(entry.clickCount).toBe(1);
  });

  test('404 — returns 404 for unknown short code', async () => {
    const res = await request(app).get('/doesnotexist');
    expect(res.status).toBe(404);
  });
});

// ─────────────────────────────────────────────
// GET /api/links
// ─────────────────────────────────────────────
describe('GET /api/links', () => {
  test('returns empty array when no links exist', async () => {
    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('returns all created links', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'aaa' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'bbb' });

    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('returns links sorted by clickCount descending', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'low' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'high' });

    // Click 'high' twice
    await request(app).get('/high');
    await request(app).get('/high');

    const res = await request(app).get('/api/links');
    expect(res.body[0].shortCode).toBe('high');
    expect(res.body[0].clickCount).toBe(2);
    expect(res.body[1].shortCode).toBe('low');
  });
});

// ─────────────────────────────────────────────
// DELETE /api/links/:shortCode
// ─────────────────────────────────────────────
describe('DELETE /api/links/:shortCode', () => {
  test('200 — deletes an existing short link', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'del' });

    const res = await request(app).delete('/api/links/del');
    expect(res.status).toBe(200);

    const links = await request(app).get('/api/links');
    expect(links.body.find(l => l.shortCode === 'del')).toBeUndefined();
  });

  test('404 — returns 404 when deleting a non-existent link', async () => {
    const res = await request(app).delete('/api/links/ghost');
    expect(res.status).toBe(404);
  });
});
