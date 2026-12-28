// The person's PosteAhora account, reached from their own computer: they press "Connect", sign in on posteahora.com in
// their own browser and approve. It is the sign-in every MCP client uses (OAuth 2.1 with PKCE), against PosteAhora's own
// MCP server. What it gives is kept sealed (AES-256-GCM) in .data/posteahora.json and never leaves this module: not to
// the page, not to an agent, not to a log.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { auth, UnauthorizedError, type OAuthClientProvider } from '@modelcontextprotocol/sdk/client/auth.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import type { OAuthClientInformationMixed, OAuthTokens } from '@modelcontextprotocol/sdk/shared/auth.js';
import { openSecret, sealSecret } from '@contentskills/shared';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';

export const POSTEAHORA_MCP = 'https://mcp.posteahora.com/mcp';
/** A sign-in that takes longer than this is started again. */
const SIGN_IN_MS = 15 * 60_000;
const CALL_MS = 60_000;

/** `signed_out`: connect again. `offline`: it never answered, so nothing may be said about what happened. `refused`: it answered no. */
export class PosteAhoraError extends Error {
  constructor(
    readonly reason: 'signed_out' | 'offline' | 'refused',
    message: string,
  ) {
    super(message);
  }
}

interface Saved {
  /** The address people come back to is part of what was registered: another port needs another registration. */
  redirectUrl?: string;
  client?: OAuthClientInformationMixed;
  tokens?: OAuthTokens;
}

export interface PosteAhora {
  connected(): boolean;
  /** The page to sign in on. The person opens it in their own browser. */
  signIn(): Promise<string>;
  /** The person came back from it. False when this is not the sign-in that was started here, or it was refused. */
  finish(query: { state?: string; code?: string }): Promise<boolean>;
  disconnect(): void;
  /** Calls one of PosteAhora's tools and returns what it answered. */
  call<T>(tool: string, input: Record<string, unknown>): Promise<T>;
}

const same = (a: string, b: string) => {
  const [one, other] = [Buffer.from(a), Buffer.from(b)];
  return one.length === other.length && timingSafeEqual(one, other);
};

/** PosteAhora's own addresses. Its answers name where to sign in and where to renew a session; no other place is taken. */
export const isPosteAhora = (address: string | URL) => {
  const url = URL.parse(String(address));
  return url !== null && url.protocol === 'https:' && !url.username && !url.password && !url.port && (url.hostname === 'posteahora.com' || url.hostname.endsWith('.posteahora.com'));
};

export function makePosteAhora(options: { file: string; secretsKey: string; redirectUrl: string; mcpUrl?: string; isTheirs?: (address: string | URL) => boolean }): PosteAhora {
  const { file, secretsKey, redirectUrl } = options;
  const mcpUrl = options.mcpUrl ?? POSTEAHORA_MCP;
  const isTheirs = options.isTheirs ?? isPosteAhora;
  const fetchFn: typeof fetch = async (address, init) => {
    const url = address instanceof Request ? address.url : address;
    if (!isTheirs(url)) throw new Error('This address is not PosteAhora’s.');
    return fetch(address, { ...init, redirect: 'error' });
  };

  const read = (): Saved => {
    if (!existsSync(file)) return {};
    try {
      const saved = JSON.parse(openSecret(readFileSync(file, 'utf8').trim(), secretsKey) ?? '{}') as Saved;
      return saved.redirectUrl === redirectUrl ? saved : {};
    } catch {
      return {};
    }
  };
  let saved = read();
  /** Counts the connections: what a call of an earlier one still brings is not kept. */
  let connection = 0;
  const keep = (next: Saved) => {
    saved = { ...next, redirectUrl };
    writeFileSync(`${file}.new`, sealSecret(JSON.stringify(saved), secretsKey), { mode: 0o600 });
    renameSync(`${file}.new`, file);
  };

  let started: { state: string; verifier: string; page: string; until: number } | null = null;

  /** `signIn` is null while a tool is called: a session that ended is reported, never quietly started again. */
  const provider = (signIn: { state: string; verifier: string; page: string } | null): OAuthClientProvider => {
    const mine = connection;
    const keepMine = (next: () => Saved) => {
      if (mine === connection) keep(next());
    };
    return {
    redirectUrl,
    clientMetadata: { client_name: 'PosteAhora Studio', redirect_uris: [redirectUrl], grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none' },
    state: () => signIn?.state ?? '',
    clientInformation: () => saved.client,
    saveClientInformation: (client) => keepMine(() => ({ ...saved, client })),
    // A sign-in starts from nothing, so the person always sees PosteAhora's page and chooses there.
    tokens: () => (signIn ? undefined : saved.tokens),
    saveTokens: (tokens) => keepMine(() => ({ ...saved, tokens })),
    redirectToAuthorization: (page) => {
      if (signIn) signIn.page = page.href;
    },
    saveCodeVerifier: (verifier) => {
      if (signIn) signIn.verifier = verifier;
    },
    codeVerifier: () => signIn?.verifier ?? '',
    invalidateCredentials: (scope) => {
      if (scope === 'all' || scope === 'client') keepMine(() => ({}));
      else if (scope === 'tokens') keepMine(() => ({ ...saved, tokens: undefined }));
    },
    };
  };

  // One call at a time: a session is renewed with a token that works once, and two calls would both use it.
  let line: Promise<unknown> = Promise.resolve();
  const inLine = <T>(work: () => Promise<T>): Promise<T> => {
    const next = line.then(work, work);
    line = next.catch(() => undefined);
    return next;
  };

  const callNow = async (tool: string, input: Record<string, unknown>): Promise<unknown> => {
    if (!saved.tokens) throw new PosteAhoraError('signed_out', 'PosteAhora is not connected.');
    const client = new Client({ name: 'posteahora-studio', version: '1.0.0' });
    let result;
    try {
      await client.connect(new StreamableHTTPClientTransport(new URL(mcpUrl), { authProvider: provider(null), fetch: fetchFn }), { timeout: CALL_MS });
      result = await client.callTool({ name: tool, arguments: input }, undefined, { timeout: CALL_MS });
    } catch (error) {
      if (error instanceof UnauthorizedError || !saved.tokens) throw new PosteAhoraError('signed_out', 'PosteAhora asks you to sign in again.');
      throw new PosteAhoraError('offline', 'PosteAhora did not answer.');
    } finally {
      await client.close().catch(() => undefined);
    }
    const said = (Array.isArray(result.content) ? result.content : []).map((part: { type: string; text?: string }) => (part.type === 'text' ? (part.text ?? '') : '')).filter(Boolean);
    if (result.isError) throw new PosteAhoraError('refused', (said[0] ?? 'PosteAhora refused it.').replace(/^Error: /, '').slice(0, 400));
    if (result.structuredContent) return result.structuredContent;
    try {
      return JSON.parse(said[0] ?? '');
    } catch {
      throw new PosteAhoraError('offline', 'PosteAhora’s answer could not be read.');
    }
  };

  return {
    connected: () => Boolean(saved.tokens),

    async signIn() {
      const attempt = { state: randomBytes(24).toString('base64url'), verifier: '', page: '', until: Date.now() + SIGN_IN_MS };
      try {
        await auth(provider(attempt), { serverUrl: mcpUrl, fetchFn });
      } catch {
        throw new PosteAhoraError('offline', 'PosteAhora did not answer.');
      }
      if (!attempt.page || !isTheirs(attempt.page)) throw new PosteAhoraError('offline', 'PosteAhora did not answer.');
      started = attempt;
      return attempt.page;
    },

    /* In line with the calls, so that an earlier session being renewed cannot overwrite the new one. */
    async finish({ state, code }) {
      const attempt = started;
      if (!attempt || !state || !same(state, attempt.state)) return false;
      started = null;                                    // whatever comes next, this one is used up
      if (!code || attempt.until < Date.now()) return false;
      try {
        return (await inLine(() => auth(provider(attempt), { serverUrl: mcpUrl, authorizationCode: code, fetchFn }))) === 'AUTHORIZED' && saved.tokens !== undefined;
      } catch {
        return false;
      }
    },

    disconnect() {
      started = null;
      connection++;
      saved = {};
      rmSync(file, { force: true });
    },

    call: <T>(tool: string, input: Record<string, unknown>) => inLine(() => callNow(tool, input)) as Promise<T>,
  };
}
