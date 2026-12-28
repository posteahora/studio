import { notifications, useLocalStorage } from '@/ui';
import { env } from './env';
import type { Locale } from './i18n';

export interface Handover {
  /** The words the agent is sent. */
  request: string;
  /** What the request is about, as the dialog's title. */
  what: string;
  message?: string;
  /** The video the request works on. On the user's own computer it can then be run by their Claude Code from the page. */
  project?: string;
  /** Set when only Claude can do it, such as checking a service that was connected in Claude. */
  claudeOnly?: boolean;
}

/** The requests are written in English, which the playbooks are too; what Claude writes back is for the user, so it is told their language. */
const WRITE_TO_ME: Record<Locale, string> = {
  en: '',
  es: 'Write to me in Spanish: your messages, your replies to my notes, and the names and reasons of ideas.\n\n',
  pt: 'Write to me in Brazilian Portuguese: your messages, your replies to my notes, and the names and reasons of ideas.\n\n',
};
/** The request, saying first which language to answer in. First, because some requests end where the user goes on writing. */
export const inLanguage = (request: string, locale: Locale) => WRITE_TO_ME[locale] + request;

let show: ((handover: Handover) => void) | null = null;
/** The dialog that offers the request to Claude (components/hand-dialog.tsx) registers itself here. */
export function onHandover(listener: typeof show) {
  show = listener;
  return () => {
    if (show === listener) show = null;
  };
}

/**
 * Hands a request to the user's agent. Nothing here starts an agent: a dialog opens it in Claude or Codex, typed in and not
 * sent, or copies it for a chat that is already open.
 */
export async function handToAgent(request: string, what: string, message?: string, project?: string, claudeOnly?: boolean): Promise<void> {
  if (show) return show({ request, what, message, project, claudeOnly });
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
/** Opens the Codex app in the studio's folder, which carries the connection (.codex/config.toml), with the request typed in (developers.openai.com/codex/app/commands). */
export const codexAppLink = (request: string) => (request.length > LONGEST ? null : `codex://new?${query({ prompt: request, path: env.studioDir })}`);

export type AgentApp = 'claude' | 'codex' | 'terminal';
/** The app the person last chose for their requests, kept in this browser. */
export const useAgentApp = () => useLocalStorage<AgentApp>({ key: 'cs-agent-app', defaultValue: 'claude' });
export const APP_NAME: Record<AgentApp, string> = { claude: 'Claude', codex: 'Codex', terminal: 'Claude Code' };

/** Where this request can be opened, in the menu's order. A request too long for an app's link is left out. */
export function appLinks(request: string): { app: AgentApp; link: string }[] {
  const links = { claude: claudeAppLink(request), codex: codexAppLink(request), terminal: claudeCliLink(request) };
  return (['claude', 'codex', 'terminal'] as const).flatMap((app) => (links[app] ? [{ app, link: links[app] }] : []));
}

/** The sentences around a request are written for Claude; for Codex they name Codex. */
export const forApp = (text: string, app: AgentApp) => (app === 'codex' ? text.replaceAll('Claude', 'Codex') : text);
