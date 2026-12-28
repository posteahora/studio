import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import faceless from '../../engine/test/fixtures/faceless-ai-voice.storyboard.json' with { type: 'json' };
import { sign, startHarness, USER_A, USER_B, type Harness } from './harness';

let h: Harness;
let api: Harness['api'];
let userA: string;
let userB: string;

beforeAll(async () => {
  h = await startHarness();
  api = h.api;
  userA = await sign(USER_A);
  userB = await sign(USER_B);
});
afterAll(() => h.close());

const storyboard = faceless as Record<string, unknown>;
const params = { name: 'claude-edits' };
const broken = () => {
  const copy = structuredClone(faceless) as { shots: { candidates: { background: { piece: string } }[] }[] };
  copy.shots[1]!.candidates[0]!.background.piece = 'scenes/does-not-exist';
  return copy as unknown as Record<string, unknown>;
};

describe('projects', () => {
  it('starts a project from a real storyboard and reports it valid', async () => {
    h.as(userA);
    const created = await api.projects.create({ body: { name: 'claude-edits', storyboard, source: 'mcp' } });
    if (!created.ok) throw new Error(created.error.message);
    expect(created.data).toMatchObject({
      name: 'claude-edits',
      kind: 'shots',
      theme: 'minimal',
      revision: 1,
      approval: { state: 'none', approved: false },
      check: { problems: [] },
    });
    expect(created.data.check.summary).toContain('Storyboard is valid.');
    expect(created.data.storyboard).toEqual(storyboard);

    expect(await api.projects.create({ body: { name: 'claude-edits' } })).toMatchObject({ status: 409, error: { code: 'project_name_taken' } });
    expect((await api.projects.create({ body: { name: 'Bad Name' } })).status).toBe(400);
  });

  it('saves a broken storyboard, says what is wrong, and will not approve it', async () => {
    h.as(userA);
    const saved = await api.projects.saveStoryboard({ params, body: { storyboard: broken(), expectedRevision: 1 } });
    if (!saved.ok) throw new Error(saved.error.message);
    expect(saved.data.revision).toBe(2);
    expect(saved.data.check.problems.join(' ')).toContain('scenes/does-not-exist');

    const refused = await api.projects.approve({ params, body: { revision: 2 } });
    expect(refused).toMatchObject({ status: 422, error: { code: 'storyboard_not_valid' } });
  });

  it('refuses an edit based on an older revision, so two editors cannot overwrite each other', async () => {
    h.as(userA);
    const stale = await api.projects.saveStoryboard({ params, body: { storyboard, expectedRevision: 1 } });
    expect(stale).toMatchObject({ status: 409, error: { code: 'project_changed' } });
    const fresh = await api.projects.saveStoryboard({ params, body: { storyboard, expectedRevision: 2 } });
    expect(fresh).toMatchObject({ ok: true, data: { revision: 3, check: { problems: [] } } });
  });

  it('takes approval only from the person in the web app, for the revision they saw', async () => {
    // An agent cannot sign off its own storyboard, whether it holds an OAuth grant or an API key.
    h.as(await sign(USER_A, { clientId: 'mcp-client' }));
    expect(await api.projects.approve({ params, body: { revision: 3 } })).toMatchObject({ status: 403, error: { code: 'session_required' } });

    h.as(userA);
    expect((await api.projects.approve({ params, body: { revision: 2 } })).status).toBe(409);
    const approved = await api.projects.approve({ params, body: { revision: 3 } });
    expect(approved).toMatchObject({ ok: true, data: { approval: { state: 'approved', approved: true, approvedRevision: 3 } } });
  });

  it('tells the agent that is waiting what the user pressed, once, and only when the user pressed it', async () => {
    const agent = await sign(USER_A, { clientId: 'mcp-client' });
    // Nobody is waiting: the page has to know, and the press is not kept for whoever comes later.
    h.as(userA);
    expect(await api.projects.press({ params, body: { what: 'changes' } })).toMatchObject({ ok: true, data: { heard: false } });
    h.as(agent);
    expect(await api.projects.waitForPress({ params })).toMatchObject({ ok: true, data: { pressed: null } });
    expect(await api.projects.press({ params, body: { what: 'video' } })).toMatchObject({ status: 403, error: { code: 'session_required' } });

    h.as(userA);
    expect(await api.projects.press({ params, body: { what: 'changes' } })).toMatchObject({ ok: true, data: { heard: true } });
    h.as(agent);
    expect(await api.projects.waitForPress({ params })).toMatchObject({ data: { pressed: 'changes' } });
    // Told, and no longer waiting.
    h.as(userA);
    expect(await api.projects.press({ params, body: { what: 'changes' } })).toMatchObject({ data: { heard: false } });

    // An agent that has stopped asking is not waiting either.
    h.as(agent);
    await api.projects.waitForPress({ params });
    await h.db.updateTable('projects').set({ agent_waiting_until: new Date(Date.now() - 1000) }).where('name', '=', 'claude-edits').execute();
    h.as(userA);
    expect(await api.projects.press({ params, body: { what: 'changes' } })).toMatchObject({ data: { heard: false } });
  });

  it('tells a waiting agent of an approval only when it was given', async () => {
    const agent = await sign(USER_A, { clientId: 'mcp-client' });
    const press = async () => {
      h.as(agent);
      await api.projects.waitForPress({ params });
      h.as(userA);
      return api.projects.press({ params, body: { what: 'video' } });
    };
    h.as(userA);
    await api.projects.revokeApproval({ params });
    expect(await press()).toMatchObject({ data: { heard: false } });
    await api.projects.approve({ params, body: { revision: 3 } });
    expect(await press()).toMatchObject({ data: { heard: true } });
  });

  it('needs a new approval once the storyboard changes before any video exists', async () => {
    h.as(userA);
    const edited = await api.projects.saveStoryboard({ params, body: { storyboard: { ...storyboard, title: 'A new title' } } });
    expect(edited).toMatchObject({ ok: true, data: { revision: 4, title: 'A new title', approval: { state: 'changed', approved: false } } });
  });

  it('after the first video, edits from the user’s notes need no new approval', async () => {
    h.as(userA);
    await api.projects.approve({ params, body: { revision: 4 } });
    await h.db.updateTable('projects').set({ made_at: new Date() }).where('name', '=', 'claude-edits').execute();
    const edited = await api.projects.saveStoryboard({ params, body: { storyboard } });
    expect(edited).toMatchObject({ ok: true, data: { revision: 5, approval: { state: 'editing', approved: true } } });
  });

  it('lays out the video’s sections and length for the review timeline', async () => {
    h.as(userA);
    const project = await api.projects.get({ params });
    if (!project.ok) throw new Error(project.error.message);
    expect(project.data.duration).toBeGreaterThan(30);
    expect(project.data.sections.map((section) => section.id)).toEqual(['hook', 'steps', 'ask']);
    expect(project.data.sections[0]).toMatchObject({ title: 'Hook', job: 'hook', start: 0 });
    expect(project.data.sections.at(-1)!.end).toBeCloseTo(project.data.duration!, 1);
    // And the rows under the timeline: what is on screen when.
    expect(project.data.lanes.map((lane) => lane.id)).toEqual(expect.arrayContaining(['graphics', 'transitions', 'captions']));
    expect(project.data.lanes.find((lane) => lane.id === 'graphics')!.items[0]).toMatchObject({ start: 0, label: expect.stringContaining('scenes/') });
  });

  it('finishes a video by keeping a copy of it, only for the person, and only once there is one', async () => {
    h.as(userA);
    expect(await api.projects.finish({ params, body: {} })).toMatchObject({ status: 409, error: { code: 'video_not_made' } });

    const row = await h.db.selectFrom('projects').select('id').where('name', '=', 'claude-edits').executeTakeFirstOrThrow();
    const key = `users/${USER_A}/projects/${row.id}/out/cut.mp4`;
    h.storage.put(key, 'the video');
    await h.db.insertInto('files').values({ owner_id: USER_A, project_id: row.id, path: 'out/cut.mp4', role: 'output', storage_key: key, content_type: 'video/mp4', bytes: 9, status: 'ready' }).execute();

    h.as(await sign(USER_A, { clientId: 'mcp-client' }));
    expect((await api.projects.finish({ params, body: {} })).status).toBe(403);
    h.as(userA);
    expect((await api.projects.finish({ params, body: { file: 'out/../../other.mp4' } })).status).toBe(400);
    const finished = await api.projects.finish({ params, body: {} });
    expect(finished.ok && finished.data.finishedAt).toBeTruthy();
    expect(h.storage.read(key.replace('cut.mp4', 'final.mp4'))?.toString()).toBe('the video');

    // A later re-make replaces cut.mp4; the finished copy stays as it was.
    h.storage.put(key, 'a newer cut');
    expect(h.storage.read(key.replace('cut.mp4', 'final.mp4'))?.toString()).toBe('the video');
    expect(await api.projects.reopen({ params })).toMatchObject({ ok: true, data: { finishedAt: null } });

    // An earlier version kept by a trim can be the one that is finished; and the history lists what can be undone.
    const add = async (path: string, body: string) => {
      const fileKey = `users/${USER_A}/projects/${row.id}/${path}`;
      h.storage.put(fileKey, body);
      await h.db.insertInto('files').values({ owner_id: USER_A, project_id: row.id, path, role: 'output', storage_key: fileKey, bytes: body.length, status: 'ready' }).execute();
    };
    await add('out/cut-v1.mp4', 'the first cut');
    await add('out/history/20261203T213301-hook/entry.json', JSON.stringify({ id: '20261203T213301-hook', section: 'hook', start: 0, end: 2.4, label: 'new hook text', made: '2026-12-03T21:33:01Z' }));
    await api.projects.finish({ params, body: { file: 'out/cut-v1.mp4' } });
    expect(h.storage.read(key.replace('cut.mp4', 'final.mp4'))?.toString()).toBe('the first cut');
    expect(await api.projects.history({ params })).toMatchObject({ ok: true, data: { versions: ['out/cut-v1.mp4'], changes: [{ id: '20261203T213301-hook', section: 'hook', label: 'new hook text' }] } });
    await api.projects.reopen({ params });
  });

  it('keeps every saved storyboard and can bring one back', async () => {
    h.as(userA);
    const history = await api.projects.listRevisions({ params });
    if (!history.ok) throw new Error(history.error.message);
    expect(history.data.revisions.map((entry) => entry.revision)).toEqual([5, 4, 3, 2, 1]);
    expect(history.data.revisions.at(-1)?.source).toBe('mcp');

    const restored = await api.projects.restoreRevision({ params: { ...params, revision: 4 } });
    expect(restored).toMatchObject({ ok: true, data: { revision: 6, title: 'A new title' } });
    expect((await api.projects.restoreRevision({ params: { ...params, revision: 99 } })).status).toBe(404);
  });

  it('checks a storyboard in the user’s own theme', async () => {
    h.as(userA);
    await api.library.createTheme({ body: { slug: 'my-brand', extends: 'minimal', title: 'Mine' } });
    const mine = await api.projects.saveStoryboard({ params, body: { storyboard: { ...storyboard, theme: 'my-brand' } } });
    expect(mine).toMatchObject({ ok: true, data: { theme: 'my-brand', check: { problems: [] } } });

    // Another user has no such theme, so the same storyboard does not check for them.
    h.as(userB);
    const theirs = await api.projects.create({ body: { name: 'copy', storyboard: { ...storyboard, theme: 'my-brand' } } });
    expect(theirs.ok && theirs.data.check.problems[0]).toContain('No such theme "my-brand"');
  });

  it('keeps projects private to their owner, and deletes them with their history', async () => {
    h.as(userB);
    expect((await api.projects.get({ params })).status).toBe(404);
    expect((await api.projects.press({ params, body: { what: 'changes' } })).status).toBe(404);
    expect((await api.projects.waitForPress({ params })).status).toBe(404);
    expect((await api.projects.saveStoryboard({ params, body: { storyboard: {} } })).status).toBe(404);
    expect((await api.projects.delete({ params })).status).toBe(404);
    const listed = await api.projects.list();
    expect(listed.ok && listed.data.projects.map((project) => project.name)).toEqual(['copy']);

    h.as(userA);
    expect(await api.projects.delete({ params })).toMatchObject({ ok: true });
    expect((await api.projects.get({ params })).status).toBe(404);
    const left = await h.db.selectFrom('project_revisions').select('revision').execute();
    expect(left).toHaveLength(1); // only user B's project remains
  });

  it('renames, archives and copies a project, for its owner only', async () => {
    h.as(userA);
    await api.projects.create({ body: { name: 'first-take', storyboard: faceless as Record<string, unknown> } });
    const upload = await api.files.createUpload({ params: { name: 'first-take' }, body: { path: 'assets/logo.png', contentType: 'image/png' } });
    if (!upload.ok) throw new Error(upload.error.message);
    h.storage.put(upload.data.upload.url.replace('memory://upload/', ''), 'logo');
    await api.files.completeUpload({ params: { name: 'first-take', id: upload.data.file.id } });

    expect(await api.projects.update({ params: { name: 'first-take' }, body: { name: 'second-take' } })).toMatchObject({ ok: true, data: { name: 'second-take' } });
    expect((await api.projects.get({ params: { name: 'first-take' } })).status).toBe(404);
    expect((await api.projects.update({ params: { name: 'second-take' }, body: { name: 'Not A Name' } })).status).toBe(400);
    expect((await api.projects.update({ params: { name: 'second-take' }, body: {} })).status).toBe(400);

    const copy = await api.projects.duplicate({ params: { name: 'second-take' }, body: { name: 'third-take' } });
    expect(copy).toMatchObject({ ok: true, data: { name: 'third-take', approval: { approved: false }, madeAt: null } });
    const copied = await api.files.list({ params: { name: 'third-take' }, query: {} });
    expect(copied.ok && copied.data.files.map((file) => file.path)).toEqual(['assets/logo.png']);
    expect((await api.projects.duplicate({ params: { name: 'second-take' }, body: { name: 'third-take' } })).status).toBe(409);
    expect((await api.projects.update({ params: { name: 'second-take' }, body: { name: 'third-take' } })).status).toBe(409);

    const archived = await api.projects.update({ params: { name: 'third-take' }, body: { archived: true } });
    expect(archived.ok && archived.data.archivedAt).toEqual(expect.any(String));
    expect(await api.projects.update({ params: { name: 'third-take' }, body: { archived: false } })).toMatchObject({ ok: true, data: { archivedAt: null } });

    h.as(userB);
    expect((await api.projects.update({ params: { name: 'second-take' }, body: { archived: true } })).status).toBe(404);
    expect((await api.projects.duplicate({ params: { name: 'second-take' }, body: { name: 'mine-now' } })).status).toBe(404);
    h.as(userA);
  });

  it('keeps the text to publish under the video, without touching the storyboard, and only for its owner', async () => {
    h.as(userA);
    await api.projects.create({ body: { name: 'with-post', storyboard } });
    const params = { name: 'with-post' };
    expect(await api.projects.get({ params })).toMatchObject({ ok: true, data: { postText: null, revision: 1 } });
    expect(await api.projects.update({ params, body: { postText: 'Three things I stopped doing 🎬' } })).toMatchObject({ ok: true, data: { postText: 'Three things I stopped doing 🎬', revision: 1 } });
    expect((await api.projects.update({ params, body: { postText: 'a'.repeat(5001) } })).status).toBe(400);

    h.as(userB);
    expect((await api.projects.update({ params, body: { postText: 'mine now' } })).status).toBe(404);
    h.as(userA);
    expect(await api.projects.get({ params })).toMatchObject({ ok: true, data: { postText: 'Three things I stopped doing 🎬' } });
    expect(await api.projects.update({ params, body: { postText: null } })).toMatchObject({ ok: true, data: { postText: null } });
  });

  it('saves a storyboard whose candidate is not an object, and says which one instead of failing', async () => {
    h.as(userA);
    const malformed = structuredClone(faceless) as unknown as { shots: { id: string; candidates: unknown[] }[] };
    malformed.shots[0]!.candidates[0] = null;
    const body = { storyboard: malformed as unknown as Record<string, unknown> };
    const problems = [`Shot "${malformed.shots[0]!.id}", candidate 1: is null, not a candidate. A candidate is an object with "visual", "overlay", "background", "effect", "status".`];

    // Starting a project with it, and saving it over a good one: both answer with the problem, never a 500.
    const created = await api.projects.create({ body: { name: 'null-candidate', ...body } });
    expect(created).toMatchObject({ ok: true, data: { revision: 1, check: { problems, summary: null } } });
    await api.projects.create({ body: { name: 'was-good', storyboard } });
    const saved = await api.projects.saveStoryboard({ params: { name: 'was-good' }, body });
    expect(saved).toMatchObject({ ok: true, data: { revision: 2, check: { problems, summary: null }, duration: null } });

    const refused = await api.projects.approve({ params: { name: 'was-good' }, body: { revision: 2 } });
    expect(refused).toMatchObject({ status: 422, error: { code: 'storyboard_not_valid' } });
  });

  it('keeps the colours the user chose when an agent writes the storyboard anew, and starts their next videos with their default', async () => {
    h.as(userA);
    const clip = { theme: 'modern', footage: { file: 'assets/take.mp4', duration: 6, uncut: true }, overlays: [] };
    const own = { name: 'My brand', main: '#824CFF', dark: '#110D1C', light: '#F6F2FF', second: '#F6F2FF' };
    const palette = (answer: Awaited<ReturnType<typeof api.projects.saveStoryboard>>) => (answer.ok ? answer.data.storyboard.palette : answer.error);
    const save = (next: Record<string, unknown>, source: 'web' | 'mcp') => api.projects.saveStoryboard({ params: { name: 'colours' }, body: { storyboard: next, source } });

    const created = await api.projects.create({ body: { name: 'colours', storyboard: clip } });
    expect(created.ok && 'palette' in created.data.storyboard).toBe(false);
    expect(palette(await save({ ...clip, palette: 'orange' }, 'web'))).toBe('orange');
    expect(palette(await save({ ...clip, title: 'Rewritten' }, 'mcp'))).toBe('orange');
    // Another theme has no such set: nothing is carried into it.
    expect(palette(await save({ ...clip, theme: 'minimal' }, 'mcp'))).toBeUndefined();
    // An earlier version comes back exactly as it was, with no colours chosen.
    const first = await api.projects.restoreRevision({ params: { name: 'colours', revision: 1 } });
    expect(first.ok && 'palette' in first.data.storyboard).toBe(false);
    const wrong = await save({ ...clip, palette: { ...own, main: 'purple' } }, 'mcp');
    expect(wrong.ok && wrong.data.check.problems.join()).toContain('"palette.main" is not a colour');

    expect((await api.settings.update({ body: { own: { palettes: [own], palette: own } } })).status).toBe(200);
    // An agent that saves the other settings and does not mention the colours leaves them where they are.
    const after = await api.settings.update({ body: { own: { me: { name: 'Ada' } } } });
    expect(after.ok && after.data.own).toEqual({ me: { name: 'Ada' }, palettes: [own], palette: own });
    const next = await api.projects.create({ body: { name: 'next-colours', storyboard: clip } });
    expect(next.ok && next.data.storyboard.palette).toEqual(own);
    const plain = await api.projects.create({ body: { name: 'no-colours', storyboard: { ...clip, theme: 'minimal' } } });
    expect(plain.ok && 'palette' in plain.data.storyboard).toBe(false);
    h.as(userB);
    const theirs = await api.projects.create({ body: { name: 'their-colours', storyboard: clip } });
    expect(theirs.ok && 'palette' in theirs.data.storyboard).toBe(false);
    h.as(userA);
    const cleared = await api.settings.update({ body: { own: { palettes: null, palette: null } } });
    expect(cleared.ok && cleared.data.own).toEqual({});
  });
});
