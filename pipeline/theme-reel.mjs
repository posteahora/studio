#!/usr/bin/env node
// A theme at work in a few seconds: the speaker with its graphics on, then its screens, effects, transitions and captions
// one after another, with no sound. The Styles page plays it while the pointer is on the theme's card, and shows its first
// picture, the speaker in the theme, until then.
//   npm run theme:reel -- <name ...|all|shared|ui/apps|ui/claude> [--missing]
// Writes library/themes/<name>/reel.mp4 and docs/readme/themes/<name>.jpg. `--missing` leaves alone the themes that have a reel.
//
// What is shown is picked from the theme's own catalogs (`pickBeats`). A theme that wants to choose says so in theme.json:
//   "preview": ["effects/day_level + overlays/score", "text/level", "transitions/iris", …]     four to ten, in this order
// The first is the cover: the speaker, in the one picture that could be of no other theme. "a + b + c" draws the see-through
// b and c over the effect a. "moments/feed@2" starts that scene two seconds in, where the picture worth showing is;
// "moments/cover-page:castle@1.7" draws it in that look of the theme (theme.json "variants"), without one it is the first.
// `shared` is the card "For every style": the scenes every theme has, each in another theme's clothes, listed in "preview" of
// library/_shared/common/moments/catalog.json as "<theme> moments/feed@2"; `ui/apps` is the app screens, listed the same way in
// theirs. `ui/claude` too. Their reels are library/_shared/reel.mp4 and library/ui/<name>/reel.mp4.
// A piece is drawn by the library's stage page (library/_shared/stage.html), a see-through one over the sample clip; an
// effect is run over that clip (pipeline/theme_reel.py); a transition is taken from its own preview clip.
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename, join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {openDraft} from './browser.mjs';
import {qualityName, readQuality, statusOf} from './quality.mjs';
import {themePath} from '../library/_shared/themes.js';
import {effectsPython, root} from './tools.mjs';

const FPS = 24, SECONDS = 1.5, FRAMES = Math.round(FPS * SECONDS), WIDTH = 540, HEIGHT = 960;
/** The frame of the first beat that is the cover: its graphics have arrived. */
const COVER = Math.round(FRAMES * .6);
const SAMPLE = {file: 'library/_shared/sample/clip.mp4', seconds: 5.9};
/** Categories whose pieces are see-through graphics over the speaker, whether or not the catalog says "over". */
const OVER = ['overlays', 'hud', 'panels', 'captions'];
/** One pass over what a theme can have; a kind the theme does not have is passed over. */
const ORDER = [['effects', 'overlays'], ['text'], ['transitions'], ['effects', 'captions'], ['d3'], ['overlays'], ['transitions'], ['three']];

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const catalogOf = (file, category) => {
  if (!existsSync(file)) return [];
  const raw = readJson(file);
  return (Array.isArray(raw) ? raw : raw.items ?? []).map(item => ({...item, category, ref: `${category}/${item.id}`}));
};
/** The kinds of thing that every theme also has from the shared library. */
const SHARED = {captions: '_shared/captions', moments: '_shared/common/moments'};
/** What has a card of its own and is no theme: where its reel lies, and the scenes it shows. */
const NOT_THEMES = {shared: {folder: '_shared', scenes: SHARED.moments}, 'ui/apps': {folder: 'ui/apps', scenes: 'ui/apps/moments'},
  'ui/claude': {folder: 'ui/claude', scenes: 'ui/claude/overlays'}};
/** A theme's items of one kind, its own first, then the shared ones of that kind. */
const itemsOf = (library, theme, category) => {
  const own = catalogOf(join(library, 'themes', theme, category, 'catalog.json'), category);
  if (!SHARED[category]) return own;
  return [...own, ...catalogOf(join(library, SHARED[category], 'catalog.json'), category).filter(item => !own.some(mine => mine.id === item.id)).map(item => ({...item, shared: true}))];
};
const isOver = item => item.over === true || OVER.includes(item.category);

/** What a theme's reel shows: a list of beats, each one item, or an effect with see-through items over it. */
export function pickBeats(library, theme) {
  const manifest = readJson(join(library, 'themes', theme, 'theme.json'));
  if (manifest.preview) return manifest.preview.map(beat => beat.split(' + ').map(said => {
    const [named, from] = said.split('@'), [ref, look] = named.split(':');
    const item = itemsOf(library, theme, ref.split('/')[0]).find(entry => entry.ref === ref);
    if (!item) throw Error(`${theme}: theme.json "preview" names "${ref}", which is not in the theme's catalogs.`);
    if (look && !manifest.variants?.some(variant => variant.id === look)) throw Error(`${theme}: theme.json "preview" names the look "${look}", which the theme does not have.`);
    return {...item, ...(from ? {from: Number(from)} : {}), ...(look ? {look} : {})};
  }));
  const taken = [], look = manifest.variants?.[0]?.id;
  const graphics = OVER.slice(0, 3).find(name => itemsOf(library, theme, name).length) ?? 'overlays';
  // Its own things only: a clip kept in another theme's folder says nothing about this one.
  const quality = readQuality(library);
  const usable = category => itemsOf(library, theme, category).filter(item => {
    if (statusOf(quality, qualityName(category, item), item.shared ? null : theme) === 'hidden') return false;
    if (taken.includes(item.ref) || (item.variant && look && item.variant !== look)) return false;
    if (category === 'effects' || category === 'transitions') return item.src && !/^grade_clean$/.test(item.id) && existsSync(join(library, 'themes', theme, category, item.src));
    return category === 'captions' || (item.piece && !(category === 'text' && isOver(item)));
  });
  const take = (category, part) => {
    const all = usable(category), own = all.filter(item => !item.shared), found = own.length ? own : all;
    const item = found[Math.floor(found.length * part)];
    if (item) taken.push(item.ref);
    return item;
  };
  const beats = ORDER.map((kinds, index) => kinds.map(kind => take(kind === 'overlays' ? graphics : kind, index < 4 ? 1 / 3 : 2 / 3)).filter(Boolean)).filter(beat => beat.length);
  // A theme with little of its own but scenes: its captions on the speaker, then the scenes.
  if (!beats.some(beat => beat.length === 1 && isOver(beat[0]) || beat.some(item => item.category === 'effects'))) beats.unshift([take('captions', 0)].filter(Boolean));
  while (beats.length < 6) { const scene = take('scenes', beats.length / 7); if (!scene) break; beats.splice(beats.length > 2 ? 2 : beats.length, 0, [scene]); }
  return beats.filter(beat => beat.length);
}

/** What the reel of the shared things (or the app screens) shows: its scenes, each worn by the theme named before it. */
export function sharedBeats(library, name = 'shared') {
  const file = join(library, NOT_THEMES[name].scenes, 'catalog.json'), items = catalogOf(file, basename(NOT_THEMES[name].scenes));
  return (readJson(file).preview ?? []).map(beat => {
    const [theme, said = ''] = beat.split(' '), [ref, from] = said.split('@'), item = items.find(entry => entry.ref === ref);
    if (!item || !existsSync(join(library, themePath(theme), 'theme.json'))) throw Error(`${name}: "preview" names "${beat}": write "<theme> <category>/<id>@<seconds>".`);
    return [{...item, theme, ...(from ? {from: Number(from)} : {})}];
  });
}

const ffmpeg = (args, what) => {
  const {status, stderr} = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], {encoding: 'utf8'});
  if (status !== 0) throw Error(`${what} failed: ${stderr.slice(-600)}`);
};
const lengthOf = file => Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {encoding: 'utf8'}).stdout);
const FILL = `scale=${WIDTH}:${HEIGHT}:force_original_aspect_ratio=increase,crop=${WIDTH}:${HEIGHT},setsar=1,fps=${FPS},format=yuv420p`;
const ENCODE = ['-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12'];

/** Draws a caption style of the theme on the open stage, with the sample clip's words. */
const captionStage = (theme, id) => `(async () => {
  const [{mountCaptions}, {loadThemeFonts}, {findCaptionStyle, loadCaptionFonts}, {words}, own] = await Promise.all([
    import('/library/_shared/captions.js'), import('/library/_shared/loader.js'), import('/library/_shared/captions/find.js'),
    fetch('/library/_shared/sample/words.json').then(answer => answer.json()), import('/library/themes/${theme}/captions/styles.js')]);
  await loadThemeFonts('${theme}').catch(() => undefined);
  const style = await findCaptionStyle('${theme}', '${id}');
  if (!style) throw Error('no caption style ${id}');
  await loadCaptionFonts(style);
  const extra = {...(own.sampleTone ? {tone: own.sampleTone} : {}), ...(style.sampleLabel ? {label: style.sampleLabel} : {})};
  document.documentElement.style.background = document.body.style.background = 'transparent';
  const stage = document.getElementById('stage'); stage.style.background = 'transparent'; stage.textContent = '';
  const captions = mountCaptions(stage, style, words.map(word => ({...extra, ...word})), {busy: true});
  window.piece = {duration: ${SAMPLE.seconds}, seek: t => captions.seek(t)};
})()`;

/** Draws a piece or a caption style, one picture a frame, into `folder`. `start` is where in the sample clip its words begin. */
async function drawPiece(theme, item, folder, start) {
  const caption = item.category === 'captions', over = isOver(item);
  // The stage page always opens a piece: for a caption style any of the theme's will do, and the words then take its place.
  const page = await openDraft(null, {width: 1080, height: 1920, scale: WIDTH / 1080, transparent: over,
    path: `/library/_shared/stage.html?theme=${theme}&t=0${over ? '&clear=1' : ''}${item.look ? `&variant=${item.look}` : ''}&piece=${encodeURIComponent(caption ? firstPiece(theme) : item.piece)}`});
  try {
    if (caption) await page.evaluate(captionStage(theme, item.id));
    const failed = await page.evaluate('window.__error ?? null');
    if (failed) throw Error(`${theme} ${item.ref}: ${failed}`);
    const length = await page.evaluate('window.piece.duration');
    // Long enough to see it arrive and settle, never faster than a hurried cut.
    const from = item.from ?? (caption ? start : 0), rate = caption || item.from ? 1 : Math.min(1.8, Math.max(1, length * .75 / SECONDS));
    for (let frame = 0; frame < FRAMES; frame++) {
      const t = from + (frame + 1) / FPS * rate;
      await page.evaluate(`window.piece.seek(${Math.min(length, t)}); new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))`);
      writeFileSync(join(folder, `${String(frame).padStart(3, '0')}.${over ? 'png' : 'jpg'}`), await page.screenshot());
    }
  } finally { await page.close(); }
  return ['-framerate', String(FPS), '-i', join(folder, `%03d.${over ? 'png' : 'jpg'}`)];
}

async function drawBeat(theme, beat, folder, start) {
  const out = join(folder, 'beat.mp4'), dir = join(root, 'library/themes', theme), what = `${theme} ${beat.map(item => item.ref).join(' + ')}`;
  const effect = beat.find(item => item.category === 'effects'), pieces = beat.filter(item => item !== effect), [piece] = pieces;
  if (!effect && pieces.length === 1 && piece.src) {
    // The middle of the clip: that is where a transition happens.
    const file = join(dir, piece.category, piece.src), from = Math.max(0, (lengthOf(file) - SECONDS) / 2);
    ffmpeg(['-ss', String(from), '-t', String(SECONDS), '-i', file, '-vf', FILL, ...ENCODE, out], what);
    return out;
  }
  let under = ['-ss', String(start), '-t', String(SECONDS), '-i', join(root, SAMPLE.file)];
  if (effect) {
    const file = join(folder, 'under.mp4');
    const {status, stderr} = spawnSync(effectsPython(), [join(root, 'pipeline/theme_reel.py'), dir, effect.id, String(start), String(FRAMES), String(FPS), file], {encoding: 'utf8'});
    if (status !== 0) throw Error(`${what} failed: ${stderr.slice(-600)}`);
    under = ['-i', file];
  }
  if (!piece) ffmpeg([...under, '-vf', FILL, ...ENCODE, out], what);
  else if (!isOver(piece)) ffmpeg([...await drawPiece(theme, piece, folder, start), '-vf', FILL, ...ENCODE, out], what);
  else {
    const drawn = [];
    for (const [index, layer] of pieces.entries()) { const to = join(folder, `layer-${index}`); mkdirSync(to); drawn.push(await drawPiece(theme, layer, to, start)); }
    const over = drawn.map((_layer, index) => `[v${index}];[v${index}][${index + 1}:v]overlay=shortest=1`).join('');
    ffmpeg([...under, ...drawn.flat(), '-filter_complex', `[0:v]${FILL}${over},format=yuv420p`, ...ENCODE, out], what);
  }
  return out;
}
const firstPiece = theme => ['text', 'scenes', 'overlays'].flatMap(category => itemsOf(join(root, 'library'), theme, category)).find(item => item.piece)?.piece;

export async function makeReel(theme, out, cover) {
  const beats = NOT_THEMES[theme] ? sharedBeats(join(root, 'library'), theme) : pickBeats(join(root, 'library'), theme);
  if (beats.length < 3) throw Error(`${theme} has only ${beats.length} things to show. Add pieces, effects or transitions first.`);
  const work = mkdtempSync(join(tmpdir(), 'theme-reel-'));
  try {
    const parts = [], starts = [];
    let spoken = 0;      // the speaker goes on talking from one beat to the next
    for (const beat of beats) { starts.push(spoken); if (beat.some(item => isOver(item) || item.category === 'effects')) spoken = (spoken + SECONDS) % (SAMPLE.seconds - SECONDS); }
    // Three at a time: each is a browser of its own.
    let next = 0;
    await Promise.all([0, 1, 2].map(async () => {
      while (next < beats.length) {
        const index = next++, folder = join(work, String(index)); mkdirSync(folder);
        parts[index] = await drawBeat(beats[index][0].theme ?? theme, beats[index], folder, starts[index]);
      }
    }));
    ffmpeg(['-i', parts[0], '-vf', `select=eq(n\\,${COVER})`, '-frames:v', '1', '-q:v', '3', cover], `${theme} cover`);
    ffmpeg([...parts.flatMap(part => ['-i', part]), '-filter_complex', `${parts.map((_part, index) => `[${index}:v]`).join('')}concat=n=${parts.length}:v=1:a=0,scale=360:640:flags=area`,
      '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], `${theme} reel`);
  } finally { rmSync(work, {recursive: true, force: true}); }
  return beats.map(beat => beat.map(item => item.ref).join(' + '));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), into = args.includes('--into') ? args[args.indexOf('--into') + 1] : root;
  const all = readJson(join(root, 'library/themes/index.json')), named = args.filter((arg, index) => !arg.startsWith('--') && args[index - 1] !== '--into');
  const unknown = named.filter(name => name !== 'all' && !NOT_THEMES[name] && !all.includes(name));
  if (!named.length || unknown.length) { console.error(unknown.length ? `There is no theme "${unknown[0]}". The themes are: ${all.join(', ')}.` : 'Name the theme:  npm run theme:reel -- <name ...|all> [--missing]'); process.exit(1); }
  for (const theme of named.includes('all') ? [...all, ...Object.keys(NOT_THEMES)] : named) {
    const out = join(into, 'library', NOT_THEMES[theme]?.folder ?? join('themes', theme), 'reel.mp4');
    if (args.includes('--missing') && existsSync(out)) continue;
    // A starter is not a look of its own, and a retired theme is not on the page.
    const {starter, retired} = NOT_THEMES[theme] ? {} : readJson(join(root, 'library/themes', theme, 'theme.json'));
    if (starter || retired) continue;
    try { console.log(`${theme}: ${(await makeReel(theme, out, join(into, 'docs/readme/themes', `${theme.replace('/', '-')}.jpg`))).join(', ')}`); }
    catch (error) { console.error(`FAIL ${error.message}`); process.exitCode = 1; }
  }
}
