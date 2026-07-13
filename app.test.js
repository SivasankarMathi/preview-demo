const request = require('supertest');
const app = require('./app');
const links = require('./store');

// Clear the in-memory store before each test for isolation
beforeEach(() => links.clear());

// ── POST /api/shorten ─────────────────────────────────────────────────────────

describe('POST /api/shorten', () => {
  test('returns 201 and entry for a valid URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    expect(res.status).toBe(201);
    expect(res.body.originalUrl).toBe('https://example.com');
    expect(res.body.shortCode).toHaveLength(6);
    expect(res.body.clickCount).toBe(0);
    expect(res.body.createdAt).toBeDefined();
  });

  test('short code is alphanumeric 6 chars', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    expect(res.body.shortCode).toMatch(/^[A-Za-z0-9]{6}$/);
  });

  test('returns 400 for a missing URL', async () => {
    const res = await request(app).post('/api/shorten').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 for a non-http(s) URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'ftp://example.com' });
    expect(res.status).toBe(400);
  });

  test('returns 400 for a plain string that is not a URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'not-a-url' });
    expect(res.status).toBe(400);
  });

  test('uses customAlias when provided', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'my-link' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toBe('my-link');
  });

  test('returns 409 when customAlias is already taken', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'dup' });

    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://other.com', customAlias: 'dup' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/taken/i);
  });

  test('returns 400 for a customAlias with invalid characters', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'bad alias!' });
    expect(res.status).toBe(400);
  });

  test('ignores empty string customAlias and generates a code', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: '' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toHaveLength(6);
  });
});

// ── GET /:shortCode ───────────────────────────────────────────────────────────

describe('GET /:shortCode', () => {
  test('redirects to the original URL with 302', async () => {
    const { body } = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    const res = await request(app).get(`/${body.shortCode}`);
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://example.com');
  });

  test('increments clickCount on each redirect', async () => {
    const { body } = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    await request(app).get(`/${body.shortCode}`);
    await request(app).get(`/${body.shortCode}`);

    const listRes = await request(app).get('/api/links');
    const entry = listRes.body.find(l => l.shortCode === body.shortCode);
    expect(entry.clickCount).toBe(2);
  });

  test('returns 404 for unknown short code', async () => {
    const res = await request(app).get('/nonexistent');
    expect(res.status).toBe(404);
  });
});

// ── GET /api/links ────────────────────────────────────────────────────────────

describe('GET /api/links', () => {
  test('returns an empty array when no links exist', async () => {
    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('returns all created links', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com' });

    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('sorts links by clickCount descending', async () => {
    const r1 = await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'aaa' });
    const r2 = await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'bbb' });

    // Click "aaa" once, "bbb" three times
    await request(app).get('/aaa');
    await request(app).get('/bbb');
    await request(app).get('/bbb');
    await request(app).get('/bbb');

    const res = await request(app).get('/api/links');
    expect(res.body[0].shortCode).toBe('bbb');
    expect(res.body[1].shortCode).toBe('aaa');
  });
});

// ── DELETE /api/links/:shortCode ──────────────────────────────────────────────

describe('DELETE /api/links/:shortCode', () => {
  test('deletes an existing link and returns 204', async () => {
    const { body } = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    const del = await request(app).delete(`/api/links/${body.shortCode}`);
    expect(del.status).toBe(204);

    const listRes = await request(app).get('/api/links');
    expect(listRes.body).toHaveLength(0);
  });

  test('returns 404 when deleting a non-existent link', async () => {
    const res = await request(app).delete('/api/links/ghost1');
    expect(res.status).toBe(404);
  });

  test('deleted link returns 404 on redirect', async () => {
    const { body } = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    await request(app).delete(`/api/links/${body.shortCode}`);

    const res = await request(app).get(`/${body.shortCode}`);
    expect(res.status).toBe(404);
  });
});
