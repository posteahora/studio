import { queryOptions } from '@tanstack/react-query';
import { ApiError } from './api';
import { env } from './env';

/** One line of what Claude Code did, as packages/local/src/agent-run.ts writes it. */
export interface AgentStep {
  at: string;
  text: string;
  kind: 'start' | 'tool' | 'warn' | 'done' | 'error';
}

export interface AgentRun {
  id: string;
  project: string;
  status: 'running' | 'done' | 'failed' | 'stopped';
  steps: AgentStep[];
  reply: string | null;
  error: string | null;
  startedAt: string;
  finishedAt: string | null;
}

/** Only on the user's own computer (npm start), where the studio can run their installed Claude Code. */
export const canRunHere = () => Boolean(env.localToken);

async function call<T>(method: 'GET' | 'POST' | 'DELETE', path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${env.apiUrl.replace(/\/+$/, '')}${path}`, {
    method,
    headers: { authorization: `Bearer ${env.localToken}`, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as T & { message?: string };
  if (!response.ok) throw new ApiError(response.status, 'agent_run', data.message ?? 'Claude Code could not be reached.');
  return data;
}

export const agentKeys = { available: ['agent', 'available'] as const, run: (project: string) => ['agent', 'run', project] as const };

export interface AgentAvailability {
  /** Claude Code is installed on this computer. */
  available: boolean;
  /** …and signed in, so a run can start now. */
  signedIn: boolean;
}

export const agentAvailableQuery = queryOptions({
  queryKey: agentKeys.available,
  queryFn: async (): Promise<AgentAvailability> => (canRunHere() ? call<AgentAvailability>('GET', '/local/agent') : { available: false, signedIn: false }),
  staleTime: 15_000,
});

export const agentRunQuery = (project: string) =>
  queryOptions({
    queryKey: agentKeys.run(project),
    queryFn: async () => (await call<{ run: AgentRun | null }>('GET', `/local/agent/runs/${project}`)).run,
    enabled: canRunHere(),
    refetchInterval: (query) => (query.state.data?.status === 'running' ? 1500 : false),
  });

export const startAgentRun = (project: string, request: string) => call<AgentRun>('POST', `/local/agent/runs/${project}`, { request });
export const stopAgentRun = (project: string) => call<{ run: AgentRun | null }>('DELETE', `/local/agent/runs/${project}`);
