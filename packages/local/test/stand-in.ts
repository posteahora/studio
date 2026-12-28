import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createHash, randomUUID } from 'node:crypto';
import { createServer, type IncomingMessage } from 'node:http';
import type { AddressInfo } from 'node:net';
import { z } from 'zod';

/**
 * PosteAhora as the studio sees it, on this computer: its sign-in (registration, PKCE, tokens that are renewed once),
 * its MCP tools and its upload address. Nothing here reaches the real one.
 */
export async function startStandIn() {
  const state = {
    calls: [] as { tool: string; input: Record<string, unknown> }[],
    uploads: [] as Buffer[],
    workspaces: [{ id: 'ws1', name: 'Tu Estudio', active: true }],
    accounts: [
      { id: 'ig1', platform: 'instagram', platform_username: '@tu.estudio', is_connected: true, requires_reauth: false },
      { id: 'tt1', platform: 'tiktok', platform_username: '@tu.estudio', is_connected: true, requires_reauth: false },
      { id: 'yt1', platform: 'youtube', platform_username: 'Tu Estudio', is_connected: true, requires_reauth: false },
      { id: 'pin1', platform: 'pinterest', platform_username: 'tuestudio', is_connected: true, requires_reauth: false },
    ],
    post: { status: 'queued', platform_results: [] as Record<string, unknown>[] },
    made: 'queued',
    /** Answers a call with nothing at all, as a lost connection does. */
    drop: '' as string,
    uploadUrl: '',
    /** Where its sign-in answers say to go, when they were tampered with. */
    elsewhere: {} as Record<string, string>,
    /** Happens while it is answering about the accounts. */
    during: () => undefined as void,
    clients: new Map<string, string>(),
    access: new Set<string>(),
    refresh: new Set<string>(),
    challenges: new Map<string, string>(),
  };
  const bodyOf = async (request: IncomingMessage) => {
    const parts: Buffer[] = [];
    for await (const part of request) parts.push(part as Buffer);
    return Buffer.concat(parts);
  };
  const server = createServer(async (request, response): Promise<unknown> => {
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const url = new URL(request.url ?? '/', base);
    const json = (status: number, value: unknown, headers = {}) => response.writeHead(status, { 'content-type': 'application/json', ...headers }).end(JSON.stringify(value));
    if (url.pathname.startsWith('/.well-known/oauth-protected-resource')) return json(200, { resource: `${base}/mcp`, authorization_servers: [base] });
    if (url.pathname.startsWith('/.well-known/oauth-authorization-server')) {
      return json(200, { issuer: base, authorization_endpoint: `${base}/authorize`, token_endpoint: `${base}/token`, registration_endpoint: `${base}/register`, response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'], code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], ...state.elsewhere });
    }
    if (url.pathname === '/register') {
      const asked = JSON.parse((await bodyOf(request)).toString()) as { redirect_uris: string[] };
      const id = randomUUID();
      state.clients.set(id, asked.redirect_uris[0]!);
      return json(201, { ...asked, client_id: id });
    }
    if (url.pathname === '/token') {
      const form = new URLSearchParams((await bodyOf(request)).toString());
      const challenge = state.challenges.get(form.get('code') ?? '');
      const good = form.get('grant_type') === 'refresh_token' ? state.refresh.delete(form.get('refresh_token') ?? '') : challenge !== undefined && challenge === createHash('sha256').update(form.get('code_verifier') ?? '').digest('base64url');
      if (!good) return json(400, { error: 'invalid_grant' });
      const [access, refresh] = [randomUUID(), randomUUID()];
      state.access.add(access);
      state.refresh.add(refresh);
      return json(200, { access_token: access, refresh_token: refresh, token_type: 'Bearer', expires_in: 3600 });
    }
    if (url.pathname === '/upload') {
      state.uploads.push(await bodyOf(request));
      return response.writeHead(200).end();
    }
    if (url.pathname !== '/mcp') return response.writeHead(404).end();
    if (!state.access.has((request.headers.authorization ?? '').replace('Bearer ', ''))) return json(401, { error: 'invalid_token' }, { 'www-authenticate': `Bearer resource_metadata="${base}/.well-known/oauth-protected-resource"` });
    if (request.method !== 'POST') return response.writeHead(405).end();

    const message = JSON.parse((await bodyOf(request)).toString()) as { params?: { name?: string } };
    if (state.drop && message.params?.name === state.drop) return request.socket.destroy();
    const mcp = new McpServer({ name: 'stand-in', version: '1' });
    const tool = (name: string, answer: (input: Record<string, unknown>) => Record<string, unknown>) =>
      mcp.registerTool(name, { inputSchema: z.object({}).passthrough() }, (input: Record<string, unknown>) => {
        state.calls.push({ tool: name, input });
        const value = answer(input);
        return typeof value.refuse === 'string' ? { content: [{ type: 'text' as const, text: `Error: ${value.refuse}` }], isError: true } : { content: [{ type: 'text' as const, text: JSON.stringify(value) }], structuredContent: value };
      });
    tool('list_workspaces', () => ({ workspaces: state.workspaces }));
    tool('list_accounts', () => {
      state.during();
      return { accounts: state.accounts };
    });
    tool('create_upload_url', () => ({ uploadUrl: state.uploadUrl || `${base}/upload`, publicUrl: 'https://cdn.posteahora.com/one.mp4' }));
    const make = () => (state.made.startsWith('no: ') ? { refuse: state.made.slice(4) } : { postIds: ['post1'], status: state.made });
    tool('create_post', make);
    tool('schedule_post', make);
    tool('update_post', () => ({ post: { id: 'post1' } }));
    tool('get_post_status', () => ({ post: { id: 'post1', ...state.post } }));
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    response.on('close', () => void mcp.close());
    await mcp.connect(transport);
    return transport.handleRequest(request, response, message);
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return {
    state,
    mcpUrl: `${base}/mcp`,
    /** What the person does on PosteAhora's page: approves, and is sent back with a code. */
    approve(page: string): { state: string; code: string } {
      const asked = new URL(page).searchParams;
      const code = randomUUID();
      state.challenges.set(code, asked.get('code_challenge')!);
      return { state: asked.get('state')!, code };
    },
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}
