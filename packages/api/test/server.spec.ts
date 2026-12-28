import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { sign, startHarness, USER_A, USER_B, type Harness } from './harness';

const USER_ID = USER_A;
let h: Harness;
let app: Harness['app'];
let api: Harness['api'];

beforeAll(async () => {
  h = await startHarness();
  ({ app, api } = h);
});

afterAll(() => h.close());

describe('API', () => {
  it('answers the public health check without a token', async () => {
    h.as(null);
    const result = await api.system.health();
    expect(result).toMatchObject({ ok: true, data: { status: 'ok' } });
  });

  it('rejects a user route with no token', async () => {
    h.as(null);
    const result = await api.me.get();
    expect(result).toMatchObject({ ok: false, status: 401, error: { code: 'unauthorized' } });
  });

  it('rejects a token signed with another key, and an expired one', async () => {
    h.as(await sign(USER_ID, { secret: 'a-different-secret-of-sufficient-length!' }));
    expect((await api.me.get()).status).toBe(401);
    h.as(await sign(USER_ID, { expires: '-1m' }));
    expect((await api.me.get()).status).toBe(401);
  });

  it('creates the profile on first sight and returns it', async () => {
    h.as(await sign(USER_ID, { email: 'a@example.com' }));
    const result = await api.me.get();
    expect(result).toMatchObject({
      ok: true,
      data: { id: USER_ID, email: 'a@example.com', displayName: null },
    });
  });

  it('updates the display name and validates the body', async () => {
    h.as(await sign(USER_ID, { email: 'a@example.com' }));
    const updated = await api.me.update({ body: { displayName: 'Ada' } });
    expect(updated).toMatchObject({ ok: true, data: { displayName: 'Ada' } });

    const invalid = await api.me.update({ body: { displayName: '' } });
    expect(invalid).toMatchObject({ ok: false, status: 400, error: { code: 'invalid_request' } });
  });

  it('answers unknown routes in the shared error shape', async () => {
    const response = await app.inject({ method: 'GET', url: '/nope' });
    expect(response.statusCode).toBe(404);
    expect(response.json()).toMatchObject({ code: 'route_not_found' });
  });

  it('publishes every spec route in the OpenAPI document', async () => {
    const document = (await app.inject({ method: 'GET', url: '/openapi.json' })).json();
    expect(Object.keys(document.paths)).toEqual(expect.arrayContaining(['/health', '/v1/me', '/v1/library/themes/{slug}']));
  });

  it('answers whatever name a hosted service is reached by', async () => {
    const response = await app.inject({ method: 'GET', url: '/health', headers: { host: 'api.example.com' } });
    expect(response.statusCode).toBe(200);
  });
});

describe('API on a person’s own computer', () => {
  let local: Harness;

  beforeAll(async () => {
    local = await startHarness({ localOnly: true });
  });

  afterAll(() => local.close());

  it('answers a request that names this computer', async () => {
    // The real client, over HTTP, to 127.0.0.1.
    local.as(null);
    expect(await local.api.system.health()).toMatchObject({ ok: true, data: { status: 'ok' } });
    expect((await local.app.inject({ method: 'GET', url: '/health', headers: { host: 'localhost:4000' } })).statusCode).toBe(200);
  });

  it('refuses one sent through any other name, before anything else looks at it', async () => {
    const token = await sign(USER_ID, { email: 'a@example.com' });
    for (const host of ['evil.example', 'evil.example:4000', 'localhost.evil.example', '127.0.0.1.evil.example:4000']) {
      const health = await local.app.inject({ method: 'GET', url: '/health', headers: { host } });
      expect(health.statusCode, host).toBe(403);
      expect(health.json()).toMatchObject({ code: 'not_local' });
      // A good token does not help: the page that sent it is not this computer's.
      const me = await local.app.inject({ method: 'GET', url: '/v1/me', headers: { host, authorization: `Bearer ${token}` } });
      expect(me.statusCode, host).toBe(403);
    }
    expect(await local.db.selectFrom('users').select('id').execute()).toEqual([]);
  });
});

describe('the request limit', () => {
  let limited: Harness;

  beforeEach(async () => {
    limited = await startHarness({ rateLimitPerMinute: 3 });
  });

  afterEach(() => limited.close());

  const me = async (token: string) => (await limited.app.inject({ method: 'GET', url: '/v1/me', headers: { authorization: `Bearer ${token}` } })).statusCode;

  it('stops one person without stopping another at the same address, as everyone on the MCP server is', async () => {
    const [a, b] = [await sign(USER_A), await sign(USER_B)];
    expect([await me(a), await me(a), await me(a), await me(a)]).toEqual([200, 200, 200, 429]);
    expect(await me(b)).toBe(200);
  });

  it('is one limit per person, whichever of their credentials they use', async () => {
    const agent = await sign(USER_A, { clientId: 'an-mcp-client' });
    const web = await sign(USER_A);
    expect([await me(agent), await me(web), await me(agent), await me(web)]).toEqual([200, 200, 200, 429]);
  });

  it('counts an agent that waits apart, so its user can still use the page', async () => {
    const agent = await sign(USER_A, { clientId: 'an-mcp-client' });
    const wait = async () => (await limited.app.inject({ method: 'POST', url: '/v1/projects/none/press/wait', headers: { authorization: `Bearer ${agent}` } })).statusCode;
    const answers = [];
    for (let i = 0; i < 71; i++) answers.push(await wait());
    expect(answers.slice(0, 70).every((status) => status === 404)).toBe(true);
    expect(answers[70]).toBe(429);
    expect(await me(await sign(USER_A))).toBe(200);
  });

  it('counts refused tokens by address, however many are made up, and never against a real person', async () => {
    const guesses = [];
    for (let i = 0; i < 4; i++) guesses.push(await me(`csk_made-up-${i}`));
    expect(guesses).toEqual([401, 401, 401, 429]);
    expect(await me(await sign(USER_A))).toBe(200);
  });

  it('stops looking keys up for an address that only guesses, even all at once, but lets the others there through', async () => {
    const session = await sign(USER_A);
    const made = await limited.app.inject({ method: 'POST', url: '/v1/api-keys', headers: { authorization: `Bearer ${session}` }, payload: { name: 'mine' } });
    const key = made.json().key as string;
    expect(await me(key)).toBe(200);
    let lookups = 0;
    const query = limited.pg.query.bind(limited.pg);
    limited.pg.query = ((...args: Parameters<typeof query>) => (String(args[0]).includes('api_keys') && lookups++, query(...args))) as typeof limited.pg.query;
    const codes = await Promise.all(Array.from({ length: 60 }, (_, i) => me(`csk_made-up-${i}`)));
    expect(codes.every((code) => code === 401 || code === 429)).toBe(true);
    expect(lookups).toBeGreaterThan(0);
    expect(lookups).toBeLessThanOrEqual(30);
    // The address is out of guesses; a key that worked before, and any session, still get in.
    expect(await me(key)).toBe(200);
    expect(await me(await sign(USER_B))).toBe(200);
  });

  it('does not take a failing database for a wrong key', async () => {
    const query = limited.pg.query;
    limited.pg.query = (() => Promise.reject(new Error('down'))) as typeof limited.pg.query;
    for (let i = 0; i < 40; i++) await me('csk_somebody-real');
    limited.pg.query = query;
    // Not turned away unlooked: 429 only comes from the ordinary limit, which a real person does not share.
    const made = await limited.app.inject({ method: 'POST', url: '/v1/api-keys', headers: { authorization: `Bearer ${await sign(USER_A)}` }, payload: { name: 'mine' } });
    expect(await me(made.json().key as string)).toBe(200);
  });

  it('still limits public routes', async () => {
    const codes = [];
    for (let i = 0; i < 4; i++) codes.push((await limited.app.inject({ method: 'GET', url: '/health' })).statusCode);
    expect(codes).toEqual([200, 200, 200, 429]);
  });
});
