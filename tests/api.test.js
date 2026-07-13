const request = require('supertest');

// Each test file gets a fresh in-memory store by re-requiring the modules
// We achieve isolation by resetting the store Map before each test.
let app;
let store;

beforeEach(() => {
  // Clear module registry so the store is fresh for every test
  jest.resetModules();
  store = require('../src/store');
  app   = require('../src/app');
});

// ---------------------------------------------------------------------------
// POST /api/shorten
// ---------------------------------------------------------------------------
describe('POST /api/shorten', () => {
  it('returns 201 and a link object for a valid URL', async () => {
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

  it('accepts a custom alias', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'mylink' });

    expect(res.status).toBe(201);
    expect(res.body.shortCode).toBe('mylink');
  });

  it('returns 409 when custom alias is already taken', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'dup' });

    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://another.com', customAlias: 'dup' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/taken/i);
  });

  it('returns 400 for a missing URL', async () => {
    const res = await request(app).post('/api/shorten').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 for a non-http URL (ftp://...)', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'ftp://example.com' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for a plain string that is not a URL', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'not-a-url' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for an invalid custom alias (special chars)', async () => {
    const res = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'bad alias!' });
    expect(res.status).toBe(400);
  });
});

// ---------------------------------------------------------------------------
// GET /:shortCode
// ---------------------------------------------------------------------------
describe('GET /:shortCode', () => {
  it('redirects to the original URL with 302', async () => {
    const create = await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'redir' });

    const res = await request(app).get('/redir');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://example.com');
  });

  it('increments clickCount on each visit', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'clk' });

    await request(app).get('/clk');
    await request(app).get('/clk');

    const list = await request(app).get('/api/links');
    const link = list.body.find(l => l.shortCode === 'clk');
    expect(link.clickCount).toBe(2);
  });

  it('returns 404 for an unknown short code', async () => {
    const res = await request(app).get('/unknownXYZ');
    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// GET /api/links
// ---------------------------------------------------------------------------
describe('GET /api/links', () => {
  it('returns an empty array when no links exist', async () => {
    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns all links sorted by clickCount descending', async () => {
    await request(app).post('/api/shorten').send({ url: 'https://a.com', customAlias: 'aaa' });
    await request(app).post('/api/shorten').send({ url: 'https://b.com', customAlias: 'bbb' });

    // Give 'bbb' 2 clicks, 'aaa' 1 click
    await request(app).get('/bbb');
    await request(app).get('/bbb');
    await request(app).get('/aaa');

    const res = await request(app).get('/api/links');
    expect(res.status).toBe(200);
    expect(res.body[0].shortCode).toBe('bbb');
    expect(res.body[1].shortCode).toBe('aaa');
  });
});

// ---------------------------------------------------------------------------
// DELETE /api/links/:shortCode
// ---------------------------------------------------------------------------
describe('DELETE /api/links/:shortCode', () => {
  it('returns 204 and removes the link', async () => {
    await request(app)
      .post('/api/shorten')
      .send({ url: 'https://example.com', customAlias: 'del' });

    const del = await request(app).delete('/api/links/del');
    expect(del.status).toBe(204);

    const list = await request(app).get('/api/links');
    expect(list.body.find(l => l.shortCode === 'del')).toBeUndefined();
  });

  it('returns 404 when the short code does not exist', async () => {
    const res = await request(app).delete('/api/links/nope');
    expect(res.status).toBe(404);
  });
});
