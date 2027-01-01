// The page's way to the person's PosteAhora account and to publishing (publish.ts), on this computer only.
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { Type, type Static, type TSchema } from 'typebox';
import { PosteAhoraError, type PosteAhora } from './posteahora';
import type { PublishService, StartResult } from './publish';

const Language = Type.Union([Type.Literal('en'), Type.Literal('es'), Type.Literal('pt')]);
const Id = Type.String({ pattern: '^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$' });
const Text = Type.String({ maxLength: 10_000 });
const At = Type.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}(:\\d{2}(\\.\\d{1,3})?)?Z$' });
const Project = Type.Object({ project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,59}$' }) });
const Start = Type.Object(
  {
    workspace: Type.Optional(Id),
    accounts: Type.Array(Id, { minItems: 1, maxItems: 30, uniqueItems: true }),
    version: Type.String({ maxLength: 200 }),
    text: Text,
    texts: Type.Optional(Type.Record(Type.String({ pattern: '^[a-z]{1,20}$' }), Text, { maxProperties: 10 })),
    title: Type.Optional(Type.String({ maxLength: 200 })),
    at: Type.Union([At, Type.Null()]),
    everyone: Type.Boolean(),
    forChildren: Type.Boolean(),
    language: Language,
  },
  { additionalProperties: false },
);
const Move = Type.Object({ at: At, language: Language }, { additionalProperties: false });
const Connect = Type.Object({ language: Language }, { additionalProperties: false });
const Networks = Type.Object({ workspace: Type.Optional(Id) }, { additionalProperties: false });
const Open = Type.Object({ page: Type.Union([Type.Literal('connections'), Type.Literal('calendar')]) }, { additionalProperties: false });
const Back = Type.Object({ state: Type.Optional(Type.String({ maxLength: 200 })), code: Type.Optional(Type.String({ maxLength: 4000 })) }, { additionalProperties: true });

const PAGES = { connections: 'https://posteahora.com/connections', calendar: 'https://posteahora.com/calendar' };

/** What the person's browser shows when PosteAhora sends it back. The studio itself may be open somewhere else. */
const BACK = {
  en: { yes: 'Connected. Go back to Studio, you can close this page.', no: 'Not connected. Go back to Studio and press “Connect PosteAhora” again.' },
  es: { yes: 'Conectado. Vuelve a Studio, puedes cerrar esta página.', no: 'No se conectó. Vuelve a Studio y toca “Conectar PosteAhora” otra vez.' },
  pt: { yes: 'Conectado. Volte ao Studio, pode fechar esta página.', no: 'Não conectou. Volte ao Studio e toque em “Conectar o PosteAhora” de novo.' },
};
const page = (ok: boolean, language: Static<typeof Language>) => `<!doctype html><html lang="${language}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>PosteAhora Studio</title>
<style>:root{color-scheme:light dark}body{display:grid;place-content:center;min-height:90vh;margin:0;padding:24px;font:500 17px/1.5 system-ui,sans-serif;text-align:center;text-wrap:balance}h1{font-size:26px;margin:0 0 8px}p{margin:4px 0}</style>
<h1>${ok ? 'PosteAhora ✓' : 'PosteAhora ✕'}</h1><p>${BACK[language][ok ? 'yes' : 'no']}</p></html>`;

export function publishRoutes(api: FastifyInstance, options: { posteahora: PosteAhora; publish: PublishService; isUser: (token: string | undefined) => boolean; openInBrowser: (address: string) => void }) {
  const { posteahora, publish } = options;
  /** The studio's language when the sign-in began: the browser it ends in may never have opened the studio. */
  let language: Static<typeof Language> = 'en';

  // Only the person at this computer (the web app's token) may use these: never an agent, never another page.
  const onRequest = async (request: FastifyRequest, reply: FastifyReply) => {
    await api.countRequest(request, reply);
    if (!options.isUser(/^Bearer (.+)$/.exec(request.headers.authorization ?? '')?.[1])) return reply.status(401).send({ message: 'This is only for this computer’s own user.' });
  };
  const get = <P extends TSchema, Q extends TSchema>(path: string, schema: { params?: P; querystring?: Q }, handle: (input: { params: Static<P>; query: Static<Q> }, reply: FastifyReply) => Promise<unknown>) =>
    api.get(path, { onRequest, schema }, (request, reply) => handle({ params: request.params as Static<P>, query: request.query as Static<Q> }, reply));
  const send = <P extends TSchema, B extends TSchema>(method: 'POST' | 'PATCH' | 'DELETE', path: string, schema: { params?: P; body?: B }, handle: (input: { params: Static<P>; body: Static<B> }, reply: FastifyReply) => Promise<unknown>) =>
    api.route({ method, url: path, onRequest, schema, handler: (request, reply) => handle({ params: request.params as Static<P>, body: request.body as Static<B> }, reply) });

  const noProject = (reply: FastifyReply) => reply.status(404).send({ code: 'not_found', message: 'That video does not exist.' });
  const signedOut = (reply: FastifyReply) => reply.status(409).send({ code: 'signed_out', message: 'Connect PosteAhora first.' });
  const offline = (reply: FastifyReply) => reply.status(502).send({ code: 'offline', message: 'PosteAhora did not answer. Try again in a moment.' });
  const answer = (result: StartResult, reply: FastifyReply) => {
    switch (result.t) {
      case 'ok': return { publication: result.publication };
      case 'not_found': return noProject(reply);
      case 'no_video': return reply.status(409).send({ code: 'no_video', message: 'This video has not been made yet.' });
      case 'remade': return reply.status(409).send({ code: 'remade', message: 'A new version of this video was made. Watch it, then publish it.' });
      case 'busy': return reply.status(409).send({ code: 'busy', message: 'A video is already being published. Wait for it to finish.' });
      case 'signed_out': return signedOut(reply);
      case 'offline': return offline(reply);
      case 'invalid': return reply.status(400).send({ code: 'invalid', message: result.message });
    }
  };

  get('/local/posteahora', {}, async () => ({ connected: posteahora.connected() }));
  send('POST', '/local/posteahora/connect', { body: Connect }, async ({ body }, reply) => {
    language = body.language;
    try {
      options.openInBrowser(await posteahora.signIn());
      return { opened: true };
    } catch (error) {
      if (error instanceof PosteAhoraError) return offline(reply);
      throw error;
    }
  });
  send('DELETE', '/local/posteahora', {}, async () => {
    posteahora.disconnect();
    return { connected: false };
  });
  // A few pages of PosteAhora, opened in the person's own browser: the Claude app's pane does not open other sites.
  send('POST', '/local/posteahora/open', { body: Open }, async ({ body }) => {
    options.openInBrowser(PAGES[body.page]);
    return { opened: true };
  });
  // The person's browser arrives here from PosteAhora with no token of ours. What proves it is the sign-in started here
  // is its one-time state.
  // Not logged: its address carries the sign-in's one-time code.
  api.get('/local/posteahora/callback', { logLevel: 'silent', onRequest: api.countRequest, schema: { querystring: Back } }, async (request, reply) => {
    const { state, code } = request.query as Static<typeof Back>;
    const ok = await posteahora.finish({ state, code });
    return reply
      .status(ok ? 200 : 400)
      .headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'" })
      .send(page(ok, language));
  });

  get('/local/publish/:project/networks', { params: Project, querystring: Networks }, async ({ params, query }, reply) => {
    const result = await publish.networks(params.project, query.workspace);
    switch (result.t) {
      case 'ok': return { workspaces: result.workspaces, workspace: result.workspace, accounts: result.accounts, others: result.others, version: result.version };
      case 'not_found': return noProject(reply);
      case 'signed_out': return signedOut(reply);
      case 'offline': return offline(reply);
    }
  });
  get('/local/publish/:project', { params: Project }, async ({ params }, reply) => {
    const result = await publish.current(params.project);
    return result.t === 'ok' ? { publication: result.publication } : noProject(reply);
  });
  send('POST', '/local/publish/:project', { params: Project, body: Start }, async ({ params, body }, reply) => answer(await publish.start(params.project, body), reply));
  send('PATCH', '/local/publish/:project', { params: Project, body: Move }, async ({ params, body }, reply) => answer(await publish.move(params.project, body.at, body.language), reply));
  send('DELETE', '/local/publish/:project', { params: Project }, async ({ params }, reply) => answer(await publish.cancel(params.project), reply));
}
