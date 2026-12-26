// The download of a reference reel: yt-dlp must be told to use the worker's filtering proxy, for everything it fetches.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {delimiter, join} from 'node:path';
import {test} from 'node:test';
import {root} from './tools.mjs';

/** Runs `style from <url>` with a stand-in for yt-dlp that writes down how it was called, then fails as an offline one would. */
async function download(url, env) {
  const dir = mkdtempSync(join(tmpdir(), 'style-')), name = `test-${process.pid}-${Math.random().toString(36).slice(2, 8)}`, log = join(dir, 'called.json');
  writeFileSync(join(dir, 'yt-dlp'), `#!${process.execPath}\nrequire('fs').writeFileSync(${JSON.stringify(log)}, JSON.stringify({args: process.argv.slice(2), env: process.env})); process.exit(1);\n`);
  chmodSync(join(dir, 'yt-dlp'), 0o755);
  try {
    const {CONTENTSKILLS_EGRESS_PROXY: _, ...rest} = process.env;
    await new Promise(done => spawn(process.execPath, [join(root, 'pipeline/style.mjs'), 'from', url, '--name', name], {cwd: root, stdio: 'ignore', env: {...rest, ...env, PATH: dir + delimiter + process.env.PATH}}).on('close', done));
    return existsSync(log) ? JSON.parse(readFileSync(log, 'utf8')) : null;
  } finally { rmSync(dir, {recursive: true, force: true}); rmSync(join(root, 'style/references', name), {recursive: true, force: true}); }
}

test('a reel is downloaded through the worker\'s proxy, and so is anything yt-dlp starts', {skip: process.platform === 'win32'}, async () => {
  const proxy = 'http://127.0.0.1:9', {args, env} = await download('https://example.com/reel', {CONTENTSKILLS_EGRESS_PROXY: proxy, NO_PROXY: '*'});
  assert.equal(args[args.indexOf('--proxy') + 1], proxy);
  assert.deepEqual([env.http_proxy, env.https_proxy, env.NO_PROXY, env.no_proxy], [proxy, proxy, '', '']);
  assert.match(args[args.indexOf('-f') + 1], /^mp4\[protocol~=.+\]\/best\[protocol~=.+\]$/);
  assert.deepEqual(args.slice(-2), ['--', 'https://example.com/reel']);
});

test('without that proxy, yt-dlp is started as it always was', {skip: process.platform === 'win32'}, async () => {
  assert.ok(!(await download('https://example.com/reel', {})).args.includes('--proxy'));
});
