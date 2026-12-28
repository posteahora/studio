// "Do it with Claude Code": on the user's own computer the studio can hand a request to the Claude Code they have
// installed, run it headless (`claude -p`) and show what it does on the page. No key or token lives in the studio:
// Claude Code signs in with the user's own Claude plan, as it does in their terminal.
//
// The run gets the studio's MCP server and nothing else: no shell, no file tools, no other MCP servers, and of the
// studio's tools only those that read a project, change its storyboard and notes, and draw or make it. Deleting,
// themes, brand files and posting to social networks stay out (posting always waits for the person in a chat).
// The API's own rules still apply on every call: the final video is only made from a storyboard the user approved.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { accessSync, constants } from 'node:fs';
import { delimiter, join } from 'node:path';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { Logger } from 'pino';

export interface AgentStep {
  at: string;
  text: string;
  /** `tool`: Claude used a studio tool. `warn`: a tool answered with an error, which Claude usually fixes itself. */
  kind: 'start' | 'tool' | 'warn' | 'done' | 'error';
}

export interface AgentRun {
  id: string;
  project: string;
  status: 'running' | 'done' | 'failed' | 'stopped';
  steps: AgentStep[];
  /** Claude's last words, when it finished. */
  reply: string | null;
  error: string | null;
  startedAt: string;
  finishedAt: string | null;
}

/** The studio tools a run may use. */
const TOOLS = [
  'whoami', 'get_project', 'list_projects', 'list_notes', 'update_note', 'get_history', 'get_words', 'list_files',
  'save_storyboard', 'start_job', 'get_job', 'get_settings',
  'list_skills', 'get_skill', 'get_skill_file', 'list_library_items', 'read_library_file', 'list_themes', 'get_theme',
  'list_templates', 'list_music', 'list_styles',
];
const SERVER = 'posteahora-studio';
const LONGEST_REQUEST = 13_000;
/** A run that goes on longer than this is stopped: a video make is the longest thing it waits for. */
const MAX_MINUTES = 45;

const JOB_WORDS: Record<string, string> = {
  stills: 'Redrawing the scenes', frames: 'Redrawing the frames', sketch: 'Drawing the storyboard sheet', patch: 'Re-making a section',
  make: 'Making the video', preview: 'Making a preview clip', qa: 'Running the quality check',
};

/** One line a person understands for each tool call. */
function describe(tool: string, input: Record<string, unknown>): string {
  switch (tool) {
    case 'get_project': return 'Reading the project';
    case 'list_projects': return 'Finding the video';
    case 'list_notes': return 'Reading your notes';
    case 'update_note': return `Marking note ${String(input.id ?? '')} done`.replace('  ', ' ');
    case 'list_files': return 'Looking at your screenshots and files';
    case 'get_words': return 'Reading what is said';
    case 'get_history': return 'Reading the storyboard history';
    case 'save_storyboard': return 'Saving the storyboard';
    case 'start_job': return JOB_WORDS[String(input.kind)] ?? `Starting a job (${String(input.kind ?? '')})`;
    case 'get_job': return 'Waiting for it to finish';
    case 'list_skills': case 'get_skill': case 'get_skill_file': return 'Reading the studio’s rules';
    case 'list_library_items': case 'read_library_file': case 'list_themes': case 'get_theme': case 'list_templates': return 'Looking through the library';
    case 'list_music': return 'Looking at the music';
    case 'list_styles': return 'Reading your style';
    default: return 'Checking the studio';
  }
}

/** The `claude` command on PATH (or CLAUDE_BIN), or null when Claude Code is not installed. */
export function findClaude(): string | null {
  const candidates = process.env.CLAUDE_BIN ? [process.env.CLAUDE_BIN] : (process.env.PATH ?? '').split(delimiter).filter(Boolean).map((dir) => join(dir, 'claude'));
  for (const file of candidates) {
    try {
      accessSync(file, constants.X_OK);
      return file;
    } catch {
      // not here
    }
  }
  return null;
}

/**
 * The environment a run gets. The studio's own addresses and tokens stay with the studio. When the studio itself was
 * started from inside a Claude session (an agent ran npm start), that session's variables stay out too: its ids, its
 * messaging token and the address it talks to. The run then signs in as Claude Code in the user's terminal does.
 */
function claudeEnv(): NodeJS.ProcessEnv {
  const hosted = Boolean(process.env.CLAUDECODE);
  return Object.fromEntries(
    Object.entries(process.env).filter(
      ([key]) =>
        !key.startsWith('NEXT_PUBLIC_') &&
        !key.startsWith('CONTENTSKILLS_') &&
        key !== 'CLAUDECODE' &&
        !key.startsWith('CLAUDE_CODE_') &&
        !key.startsWith('CLAUDE_AGENT_SDK_') &&
        !(hosted && (key === 'ANTHROPIC_BASE_URL' || key.startsWith('CLAUDE_'))),
    ),
  );
}

/** Whether Claude Code is installed here and signed in (`claude auth status`), without starting a run. */
export function claudeStatus(): Promise<'missing' | 'signed-out' | 'ready'> {
  const bin = findClaude();
  if (!bin) return Promise.resolve('missing');
  return new Promise((done) => {
    let out = '';
    const child = spawn(bin, ['auth', 'status'], { env: claudeEnv(), stdio: ['ignore', 'pipe', 'ignore'] });
    const timer = setTimeout(() => child.kill('SIGTERM'), 15_000);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => (out += chunk));
    child.on('error', () => done('missing'));
    child.on('close', () => {
      clearTimeout(timer);
      try {
        done((JSON.parse(out) as { loggedIn?: boolean }).loggedIn ? 'ready' : 'signed-out');
      } catch {
        done(/logged in|signed in/i.test(out) && !/not (logged|signed) in/i.test(out) ? 'ready' : 'signed-out');
      }
    });
  });
}

const SIGNED_OUT = /authenticat|log ?in|oauth|credential|not signed/i;

export function agentRunRoutes(api: FastifyInstance, options: { root: string; mcpUrl: string; isUser: (token: string | undefined) => boolean; log: Logger }) {
  const runs = new Map<string, AgentRun>();
  const stops = new Map<string, () => void>();
  const now = () => new Date().toISOString();
  const tokenOf = (header: string | undefined) => /^Bearer (.+)$/.exec(header ?? '')?.[1];
  const projectOk = (name: string) => /^[a-z0-9][a-z0-9-]{0,59}$/.test(name);

  // Only the person at this computer (the web app's token) may use these: never an agent, never another page.
  const refused = (request: FastifyRequest, reply: FastifyReply) =>
    options.isUser(tokenOf(request.headers.authorization)) ? null : reply.status(401).send({ message: 'This is only for this computer’s own user.' });

  // "available": installed. "signedIn": able to run now; when it is false the page says how to sign in.
  api.get('/local/agent', { onRequest: api.countRequest }, async (request, reply) => {
    if (refused(request, reply)) return reply;
    const status = await claudeStatus();
    return { available: status !== 'missing', signedIn: status === 'ready' };
  });

  api.get('/local/agent/runs/:project', { onRequest: api.countRequest }, async (request, reply) => {
    const { project } = request.params as { project: string };
    return refused(request, reply) ?? { run: runs.get(project) ?? null };
  });

  api.post('/local/agent/runs/:project', { onRequest: api.countRequest }, async (request, reply) => {
    if (refused(request, reply)) return reply;
    const { project } = request.params as { project: string };
    const body = (request.body ?? {}) as { request?: unknown };
    if (!projectOk(project)) return reply.status(400).send({ message: 'That is not a video name.' });
    if (typeof body.request !== 'string' || !body.request.trim()) return reply.status(400).send({ message: 'Say what Claude should do.' });
    if (body.request.length > LONGEST_REQUEST) return reply.status(400).send({ message: 'That request is too long for one run. Shorten it.' });
    if (runs.get(project)?.status === 'running') return reply.status(409).send({ message: 'Claude is already working on this video. Wait for it, or stop it first.' });
    const bin = findClaude();
    if (!bin) return reply.status(409).send({ message: 'Claude Code is not installed on this computer. Copy the request into your agent instead.' });

    const run: AgentRun = { id: randomUUID(), project, status: 'running', steps: [{ at: now(), text: 'Claude Code started', kind: 'start' }], reply: null, error: null, startedAt: now(), finishedAt: null };
    runs.set(project, run);
    const mcp = JSON.stringify({ mcpServers: { [SERVER]: { type: 'http', url: options.mcpUrl } } });
    const args = [
      '-p', body.request,
      '--output-format', 'stream-json', '--verbose',
      '--tools', '',
      '--strict-mcp-config', '--mcp-config', mcp,
      '--allowedTools', TOOLS.map((tool) => `mcp__${SERVER}__contentskills_${tool}`).join(','),
      '--permission-mode', 'dontAsk',
      '--no-session-persistence',
    ];
    const child = spawn(bin, args, { cwd: options.root, env: claudeEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
    stops.set(project, () => {
      child.kill('SIGTERM');
      finish('stopped', null);
    });
    options.log.info({ project, pid: child.pid }, 'Claude Code run started');

    const step = (text: string, kind: AgentStep['kind']) => {
      const last = run.steps[run.steps.length - 1];
      if (last && last.text === text && last.kind === kind) return;      // "Waiting for it to finish", once
      run.steps.push({ at: now(), text, kind });
      if (run.steps.length > 200) run.steps.splice(1, run.steps.length - 200);
    };
    const finish = (status: AgentRun['status'], error: string | null) => {
      if (run.status !== 'running') return;
      run.status = status;
      run.error = error;
      run.finishedAt = now();
      stops.delete(project);
      clearTimeout(timer);
      step(status === 'done' ? 'Finished' : status === 'stopped' ? 'Stopped' : 'Could not finish', status === 'done' ? 'done' : 'error');
    };
    const timer = setTimeout(() => {
      child.kill('SIGTERM');
      finish('failed', `Stopped after ${MAX_MINUTES} minutes.`);
    }, MAX_MINUTES * 60_000);

    const tools = new Map<string, string>();   // tool_use id → tool name, to say which call answered with an error
    let buffer = '';
    let stderr = '';
    let result: { text: string; isError: boolean } | null = null;
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      buffer += chunk;
      let end: number;
      while ((end = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, end).trim();
        buffer = buffer.slice(end + 1);
        if (!line) continue;
        let event: { type?: string; is_error?: boolean; result?: string; message?: { content?: unknown } };
        try {
          event = JSON.parse(line);
        } catch {
          continue;
        }
        const blocks = Array.isArray(event.message?.content) ? (event.message.content as { type: string; id?: string; name?: string; input?: Record<string, unknown>; tool_use_id?: string; is_error?: boolean; text?: string }[]) : [];
        if (event.type === 'assistant') {
          for (const block of blocks) {
            if (block.type === 'tool_use' && block.name) {
              const tool = block.name.replace(`mcp__${SERVER}__contentskills_`, '');
              tools.set(block.id ?? '', tool);
              step(describe(tool, block.input ?? {}), 'tool');
            }
          }
        } else if (event.type === 'user') {
          for (const block of blocks) {
            if (block.type === 'tool_result' && block.is_error) step(`${describe(tools.get(block.tool_use_id ?? '') ?? '', {})}: the studio said no, Claude is fixing it`, 'warn');
          }
        } else if (event.type === 'result') {
          result = { text: String(event.result ?? ''), isError: event.is_error === true };
        }
      }
    });
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk: string) => {
      stderr = (stderr + chunk).slice(-2000);
    });
    child.on('error', (error) => finish('failed', `Claude Code could not start: ${error.message}`));
    child.on('close', (code) => {
      const said = (result?.text ?? '').trim();
      if (run.status !== 'running') return;
      if (result && !result.isError) {
        run.reply = said.slice(0, 4000) || null;
        return finish('done', null);
      }
      const why = said || stderr.trim().split('\n').pop() || `Claude Code stopped (exit code ${code}).`;
      options.log.warn({ project, code }, 'Claude Code run failed');
      finish('failed', SIGNED_OUT.test(why) ? 'Claude Code is signed out on this computer. In a terminal, run: claude auth login. Then press the button again.' : why.slice(0, 600));
    });
    return run;
  });

  api.delete('/local/agent/runs/:project', { onRequest: api.countRequest }, async (request, reply) => {
    if (refused(request, reply)) return reply;
    const { project } = request.params as { project: string };
    stops.get(project)?.();
    return { run: runs.get(project) ?? null };
  });
}
