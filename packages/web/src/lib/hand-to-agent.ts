import { notifications } from '@/ui';
import { env } from './env';

export interface Handover {
  /** The words the agent is sent. */
  request: string;
  /** What the request is about, as the dialog's title. */
  what: string;
  message?: string;
  /** The video the request works on. On the user's own computer it can then be run by their Claude Code from the page. */
  project?: string;
}

let show: ((handover: Handover) => void) | null = null;
/** The dialog that offers the request to Claude (components/hand-dialog.tsx) registers itself here. */
export function onHandover(listener: typeof show) {
  show = listener;
  return () => {
    if (show === listener) show = null;
  };
}

/**
 * Hands a request to the user's agent. Nothing here starts an agent: a dialog opens it in Claude, typed in and not
 * sent, or copies it for a chat that is already open.
 */
export async function handToAgent(request: string, what: string, message?: string, project?: string): Promise<void> {
  if (show) return show({ request, what, message, project });
  try {
    await navigator.clipboard.writeText(request);
    notifications.show({ id: 'hand-to-agent', title: `${what}: request copied`, message: message ?? 'Paste it into your agent’s chat.', autoClose: false });
  } catch {
    notifications.show({ id: 'hand-to-agent', title: `${what}: send this to your agent`, message: request, autoClose: false });
  }
}

/** The Claude app cuts a longer prompt off (support.claude.com, "Open Claude Desktop with a link"). */
const LONGEST = 13_000;
const query = (entries: Record<string, string>) =>
  Object.entries(entries)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

/** Opens the Claude app's Code tab in the studio's folder, which carries the connection (.mcp.json), with the request typed in. */
export const claudeAppLink = (request: string) => (request.length > LONGEST ? null : `claude://code/new?${query({ q: request, folder: env.studioDir })}`);
/** The same in a terminal, for Claude Code on the command line. It takes 5,000 characters. */
export const claudeCliLink = (request: string) => (request.length > 5000 ? null : `claude-cli://open?${query({ q: request, cwd: env.studioDir })}`);
