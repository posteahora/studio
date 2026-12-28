import type { RouteInput, RouteOutput, RouteSpec } from '@contentskills/api-schema';
import type { FastifyBaseLogger, FastifyInstance, FastifyRequest } from 'fastify';
import type { AuthUser } from '../plugins/auth';
import { unauthorized } from './errors';

type Input<R extends RouteSpec> = {
  params: RouteInput<R> extends { params: infer P } ? P : undefined;
  query: RouteInput<R> extends { query: infer Q } ? Q : undefined;
  body: RouteInput<R> extends { body: infer B } ? B : undefined;
};

export type RouteContext<R extends RouteSpec> = Input<R> & {
  /** Present on `user` and `session` routes, where the caller is already verified. */
  user: R['auth'] extends 'public' ? undefined : AuthUser;
  log: FastifyBaseLogger;
  request: FastifyRequest;
};

/**
 * Registers one endpoint from the spec. Handlers stay thin: they receive
 * validated input and return the response body, or throw a `ClientError`.
 */
export function route<R extends RouteSpec>(
  app: FastifyInstance,
  spec: R,
  handler: (context: RouteContext<R>) => Promise<RouteOutput<R>>,
): void {
  app.route({
    method: spec.method,
    url: spec.path,
    config: { polled: spec.polled === true },
    schema: {
      summary: spec.summary,
      tags: [...spec.tags],
      ...(spec.params ? { params: spec.params } : {}),
      ...(spec.querystring ? { querystring: spec.querystring } : {}),
      ...(spec.body ? { body: spec.body } : {}),
      response: { 200: spec.response },
      ...(spec.auth === 'public' ? {} : { security: [{ bearer: [] }] }),
    },
    // Before the body is read, so a caller who is refused cannot make the server parse one.
    onRequest: spec.auth === 'user' ? app.authenticate : spec.auth === 'session' ? app.requireSession : app.countRequest,
    handler: async (request) => {
      if (spec.auth !== 'public' && !request.user) throw unauthorized();
      return handler({
        params: request.params,
        query: request.query,
        body: request.body,
        user: request.user,
        log: request.log,
        request,
      } as RouteContext<R>);
    },
  });
}
