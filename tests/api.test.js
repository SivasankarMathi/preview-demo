'use strict';

const request = require('supertest');
const { app, store } = require('../server');

// Reset the in-memory store before every test
beforeEach(() => store.clear());

// ─── POST /api/shorten ────────────────────────────────────────────────────────

describe('POST /api/shorten', () => {
  test('returns 201 with entry for a valid URL', async () => {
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

  test('generated short code is alphanumeric', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toMatch(/^[A-Za-z0-9]{6}$/);
  });

  test('accepts a custom alias', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://openai.com', customAlias: 'openai' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toBe('openai');
  });

  test('returns 409 when custom alias is already taken', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'dupe' });

    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://other.com', customAlias: 'dupe' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/already taken/i);
  });

  test('returns 400 for missing URL', async () => {
    const res = await request(app).post('/api/shorten').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('returns 400 for invalid URL (not http/https)', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'ftp://bad.example.com' });
    expect(res.status).toBe(400);
  });

  test('returns 400 for plain string that is not a URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'not-a-url' });
    expect(res.status).toBe(400);
  });

  test('returns 400 for invalid custom alias characters', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'bad alias!' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/alias/i);
  });

  test('stores the entry in the in-memory store', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://stored.com', customAlias: 'stored' });

    expect(store.has('stored')).toBe(true);
    expect(store.get('stored').originalUrl).toBe('https://stored.com');
  });
});

// ─── GET /:shortCode ──────────────────────────────────────────────────────────

describe('GET /:shortCode', () => {
  test('redirects 302 to the original URL', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://redirect-target.com', customAlias: 'redir' });

    const res = await request(app).get('/redir');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://redirect-target.com');
  });

  test('increments clickCount on redirect', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://clicks.com', customAlias: 'clk' });

    await request(app).get('/clk');
    await request(app).get('/clk');

    expect(store.get('clk').clickCount).toBe(2);
  });

  test('returns 404 for unknown short code', async () => {
    const res = await request(app).get('/doesNotExist');
    expect(res.status).toBe(404);
  });
});

// ─── GET /api/links ───────────────────────────────────────────────────────────

describe('GET /api/links', () => {
  test('returns empty array when no links exist', async () => {
    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('returns all stored links', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'aaa' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'bbb' });

    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  test('sorts links by clickCount descending', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'aaa' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'bbb' });

    // Give bbb 3 clicks, aaa 1 click
    await request(app).get('/bbb');
    await request(app).get('/bbb');
    await request(app).get('/bbb');
    await request(app).get('/aaa');

    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body[0].shortCode).toBe('bbb');
    expect(res.body[1].shortCode).toBe('aaa');
  });

  test('each link has the expected shape', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://shape.com', customAlias: 'shp' });

    const res = await request(app).get('/api/links');
    const link = res.body[0];
    expect(link).toHaveProperty('shortCode', 'shp');
    expect(link).toHaveProperty('originalUrl', 'https://shape.com');
    expect(link).toHaveProperty('clickCount', 0);
    expect(link).toHaveProperty('createdAt');
  });
});

// ─── DELETE /api/links/:shortCode ─────────────────────────────────────────────

describe('DELETE /api/links/:shortCode', () => {
  test('deletes an existing link and returns 200', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://del.com', customAlias: 'del' });

    const res = await request(app).delete('/api/links/del');
    expect(res.status).toBe(200);
    expect(store.has('del')).toBe(false);
  });

  test('returns 404 when deleting a non-existent link', async () => {
    const res = await request(app).delete('/api/links/ghost');
    expect(res.status).toBe(404);
  });

  test('deleted link no longer appears in /api/links', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://gone.com', customAlias: 'gone' });
    await request(app).delete('/api/links/gone');

    const res = await request(app).get('/api/links');
    expect(res.body.find(l => l.shortCode === 'gone')).toBeUndefined();
  });
});
