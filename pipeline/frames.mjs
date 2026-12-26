#!/usr/bin/env node
// Review stills of a footage project without making the whole video: the finished picture (clip, look,
// effects, layouts, graphics, captions — everything but shader transitions and sound) at single moments.
//   node pipeline/frames.mjs <project> <seconds> [<seconds> ...] [--scale 0.5] [--sheet]
//   node pipeline/frames.mjs <project> --from 3 --to 6 --fps 6          a run of frames
//   node pipeline/frames.mjs <project> --strip [seconds]   the whole video at a glance for the storyboard page: one small frame
//                                                    every few seconds (out/review/strip/, about 20 frames; no quality check)
//   node pipeline/frames.mjs <project> --scenes      the storyboard's frames: one picture per section, in order, at the moment its
//                                                    edit shows best, with its graphics and effects drawn in (out/review/NN-<id>.jpg
//                                                    and board.json, which says when each one is). One frame a section and no quality
//                                                    check, so a storyboard round takes seconds: the storyboard is a plan, not the edit
//   node pipeline/frames.mjs <project> --ideas       the ready choices of the storyboard page ("ideas", pipeline/sections.js): each one
//                                                    drawn on the person's own video, as a picture and a short silent loop
//                                                    (out/review/ideas/ and ideas.json). What has not changed is not drawn again
// Graphics come from the frame cache where nothing changed (pipeline/cache.mjs), and what is drawn here is kept for the next make.
// Writes projects/<project>/out/frames/<frame number>.jpg; --sheet also joins them into sheet.jpg, labelled with their times.
// Then runs the preview quality check over the whole clip (npm run qa <project> --preview); --no-check skips it, and
// --scenes and --strip on their own never run it (the full check belongs to the make).
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {join, sep} from 'node:path';
import {copyFileSync, createReadStream, existsSync, linkSync, lstatSync, readFileSync, rmSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs';
import {ideaProblems, root, readStoryboard} from './check.mjs';
import {combineFootage} from './combine.mjs';
import {preview} from './qa.mjs';
import {clockedSync} from './timing.mjs';
import {DEFAULT_FORMAT, DEFAULT_THEME, objectsOf} from './timeline.js';
import {ideasOf, withIdea} from './sections.js';
import {sha} from './cache.mjs';

const args = process.argv.slice(2), flag = (name, fallback) => args.includes(name) ? Number(args[args.indexOf(name) + 1]) : fallback;
const flags = ['--scale', '--from', '--to', '--fps', '--cols', '--width', '--strip'], project = args.find((a, i) => !a.startsWith('--') && !flags.includes(args[i - 1]));
// A frame at the page's size. A picture that could not be written stops the run, so the list of frames never names a missing file.
const small = (from, width, quality, to, at) => {
  const made = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', from, '-vf', `scale=${width}:-2`, '-q:v', String(quality), to], {stdio: 'inherit'});
  if (made.status !== 0) throw Error(`The frame at ${at.toFixed(2)} s could not be drawn (ffmpeg could not write ${to}).`);
};
try {
  const storyboard = readStoryboard(project);
  if (!storyboard.footage) throw Error('npm run frames is for footage projects. For shot storyboards use: npm run stills <project>');
  if (args.includes('--ideas')) { await drawIdeas(project, storyboard); process.exit(process.exitCode ?? 0); }
  const fps = storyboard.format?.fps ?? DEFAULT_FORMAT.fps, total = Math.floor(storyboard.footage.duration * fps);
  let times = args.filter((a, i) => a !== project && !a.startsWith('--') && !flags.includes(args[i - 1])).map(Number).filter(Number.isFinite);
  let scenes = null;
  if (args.includes('--scenes')) {
    const {sectionsOf} = await import('./sections.js');
    scenes = sectionsOf(storyboard, {}).map(s => ({...s, t: sceneMoment(storyboard, s)}));
    scenes.alone = !times.length;
    times.push(...scenes.map(s => s.t));
  }
  let strip = null;
  if (args.includes('--strip')) {       // even steps over the whole clip; the first frame a little in, where the hook is on screen
    const D = storyboard.footage.duration, given = Number(args[args.indexOf('--strip') + 1]), step = given > 0 ? given : Math.max(1, Math.ceil(D / 24));
    strip = {step, alone: !times.length && !scenes, times: [Math.min(.5, D / 2)]};
    for (let t = step; t < D - .2; t += step) strip.times.push(t);
    times.push(...strip.times);
  }
  if (args.includes('--from')) { const step = 1 / flag('--fps', 4); for (let t = flag('--from', 0); t <= flag('--to', storyboard.footage.duration) + 1e-6; t += step) times.push(t); }
  if (scenes && !scenes.length && scenes.alone) throw Error(`"${project}" has no sections yet, so there are no storyboard frames to draw. Add sections to the storyboard first.`);
  if (!times.length) throw Error('Usage: node pipeline/frames.mjs <project> <seconds> [...]   or   --from <s> --to <s> [--fps 4]');
  const only = [...new Set(times.map(t => Math.max(0, Math.min(total - 1, Math.round(t * fps)))))].sort((a, b) => a - b);
  rmSync(join(root, 'projects', project, 'out', 'frames'), {recursive: true, force: true});
  const {output} = await combineFootage(project, storyboard, flag('--scale', .5), {only, noCache: args.includes('--no-cache')});
  console.log(`Wrote ${only.length} frame(s) to projects/${project}/out/frames/`);
  if (scenes) {                       // the storyboard page's scene pictures, 378 px wide like the shot stills
    const dir = join(root, 'projects', project, 'out', 'review'); mkdirSync(dir, {recursive: true});
    for (const f of readdirSync(dir)) if (f.endsWith('.jpg')) rmSync(join(dir, f));
    const board = clockedSync('making the small scene pictures', () => scenes.map((s, i) => {
      const f = Math.max(0, Math.min(total - 1, Math.round(s.t * fps))), file = `${String(i + 1).padStart(2, '0')}-${s.id}.jpg`;
      small(join(output, String(f).padStart(5, '0') + '.jpg'), 378, 3, join(dir, file), f / fps);
      return {id: s.id, t: +(f / fps).toFixed(2), file};
    }));
    writeFileSync(join(dir, 'board.json'), JSON.stringify({made: Date.now(), duration: storyboard.footage.duration, frames: board}));
    console.log(`Scene pictures: projects/${project}/out/review/ (${scenes.length})`);
  }
  if (strip) {                        // the storyboard page's "whole video" strip: small frames plus when each one is
    const dir = join(root, 'projects', project, 'out', 'review', 'strip'); rmSync(dir, {recursive: true, force: true}); mkdirSync(dir, {recursive: true});
    const frames = strip.times.map((t, i) => {
      const f = Math.max(0, Math.min(total - 1, Math.round(t * fps))), file = `${String(i + 1).padStart(2, '0')}.jpg`;
      small(join(output, String(f).padStart(5, '0') + '.jpg'), 270, 4, join(dir, file), f / fps);
      return {t: +(f / fps).toFixed(2), file};
    });
    writeFileSync(join(dir, 'strip.json'), JSON.stringify({made: Date.now(), step: strip.step, duration: storyboard.footage.duration, frames}));
    console.log(`Strip for the storyboard page: projects/${project}/out/review/strip/ (${frames.length} frames, one every ${strip.step} s)`);
  }
  if (args.includes('--sheet')) {
    const cols = Math.min(only.length, flag('--cols', 6)), rows = Math.ceil(only.length / cols), w = flag('--width', 300), parts = [];
    only.forEach((f, i) => parts.push(`[${i}:v]scale=${w}:-1,drawtext=text='${(f / fps).toFixed(2)}':fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7:x=3:y=3[v${i}]`));
    const layout = only.map((_, i) => `${(i % cols)}*${w}_${Math.floor(i / cols)}*${Math.round(w * 16 / 9)}`.replace(/(\d+)\*(\d+)/g, (m, a, b) => a * b)).join('|');
    const graph = parts.join(';') + ';' + only.map((_, i) => `[v${i}]`).join('') + (only.length > 1 ? `xstack=inputs=${only.length}:layout=${layout}:fill=black` : 'null');
    const sheet = join(output, 'sheet.jpg');
    if (spawnSync('ffmpeg', ['-v', 'error', '-y', ...only.flatMap(f => ['-i', join(output, String(f).padStart(5, '0') + '.jpg')]), '-filter_complex', graph, '-frames:v', '1', sheet], {stdio: 'inherit'}).status !== 0) throw Error('Could not write the sheet');
    console.log(`Sheet: projects/${project}/out/frames/sheet.jpg (${rows} row(s) of ${cols})`);
  }
  // Catch caption and text problems over the whole clip now, not after the full make (--no-check skips it).
  if (!args.includes('--no-check') && !strip?.alone && !scenes?.alone && await preview(project) !== 0) { console.log('Fix the FAILs above in the storyboard before making the video.'); process.exitCode = 1; }
} catch (error) { console.error(error.message); process.exitCode = 1; }

// The moment a section's edit shows best: inside the effect or graphic that covers most of it, at its strongest point
// (a title card before it is sliced, a poster in the middle, a fly-through in full flight, a graphic once it has landed); else its middle.
function sceneMoment(storyboard, s) {
  const over = (a, b) => Math.max(0, Math.min(b, s.end) - Math.max(a, s.start));
  const items = [...(storyboard.effects ?? []).filter(e => e.where !== 'pulse').map(e => ({kind: 'effect', e, a: e.at, b: e.at + (e.seconds ?? 0)})),
    ...(storyboard.overlays ?? []).map(o => ({kind: 'overlay', e: o, a: o.start, b: o.end}))].filter(x => over(x.a, x.b) > .15);
  if (!items.length) return (s.start + s.end) / 2;
  const x = items.reduce((m, y) => over(y.a, y.b) > over(m.a, m.b) ? y : m), a = Math.max(x.a, s.start), b = Math.min(x.b, s.end);
  let t = x.kind === 'overlay' ? x.a + Math.min((x.b - x.a) * .6, 2.2) : a + (b - a) * .45;
  if (x.e.name === 'text_behind_slice') t = x.a + Number(x.e.props?.at ?? (x.b - x.a) * .6) * .85;
  if (x.e.name === 'reel_flythrough') t = x.a + (x.b - x.a) * .3;
  return Math.max(s.start + .02, Math.min(s.end - .05, t));
}

/**
 * The ideas, drawn on the clip itself. An idea is a storyboard of its own, so it is drawn from a scratch project beside this one
 * (projects/<project>--ideas-<pid>, removed afterwards). Sections do not overlap, so one scratch storyboard holds the first idea
 * of every section, the next one the second, and so on: three passes draw them all, however long the video is.
 */
async function drawIdeas(project, storyboard) {
  const problems = ideaProblems(project, storyboard);
  if (problems.length) throw Error('Fix the ideas first:\n' + problems.map(p => '  - ' + p).join('\n'));
  const LOOP = {seconds: 1.4, fps: 10, width: 270}, home = join(root, 'projects', project), dir = join(home, 'out', 'review', 'ideas'), index = join(dir, 'ideas.json');
  const fps = storyboard.format?.fps ?? DEFAULT_FORMAT.fps, total = Math.floor(storyboard.footage.duration * fps);
  mkdirSync(dir, {recursive: true});
  let last = []; try { last = JSON.parse(readFileSync(index, 'utf8')).ideas ?? []; } catch {}
  const footage = join(home, storyboard.footage.file);
  if (!footage.startsWith(home + sep) || !existsSync(footage) || !lstatSync(footage).isFile()) throw Error('The footage is not in the project. Prepare it first: npm run footage <project> <video>');
  // By what is in it, not by its date: a worker fetches the files anew for every job.
  const clip = createHash('sha1'); for await (const part of createReadStream(footage)) clip.update(part);
  const stamps = [clip.digest('hex'), ...[join(home, 'words.json'), join(home, 'faces.json'), join(root, 'library/themes', storyboard.theme ?? DEFAULT_THEME, 'theme.json'), join(root, 'style/profile.json')].map(f => existsSync(f) ? sha(readFileSync(f)) : null)];
  const all = ideasOf(storyboard).map(({section, idea}) => {
    const tried = withIdea(storyboard, section, idea), name = `${section.id}.${idea.id}`;     // no id holds a dot
    return {section, idea, name, t: ideaMoment(tried, section, idea), key: sha([stamps, LOOP, section.start, section.end, sectionLook(tried, section)])};
  });
  const kept = new Map(last.map(e => [`${e.section}.${e.id}`, e])), ready = x => kept.get(x.name)?.key === x.key && [x.name + '.jpg', x.name + '.mp4'].every(f => existsSync(join(dir, f)));
  const todo = all.filter(x => !ready(x)), rounds = [];
  for (const x of todo) { const round = rounds.find(r => !r.some(y => y.section.id === x.section.id)); if (round) round.push(x); else rounds.push([x]); }
  for (const [n, round] of rounds.entries()) {
    console.log(`Ideas: ${round.length} of ${todo.length} (${n + 1}/${rounds.length})`);
    const scratch = `${project}--ideas-${process.pid}`, place = join(root, 'projects', scratch);
    rmSync(place, {recursive: true, force: true}); mkdirSync(place, {recursive: true});
    try {
      // Written first: a file that is there is never linked over, nor written through a link to the project's own.
      const board = round.reduce((sb, x) => withIdea(sb, x.section, x.idea), storyboard); delete board.ideas;
      writeFileSync(join(place, 'storyboard.json'), JSON.stringify(board));
      for (const f of [storyboard.footage.file, 'words.json', 'faces.json', 'edit/edl.json']) {
        const from = join(home, f), to = join(place, f); if (!existsSync(from) || existsSync(to)) continue;
        mkdirSync(join(to, '..'), {recursive: true}); try { linkSync(from, to); } catch { copyFileSync(from, to); }
      }
      // The loop runs up to the picture's moment and a little past it, inside the section.
      const at = t => Math.max(0, Math.min(total - 1, Math.round(t * fps)));
      for (const x of round) {
        const length = Math.min(LOOP.seconds, x.section.end - x.section.start), from = Math.max(x.section.start, Math.min(x.section.end - length, x.t - length * .6));
        x.loop = Array.from({length: Math.max(1, Math.floor(length * LOOP.fps))}, (_, i) => at(from + i / LOOP.fps)); x.frame = at(x.t);
      }
      const only = [...new Set(round.flatMap(x => [x.frame, ...x.loop]))].sort((a, b) => a - b);
      const {output} = await combineFootage(scratch, board, .35, {only}), jpg = f => join(output, String(f).padStart(5, '0') + '.jpg');
      for (const x of round) {
        small(jpg(x.frame), 378, 3, join(dir, x.name + '.jpg'), x.t);
        const list = join(place, x.name + '.txt'); writeFileSync(list, x.loop.map(f => `file '${jpg(f).replaceAll("'", "'\\''")}'\nduration ${1 / LOOP.fps}\n`).join(''));
        const made = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-vf', `scale=${LOOP.width}:-2`, '-r', String(LOOP.fps), '-c:v', 'libx264', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(dir, x.name + '.mp4')], {stdio: 'inherit'});
        if (made.status !== 0) throw Error(`The idea "${x.idea.id}" of section "${x.section.id}" could not be drawn.`);
      }
    } finally { rmSync(place, {recursive: true, force: true}); }
  }
  for (const f of readdirSync(dir)) if (f !== 'ideas.json' && !all.some(x => f.startsWith(x.name + '.'))) rmSync(join(dir, f));
  writeFileSync(index, JSON.stringify({made: Date.now(), ideas: all.map(x => ({section: x.section.id, id: x.idea.id, t: +x.t.toFixed(2), key: x.key, picture: x.name + '.jpg', loop: x.name + '.mp4'}))}));
  console.log(`Ideas: projects/${project}/out/review/ideas/ (${all.length}, ${todo.length} drawn now)`);
}
/** Everything that decides how a section looks: its entries, and what holds for the whole video. */
function sectionLook(storyboard, s) {
  const {title, sections, plan, sounds, music, ideas, ...board} = storyboard, meets = (a, b) => a < s.end && b > s.start;
  const lists = {overlays: o => meets(o.start, o.end), zooms: z => meets(z.start, z.end), captionTrack: c => meets(c.start, c.end), effects: e => meets(e.at, e.at + (e.seconds ?? .3)), transitions: t => meets(t.at - 1, t.at + 1)};
  for (const [list, on] of Object.entries(lists)) board[list] = objectsOf(board[list]).filter(on);
  const layouts = objectsOf(board.layouts).sort((a, b) => a.at - b.at); board.layouts = layouts.filter((l, i) => l.at < s.end && (layouts[i + 1]?.at ?? Infinity) > s.start);
  return board;
}
/** The moment an idea shows best: on the graphic or effect it brings, else well into its zoom or layout, else where the section itself is shown. */
function ideaMoment(tried, s, idea) {
  const {overlays, effects, zooms, layouts} = idea.change, drawn = [...objectsOf(overlays), ...objectsOf(effects)];
  const clamp = t => Math.max(s.start + .02, Math.min(s.end - .05, t));
  if (drawn.length) return sceneMoment({overlays: objectsOf(overlays), effects: objectsOf(effects)}, s);
  const zoom = objectsOf(zooms)[0], layout = objectsOf(layouts).find(l => l.to !== 'full');
  if (zoom) return clamp(zoom.start + (Math.min(zoom.end, s.end) - zoom.start) * .6);
  if (layout) return clamp((layout.at + s.end) / 2);
  return sceneMoment(tried, s);
}
