#!/usr/bin/env node
// Tries one library item on several clips and puts the results side by side: the clip without it, the item as it is on
// main, and the item as it is in this checkout.
//
//   npm run effect:bench                                   the items with a bench recipe and their status
//   npm run effect:bench -- overlays/stat-card             one item (or several)
//     --clips <folder>          .mp4 or .mov files, with word timings beside each as <name>.words.json (else it is transcribed).
//                               Default: raw-videos/bench/, or four versions of the sample clip while that folder is empty
//     --only <name,name>        only these clips
//     --props '{"size": 90}'    try other options on the new side, without writing them down yet
//     --old <git ref>           what to compare with (default origin/main); --no-old leaves that column out
//
// A recipe is the item's "bench" in library/quality.json. Its first entry is moved to the nearest word of each clip.
// Results: .bench/<item>/compare.mp4 (the clips one after another, with the new side's sound) and sheet.jpg (a row a clip).
// Both, and the clips in raw-videos/, stay out of git. On Linux without a screen, transitions need: xvfb-run npm run ...
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { spanOf, longestClip, momentsOf, recipeFor, storyboardsOf } from './effect-recipe.mjs';
import { syncPipeline } from './pipeline-sync.mjs';

const root = resolve(import.meta.dirname, '..');
const work = join(root, '.bench');
const args = process.argv.slice(2);
const VALUED = ['--clips', '--only', '--props', '--old'];
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const names = args.filter((arg, i) => !arg.startsWith('--') && !VALUED.includes(args[i - 1]));
/** What the pipeline runs from: a change anywhere else cannot change a picture. */
const RUNS = ['library', 'pipeline', 'settings', 'dashboard'];
const WIDTH = 360;

/** Runs a program to its end, without a shell. */
const run = (command, argv, cwd = root) =>
  new Promise((done, fail) => {
    let log = '';
    const child = spawn(command, argv, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const stream of [child.stdout, child.stderr]) stream.on('data', (chunk) => (log = (log + chunk).slice(-4000)));
    child.on('error', fail);
    child.on('close', (code) => (code === 0 ? done(log) : fail(new Error(log.trim().split('\n').slice(-6).join('\n') || `${command} stopped with ${code}`))));
  });
const git = (...argv) => spawnSync('git', argv, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
const ffmpeg = (...argv) => run('ffmpeg', ['-v', 'error', '-y', ...argv]);
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

/** The library and the pipeline as they are at a commit, in a run folder of their own. */
function oldTree(commit) {
  const dir = join(work, 'old');
  const stamp = join(dir, 'commit');
  if (existsSync(stamp) && readFileSync(stamp, 'utf8') === commit) return dir;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const tar = join(work, 'old.tar');
  if (git('archive', '-o', tar, commit, ...RUNS).status !== 0 || spawnSync('tar', ['-xf', tar, '-C', dir]).status !== 0) throw new Error(`Could not take the library out of ${commit}.`);
  rmSync(tar);
  symlinkSync(join(root, '.pipeline/.tools'), join(dir, '.tools'), 'junction');
  writeFileSync(join(dir, 'package.json'), '{"private": true, "type": "module"}\n');
  writeFileSync(stamp, commit);
  return dir;
}

/** The sample clip in four conditions. They are stress tests, not other people: they do not take the place of real clips. */
const VERSIONS = {
  sample: 'null',
  'sample-dark': 'eq=gamma=0.5:saturation=0.8,noise=alls=4:allf=t',
  'sample-bright': 'eq=gamma=1.7:brightness=0.06',
  'sample-close': 'crop=iw*0.68:ih*0.68:iw*0.04:ih*0.14,scale=540:960',
};
async function sampleClips() {
  const from = join(root, 'library/_shared/sample');
  const dir = join(work, 'sample');
  mkdirSync(dir, { recursive: true });
  for (const [name, filter] of Object.entries(VERSIONS)) {
    const to = join(dir, `${name}.mp4`);
    if (existsSync(to)) continue;
    await ffmpeg('-i', join(from, 'clip.mp4'), '-vf', filter, '-crf', '16', '-c:a', 'copy', to);
    copyFileSync(join(from, 'words.json'), join(dir, `${name}.words.json`));
  }
  return dir;
}

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A clip as a footage project (1080x1920, its face track and word timings), made once. */
async function prepare(tree, dir, file) {
  const name = slug(basename(file, extname(file)));
  const from = join(dir, file);
  const project = `bench-clip-${name}`;
  const home = join(tree, 'projects', project);
  const wordsFile = join(dir, `${basename(file, extname(file))}.words.json`);
  const words = existsSync(wordsFile) ? wordsFile : null;
  const stamp = JSON.stringify([from, words].map((path) => path && [path, statSync(path).size, statSync(path).mtimeMs]));
  if (!existsSync(join(home, 'bench.json')) || readFileSync(join(home, 'bench.json'), 'utf8') !== stamp) {
    rmSync(home, { recursive: true, force: true });
    mkdirSync(work, { recursive: true });
    const short = join(work, `${name}.cut.mp4`);
    try {
      await ffmpeg('-i', from, '-t', String(longestClip), '-c:v', 'libx264', '-crf', '16', '-c:a', 'aac', short);
      await run(process.execPath, ['pipeline/footage.mjs', project, short, ...(words ? [words] : []), '--uncut', '--theme', 'minimal'], tree);
    } finally {
      rmSync(short, { force: true });
    }
    writeFileSync(join(home, 'bench.json'), stamp);
  }
  return { name, home, duration: readJson(join(home, 'storyboard.json')).footage.duration, words: readJson(join(home, 'words.json')).words ?? [] };
}

/** One column of one clip: the stretch from..to of the storyboard, half size, with transitions and sound. Says where in the clip the file begins. */
async function draw(tree, clip, column, storyboard, [from, to]) {
  const project = `bench-${column}-${clip.name}`;
  const home = join(tree, 'projects', project);
  mkdirSync(home, { recursive: true });
  for (const file of ['footage.mp4', 'words.json', 'faces.json']) copyFileSync(join(clip.home, file), join(home, file));
  writeFileSync(join(home, 'storyboard.json'), JSON.stringify(storyboard));
  const out = join(home, 'out/sections');
  rmSync(out, { recursive: true, force: true });
  const log = await run(process.execPath, ['pipeline/combine.mjs', project, '--section', `${from.toFixed(2)}-${to.toFixed(2)}`, '--jobs', '2'], tree);
  // A section is made of whole half-second chunks, so it begins a little before what was asked for.
  const begins = Number(/shown from ([\d.]+) to/.exec(log)?.[1]);
  if (!Number.isFinite(begins)) throw new Error(`The pipeline did not say where the section begins:\n${log.trim()}`);
  const made = join(home, 'out', 'bench.mp4');
  renameSync(join(out, readdirSync(out).find((file) => file.endsWith('.mp4'))), made);
  return { file: made, begins };
}

/** FFmpeg builds without drawtext (Homebrew's) still make the sheet; the columns are then only named in the text output. */
const canLabel = /\bdrawtext\b/.test(spawnSync('ffmpeg', ['-hide_banner', '-filters'], { encoding: 'utf8' }).stdout ?? '');
const label = (text) => (canLabel ? `,drawtext=text='${text.replace(/[^\w .-]/g, '')}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.65:boxborderw=6` : '');

/** The columns of every clip, joined into one video and one sheet of stills. */
async function joinRows(dir, rows) {
  const scratch = join(dir, 'parts');
  mkdirSync(scratch, { recursive: true });
  const height = Math.round((WIDTH * 16) / 9);
  for (const [n, row] of rows.entries()) {
    const [from, to] = row.show;
    const inputs = row.columns.flatMap((c) => ['-i', c.file]);
    const cut = (c) => `trim=${(from - c.begins).toFixed(3)}:${(to - c.begins).toFixed(3)},setpts=PTS-STARTPTS`;
    const side = row.columns.map((c, i) => `[${i}:v]${cut(c)},scale=${WIDTH}:${height},setsar=1${label(`${c.title} - ${row.clip}`)}[v${i}]`).join(';');
    const stack = `${row.columns.map((_, i) => `[v${i}]`).join('')}hstack=inputs=${row.columns.length}[v]`;
    const last = row.columns.at(-1);
    const sound = `[${row.columns.length - 1}:a]a${cut(last).replace('setpts', 'asetpts')}[a]`;
    await ffmpeg(...inputs, '-filter_complex', `${side};${stack};${sound}`, '-map', '[v]', '-map', '[a]', '-r', '30', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', join(scratch, `${n}.mp4`));
    // The stills: each column's moments next to each other, a bar between the columns.
    const picks = row.columns.flatMap((c) => row.moments.map((t, i) => ({ file: c.file, t: t - c.begins, title: i === 0 ? `${c.title} - ${row.clip}` : '' })));
    const cells = picks.map((p, i) => `[${i}:v]scale=240:-2,setsar=1${p.title ? label(p.title) : ''}${(i + 1) % row.moments.length === 0 ? ',pad=iw+10:ih:0:0:white' : ''}[s${i}]`).join(';');
    await ffmpeg(...picks.flatMap((p) => ['-ss', p.t.toFixed(3), '-i', p.file]), '-filter_complex', `${cells};${picks.map((_, i) => `[s${i}]`).join('')}hstack=inputs=${picks.length}[o]`, '-map', '[o]', '-frames:v', '1', join(scratch, `${n}.png`));
  }
  const list = join(scratch, 'list.txt');
  writeFileSync(list, rows.map((_, n) => `file '${n}.mp4'\n`).join(''));
  await ffmpeg('-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', join(dir, 'compare.mp4'));
  const stills = rows.map((_, n) => join(scratch, `${n}.png`));
  await ffmpeg(...stills.flatMap((file) => ['-i', file]), ...(rows.length > 1 ? ['-filter_complex', `vstack=inputs=${rows.length}`] : []), '-frames:v', '1', '-q:v', '3', join(dir, 'sheet.jpg'));
  rmSync(scratch, { recursive: true, force: true });
}

/** Runs the jobs a few at a time: each opens browsers of its own. */
async function inTurns(jobs, atOnce = 3) {
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(atOnce, jobs.length) }, async () => { while (next < jobs.length) { const i = next++; results[i] = await jobs[i](); } }));
  return results;
}

try {
  const items = readJson(join(root, 'library/quality.json')).items;
  if (names.length === 0) {
    for (const [name, entry] of Object.entries(items)) console.log(`${entry.status.padEnd(7)} ${name}${entry.bench ? '' : '  (no recipe)'}`);
    console.log('\nTry one:  npm run effect:bench -- overlays/stat-card');
    process.exit(0);
  }
  const { target: tree } = syncPipeline();
  if (!existsSync(join(tree, '.tools'))) throw new Error('The video pipeline is not installed yet. Run: npm run setup');

  const ref = option('--old') ?? 'origin/main';
  let old = null;
  if (!args.includes('--no-old')) {
    const commit = ref.startsWith('-') ? '' : git('rev-parse', '--verify', '--quiet', `${ref}^{commit}`).stdout.trim();
    if (!commit) throw new Error(`There is no commit "${ref}" to compare with. Name one with --old, or leave that column out with --no-old.`);
    const listed = git('show', `${commit}:library/quality.json`);
    const code = git('diff', '--quiet', commit, '--', ...RUNS, ':(exclude)library/quality.json').status !== 0 || git('ls-files', '--others', '--exclude-standard', '--', ...RUNS).stdout.trim() !== '';
    old = { commit, code, items: listed.status === 0 ? JSON.parse(listed.stdout).items : {} };
  }

  const own = join(root, 'raw-videos/bench');
  const isClip = (file) => /\.(mp4|mov)$/i.test(file);
  const folder = option('--clips') ? resolve(option('--clips')) : existsSync(own) && readdirSync(own).some(isClip) ? own : await sampleClips();
  const only = option('--only')?.split(',').map(slug);
  const files = readdirSync(folder).filter((file) => isClip(file) && (!only || only.includes(slug(basename(file, extname(file)))))).sort();
  if (files.length === 0) throw new Error(`No clips to try it on in ${folder}${only ? ` called ${only.join(', ')}` : ''}.`);
  const clips = await inTurns(files.map((file) => () => prepare(tree, folder, file)), 2);

  const props = option('--props') ? JSON.parse(option('--props')) : null;
  for (const name of names) {
    const recipe = recipeFor(items, name, props);
    const before = old && recipeFor(old.items[name]?.bench ? old.items : items, name);
    // Without a difference in the code or the recipe, the old column would only repeat the new one.
    const compare = old && (old.code || JSON.stringify(before) !== JSON.stringify(recipe));
    const failures = [];
    const rows = await inTurns(clips.map((clip) => async () => {
      const now = storyboardsOf(recipe, clip);
      const span = spanOf(now.with, recipe);
      const show = [Math.max(0, span.start - 0.4), Math.min(clip.duration, span.end + 0.5)];
      const columns = [{ title: 'without', ...(await draw(tree, clip, 'without', now.without, show)) }];
      if (compare) {
        try {
          columns.push({ title: 'old', ...(await draw(oldTree(old.commit), clip, 'old', storyboardsOf(before, clip).with, show)) });
        } catch (error) {
          failures.push(`${clip.name}: the old side could not be drawn. ${error.message}`);
        }
      }
      columns.push({ title: compare ? 'new' : 'with', ...(await draw(tree, clip, 'new', now.with, show)) });
      return { clip: clip.name, columns, show, moments: momentsOf(span) };
    }), 2);
    const dir = join(work, slug(name));
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    // Every row needs the same columns: one failed old side takes that column out.
    if (failures.length) for (const row of rows) row.columns = row.columns.filter((c) => c.title !== 'old');
    await joinRows(dir, rows);
    for (const failure of failures) console.log(failure);
    console.log(`${name} (${items[name].status}) on ${rows.map((row) => row.clip).join(', ')}: ${rows[0].columns.map((c) => c.title).join(' | ')}\n  ${join(dir, 'compare.mp4')}\n  ${join(dir, 'sheet.jpg')}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
