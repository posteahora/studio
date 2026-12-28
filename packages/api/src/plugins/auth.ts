import { bearerToken, type TokenVerifier } from '@contentskills/shared';
import { createHash } from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest, onRequestAsyncHookHandler } from 'fastify';
import fp from 'fastify-plugin';
import { ClientError, unauthorized } from '../lib/errors';
import { API_KEY_PREFIX, type ApiKeyService } from '../services/api-key.service';

/** Who is calling, and how they proved it. */
export interface AuthUser {
  userId: string;
  email: string | null;
  /**
   * `session`: the person, signed in to the web app.
   * `oauth`: an OAuth client (such as an MCP client) the person authorised.
   * `api_key`: one of the person's API keys.
   */
  via: 'session' | 'oauth' | 'api_key';
}

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
    requireSession: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
    /** Counts a request against its caller's limit, and refuses it with 429 once that is used up. */
    countRequest: onRequestAsyncHookHandler;
    /** Counts a waiting agent's questions (`polled` in the route's spec), apart from everything else its user does. */
    countPoll: ReturnType<FastifyInstance['createRateLimit']>;
    /** Counts the API keys an address sent that turned out not to exist. */
    wrongKeys: ReturnType<FastifyInstance['createRateLimit']>;
  }
  interface FastifyRequest {
    user: AuthUser | undefined;
  }
  interface FastifyContextConfig {
    polled?: boolean;
  }
}

/** Adds `app.authenticate` (any credential) and `app.requireSession` (the person themself). */
export const authPlugin = fp<{ verifier: TokenVerifier; apiKeys: ApiKeyService }>(async (app, { verifier, apiKeys }) => {
  app.decorateRequest('user', undefined);

  // Keys that worked lately, by hash, so that they still get through when somebody else at their address (the MCP
  // server's, say) has used up its guesses. Only that: every request still looks its key up.
  const worked = new Set<string>();

  /** Looks a key up, unless its address has sent too many wrong ones. Counted before the lookup and given back unless the key was wrong. */
  const lookUp = async (request: FastifyRequest, key: string) => {
    const hash = createHash('sha256').update(key).digest('hex');
    const guesses = await app.wrongKeys(request);
    if (!guesses.isAllowed && guesses.isExceeded && !worked.has(hash)) throw new ClientError(429, 'rate_limited', 'Too many requests. Try again shortly.');
    let wrong = false;
    try {
      const owner = await apiKeys.authenticate(key);
      wrong = !owner;
      worked.delete(hash);
      if (owner) worked.add(hash);
      if (worked.size > 10_000) worked.delete(worked.values().next().value!);
      return owner;
    } finally {
      if (!wrong) await app.wrongKeys(request, { refund: true });
    }
  };

  const identify = async (request: FastifyRequest) => {
    const token = bearerToken(request.headers.authorization);
    if (!token) throw unauthorized();

    if (token.startsWith(API_KEY_PREFIX)) {
      const owner = await lookUp(request, token);
      if (!owner) throw unauthorized('That API key is not valid. It may have been revoked.');
      request.user = { ...owner, via: 'api_key' };
    } else {
      const result = await verifier.verify(token);
      if (result.t === 'invalid') {
        request.log.info({ reason: result.reason }, 'rejected access token');
        throw unauthorized('Your session has expired. Sign in again.');
      }
      const { userId, email, clientId } = result.identity;
      request.user = { userId, email, via: clientId ? 'oauth' : 'session' };
    }
    request.log = request.log.child({ userId: request.user.userId, via: request.user.via });
  };

  const authenticate = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await identify(request);
    } finally {
      // Refused callers are counted too, by address; past the limit they get 429 in place of 401.
      if (request.user && request.routeOptions.config.polled) {
        const polls = await app.countPoll(request);
        if (!polls.isAllowed && polls.isExceeded) throw new ClientError(429, 'rate_limited', 'Too many agents are waiting at once. One is enough: end the others.');
      } else await app.countRequest(request, reply);
    }
  };

  app.decorate('authenticate', authenticate);
  app.decorate('requireSession', async (request: FastifyRequest, reply: FastifyReply) => {
    await authenticate(request, reply);
    if (request.user?.via !== 'session') {
      throw new ClientError(403, 'session_required', 'Only the account owner can do this, signed in to the web app.');
    }
  });
});
