import { queryOptions } from '@tanstack/react-query';
import { ApiError } from './api';
import { env } from './env';
import type { Locale } from './i18n';

// Publishing through the person's PosteAhora account, on their own computer (packages/local/src/publish-routes.ts).

export interface Account {
  id: string;
  platform: string;
  name: string;
  handle: string;
  signInAgain: boolean;
  /** The longest text this network takes. */
  longest: number;
}
export interface Networks {
  workspaces: { id: string; name: string }[];
  /** The brand these accounts are of; null while there are several and none is chosen for this video. */
  workspace: string | null;
  accounts: Account[];
  /** Connected in PosteAhora, and not something the studio publishes to. */
  others: string[];
  /** Names the video as it is now, so that a version made later is not published unseen. */
  version: string;
}
export interface NetworkResult {
  accountId: string;
  platform: string;
  name: string;
  state: 'waiting' | 'published' | 'failed';
  link: string | null;
  why: string | null;
  signInAgain: boolean;
}
export interface Publication {
  id: string;
  stage: 'asking' | 'sending' | 'publishing' | 'done' | 'scheduled' | 'approval' | 'declined' | 'cancelled' | 'failed';
  networks: NetworkResult[];
  at: string | null;
  problem: 'offline' | 'unsure' | 'signed_out' | 'refused' | 'changed' | 'no_window' | 'stopped' | null;
  why: string | null;
  startedAt: string;
}
export interface PublishInput {
  workspace?: string;
  accounts: string[];
  version: string;
  text: string;
  texts: Record<string, string>;
  title?: string;
  at: string | null;
  everyone: boolean;
  forChildren: boolean;
  language: Locale;
}

/** Only on the person's own computer (npm start). A hosted studio hands publishing to their agent instead. */
export const canPublishHere = () => Boolean(env.localToken);

async function call<T>(method: 'GET' | 'POST' | 'PATCH' | 'DELETE', path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl.replace(/\/+$/, '')}/local/${path}`, {
      method,
      headers: { authorization: `Bearer ${env.localToken}`, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'studio_stopped', 'Studio stopped');
  }
  const data = (await response.json().catch(() => ({}))) as T & { code?: string; message?: string };
  if (!response.ok) throw new ApiError(response.status, data.code ?? 'publish', data.message ?? 'Something went wrong. Try again.');
  return data;
}

export const publishKeys = {
  connection: ['posteahora'] as const,
  networks: (project: string, workspace?: string) => ['posteahora', 'networks', project, workspace ?? ''] as const,
  publication: (project: string) => ['publication', project] as const,
};

export const connectionQuery = queryOptions({ queryKey: publishKeys.connection, queryFn: () => call<{ connected: boolean }>('GET', 'posteahora') });

export const networksQuery = (project: string, workspace?: string) =>
  queryOptions({
    queryKey: publishKeys.networks(project, workspace),
    queryFn: () => call<Networks>('GET', `publish/${project}/networks${workspace ? `?workspace=${encodeURIComponent(workspace)}` : ''}`),
    retry: false,
  });

export const publicationQuery = (project: string) =>
  queryOptions({
    queryKey: publishKeys.publication(project),
    queryFn: async () => (await call<{ publication: Publication | null }>('GET', `publish/${project}`)).publication,
    refetchInterval: (query) => {
      const stage = query.state.data?.stage;
      return stage === 'asking' || stage === 'sending' ? 1500 : stage === 'publishing' ? 5000 : stage === 'scheduled' || stage === 'approval' ? 60_000 : false;
    },
  });

/** Opens PosteAhora's sign-in in the person's own browser. */
export const connectPosteAhora = (language: Locale) => call<{ opened: true }>('POST', 'posteahora/connect', { language });
export const disconnectPosteAhora = () => call<{ connected: false }>('DELETE', 'posteahora');
export const openPosteAhora = (page: 'connections' | 'calendar') => call<{ opened: true }>('POST', 'posteahora/open', { page });

const publicationOf = (result: { publication: Publication }) => result.publication;
export const startPublishing = async (project: string, input: PublishInput) => publicationOf(await call('POST', `publish/${project}`, input));
export const movePublication = async (project: string, at: string, language: Locale) => publicationOf(await call('PATCH', `publish/${project}`, { at, language }));
export const cancelPublication = async (project: string) => publicationOf(await call('DELETE', `publish/${project}`));
