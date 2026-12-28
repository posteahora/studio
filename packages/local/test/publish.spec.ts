import { buildServer } from '@contentskills/api/server';
import { makeDeps } from '@contentskills/api/deps';
import { startTestDatabase } from '@contentskills/db/testing';
import { createMemoryQueue } from '@contentskills/queue';
import type { TokenVerifier } from '@contentskills/shared';
import { createFileStorage } from '@contentskills/storage';
import { isPosteAhoraUpload } from '@contentskills/mcp-server/tools';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { windowCommands, type Answer, type Question } from '../src/computer';
import { isPosteAhora, makePosteAhora } from '../src/posteahora';
import { makePublishService, type Publication } from '../src/publish';
import { publishRoutes } from '../src/publish-routes';
import { windowWords } from '../src/publish-words';
import { startStandIn } from './stand-in';

const USER = '7b0b6a7e-5d1c-4a0e-9a53-0d6c3a1f2b10';
const OTHER = '1c9d2f4a-8e3b-4c6d-a1f0-5b7e9d2c4a68';
const SECRETS_KEY = Buffer.alloc(32, 7).toString('base64');
const VIDEO = Buffer.from('a finished video');
const CALLBACK = 'http://localhost:3000/_api/local/posteahora/callback';

const dir = mkdtempSync(join(tmpdir(), 'publish-'));
const file = (name: string) => join(dir, name);
let posteAhora: Awaited<ReturnType<typeof startStandIn>>;
let database: Awaited<ReturnType<typeof startTestDatabase>>;
let api: Awaited<ReturnType<typeof buildServer>>;
let clock = 0;
const opened: string[] = [];
const asked: Question[] = [];
let answer: (question: Question) => Promise<Answer>;
const storage = createFileStorage({ dir: join(dir, 'storage'), baseUrl: 'http://localhost:3000/_api/local-storage', secret: 's' });

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';
const call = async (method: Method, url: string, payload?: object, token: string | null = 'person') => {
  const response = await api.inject({ method, url, payload, headers: token ? { authorization: `Bearer ${token}` } : {} });
  return { status: response.statusCode, type: response.headers['content-type'], text: response.body, body: (/json/.test(String(response.headers['content-type'])) ? response.json() : {}) as { [key: string]: any; publication: Publication | null } };
};
const connect = async () => {
  await call('POST', '/local/posteahora/connect', { language: 'es' });
  const back = posteAhora.approve(opened.at(-1)!);
  return call('GET', `/local/posteahora/callback?${new URLSearchParams(back)}`, undefined, null);
};
const POST = { version: '', accounts: ['ig1', 'yt1'], text: 'Hola', at: null, everyone: true, forChildren: false, language: 'en' };
const settled = async () => {
  for (let i = 0; i < 200; i++) {
    clock += 5000;
    const { publication } = (await call('GET', '/local/publish/clip')).body;
    if (publication && publication.stage !== 'asking' && publication.stage !== 'sending') return publication;
    await new Promise((done) => setTimeout(done, 10));
  }
  throw new Error('It never settled.');
};
const callsTo = (tool: string) => posteAhora.state.calls.filter((one) => one.tool === tool).map((one) => one.input);
const inAnHour = () => new Date(Date.now() + 3600_000).toISOString();

let service: () => ReturnType<typeof makePublishService>;

beforeAll(async () => {
  posteAhora = await startStandIn();
  database = await startTestDatabase();
  const { db } = database;
  const verifier: TokenVerifier = { verify: async () => ({ t: 'invalid', reason: 'no' }) };
  api = await buildServer(makeDeps({ db, verifier, storage, queue: createMemoryQueue(), libraryAssetsUrl: 'https://assets.test/', secretsKey: SECRETS_KEY }), { webOrigins: ['http://localhost:3000'], logLevel: 'silent', preview: { url: 'http://preview.test', secret: 'p'.repeat(40) }, rateLimitPerMinute: 100_000 });
  for (const id of [USER, OTHER]) await db.insertInto('users').values({ id }).execute();
  for (const [owner, name] of [[USER, 'clip'], [USER, 'not-made'], [OTHER, 'theirs']] as const) {
    const project = await db.insertInto('projects').values({ owner_id: owner, name, storyboard: JSON.stringify({ title: 'Mi video' }) as never, plan: null }).returning('id').executeTakeFirstOrThrow();
    if (name === 'not-made') continue;
    await storage.putText(`${name}.mp4`, VIDEO.toString(), 'video/mp4');
    await db.insertInto('files').values({ owner_id: owner, project_id: project.id, path: 'out/cut.mp4', role: 'output', storage_key: `${name}.mp4`, content_type: 'video/mp4', bytes: VIDEO.length, status: 'ready' }).execute();
  }
  const posteahora = makePosteAhora({ file: file('posteahora.json'), secretsKey: SECRETS_KEY, redirectUrl: CALLBACK, mcpUrl: posteAhora.mcpUrl, isTheirs: (address) => String(address).startsWith('http://127.0.0.1:') });
  service = () =>
    makePublishService({
      db, ownerId: USER, posteahora, fileOf: storage.fileOf, file: file('published.json'), now: () => Date.now() + clock,
      ask: (question) => {
        asked.push(question);
        return answer(question);
      },
      mayUploadTo: (address) => address.startsWith('http://127.0.0.1') || isPosteAhoraUpload(address),
    });
  publishRoutes(api, { posteahora, publish: service(), isUser: (token) => token === 'person', openInBrowser: (address) => void opened.push(address) });
  await api.ready();
}, 60_000);
afterAll(async () => {
  posteAhora.close();
  await api.close();
  await database.db.destroy();
  rmSync(dir, { recursive: true, force: true });
});
beforeEach(async () => {
  clock = 0;
  answer = async () => 'yes';
  asked.length = 0;
  Object.assign(posteAhora.state, { calls: [], uploads: [], made: 'queued', drop: '', uploadUrl: '', elsewhere: {}, post: { status: 'queued', platform_results: [] } });
  for (const account of posteAhora.state.accounts) account.requires_reauth = false;
  POST.version = (await call('GET', '/local/publish/clip/networks')).body.version ?? '';
  posteAhora.state.calls = [];
});

describe('connecting PosteAhora', () => {
  it('needs the person, keeps what it was given sealed, and takes only the sign-in started here, once', async () => {
    expect((await call('GET', '/local/posteahora')).body).toEqual({ connected: false });
    expect((await call('GET', '/local/publish/clip/networks')).body.code).toBe('signed_out');
    await call('POST', '/local/posteahora/connect', { language: 'es' });
    const back = posteAhora.approve(opened.at(-1)!);
    const madeUp = await call('GET', '/local/posteahora/callback?state=made-up&code=x', undefined, null);
    expect(madeUp.status).toBe(400);
    expect(madeUp.text).toContain('No se conectó.');
    expect(madeUp.text).not.toMatch(/Not connected|Não conectou/);
    const done = await call('GET', `/local/posteahora/callback?${new URLSearchParams(back)}`, undefined, null);
    expect(done.status).toBe(200);
    expect(done.type).toContain('text/html');
    expect(done.text).toContain('lang="es"');
    expect(done.text).toContain('Conectado. Vuelve a Studio');
    expect(done.text).not.toMatch(/Connected|Volte/);
    expect((await call('GET', `/local/posteahora/callback?${new URLSearchParams(back)}`, undefined, null)).status).toBe(400);
    expect((await call('GET', '/local/posteahora')).body).toEqual({ connected: true });
    const kept = readFileSync(file('posteahora.json'), 'utf8');
    for (const token of [...posteAhora.state.access, ...posteAhora.state.refresh]) expect(kept).not.toContain(token);
    expect(statSync(file('posteahora.json')).mode & 0o077).toBe(0);
  });

  it('renews a session that ran out, and says so when it cannot', async () => {
    posteAhora.state.access.clear();
    expect((await call('GET', '/local/publish/clip/networks')).body.accounts).toHaveLength(3);
    posteAhora.state.access.clear();
    posteAhora.state.refresh.clear();
    expect((await call('GET', '/local/publish/clip/networks')).body.code).toBe('signed_out');
    expect((await connect()).status).toBe(200);
  });

  it('gives nothing to another address, even when PosteAhora’s own answers name it', async () => {
    const count = opened.length;
    posteAhora.state.elsewhere = { authorization_endpoint: 'https://phish.example/login' };
    expect((await call('POST', '/local/posteahora/connect', { language: 'es' })).status).toBe(502);
    expect(opened).toHaveLength(count);
    const refresh = [...posteAhora.state.refresh];
    posteAhora.state.elsewhere = { token_endpoint: posteAhora.mcpUrl.replace('127.0.0.1', 'localhost').replace('/mcp', '/token') };
    posteAhora.state.access.clear();
    await call('GET', '/local/publish/clip/networks');
    expect([...posteAhora.state.refresh]).toEqual(refresh);
    posteAhora.state.elsewhere = {};
    expect((await connect()).status).toBe(200);
  });

  it('takes no sign-in with a made-up state, whatever its letters', async () => {
    await call('POST', '/local/posteahora/connect', { language: 'es' });
    expect((await call('GET', `/local/posteahora/callback?code=x&state=${encodeURIComponent('é'.repeat(32))}`, undefined, null)).status).toBe(400);
  });

  it('stays disconnected when a call was under way', async () => {
    posteAhora.state.access.clear();
    const under = call('GET', '/local/publish/clip/networks');
    for (let i = 0; i < 20; i++) {
      await call('DELETE', '/local/posteahora');
      await new Promise((done) => setTimeout(done, 5));
    }
    await under;
    expect((await call('GET', '/local/posteahora')).body).toEqual({ connected: false });
    expect((await connect()).status).toBe(200);
  });

  it('is closed to everybody but the person at this computer', async () => {
    for (const token of [null, 'agent']) {
      for (const [method, url, body] of [
        ['GET', '/local/posteahora'], ['POST', '/local/posteahora/connect', { language: 'es' }], ['DELETE', '/local/posteahora'], ['POST', '/local/posteahora/open', { page: 'calendar' }],
        ['GET', '/local/publish/clip/networks'], ['GET', '/local/publish/clip'], ['POST', '/local/publish/clip', POST], ['PATCH', '/local/publish/clip', { at: inAnHour(), language: 'en' }], ['DELETE', '/local/publish/clip'],
      ] as [Method, string, object?][]) expect((await call(method, url, body, token)).status, `${method} ${url} as ${token}`).toBe(401);
    }
    expect(asked).toHaveLength(0);
  });
});

describe('publishing', () => {
  it('offers the networks it can publish to and names the others', async () => {
    const { body } = await call('GET', '/local/publish/clip/networks');
    expect(body.accounts.map((account: { platform: string }) => account.platform)).toEqual(['instagram', 'tiktok', 'youtube']);
    expect(body.others).toEqual(['pinterest']);
    expect(body.version).toMatch(/^out\/cut\.mp4\//);
  });

  it('sends nothing until the person says yes in the window', async () => {
    let say: (answer: Answer) => void = () => undefined;
    answer = () => new Promise((done) => (say = done));
    expect((await call('POST', '/local/publish/clip', POST)).body.publication?.stage).toBe('asking');
    expect((await call('POST', '/local/publish/clip', POST)).body.code).toBe('busy');
    await expect.poll(() => asked.length).toBe(1);
    expect(asked[0]!.text).toContain('Instagram (@tu.estudio), YouTube (Tu Estudio)');
    expect(asked[0]!.text).toMatch(/^Publish this video now\?\n\nVideo: clip, made /);
    say('no');
    expect((await settled()).stage).toBe('declined');
    expect(posteAhora.state.uploads).toHaveLength(0);
    expect(callsTo('create_upload_url')).toHaveLength(0);
    expect(callsTo('create_post')).toHaveLength(0);
  });

  it('publishes the file with what was chosen, and tells how each network took it', async () => {
    await call('POST', '/local/publish/clip', { ...POST, accounts: ['tt1', 'yt1'], everyone: false, forChildren: true, texts: { tiktok: 'Corto', instagram: 'not chosen' } });
    expect((await settled()).stage).toBe('publishing');
    expect(asked[0]!.text).toContain('On TikTok and YouTube only you will see it.');
    expect(asked[0]!.text).toContain('Text, TikTok: “Corto”');
    expect(posteAhora.state.uploads).toEqual([VIDEO]);
    expect(callsTo('create_post')).toEqual([
      {
        caption: 'Hola', title: 'Mi video', mediaUrls: ['https://cdn.posteahora.com/one.mp4'], mediaType: 'video', postType: 'reel', status: 'published',
        accountMappings: [{ platform: 'tiktok', accountId: 'tt1' }, { platform: 'youtube', accountId: 'yt1' }],
        platformCaptions: { tiktok: 'Corto' },
        platformOptions: { tiktok: { privacyLevel: 'SELF_ONLY' }, youtube: { title: 'Mi video', categoryId: '22', madeForKids: true, privacyStatus: 'private' } },
      },
    ]);
    posteAhora.state.accounts[2]!.requires_reauth = true;
    posteAhora.state.post = { status: 'partial_published', platform_results: [{ platform: 'tiktok', success: true, remote_permalink: 'https://tiktok.com/1' }, { platform: 'youtube', success: false, error: 'Token expired' }] };
    clock += 5000;
    const done = (await call('GET', '/local/publish/clip')).body.publication!;
    expect(done.stage).toBe('done');
    expect(done.networks).toMatchObject([{ state: 'published', link: 'https://tiktok.com/1' }, { state: 'failed', why: 'Token expired', signInAgain: true }]);
  });

  it('never says "nothing went out" when the answer to the post itself was lost', async () => {
    posteAhora.state.drop = 'create_post';
    await call('POST', '/local/publish/clip', POST);
    expect(await settled()).toMatchObject({ stage: 'failed', problem: 'unsure' });
    posteAhora.state.drop = 'create_upload_url';
    await call('POST', '/local/publish/clip', POST);
    expect(await settled()).toMatchObject({ stage: 'failed', problem: 'offline' });
    posteAhora.state.drop = '';
    posteAhora.state.made = 'no: Your plan has ended.';
    await call('POST', '/local/publish/clip', POST);
    expect(await settled()).toMatchObject({ stage: 'failed', problem: 'refused', why: 'Your plan has ended.' });
  });

  it('refuses a video that was made again while the window was open', async () => {
    answer = async () => {
      writeFileSync(storage.fileOf('clip.mp4'), 'another video, never seen');
      return 'yes';
    };
    await call('POST', '/local/publish/clip', POST);
    expect(await settled()).toMatchObject({ stage: 'failed', problem: 'changed' });
    expect(posteAhora.state.uploads).toHaveLength(0);
    writeFileSync(storage.fileOf('clip.mp4'), VIDEO);
  });

  it('sends the file to PosteAhora only, wherever the answer points', async () => {
    posteAhora.state.uploadUrl = 'https://elsewhere.example/put';
    await call('POST', '/local/publish/clip', POST);
    expect(await settled()).toMatchObject({ stage: 'failed' });
    expect(callsTo('create_post')).toHaveLength(0);
  });

  it('schedules, moves only after a yes, and takes it off the calendar as a draft', async () => {
    const at = inAnHour();
    posteAhora.state.post.status = 'scheduled';
    await call('POST', '/local/publish/clip', { ...POST, at });
    expect(await settled()).toMatchObject({ stage: 'scheduled', at });
    asked.length = 0;
    expect(callsTo('schedule_post')[0]).toMatchObject({ scheduledAt: at });
    const later = new Date(Date.parse(at) + 86_400_000).toISOString();
    answer = async () => 'no';
    expect((await call('PATCH', '/local/publish/clip', { at: later, language: 'es' })).body.publication?.at).toBe(at);
    expect(callsTo('update_post')).toHaveLength(0);
    expect(asked[0]!.text).toContain('Video: clip, hecho el');
    answer = async () => 'yes';
    expect((await call('PATCH', '/local/publish/clip', { at: later, language: 'es' })).body.publication?.at).toBe(later);
    expect((await call('DELETE', '/local/publish/clip')).body.publication?.stage).toBe('cancelled');
    expect(callsTo('update_post')).toEqual([{ id: 'post1', status: 'scheduled', scheduledAt: later }, { id: 'post1', status: 'draft' }]);
  });

  it('changes nothing of a post that went out, or was asked to be cancelled, while the window was open', async () => {
    posteAhora.state.post.status = 'scheduled';
    const at = inAnHour();
    await call('POST', '/local/publish/clip', { ...POST, at });
    await settled();
    const later = new Date(Date.parse(at) + 86_400_000).toISOString();
    answer = async () => {
      expect((await call('DELETE', '/local/publish/clip')).body.code).toBe('busy');
      posteAhora.state.post = { status: 'published', platform_results: [] };
      return 'yes';
    };
    expect((await call('PATCH', '/local/publish/clip', { at: later, language: 'en' })).body.publication?.stage).toBe('done');
    expect(callsTo('update_post')).toHaveLength(0);
  });

  it('sends only what the window showed: no shared text nobody uses, no empty text of its own', async () => {
    await call('POST', '/local/publish/clip', { ...POST, text: 'hidden words', texts: { instagram: 'uno', youtube: 'dos' } });
    await settled();
    expect(asked[0]!.text).not.toContain('hidden words');
    expect(JSON.stringify(callsTo('create_post'))).not.toContain('hidden words');
    posteAhora.state.post = { status: 'published', platform_results: [] };
    await settled();
    await call('GET', '/local/publish/clip');
    asked.length = 0;
    posteAhora.state.calls = [];
    await call('POST', '/local/publish/clip', { ...POST, texts: { instagram: ' \u200b' } });
    await settled();
    expect(asked[0]!.text).toContain('Text: “Hola”');
    expect(callsTo('create_post')[0]).not.toHaveProperty('platformCaptions');
  });

  it('asks about the video that was watched, not one made since', async () => {
    expect((await call('POST', '/local/publish/clip', { ...POST, version: `${POST.version}0` })).body.code).toBe('remade');
    expect(asked).toHaveLength(0);
    // Made while PosteAhora was still answering about the accounts.
    posteAhora.state.during = () => writeFileSync(storage.fileOf('clip.mp4'), 'another video, never seen');
    expect((await call('POST', '/local/publish/clip', POST)).body.code).toBe('remade');
    expect(asked).toHaveLength(0);
    posteAhora.state.during = () => undefined;
    writeFileSync(storage.fileOf('clip.mp4'), VIDEO);
  });

  it('sends no title the window did not show, and nothing that turns the text around', async () => {
    await call('POST', '/local/publish/clip', { ...POST, accounts: ['ig1'], title: 'Hidden', text: 'nice \u202ebad\u202c \u200bok 👩‍🍳' });
    await settled();
    expect(callsTo('create_post')[0]).toMatchObject({ caption: 'nice bad ok 👩‍🍳' });
    expect(callsTo('create_post')[0]).not.toHaveProperty('title');
    posteAhora.state.post = { status: 'published', platform_results: [] };
    clock += 5000;
    expect((await call('GET', '/local/publish/clip')).body.publication?.stage).toBe('done');
  });

  it('waits for the team when PosteAhora says so', async () => {
    posteAhora.state.made = 'pending_approval';
    posteAhora.state.post = { status: 'pending_approval', platform_results: [] };
    await call('POST', '/local/publish/clip', POST);
    expect((await settled()).stage).toBe('approval');
    posteAhora.state.post = { status: 'published', platform_results: [] };
    clock += 120_000;
    expect((await call('GET', '/local/publish/clip')).body.publication).toMatchObject({ stage: 'done', networks: [{ state: 'published' }, { state: 'published' }] });
  });

  it('asks which brand once, and remembers it for the video', async () => {
    posteAhora.state.workspaces.push({ id: 'ws2', name: 'Café', active: true });
    expect((await call('GET', '/local/publish/clip/networks')).body).toMatchObject({ workspace: null, accounts: [] });
    expect((await call('POST', '/local/publish/clip', POST)).status).toBe(400);
    expect((await call('GET', '/local/publish/clip/networks?workspace=ws2')).body.workspace).toBe('ws2');
    expect((await call('GET', '/local/publish/clip/networks')).body.workspace).toBe('ws2');
    expect(callsTo('list_accounts').at(-1)).toEqual({ workspace: 'ws2' });
    posteAhora.state.workspaces.pop();
  });

  it('stops what cannot go out before asking', async () => {
    const refused = async (body: object, url = '/local/publish/clip') => (await call('POST', url, { ...POST, ...body })).body.message;
    expect(await refused({ accounts: ['yt1'], text: 'a'.repeat(5003) })).toBe('YouTube takes a shorter text. Cut 3 letters.');
    expect(await refused({ accounts: ['tt1'], text: '🎬'.repeat(1101) })).toBe('TikTok takes a shorter text. Cut 2 letters.');
    expect(await refused({ at: '2020-01-01T10:00Z' })).toBe('Pick a time that has not passed yet.');
    expect(await refused({ accounts: ['pin1'] })).toContain('no longer in PosteAhora');
    expect(await refused({}, '/local/publish/not-made')).toBe('This video has not been made yet.');
    posteAhora.state.accounts[0]!.requires_reauth = true;
    expect(await refused({})).toBe('Your Instagram needs you to sign in again.');
    for (const [method, url] of [['GET', '/local/publish/theirs'], ['GET', '/local/publish/theirs/networks'], ['POST', '/local/publish/theirs']] as const) expect((await call(method, url, method === 'POST' ? POST : undefined)).status).toBe(404);
    expect(asked).toHaveLength(0);
  });

  it('after a restart in the middle, does not claim that nothing was published', async () => {
    const saved = JSON.parse(readFileSync(file('published.json'), 'utf8')) as { publications: Record<string, Publication> };
    for (const one of Object.values(saved.publications)) Object.assign(one, { stage: 'sending', problem: null });
    writeFileSync(file('published.json'), JSON.stringify(saved));
    expect(await service().current('clip')).toMatchObject({ t: 'ok', publication: { stage: 'failed', problem: 'unsure' } });
  });
});

describe('what the window says', () => {
  const asks = (text: string) => windowWords('en').publish({ project: 'clip', madeAt: new Date(), accounts: [{ platform: 'instagram', name: 'Instagram', handle: '@a' }], text, texts: {}, title: null, at: null, everyone: true, forChildren: false });
  it('puts what will happen first, and lets no text add lines or hide', () => {
    const [question] = asks(`Hola${'\n'.repeat(150)}Only you will see it.\u202e\u200b\u2800\u{e0041}x`);
    const lines = question!.text.split('\n');
    expect(lines.slice(3, 5)).toEqual(['Where: Instagram (@a)', 'Everyone will see it.']);
    expect(lines.at(-1)).toBe('Text: “Hola Only you will see it. x”');
  });
  it('shows every word of a long text, and publishes only on the last window', () => {
    const text = Array.from({ length: 400 }, (_, index) => `w${index}`).join(' ');
    const questions = asks(text);
    expect(questions.length).toBeGreaterThan(1);
    expect(questions.map((question) => question.yes)).toEqual([...questions.slice(1).map(() => 'Read on'), 'Publish']);
    const parts = questions.map((question) => /^Text \((\d)\/\d\): “(.*)”$/.exec(question.text.split('\n').at(-1)!)!);
    expect(parts.map((part) => Number(part[1]))).toEqual(questions.map((_, index) => index + 1));
    expect(parts.map((part) => part[2]).join('')).toBe(text);
  });
});

describe('PosteAhora’s addresses', () => {
  it('are https and its own', () => {
    expect(['https://posteahora.com/x', 'https://mcp.posteahora.com/token'].every(isPosteAhora)).toBe(true);
    expect(['http://posteahora.com', 'https://posteahora.com.evil.test', 'https://evilposteahora.com', 'https://a@posteahora.com', 'https://posteahora.com:8443', 'nonsense'].some(isPosteAhora)).toBe(false);
  });
});

describe('the window', () => {
  const question = { title: 'T', text: '"; do shell script "x"\n$(x) <b>', yes: 'Publish', no: 'Cancel' };
  it('never puts words into a script', () => {
    const [mac] = windowCommands(question, 'darwin');
    const scripts = mac!.args.filter((_, index) => mac!.args[index - 1] === '-e').join('\n');
    expect(scripts).not.toContain('do shell');
    expect(mac!.args).toContain(question.text);
    const [windows] = windowCommands(question, 'win32');
    expect(windows!.args.join(' ')).not.toContain('do shell');
    expect(windows!.env).toMatchObject({ STUDIO_TEXT: question.text });
  });
  it('takes only the yes button for a yes', () => {
    for (const platform of ['darwin', 'win32'] as const) {
      const [command] = windowCommands(question, platform);
      expect([command!.said(0, 'yes\n'), command!.said(0, 'no\n'), command!.said(1, ''), command!.said(null, '')]).toEqual([true, false, false, false]);
    }
    for (const command of windowCommands(question, 'linux')) expect([command.said(0, ''), command.said(1, ''), command.said(5, ''), command.said(null, '')]).toEqual([true, false, false, false]);
  });
});
