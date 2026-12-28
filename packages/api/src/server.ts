import type { ErrorResponse } from '@contentskills/api-schema';
import { isLocalHost, type TokenVerifier } from '@contentskills/shared';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit, { normalizeIP } from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import { TypeBoxValidatorCompiler } from '@fastify/type-provider-typebox';
import Fastify, { type FastifyInstance, type FastifyRequest } from 'fastify';
import { ClientError } from './lib/errors';
import { authPlugin } from './plugins/auth';
import { apiKeyRoutes } from './routes/api-key.routes';
import { fileRoutes } from './routes/file.routes';
import { jobRoutes } from './routes/job.routes';
import { libraryRoutes } from './routes/library.routes';
import { markRoutes } from './routes/mark.routes';
import { brandRoutes } from './routes/brand.routes';
import { meRoutes } from './routes/me.routes';
import { musicRoutes } from './routes/music.routes';
import { projectRoutes } from './routes/project.routes';
import { secretRoutes } from './routes/secret.routes';
import { settingsRoutes } from './routes/settings.routes';
import { systemRoutes } from './routes/system.routes';
import type { FileService } from './services/file.service';
import type { JobService } from './services/job.service';
import type { LibraryService } from './services/library.service';
import type { ApiKeyService } from './services/api-key.service';
import type { BrandService } from './services/brand.service';
import type { StudioService } from './services/studio.service';
import type { MarkService } from './services/mark.service';
import type { MusicService } from './services/music.service';
import type { ProjectService } from './services/project.service';
import type { SecretService } from './services/secret.service';
import type { SettingsService } from './services/settings.service';
import type { ThemeFileService } from './services/theme-file.service';
import type { UserService } from './services/user.service';

export const API_VERSION = '0.0.0';

/** Everything the server needs from outside, so tests can pass fakes. */
export interface ServerDeps {
  verifier: TokenVerifier;
  users: UserService;
  apiKeys: ApiKeyService;
  library: LibraryService;
  projects: ProjectService;
  files: FileService;
  jobs: JobService;
  marks: MarkService;
  settings: SettingsService;
  secrets: SecretService;
  music: MusicService;
  brand: BrandService;
  studio: StudioService;
  themeFiles: ThemeFileService;
}

export interface ServerOptions {
  webOrigins: string[];
  /** Where the live preview runs, and the secret shared with it. Absent: no preview. */
  preview?: { url: string; secret: string };
  logLevel?: string;
  isDev?: boolean;
  /** True only behind a proxy that sets X-Forwarded-For itself; otherwise callers could choose their own address. */
  trustProxy?: boolean;
  /** Set on a person's own computer: answer only a request that names this computer, never one sent through another name. */
  localOnly?: boolean;
  /** Requests one caller may make per minute (300). Tests that walk the whole library raise it. */
  rateLimitPerMinute?: number;
}

export async function buildServer(deps: ServerDeps, options: ServerOptions): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: options.logLevel ?? 'info',
      redact: ['req.headers.authorization'],
      ...(options.isDev ? { transport: { target: 'pino-pretty' } } : {}),
    },
    trustProxy: options.trustProxy === true,
    // Storyboards are the largest bodies; a long one is a few hundred kilobytes.
    bodyLimit: 2 * 1024 * 1024,
  });

  app.setValidatorCompiler(TypeBoxValidatorCompiler);

  app.setErrorHandler((error: unknown, request, reply) => {
    const send = (statusCode: number, code: string, message: string) => {
      const body: ErrorResponse = { statusCode, code, message, reqId: request.id };
      return reply.status(statusCode).send(body);
    };
    if (error instanceof ClientError) return send(error.statusCode, error.code, error.message);

    const fastifyError = error as { statusCode?: number; code?: string; message?: string; validation?: unknown };
    if (fastifyError.validation) {
      return send(400, 'invalid_request', fastifyError.message ?? 'The request is not valid.');
    }
    const status = fastifyError.statusCode;
    if (status === 429) return send(429, 'rate_limited', 'Too many requests. Try again shortly.');
    if (status && status >= 400 && status < 500) {
      return send(status, 'bad_request', fastifyError.message ?? 'The request could not be handled.');
    }
    request.log.error({ err: error }, 'unhandled error');
    return send(500, 'internal_error', 'Something went wrong on our side.');
  });

  app.setNotFoundHandler((request, reply) => {
    const body: ErrorResponse = {
      statusCode: 404,
      code: 'route_not_found',
      message: `${request.method} ${request.url} does not exist.`,
      reqId: request.id,
    };
    return reply.status(404).send(body);
  });

  if (options.localOnly) {
    app.addHook('onRequest', async (request) => {
      if (isLocalHost(request.headers.host)) return;
      request.log.warn({ host: request.headers.host }, 'refused a request that does not name this computer');
      throw new ClientError(403, 'not_local', 'This PosteAhora Studio runs on one computer and only answers at its own address there (localhost).');
    });
  }

  await app.register(helmet);
  await app.register(cors, {
    origin: options.webOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['authorization', 'content-type'],
  });
  // Counted per person, not per address: everyone who comes through the MCP server shares its address. A request that
  // proves nobody (a public route, a refused token) counts for the address it came from. The auth plugin and the public
  // routes do the counting (lib/route.ts), because only they know which of the two it is.
  await app.register(rateLimit, {
    global: false,
    max: options.rateLimitPerMinute ?? 300,
    timeWindow: '1 minute',
    keyGenerator: (request) => (request.user ? `user:${request.user.userId}` : `address:${normalizeIP(request.ip)}`),
  });
  app.decorate('countRequest', app.rateLimit());
  // One waiting agent asks 30 times a minute: room for two, whatever else their user is doing.
  app.decorate('countPoll', app.createRateLimit({ max: 70, timeWindow: '1 minute', keyGenerator: (request: FastifyRequest) => `waiting:${request.user?.userId}` }));
  // An address that keeps guessing API keys is turned away before the next one is looked up (plugins/auth.ts). Ten times
  // the limit, and only wrong keys count, because that address may be the MCP server's, with everyone else behind it.
  app.decorate(
    'wrongKeys',
    app.createRateLimit({ max: 10 * (options.rateLimitPerMinute ?? 300), timeWindow: '1 minute', keyGenerator: (request: FastifyRequest) => normalizeIP(request.ip) }),
  );
  await app.register(swagger, {
    openapi: {
      info: { title: 'PosteAhora Studio API', version: API_VERSION },
      components: { securitySchemes: { bearer: { type: 'http', scheme: 'bearer' } } },
    },
  });
  await app.register(authPlugin, { verifier: deps.verifier, apiKeys: deps.apiKeys });

  systemRoutes(app, { version: API_VERSION });
  meRoutes(app, { users: deps.users });
  apiKeyRoutes(app, { apiKeys: deps.apiKeys, users: deps.users });
  libraryRoutes(app, { library: deps.library, users: deps.users, themeFiles: deps.themeFiles, sourceUrl: options.preview ? `${options.preview.url.replace(/\/+$/, '')}/library` : null, preview: options.preview });
  brandRoutes(app, { brand: deps.brand, studio: deps.studio, users: deps.users });
  projectRoutes(app, { projects: deps.projects, users: deps.users, files: deps.files, preview: options.preview });
  fileRoutes(app, { files: deps.files });
  jobRoutes(app, { jobs: deps.jobs });
  markRoutes(app, { marks: deps.marks });
  settingsRoutes(app, { settings: deps.settings, users: deps.users });
  secretRoutes(app, { secrets: deps.secrets, users: deps.users });
  musicRoutes(app, { music: deps.music, users: deps.users });
  app.get('/openapi.json', { schema: { hide: true }, onRequest: app.countRequest }, async () => app.swagger());

  return app;
}
