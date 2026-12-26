import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { build } from 'tsup';

/** Starts a real process that holds a secret, as the worker does, and has it check itself. */
describe.runIf(process.platform === 'linux')('whether a theme’s Python could read the worker’s secrets', () => {
  let dir: string;
  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), 'own-secrets-'));
    chmodSync(dir, 0o755);
    await build({ entry: ['src/own-secrets.ts'], outDir: dir, format: 'esm', silent: true, config: false, dts: false });
    writeFileSync(join(dir, 'package.json'), '{"type":"module"}');
    writeFileSync(
      join(dir, 'worker.js'),
      `import { themePythonProblem } from './own-secrets.js';
       console.log(JSON.stringify(await themePythonProblem({ SECRETS_KEY: process.env.SECRETS_KEY, UNSET: undefined }, { PATH: process.env.PATH })));`,
    );
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  const secret = `held-by-the-wörker-${process.pid}`;
  const ask = (node: string, flags: string[], options: { uid?: number; gid?: number } = {}) => {
    const run = spawnSync(node, [...flags, join(dir, 'worker.js')], { cwd: dir, env: { PATH: process.env.PATH, SECRETS_KEY: secret }, encoding: 'utf8', ...options });
    expect(run.stderr).toBe('');
    return JSON.parse(run.stdout) as string | null;
  };

  it('says no for a plain Node process, and names the secret without showing it', () => {
    const problem = ask(process.execPath, ['--disable-sigusr1']);
    expect(problem).toContain('could read this worker’s SECRETS_KEY'.replace('’', "'"));
    expect(problem).not.toContain(secret);
  });

  it('says no when another process could open the worker’s debugger', () => {
    expect(ask(process.execPath, [])).toContain('--disable-sigusr1');
  });

  it('says no when its debugger is already open', () => {
    const run = spawnSync(process.execPath, ['--disable-sigusr1', '--inspect=127.0.0.1:0', join(dir, 'worker.js')], { cwd: dir, env: { PATH: process.env.PATH, SECRETS_KEY: secret }, encoding: 'utf8' });
    expect(run.stdout).toContain('debugger open');
  });

  // Needs root to become another user, as the image's build does.
  it.runIf(process.getuid?.() === 0)('says yes the way the image starts it: a Node its user may run but not read', () => {
    const node = join(dir, 'node');
    copyFileSync(process.execPath, node);
    chmodSync(node, 0o711);
    expect(ask(node, ['--disable-sigusr1'], { uid: 65534, gid: 65534 })).toBeNull();
    chmodSync(node, 0o755);
    expect(ask(node, ['--disable-sigusr1'], { uid: 65534, gid: 65534 })).toContain('SECRETS_KEY');
  });
});
