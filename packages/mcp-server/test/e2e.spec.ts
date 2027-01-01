import { createTokenVerifier } from '@contentskills/shared';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
// The real API with in-memory stores: MCP client -> MCP server -> API, nothing mocked in between.
import { AUTH_URL, SECRET, sign, startHarness, USER_A, type Harness } from '../../api/test/harness';
import faceless from '../../engine/test/fixtures/faceless-ai-voice.storyboard.json' with { type: 'json' };
import { buildMcpHttpServer } from '../src/server';
import { tools } from '../src/tools';

let harness: Harness;
let mcp: FastifyInstance;
let client: Client;
let mcpUrl: string;

async function connect(credential: string) {
  const connected = new Client({ name: 'test', version: '0' });
  await connected.connect(new StreamableHTTPClientTransport(new URL(mcpUrl), { requestInit: { headers: { authorization: `Bearer ${credential}` } } }));
  return connected;
}

async function call(name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  const [first] = result.content as { text: string }[];
  return { isError: result.isError === true, text: first!.text, json: () => JSON.parse(first!.text) };
}

beforeAll(async () => {
  harness = await startHarness();
  const apiAddress = harness.app.server.address();
  if (!apiAddress || typeof apiAddress === 'string') throw new Error('API did not start');
  mcp = buildMcpHttpServer({
    verifier: createTokenVerifier({ authUrl: AUTH_URL, jwtSecret: SECRET }),
    tools,
    apiUrl: `http://127.0.0.1:${apiAddress.port}`,
    publicUrl: 'http://mcp.test',
    webUrl: 'http://web.test',
    authorizationServer: `${AUTH_URL}/auth/v1`,
    logLevel: 'silent',
  });
  mcpUrl = `${await mcp.listen({ port: 0, host: '127.0.0.1' })}/mcp`;
  // As Supabase's OAuth server issues it: a user token naming the client it was granted to.
  client = await connect(await sign(USER_A, { clientId: 'claude-desktop' }));
});

afterAll(async () => {
  await client.close();
  await mcp.close();
  await harness.close();
});

describe('projects through MCP', () => {
  it('walks an agent from a broken storyboard to one waiting for the user', async () => {
    const broken = structuredClone(faceless) as unknown as { shots: { candidates: { background: { piece: string } }[] }[] };
    broken.shots[1]!.candidates[0]!.background.piece = 'scenes/does-not-exist';

    const created = (await call('contentskills_create_project', { name: 'demo', storyboard: broken })).json();
    expect(created.problems.join(' ')).toContain('scenes/does-not-exist');
    expect(created.next).toContain('Fix the 1 problem');

    const saved = (await call('contentskills_save_storyboard', { name: 'demo', storyboard: faceless, expectedRevision: created.revision })).json();
    expect(saved).toMatchObject({ revision: 2, problems: [], approval: 'none', reviewUrl: 'http://web.test/projects/demo' });
    expect(saved.runningOrder).toContain('Storyboard is valid.');
    expect(saved.next).toContain('stop and wait');

    const stale = await call('contentskills_save_storyboard', { name: 'demo', storyboard: faceless, expectedRevision: 1 });
    expect(stale.isError).toBe(true);
    expect(stale.text).toContain('has changed since you loaded it');

    const fetched = (await call('contentskills_get_project', { name: 'demo' })).json();
    expect(fetched.storyboard.title).toBe(faceless.title);
    expect((await call('contentskills_list_projects')).json()).toMatchObject([{ name: 'demo', approval: 'none' }]);
  });

  it('offers no way to approve, and the API refuses an agent that tries directly', async () => {
    expect(tools.some((tool) => /approv/i.test(tool.name))).toBe(false);
    harness.as(await sign(USER_A, { clientId: 'claude-desktop' }));
    expect((await harness.api.projects.approve({ params: { name: 'demo' }, body: { revision: 2 } })).status).toBe(403);

    // The user approves in the web app; the agent then sees it.
    harness.as(await sign(USER_A));
    expect((await harness.api.projects.approve({ params: { name: 'demo' }, body: { revision: 2 } })).ok).toBe(true);
    const after = (await call('contentskills_get_project', { name: 'demo' })).json();
    expect(after).toMatchObject({ approval: 'approved' });
    expect(after.next).toContain('contentskills_start_job');
  });

  it('waits for the user to press a button on the page, and says so while it waits', async () => {
    const steps: number[] = [];
    const waiting = client.callTool({ name: 'contentskills_wait_for_user', arguments: { name: 'demo' } }, undefined, { onprogress: ({ progress }) => steps.push(progress) });
    const person = harness.as(await sign(USER_A));
    // The tool has asked once by the time it reports that it is alive.
    await vi.waitFor(() => expect(steps).toEqual([1]));
    expect(await harness.api.projects.press({ params: { name: 'demo' }, body: { what: 'changes' } })).toMatchObject({ data: { heard: true } });
    const [first] = (await waiting).content as { text: string }[];
    expect(JSON.parse(first!.text)).toMatchObject({ pressed: 'changes' });
    void person;
  });

});

describe('rendering through MCP', () => {
  it('uploads a file through a link and starts a job, which the API queues', async () => {
    const link = (await call('contentskills_create_upload_url', { name: 'demo', path: 'assets/photo.jpg', contentType: 'image/jpeg' })).json();
    expect(link.upload.method).toBe('PUT');
    harness.storage.put(link.upload.url.replace('memory://upload/', ''), 'bytes');
    expect((await call('contentskills_complete_upload', { name: 'demo', fileId: link.fileId })).json()).toMatchObject({ status: 'ready', use: 'projects/demo/assets/photo.jpg' });
    expect((await call('contentskills_list_files', { name: 'demo', prefix: 'assets/' })).json()).toMatchObject([{ path: 'assets/photo.jpg' }]);

    const job = (await call('contentskills_start_job', { name: 'demo', kind: 'make' })).json();
    expect(job).toMatchObject({ kind: 'make', status: 'queued' });
    expect(harness.queue.messages.at(-1)).toEqual({ queue: 'render', message: { jobId: job.jobId } });
    expect((await call('contentskills_get_job', { jobId: job.jobId })).json().next).toContain('Still working');

    const second = await call('contentskills_start_job', { name: 'demo', kind: 'stills' });
    expect(second.text).toContain('already has a job');
  });

  it('is refused a final video for a storyboard the user has not approved', async () => {
    await call('contentskills_create_project', { name: 'unapproved', storyboard: faceless });
    const refused = await call('contentskills_start_job', { name: 'unapproved', kind: 'make' });
    expect(refused.isError).toBe(true);
    expect(refused.text).toContain('only made from a storyboard the user approved');
  });
});

describe('what fits in a client', () => {
  const bytes = (value: unknown) => Buffer.byteLength(JSON.stringify(value));

  it('keeps every tool within what Claude Code and Codex show their model', async () => {
    const { tools: listed } = await client.listTools();
    // Claude Code cuts a description at 2,048 characters; Codex drops the parameters' descriptions from a schema over 5,000 bytes.
    expect(listed.filter((tool) => tool.description!.length > 2_048).map((tool) => tool.name)).toEqual([]);
    expect(listed.filter((tool) => bytes(tool.inputSchema) > 5_000).map((tool) => tool.name)).toEqual([]);
  });

  it('gives a long playbook in parts that are the whole text together', async () => {
    const skills = (await call('contentskills_list_skills')).json() as { id: string }[];
    let long = 0;
    for (const { id } of skills) {
      const read: string[] = [];
      for (let part = 1, parts = 1; part <= parts; part++) {
        const result = await client.callTool({ name: 'contentskills_get_skill', arguments: { id, part } });
        // Codex cuts the middle out of a result over 40,000 bytes.
        expect(bytes(result), `${id}, part ${part}`).toBeLessThan(40_000);
        const page = JSON.parse((result.content as { text: string }[])[0]!.text);
        parts = page.parts ?? 1;
        if (part < parts) expect(page.next).toContain(`"part": ${part + 1}`);
        read.push(page.playbook);
      }
      const { messages } = await client.getPrompt({ name: id });
      expect(read.join('\n')).toBe((messages[0]!.content as { text: string }).text);
      if (read.length > 1) long++;
    }
    expect(long).toBeGreaterThan(0);
    expect((await call('contentskills_get_skill', { id: 'video-rules', part: 99 })).text).toContain('there is no part 99');
  });

  it('gives a long category in parts that miss nothing', async () => {
    for (const slug of ['editorial', 'tech', 'modern']) {
      const used: string[] = [];
      let count = 0;
      for (let part = 1, parts = 1; part <= parts; part++) {
        const result = await client.callTool({ name: 'contentskills_list_library_items', arguments: { slug, category: 'overlays', part } });
        expect(bytes(result), `${slug}, part ${part}`).toBeLessThan(40_000);
        const page = JSON.parse((result.content as { text: string }[])[0]!.text);
        parts = page.parts ?? 1;
        count = page.category.count;
        used.push(...page.items.map((item: { use: string }) => item.use));
      }
      expect(new Set(used).size, slug).toBe(count);
    }
  });

  it('still refuses a job kind that does not exist', async () => {
    const refused = await call('contentskills_start_job', { name: 'demo', kind: 'explode' });
    expect(refused.isError).toBe(true);
    expect(refused.text).toContain('/kind');
  });
});

describe('writing skills through MCP', () => {
  it('offers the playbooks as prompts and as tools, adapted to the hosted app', async () => {
    const { prompts } = await client.listPrompts();
    expect(prompts.map((prompt) => prompt.name)).toContain('post-writer');
    // The beginner walkthroughs come the same way, one per platform.
    expect(prompts.map((prompt) => prompt.name)).toEqual(expect.arrayContaining(['automate-instagram', 'automate-youtube', 'automate-linkedin', 'automate-facebook', 'automate-twitter']));
    const walkthrough = (await call('contentskills_get_skill', { id: 'automate-facebook' })).json().playbook;
    expect(walkthrough).toContain('create_automation');
    expect(walkthrough).toContain('Connecting PosteAhora');
    expect((await call('contentskills_get_skill', { id: 'automate-twitter' })).json().playbook).not.toContain('create_automation(');

    const prompt = await client.getPrompt({ name: 'viral-hooks', arguments: { request: 'a hook about anvils for LinkedIn' } });
    const text = (prompt.messages[0]!.content as { text: string }).text;
    expect(text).toContain('contentskills_get_brand_brief');
    expect(text).toContain('100 proven hook frameworks');
    expect(text).toContain('The request: a hook about anvils for LinkedIn');

    // The skills are this repository's own, written for the service: they name its tools, and nothing is prepended.
    const brief = (await call('contentskills_get_skill', { id: 'brand-brief' })).json().playbook;
    expect(brief).toContain('contentskills_save_brand_brief');
    expect(brief).not.toContain('npm run');

    // The video playbook, with each local command mapped to its tool; and a local skill with its scripts.
    const video = (await call('contentskills_get_skill', { id: 'make-video' })).json();
    expect(video.playbook).toContain('contentskills_start_job');
    expect(video.playbook).not.toContain('written for a local checkout');
    expect(video.playbook.length).toBeGreaterThan(15_000);

    // A talking head is read one page at a time, and a long playbook one section at a time.
    const edit = (await call('contentskills_get_skill', { id: 'edit-talking-head' })).json();
    expect(edit.files).toHaveLength(8);
    for (const page of edit.files) {
      expect(edit.playbook).toContain(page);
      const { text } = (await call('contentskills_get_skill_file', { id: 'edit-talking-head', path: page })).json();
      expect(text.length).toBeLessThan(6_000);
      for (const [, id, section] of text.matchAll(/`(reference|make-video)`,\s+section\s+"([^"]+)"/g)) {
        expect((await call('contentskills_get_skill', { id, section })).isError, `${page} → ${id}, ${section}`).toBeFalsy();
      }
    }
    const part = (await call('contentskills_get_skill', { id: 'reference', section: 'Footage projects' })).json().playbook;
    expect(part).toContain('"zooms"');
    expect(part).not.toContain('### Transitions');
    expect((await call('contentskills_get_skill', { id: 'reference', section: 'Nothing like it' })).text).toContain('"Footage projects"');
    expect((await call('contentskills_get_skill', { id: 'video-rules' })).json().playbook).toContain('visual plan');
    // A look is a theme, not a playbook: asking for one by a theme's name says where its rules are.
    const look = await call('contentskills_get_skill', { id: 'collage' });
    expect(look.isError).toBe(true);
    expect(look.text).toContain('contentskills_get_theme {"slug": "collage"}');
    expect((await call('contentskills_get_skill', { id: 'no-such-playbook' })).text).toContain('That skill was not found');
    const generate = (await call('contentskills_get_skill', { id: 'generate' })).json();
    expect(generate.playbook).toMatch(/own (machine|computer)/);
    expect(generate.files).toEqual(expect.arrayContaining(['animate.sh', 'models/nano-banana-2.md']));
    expect((await call('contentskills_get_skill_file', { id: 'generate', path: 'animate.sh' })).json().text).toContain('#!/');
    expect((await call('contentskills_get_skill_file', { id: 'generate', path: '../../../.env' })).isError).toBe(true);
    await call('contentskills_save_brand_brief', { brief: '# Acme' });
    expect((await call('contentskills_get_brand_brief')).json()).toEqual({ brief: '# Acme' });
  });

  it('reads settings, and tracks the user’s notes', async () => {
    expect((await call('contentskills_get_settings')).json()).toMatchObject({ settings: { me: { handle: 'yourhandle' } }, style: null });
    const note = (await call('contentskills_add_note', { name: 'demo', note: 'make the chart bigger', start: 3, end: 5 })).json();
    await call('contentskills_update_note', { name: 'demo', id: note.id, status: 'done', reply: 'Chart is bigger.' });
    expect((await call('contentskills_list_notes', { name: 'demo', status: 'done' })).json()).toMatchObject([{ id: note.id, reply: 'Chart is bigger.' }]);
    // A ready choice picked on the storyboard page names the idea; any other reference of a note is not passed on.
    for (const ref of ['idea:big-number', 'idea:../../etc', 'intro']) {
      await harness.api.marks.add({ params: { name: 'demo' }, body: { note: 'Use this', stage: 'storyboard', ref, start: 0, end: 1 } });
    }
    const open = (await call('contentskills_list_notes', { name: 'demo', status: 'open' })).json() as { idea?: string }[];
    expect(open.map((entry) => entry.idea)).toEqual(['big-number', undefined, undefined]);
    expect((await call('contentskills_list_templates')).json()).toHaveLength(6);
  });
});

describe('signing in to MCP', () => {
  it('accepts one of the user’s API keys, and stops accepting it once revoked', async () => {
    harness.as(await sign(USER_A));
    const created = await harness.api.apiKeys.create({ body: { name: 'cursor' } });
    if (!created.ok) throw new Error(created.error.message);

    const withKey = await connect(created.data.key);
    const result = await withKey.callTool({ name: 'contentskills_whoami', arguments: {} });
    expect(JSON.parse((result.content as { text: string }[])[0]!.text).id).toBe(USER_A);
    await withKey.close();

    await harness.api.apiKeys.revoke({ params: { id: created.data.record.id } });
    await expect(connect(created.data.key)).rejects.toThrow();
  });

  it('tells the client how the tools fit together', async () => {
    expect(client.getInstructions()).toContain('Only the user can approve');
  });
});

describe('library through MCP', () => {
  it('describes every tool with a JSON Schema an MCP client can read', async () => {
    const { tools: listed } = await client.listTools();
    expect(listed.map((tool) => tool.name)).toEqual(tools.map((tool) => tool.name));
    for (const tool of listed) {
      expect(tool.inputSchema.type, tool.name).toBe('object');
      expect(tool.description!.length, tool.name).toBeGreaterThan(40);
    }
    expect(listed.find((tool) => tool.name === 'contentskills_delete_theme')?.annotations?.destructiveHint).toBe(true);
  });

  it('lets an agent pick a theme, read it and find a piece to use', async () => {
    const themes = (await call('contentskills_list_themes')).json() as { slug: string; categories: Record<string, number> }[];
    expect(themes.find((theme) => theme.slug === 'modern')?.categories.overlays).toBe(50);

    const theme = (await call('contentskills_get_theme', { slug: 'modern' })).json();
    expect(theme.categories.find((category: { id: string }) => category.id === 'overlays').usage).toContain('"piece": "overlays/price-tag"');

    const found = (await call('contentskills_list_library_items', { slug: 'modern', category: 'overlays', search: 'new price' })).json();
    expect(found.items[0]).toMatchObject({ use: 'overlays/price-tag', name: 'The new price' });

    const sounds = (await call('contentskills_list_library_items', { slug: 'shared', category: 'sfx', search: 'thump' })).json();
    expect(sounds.items[0].use).toBe('thump');
  });

  it('lets an agent make, change and delete a brand theme, and explains refusals', async () => {
    const created = await call('contentskills_create_theme', {
      slug: 'acme',
      extends: 'glass',
      title: 'Acme',
      manifest: { look: { accent: '#FF5500' } },
    });
    expect(created.isError).toBe(false);
    expect(created.json().manifest.look).toMatchObject({ accent: '#FF5500', head: 'Inter Tight' });

    const refused = await call('contentskills_create_theme', { slug: 'acme-2', extends: 'glass', title: 'Acme', manifest: { look: { accent: 'orange' } } });
    expect(refused.isError).toBe(true);
    expect(refused.text).toContain('look.accent must be a hex colour');

    const updated = await call('contentskills_update_theme', { slug: 'acme', title: 'Acme Inc' });
    expect(updated.json().title).toBe('Acme Inc');

    expect((await call('contentskills_update_theme', { slug: 'glass', title: 'x' })).text).toContain('Built-in themes cannot be changed');

    expect((await call('contentskills_delete_theme', { slug: 'acme' })).json()).toEqual({ deleted: true });
    expect((await call('contentskills_get_theme', { slug: 'acme' })).isError).toBe(true);
  });
});
