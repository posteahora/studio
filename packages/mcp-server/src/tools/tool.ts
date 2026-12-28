import type { ApiClient, ApiResult, ApiSpec } from '@contentskills/api-schema';
import type { Static, TObject } from 'typebox';

export interface ToolContext {
  /** The API, called as the connected user. */
  api: ApiClient<ApiSpec>;
  /** Address of the web app, for links the user is sent to. */
  webUrl: string;
  /** For the files themselves: reading one of the user’s, or one a connected service made. */
  fetch: typeof fetch;
  /** Set only when the studio runs on the person's own computer, where an agent and the studio share a disk. */
  thisComputer?: ThisComputer;
}

export interface ThisComputer {
  /** Where the file behind one of this install's own signed links is on the disk; null for any other link. */
  fileOf(url: string): string | null;
}

/** The call a tool is answering, for one that takes long. */
export interface ToolCall {
  /** Aborted when the client has gone or has stopped the call. */
  signal: AbortSignal;
  /** Tells the client the tool is still at work, or null when it did not ask to be told. */
  alive: (() => Promise<void>) | null;
}

/** Thrown by a tool to tell the model what went wrong, in words it can act on. */
export class ToolError extends Error {}

export interface Tool<I extends TObject = TObject> {
  /** Snake case, prefixed `contentskills_`. */
  name: string;
  title: string;
  /** Read by the model when it decides whether to call the tool. */
  description: string;
  input: I;
  /** True when the tool changes nothing. */
  readOnly: boolean;
  /** True when the tool deletes or overwrites something that cannot be brought back. */
  destructive?: boolean;
  /** True when the tool waits for the user: its answer is a stream, so the client sees it is alive (server.ts). */
  waits?: boolean;
  run(input: Static<I>, context: ToolContext, call: ToolCall): Promise<unknown>;
}

export const defineTool = <I extends TObject>(tool: Tool<I>): Tool<I> => tool;

/** Returns the data of a successful API call, or throws a `ToolError`. */
export function unwrap<T>(result: ApiResult<T>): T {
  if (result.ok) return result.data;
  throw new ToolError(`${result.error.message} (${result.error.code})`);
}
