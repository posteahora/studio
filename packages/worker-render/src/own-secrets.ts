import { spawn } from 'node:child_process';
import { url as debuggerUrl } from 'node:inspector';

/**
 * Python in a user's own theme runs as a child of the worker, under the same
 * account. On Linux such a child can normally read the environment its parents
 * were started with, whatever it was given itself. So before the worker accepts
 * that Python it tries exactly that, from a child with a pipeline step's
 * environment, and reports which of its own secrets came back.
 */
const LOOK = `
const { readdirSync, readFileSync } = require('node:fs');
let input = '';
process.stdin.on('data', (chunk) => (input += chunk)).on('end', () => {
  const secrets = JSON.parse(input), seen = new Set();
  for (const pid of readdirSync('/proc').filter((name) => /^[0-9]+$/.test(name))) {
    let environment;
    try { environment = readFileSync('/proc/' + pid + '/environ'); } catch { continue; }
    for (const [name, value] of Object.entries(secrets)) if (environment.includes(Buffer.from(value))) seen.add(name);
  }
  process.stdout.write(JSON.stringify([...seen]));
});`;

/** The names of the secrets a pipeline step could read. Throws when it could not be found out. */
export async function secretsAChildCanRead(secrets: Record<string, string | undefined>, childEnv: NodeJS.ProcessEnv): Promise<string[]> {
  const set = Object.fromEntries(Object.entries(secrets).filter(([, value]) => value));
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', LOOK], { env: childEnv, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '';
    let problem = '';
    child.stdout.on('data', (chunk: Buffer) => (out += chunk.toString('utf8')));
    child.stderr.on('data', (chunk: Buffer) => (problem += chunk.toString('utf8')));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) return reject(new Error(`The check for readable secrets did not run: ${problem.slice(0, 300)}`));
      resolve(JSON.parse(out) as string[]);
    });
    // Over stdin, so the check does not itself put a secret in a process's environment or arguments.
    child.stdin.end(JSON.stringify(set));
  });
}

/**
 * Why this worker must not run users' Python, in words for whoever runs it, or
 * null when it may. Anything that cannot be checked counts as unsafe.
 */
export async function themePythonProblem(
  secrets: Record<string, string | undefined>,
  childEnv: NodeJS.ProcessEnv,
  system: { platform: string; execArgv: string[] } = process,
): Promise<string | null> {
  const fix = 'Run the worker from the image in packages/worker-render/Dockerfile, as its own user, or set ALLOW_THEME_PYTHON=false.';
  if (system.platform !== 'linux') return `ALLOW_THEME_PYTHON=true is only supported on Linux, where the worker can check that its secrets are out of reach. ${fix}`;
  if (debuggerUrl()) return `ALLOW_THEME_PYTHON=true, but this worker was started with its debugger open. ${fix}`;
  if (!system.execArgv.includes('--disable-sigusr1')) return `ALLOW_THEME_PYTHON=true needs the worker started with node --disable-sigusr1. ${fix}`;
  try {
    const names = await secretsAChildCanRead(secrets, childEnv);
    return names.length ? `ALLOW_THEME_PYTHON=true, but a theme's Python could read this worker's ${names.join(', ')}. ${fix}` : null;
  } catch (error) {
    return `ALLOW_THEME_PYTHON=true, but the worker could not check that its secrets are out of reach (${(error as Error).message}). ${fix}`;
  }
}
