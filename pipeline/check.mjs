#!/usr/bin/env node
// Stage 1 check: does this storyboard only use pieces that exist, and how long will it run?
//   node pipeline/check.mjs <project>
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {themePath, COMMON} from '../library/_shared/themes.js';
import {paletteProblem} from '../library/_shared/palette.js';
import {captionVariantProblems, namedVariantProblems, variantOf, variantProblem, variantsOf} from '../library/_shared/variant.js';
import {STYLE_NAME, isStyleName} from '../library/_shared/style.js';
import {isProjectFile} from './timeline.js';
import {bandText, needsBacking} from './caption-band.mjs';
import {PLATFORMS, SAFE, safeZone} from '../library/_shared/placement.js';
import {houseLufs} from './settings.mjs';
import {sampleKeys} from './sample-keys.mjs';
import {themeFile} from './tools.mjs';
import {qualityName, readQuality, statusOf} from './quality.mjs';
import {describe, buildTimeline, buildFootageTimeline, checkStoryboard, checkFootageStoryboard, entriesOf, firstProblems, isObject, objectsOf, pickOf, sizeProblems, soundCues, DEFAULT_THEME, LAYOUT_PRESETS} from './timeline.js';
import {checkIdeas, checkSections, editMoves, mostMoves, ROOM, sectionsOf, secs} from './sections.js';

export const root = fileURLToPath(new URL('..', import.meta.url));

/** The caption styles every theme can use. */
const SHARED_CAPTIONS = join(root, 'library/_shared/captions/catalog.json');
/** Every catalog a theme can use: its own folders, then the shared pieces every theme wears (library/_shared/common) and the shared captions. */
function catalogFiles(theme) {
  const out = [];
  for (const dir of [join(root, 'library', themePath(theme)), join(root, 'library', COMMON)]) {
    for (const category of existsSync(dir) ? readdirSync(dir) : []) {
      const file = join(dir, category, 'catalog.json');
      if (existsSync(file)) out.push({category, file});
    }
  }
  out.push({category: 'captions', file: SHARED_CAPTIONS});
  return out;
}

/** Everything a storyboard may reference, read from the library catalogs. */
export function readLibrary(theme = DEFAULT_THEME) {
  const pieces = new Set(), captions = new Set(), effects = new Set(), transitions = new Set(), needs = new Map(), dir = join(root, 'library', themePath(theme));
  if (!existsSync(dir)) throw Error(`No such theme "${theme}". Themes: ${readdirSync(join(root, 'library', 'themes')).filter(n => !n.includes('.')).join(', ')}`);
  for (const {category, file} of catalogFiles(theme)) {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    for (const item of [...(data.items ?? []), ...(data.retired ?? [])]) {      // no items: a theme's art/catalog.json lists images, not pieces. retired: off the menu for new storyboards, still valid in old ones
      if (item.piece) pieces.add(item.piece);
      if (item.piece && category !== 'captions' && (item.variant || item.images) && !needs.has(item.piece)) needs.set(item.piece, {variant: item.variant, images: item.images});
      if (category === 'captions') captions.add(item.id);
      // Effects that change one frame at a time; the time-bending ones and the footage demos are not wired in.
      if (category === 'effects' && !['Time', 'On footage'].includes(item.group)) effects.add(item.id);
      if (category === 'transitions') transitions.add(item.id);      // shader transitions; a theme may have none
    }
  }
  // Moments (neon_poster, reel_flythrough, …) are effects shared by every theme, with their own catalog.
  const moments = join(root, 'library', '_shared', 'signature', 'catalog.json');
  if (existsSync(moments)) for (const item of JSON.parse(readFileSync(moments, 'utf8')).items) effects.add(item.id);
  const overlayFx = join(root, 'library', '_shared', 'overlay-fx', 'catalog.json');       // overlay effects, shared by every theme
  if (existsSync(overlayFx)) for (const item of JSON.parse(readFileSync(overlayFx, 'utf8')).items) effects.add(item.id);
  const elementFx = join(root, 'library', '_shared', 'element-fx', 'catalog.json');         // element effects (coin_rain, gold_type, …), shared by every theme
  if (existsSync(elementFx)) for (const item of JSON.parse(readFileSync(elementFx, 'utf8')).items) effects.add(item.id);
  const editFx = join(root, 'library', '_shared', 'edit-fx', 'catalog.json');               // edit effects (layers_3d, giant_city, …), shared by every theme
  if (existsSync(editFx)) for (const item of JSON.parse(readFileSync(editFx, 'utf8')).items) effects.add(item.id);
  const looks = variantsOf(JSON.parse(readFileSync(join(dir, 'theme.json'), 'utf8')).variants).map(v => v.id);
  return {pieces, captions, effects, transitions, needs, looks};
}

const libraries = {};
/** readLibrary, remembered per theme (a storyboard may borrow single pieces from a second theme). */
export const libraryOf = theme => libraries[theme] ??= readLibrary(theme);
export const sfxDir = () => join(root, 'library', '_shared', 'sfx');
/** The sounds a video plays, for pipeline/sounds.py: the shared ones, and the theme's own set, which answers to the same names. */
export const soundDirs = theme => {
  const own = join(root, 'library', themePath(theme ?? DEFAULT_THEME), 'sfx');
  return {sfxDir: sfxDir(), ...(existsSync(join(own, 'catalog.json')) ? {themeSfxDir: own} : {})};
};
/** Names of the sound effects in library/_shared/sfx (empty if they have not been generated). */
function readSounds() {
  const file = join(sfxDir(), 'catalog.json');
  return new Set(existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).items.map(item => item.id) : []);
}

export function readStoryboard(project) {
  if (!/^[a-z0-9-]+$/.test(project || '')) throw Error('Usage: node pipeline/check.mjs <project>   (a folder name inside projects/)');
  const file = join(root, 'projects', project, 'storyboard.json');
  if (!existsSync(file)) {
    const made = join(root, 'projects', project, 'template.json');     // a "direct" template renders the video itself: no storyboard
    if (existsSync(made)) { const m = JSON.parse(readFileSync(made, 'utf8')); throw Error(`projects/${project} was rendered directly by the "${m.template}" template (see templates/${m.template}/): there is no storyboard to check. Rebuild it with npm run template ${m.template} <spec> ${project}.`); }
    throw Error(`No storyboard at projects/${project}/storyboard.json`);
  }
  return JSON.parse(readFileSync(file, 'utf8'));
}

/** The full path of a file a storyboard or a data file names, always inside the project's folder (or one folder of it: `inside`). */
export function projectFile(project, file, inside = '') {
  if (!isProjectFile(file)) throw Error(`${JSON.stringify(String(file).slice(0, 80))} is not a file of projects/${project}: name one in the project's own folder, e.g. "footage.mp4".`);
  return join(root, 'projects', project, inside, file);
}

/** A project's json file (words.json, faces.json, edit/edl.json …), or null if it is not there. */
export function readProjectJson(project, file) {
  const path = projectFile(project, file);
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

/** Pieces whose whole job is words on screen (a text category, or a Word / Labels / Type group): captions already carry the words. */
function wordPieces(theme) {
  const words = new Set();
  for (const {category, file} of catalogFiles(theme)) {
    for (const item of JSON.parse(readFileSync(file, 'utf8')).items ?? []) if (item.piece && (category === 'text' || ['Word', 'Labels', 'Type', 'Title cards'].includes(item.group))) words.add(item.piece);
  }
  return words;
}

const PLAN_KINDS = ['talk', 'text', 'ui', 'diagram', 'chart', 'object', 'demo', 'footage'];
const PICTURE = ['ui', 'diagram', 'chart', 'object', 'demo'];
/** What a plan beat and a beat's moment are, for a message about an entry that is not one (entriesOf). */
const BEAT = ['a beat', 'beats', 'A beat is an object with "said" and "kind" (and "idea", "visual" and "piece" unless its "kind" is "talk").'];
const MOMENT = ['a moment', 'moments', 'A moment is an object with "at" (seconds) and "what" lands then.'];
/**
 * The visual plan (projects/<name>/plan.json), written BEFORE the storyboard and without looking at the library:
 * for each beat, the idea the viewer must get and the picture that explains it; then each beat is matched to a piece
 * in the base theme, or a new piece is built in that theme. Required when the storyboard says "plan": "plan.json"
 * (every new project: npm run footage writes it). The point is a varied, engaging rhythm: big text behind the speaker, then just
 * the speaker talking, then a visual that explains, then text again. Checks: every beat is complete; no kind runs more than
 * twice in a row (a visual spanning several phrase beats counts once); six or more beats use at least three kinds; at least
 * a quarter are explanatory pictures; no stretch over 3 s without something new (talk beats up to ~3 s excepted); every
 * non-talk beat names a piece that exists, a picture is not drawn with a words-only piece, and the storyboard shows it.
 */
function planProblems(project, storyboard) {
  if (!storyboard.plan) return [];
  if (!isProjectFile(storyboard.plan)) return ['"plan" is a file in the project\'s own folder, e.g. "plan.json".'];
  const plan = readProjectJson(project, storyboard.plan), where = `projects/${project}/${storyboard.plan}`;
  if (!plan) return [`No visual plan at ${where}. Write it first (AGENTS.md, "The visual plan"): one beat per idea, with what is said, the idea and the visual that explains it.`];
  const size = sizeProblems(plan, 'plan'); if (size.length) return size;
  // read: each beat that is an object, with its position. A beat that is not an object, or "beats" that is not a list, is one problem, and the rest of the plan is still checked.
  const problems = [], beats = plan.beats, read = entriesOf(beats, problems, `"beats" in ${where}`, i => `Plan beat ${i + 1}`, BEAT);
  if (!Array.isArray(beats) || !beats.length) return problems.length ? problems : [`${where} has no "beats".`];
  const sfx = readSounds(), cues = storyboard.footage ? soundCues(storyboard, storyboard.footage.duration) : [];
  const words = wordPieces(storyboard.theme ?? DEFAULT_THEME), overlays = [...objectsOf(storyboard.overlays), ...(storyboard.shots ?? []).flatMap(s => [s?.candidates?.[0]?.visual].filter(Boolean))];
  read.forEach(([b, i]) => {
    const name = `Plan beat ${i + 1}${b.said ? ` ("${String(b.said).slice(0, 40)}")` : ''}`;
    for (const key of b.kind === 'talk' ? ['said'] : ['said', 'idea', 'visual']) if (!b[key]) problems.push(`${name}: needs "${key}".`);
    if (!PLAN_KINDS.includes(b.kind)) problems.push(`${name}: "kind" must be one of ${PLAN_KINDS.join(', ')}.`);
    // Sound design, planned with the picture: {"cue": "riser", "why": "suspense into the reveal"} (cue null = silence on purpose).
    const cue = b.sound?.cue;
    if (b.sound && (!isObject(b.sound) || !('cue' in b.sound))) problems.push(`${name}: "sound" needs "cue" (a sound from library/_shared/sfx, or null) and "why".`);
    if (cue && !sfx.has(cue)) problems.push(`${name}: sound "${cue}" is not in library/_shared/sfx. Options: ${[...sfx].join(', ')}.`);
    else if (cue && b.at != null && storyboard.footage && !cues.some(x => x.name === cue && x.at >= b.at - 2.5 && x.at <= b.at + 1))
      problems.push(`${name}: the plan wants "${cue}" here (${b.sound.why ?? 'no reason given'}) but the storyboard has none around ${b.at}s. Set "sound": "${cue}" on that beat's overlay, or add it to "sounds".`);
    if (b.kind === 'talk') return;      // just the speaker, talking: no graphic
    if (!b.piece) { problems.push(`${name}: no "piece" yet. Use a piece from the "${storyboard.theme ?? DEFAULT_THEME}" theme that shows "${b.visual ?? '…'}", or build one in that theme (library/themes/BUILDING-A-THEME.md).`); return; }
    let lib; try { lib = b.theme ? libraryOf(b.theme) : readLibrary(storyboard.theme); } catch (error) { problems.push(`${name}: ${error.message.split('\n')[0]}`); return; }
    if (!lib.pieces.has(b.piece)) problems.push(`${name}: piece "${b.piece}" does not exist${b.theme ? ` in ${b.theme}` : ''}. Build it in the theme first.`);
    if (b.kind !== 'text' && !b.theme && words.has(b.piece)) problems.push(`${name}: "${b.visual}" is a picture, but "${b.piece}" only sets words. Show the idea, not the sentence.`);
    if (b.at != null && storyboard.footage && !overlays.some(o => o.piece === b.piece && o.start <= b.at + 1.5 && o.end >= b.at - .5)) problems.push(`${name}: the storyboard does not show "${b.piece}" around ${b.at}s.`);
  });
  if (storyboard.footage) return [...problems, ...(made(project) ? [] : talkingHeadProblems(storyboard, read))];
  // Variety: the plan exists to keep the video moving between kinds of moment. A beat is a phrase, so one visual can span
  // two or three beats: consecutive beats with the same piece count as one moment here.
  const groups = read.reduce((g, [b, i]) => { const last = g.at(-1); if (last && b.piece && b.piece === beats[i - 1]?.piece) last.n.push(i + 1); else g.push({kind: b.kind, n: [i + 1], at: b.at}); return g; }, []);
  // "visuals": "minimal" (the user asked for a text-led video) waives the variety and picture counts: such a plan is mostly text.
  const minimal = storyboard.visuals === 'minimal';
  for (let i = 2; !minimal && i < groups.length; i++) if (groups[i].kind && groups[i].kind === groups[i - 1].kind && groups[i].kind === groups[i - 2].kind)
    problems.push(`Plan beats ${groups[i - 2].n[0]}-${groups[i].n.at(-1)} are three "${groups[i].kind}" moments in a row. Mix it up: big text, just talking, an explainer visual, then text again.`);
  // Pace (with the beat and moment times): something new lands about every 1-1.5 s; a "talk" beat is a short breather.
  const times = read.flatMap(([b]) => [b.at, ...objectsOf(b.moments).map(m => m.at)]).filter(t => typeof t === 'number').sort((a, b) => a - b);
  read.forEach(([b, i]) => entriesOf(b.moments, problems, `Plan beat ${i + 1}: "moments"`, k => `Plan beat ${i + 1}: moment ${k + 1}`, MOMENT)
    .forEach(([m, k]) => { if (!(m.at >= 0) || !m.what) problems.push(`Plan beat ${i + 1}: moment ${k + 1} needs "at" (seconds) and "what" lands then.`); }));
  if (times.length > 2) {
    const talking = (t0, t1) => beats.some((b, i) => b?.kind === 'talk' && b.at != null && b.at <= t0 + .05 && (beats[i + 1]?.at ?? Infinity) >= t1 - .05);
    let worst = null; for (let i = 1; i < times.length; i++) { const gap = times[i] - times[i - 1]; if (!talking(times[i - 1], times[i]) && (!worst || gap > worst.gap)) worst = {gap, at: times[i - 1]}; }
    if (worst && worst.gap > 3) problems.push(`Nothing new lands for ${worst.gap.toFixed(1)} s after ${worst.at}s. Split that sentence into phrase beats, or give the beat moments ("at" on the stressed words), about every 1-1.5 s.`);
    read.forEach(([b, i]) => { const next = beats[i + 1]?.at; if (b.kind === 'talk' && b.at != null && next != null && next - b.at > 4) problems.push(`Plan beat ${i + 1} is ${(next - b.at).toFixed(1)} s of just talking. A breather works up to about 3 s; then something should land.`); });
  }
  const kinds = new Set(read.map(([b]) => b.kind)), pictures = read.filter(([b]) => PICTURE.includes(b.kind)).length;
  if (!minimal && read.length >= 6 && kinds.size < 3) problems.push(`The plan uses only ${[...kinds].join(' and ')}. Use at least three kinds of moment (talk, text, ui, diagram, chart, object, demo).`);
  const needed = Math.ceil(read.length / (made(project) ? 4 : 3));      // a third; a video that exists keeps the quarter it was made under
  if (!minimal && read.length >= 4 && pictures < needed)
    problems.push(`Only ${pictures} of ${read.length} beats explain with a picture (ui, diagram, chart, object, demo). Lots of visuals is the default: give at least ${needed} of the beats a visual that clarifies the idea. Only if the user asked for a minimal, text-led video, set "visuals": "minimal" in the storyboard.`);
  return problems;
}

/** The longest stretch of a talking head without any move, in seconds. */
const QUIET = 8;
/**
 * A talking head is carried by the person, so its plan is judged the other way round from a faceless video: few moves, each
 * with a reason in the words. There is no quota of pictures or kinds. Every beat that is not plain talking says "why" (what the
 * viewer would miss without it), the edit has at most one move per two seconds, and a piece never shows its sample words or figures.
 */
function talkingHeadProblems(storyboard, read) {
  const problems = [], moves = editMoves(storyboard), D = storyboard.footage.duration, most = mostMoves(storyboard);
  for (const [b, i] of read) if (b.kind !== 'talk' && !b.why) problems.push(`Plan beat ${i + 1}${b.said ? ` ("${String(b.said).slice(0, 40)}")` : ''}: needs "why": what the viewer would miss without this move. If there is no answer, make it a "talk" beat.`);
  if (moves.length > most) problems.push(`${moves.length} moves in ${D} s of talking head (${moves.map(m => `${+m.at.toFixed(1)}s ${m.names.join(' + ')}`).join(', ')}): at most ${most}, one per ${ROOM} s on average. Keep the ones on the strongest words and cut the rest.`);
  const stops = [0, ...moves.map(m => m.at), D]; let worst = {gap: 0, at: 0};
  for (let i = 1; i < stops.length; i++) if (stops[i] - stops[i - 1] > worst.gap) worst = {gap: stops[i] - stops[i - 1], at: stops[i - 1]};
  if (worst.gap > QUIET) problems.push(`Nothing changes for ${worst.gap.toFixed(1)} s after ${+worst.at.toFixed(1)}s. Give the strongest word in that stretch one move, or trim the stretch.`);
  for (const o of objectsOf(storyboard.overlays)) { const left = sampleLeft(storyboard, o); if (left.length) problems.push(`overlay "${o.piece}" at ${o.start}s: nothing is set for ${left.map(key => `"${key}"`).join(', ')}, so the piece would show its sample words and figures as if they were true. Set each in "props" ("" leaves a label out).`); }
  return problems;
}
/** Problems with the storyboard's "ideas" (pipeline/sections.js), each judged as the storyboard would be with it in place. */
export const ideaProblems = (project, storyboard) => checkIdeas(storyboard, (tried, full) => [...captionProblems(project, tried), ...problemsOf(tried), ...(!full || made(project) ? [] : talkingHeadProblems(tried, []))], (list, entry) => isHidden(list, entry, entry.theme || storyboard.theme || DEFAULT_THEME));
/** Whether an entry of a storyboard's "overlays", "effects", "transitions" or "captionTrack" names an item that is off the menu: hidden in library/quality.json, or retired in its catalog. */
function isHidden(list, entry, theme) {
  const name = {overlays: entry.piece, effects: entry.name && `effects/${entry.name}`, transitions: entry.name && `transitions/${entry.name}`, captionTrack: entry.style && `captions/${entry.style}`}[list];
  if (!name) return false;
  if (statusOf(readQuality(join(root, 'library')), name, theme) === 'hidden') return true;
  const all = catalogFiles(theme).map(({category, file}) => ({category, ...JSON.parse(readFileSync(file, 'utf8'))})), has = key => all.some(c => (c[key] ?? []).some(item => qualityName(c.category, item) === name));
  return has('retired') && !has('items');
}
/** The base themes, by folder name. */
const baseThemes = () => JSON.parse(readFileSync(join(root, 'library/themes/index.json'), 'utf8'));
/** The props a piece would fill with its sample words and figures: named in its defaults, and not set in this entry. */
function sampleLeft(storyboard, o) {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+$/i.test(String(o.piece ?? ''))) return [];      // the name becomes a path: anything else is checkStoryboard's to report
  const [category, name] = o.piece.split('/'), at = dir => join(root, 'library', dir, category, 'pieces', `${name}.js`);
  const own = themeFile(at(themePath(o.theme ?? storyboard.theme ?? DEFAULT_THEME))), file = existsSync(own) ? own : at(COMMON);      // the theme's piece wins over the shared one
  // A user's own piece is left to them: the service cannot read its defaults, so it could not warn before the approval.
  const theme = /[\\/]themes[\\/]([^\\/]+)[\\/]/.exec(file)?.[1]; if (theme && !baseThemes().includes(theme)) return [];
  return existsSync(file) ? sampleKeys(readFileSync(file, 'utf8')).filter(key => !(key in (o.props ?? {}))) : [];
}

/** A video that already exists keeps the picture counts it was made under, so a note on a finished video never fails on a newer rule. */
const made = project => existsSync(join(root, 'projects', project, 'out', 'cut.mp4'));

/**
 * Lots of visuals is the default for a shot storyboard (a faceless video from a topic or script), whatever its theme: at
 * least half the shots show a picture (d3 charts, three.js scenes, lottie, drawings, UI: any piece that draws the idea,
 * not one that only sets words), and never three words-only shots in a row. When the theme has no piece that draws the
 * idea, build one in the theme. `"visuals": "minimal"` in the storyboard waives this; set it only when the user asked for
 * a minimal or text-led video. A video that already exists is not held to it.
 */
function shotVisualProblems(project, storyboard) {
  const shots = Array.isArray(storyboard.shots) ? storyboard.shots : [];
  if (!shots.length || storyboard.visuals === 'minimal' || made(project)) return [];
  const base = storyboard.theme ?? DEFAULT_THEME, cache = {}, wordsOf = theme => (cache[theme] ??= wordPieces(theme));
  const wordsOnly = shot => {
    // A shot or a candidate that is not an object is checkStoryboard's to name, once: it is not also counted here as words-only.
    const i = pickOf(shot), c = Array.isArray(shot?.candidates) ? shot.candidates[i >= 0 ? i : 0] : null;
    if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
    const slots = [c.background, c.visual, c.overlay].flat().filter(s => s?.piece);
    return !slots.length || slots.every(s => { try { return wordsOf(s.theme ?? base).has(s.piece); } catch { return false; } });
  };
  const flags = shots.map(wordsOnly), pictures = flags.filter(f => !f).length, problems = [];
  if (shots.length >= 2 && pictures < Math.ceil(shots.length / 2))
    problems.push(`Only ${pictures} of ${shots.length} shots show a picture; the rest only set words. Lots of visuals is the default: give at least half the shots a piece that draws the idea (d3/ charts, three/ scenes, lottie/, drawn overlays), and build one in the "${base}" theme when none fits. Only if the user asked for a minimal, text-led video, set "visuals": "minimal" in the storyboard.`);
  for (let i = 2; i < flags.length; i++) if (flags[i] && flags[i - 1] && flags[i - 2])
    { problems.push(`Shots "${shots[i - 2].id}" to "${shots[i].id}" are three words-only shots in a row. Put a picture between them.`); break; }
  return problems;
}

/**
 * A footage project must be built on the clean-up cut (npm run cut: silences, fillers and false starts gone, at the house voice level):
 * edit/edl.json exists, the footage is as long as the cut it made, and the cut reached the loudness target.
 * `"footage": {"uncut": true}` (npm run footage --uncut) is the recorded exception for clips already edited or too short.
 * `npm run make` runs check first, so a video cannot be made on a raw take by accident.
 */
function cutProblems(project, storyboard) {
  if (!storyboard.footage || storyboard.footage.uncut) return [];
  const edl = readProjectJson(project, 'edit/edl.json');
  if (!edl) return [`The footage was never cut (no edit/edl.json): run npm run cut ${project} <raw video>, then npm run footage ${project} projects/${project}/edit/clean.mp4 projects/${project}/edit/words.json. Only for an already edited or very short clip: set "footage": {"uncut": true}.`];
  // faces.json is measured on footage.mp4 itself (the storyboard's duration may end earlier on purpose).
  const problems = [], after = edl.duration?.after, length = readProjectJson(project, 'faces.json')?.duration, lufs = edl.audio?.after?.lufs, target = edl.settings?.targetLufs ?? houseLufs();
  if (after && length && Math.abs(after - length) > .25) problems.push(`footage.mp4 (${length}s) is not the clean cut (${after}s in edit/edl.json): run npm run footage ${project} projects/${project}/edit/clean.mp4 projects/${project}/edit/words.json.`);
  if (lufs != null && Math.abs(lufs - target) > 1) problems.push(`The cut's loudness is ${lufs} LUFS, not ${target}: run npm run cut again.`);
  return problems;
}

/** Captions that will not be readable: plain light letters over a bright picture (a white top, a pale wall) or a busy one (a patterned top). `npm run footage`
 * measures the picture where captions sit (faces.json `captionBand`, pipeline/caption-band.mjs: how much of the clip is too bright
 * for white letters, or too busy for plain ones); a style with its own box or outline (`"backed": true` in the captions catalog) is always fine, and so is a shared style of plain letters, which gets a shade there. Caught
 * here so the storyboard the user approves is the video they get, instead of failing the quality check after the make. */
function captionProblems(project, storyboard) {
  const band = storyboard.footage && readProjectJson(project, 'faces.json')?.captionBand;
  if (!needsBacking(band)) return [];
  const read = file => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).items : [];
  const own = read(join(root, 'library', themePath(storyboard.theme ?? DEFAULT_THEME), 'captions/catalog.json')), styles = [...own, ...read(SHARED_CAPTIONS).filter(s => !own.some(o => o.id === s.id))];
  const used = [storyboard.captions, ...objectsOf(storyboard.captionTrack).filter(c => !c.theme).map(c => c.style)].filter(Boolean);
  // inkOnLight: a style that draws dark ink over a bright picture by itself (it reads the picture's tone) is fine too.
  const ok = i => i.backed || i.inkOnLight, theme = themePath(storyboard.theme ?? DEFAULT_THEME);
  const worn = variantOf(storyboard.variant, JSON.parse(readFileSync(join(root, 'library', theme, 'theme.json'), 'utf8')).variants), mine = i => !i.variant || i.variant === worn;
  const quality = readQuality(join(root, 'library')), backed = styles.filter(i => ok(i) && mine(i) && statusOf(quality, qualityName('captions', i), storyboard.theme ?? DEFAULT_THEME) !== 'hidden').map(i => i.id);
  const weak = [...new Set(used)].filter(id => styles.some(i => i.id === id && !ok(i)));
  return weak.length && backed.length ? [`captions "${weak.join('", "')}": plain letters with no box, and the picture behind the captions is ${bandText(band)}, so they would be hard to read. Use a style with its own box or outline: ${backed.join(', ')}.`] : [];
}

/**
 * A style (style/) that carries colours repaints every piece and caption of the theme under it, so a "modern" or "editorial"
 * video came out sage green with merlot captions (the owner, 2026-11-25). One video, one palette: a style that sets colours may
 * only sit on the theme it was made for (its `"theme"` field), or be type-only (fonts, pace, notes: leave `colors` and the
 * caption colours out, as an inline `"style": {...}` can). A video that is already made only gets a warning, so old cuts still re-make.
 */
export function styleProblems(project, storyboard) {
  const spec = storyboard.style; if (!spec) return [];
  let style = spec, name = 'inline style';
  if (typeof spec === 'string') {
    if (!isStyleName(spec)) return [STYLE_NAME];
    const file = join(root, spec === 'profile' ? 'style/profile.json' : `style/references/${spec}/style.json`); name = `style "${spec}"`;
    if (!existsSync(file)) return [`${name} does not exist (${file}). Remove "style" from the storyboard or make one with npm run style -- from <reel>.`];
    style = JSON.parse(readFileSync(file, 'utf8'));
  }
  const paints = Object.keys(style.colors ?? {}).length || style.captions?.background?.color || style.captions?.highlight?.color;
  if (!paints || style.theme === storyboard.theme) return [];
  const msg = `${name} sets its own colours${style.theme ? ` (made for the "${style.theme}" theme)` : ' and says no theme'}, so it would repaint the "${storyboard.theme}" theme and mix two palettes. Remove "style" from the storyboard (the theme's own colours stay), or keep only its fonts, pace and notes, or use the theme it was made for.`;
  if (existsSync(join(root, 'projects', project, 'out', 'cut.mp4'))) { console.warn(`Warning: ${msg}`); return []; }
  return [msg];
}

/** Every problem `npm run check` reports: pieces, effects, transitions, sounds and the storyboard's own sections. */
export function problemsOf(storyboard) {
  const size = sizeProblems(storyboard); if (size.length) return size;
  const problems = storyboard.footage ? checkFootageStoryboard(storyboard, readLibrary(storyboard.theme), libraryOf, readSounds()) : checkStoryboard(storyboard, readLibrary(storyboard.theme), readSounds(), libraryOf);
  problems.push(...overuseProblems(storyboard));
  if (storyboard.music?.name) {                                         // a bed that is not in the catalog would fail late, in the mix
    let beds = []; try { beds = JSON.parse(readFileSync(join(root, 'library/_shared/music/catalog.json'), 'utf8')).items.map(i => i.id); } catch {}
    if (!beds.includes(storyboard.music.name)) problems.push(`music "${storyboard.music.name}" is not in library/_shared/music/catalog.json (${beds.length ? 'beds: ' + beds.join(', ') : 'no music beds are installed'}). Remove "music", or add your own mp3 and a catalog entry.`);
  }
  problems.push(...safeZoneProblems(storyboard));
  const theme = storyboard.theme ?? DEFAULT_THEME, dir = join(root, 'library', themePath(theme)), {palettes, variants} = JSON.parse(readFileSync(join(dir, 'theme.json'), 'utf8')), itemsOf = category => { const file = join(dir, category, 'catalog.json'); return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).items : []; };
  const colours = paletteProblem(storyboard.palette, palettes, theme), look = variantProblem(storyboard.variant, variants, theme);
  if (colours) problems.push(colours);
  if (look) problems.push(look); else if (variants) problems.push(...captionVariantProblems(storyboard, itemsOf('captions'), variants, theme), ...['transitions', 'effects'].flatMap(list => namedVariantProblems(storyboard, list, itemsOf(list), variants, theme)));
  return problems.length ? problems : checkSections(storyboard);      // sections are judged once the rest is sound (they need a duration, or the shots)
}

/**
 * The app safe zone, decided in the storyboard (it kept coming up in edit notes). TikTok, Reels and Shorts draw their
 * search bar over the top and the caption, name and buttons over the bottom, so a graphic placed there is hidden, and
 * the face there sits under the search field. How much depends on the app: "platforms" says which the video is for. Checked here on the boxes the
 * storyboard sets; pipeline/qa.py measures every word drawn in the finished video (text-safe-zone, face-top-bar).
 * A full-frame scene (a region about the size of the frame) and a cutaway are left to that measurement.
 */
function safeZoneProblems(storyboard) {
  const {platforms, ads} = storyboard, out = [];
  if (platforms !== undefined && !(Array.isArray(platforms) && platforms.length && platforms.every(p => PLATFORMS.includes(p)))) out.push(`"platforms" lists the apps the video is for: any of ${PLATFORMS.map(p => `"${p}"`).join(', ')}. Leave it out to keep it safe on all of them.`);
  if (ads !== undefined && typeof ads !== 'boolean') out.push('"ads" is true (the video runs as an ad, so the app draws a button over more of the bottom) or false.');
  if (!storyboard.footage) return out;
  const zone = safeZone(storyboard), tol = 10, fmtBox = r => `y ${Math.round(r.y)} to ${Math.round(r.y + r.height)}`;
  for (const o of objectsOf(storyboard.overlays)) {      // an entry that is not an object is checkFootageStoryboard's to name
    const r = o.region; if (!r || o.cutaway || o.behind) continue;
    if (r.width >= 1000 && r.height >= 1700) continue;                                      // a whole-frame scene, not a box
    const where = `overlay "${o.piece}" at ${o.start}s (region ${fmtBox(r)})`;
    if (r.y < zone.top - tol) out.push(`${where} starts under the app's top bar and search field (above y ${zone.top}). Move the region down to y ${zone.top}+ or make it smaller.`);
    else if (r.y + r.height > zone.bottom + tol) out.push(`${where} runs into the app's caption and buttons (below y ${zone.bottom}). Raise it or make it shorter so it ends by y ${zone.bottom}.`);
    // a box may be wider than its words: the sides here are only the frame's margin, and qa.py measures the words
    else if (r.x < SAFE.left - 30 || r.x + r.width > SAFE.right + 30) out.push(`${where} runs off the side margin (x ${SAFE.left} to ${SAFE.right}). Bring it in from the edge.`);
  }
  // the face sits at "face" [u, v] of the clip's window; with the forehead, its top is about 15% of the window above that
  for (const l of objectsOf(storyboard.layouts)) {
    const m = {...LAYOUT_PRESETS.full, ...(LAYOUT_PRESETS[l.to ?? 'full'] ?? {}), ...l}, fy = (l.face ?? LAYOUT_PRESETS[l.to ?? 'full']?.face ?? m.face)[1];
    const top = m.y + (fy - .15 * (m.zoom ?? 1)) * m.height;
    if (top < zone.top - tol) out.push(`layout at ${l.at}s puts the face at about y ${Math.round(top)}, under the app's top bar and search field: keep it below y ${zone.top}. Lower the window ("y") or the face in it ("face" v).`);
  }
  return out;
}

/** Pieces whose catalog entry has "maxPerVideo" (e.g. the big centred icon, glow-icon: 2) used in more shots than that. */
function overuseProblems(storyboard) {
  const limits = {}, used = {};
  for (const theme of new Set([storyboard.theme ?? DEFAULT_THEME])) {
    for (const {file} of catalogFiles(theme)) {
      for (const item of JSON.parse(readFileSync(file, 'utf8')).items ?? []) if (item.maxPerVideo && item.piece) limits[item.piece] = item.maxPerVideo;
    }
  }
  for (const shot of storyboard.shots ?? []) {
    const candidates = Array.isArray(shot?.candidates) ? shot.candidates : [];      // a shot or candidate that is not an object uses no piece
    const pick = candidates.find(c => c?.status !== 'rejected') ?? candidates[0];
    for (const spec of [pick?.background, pick?.visual, pick?.overlay].flat()) { const piece = spec?.theme ? null : spec?.piece; if (piece) (used[piece] ??= []).push(shot.id); }
  }
  return Object.entries(used).filter(([piece, ids]) => limits[piece] && ids.length > limits[piece])
    .map(([piece, ids]) => `"${piece}" is used in ${ids.length} shots (${ids.join(', ')}); at most ${limits[piece]} per video. Give the other lines their own picture.`);
}

/** The timeline and sections of a project as it stands on disk: {storyboard, timeline, sections, words}. */
export function readSections(project, storyboard = readStoryboard(project), cut = 'all') {
  const words = storyboard.footage ? readProjectJson(project, 'words.json')?.words ?? [] : [];
  const timeline = storyboard.footage ? buildFootageTimeline(storyboard, words, readProjectJson(project, 'faces.json')) : buildTimeline(storyboard, cut, readVoice(project));
  return {storyboard, timeline, words, sections: sectionsOf(storyboard, {words, timeline})};
}
const printSections = (project, storyboard) => {
  const {sections} = readSections(project, storyboard);
  console.log(`\n${sections.length} section(s)${sections[0]?.derived ? ' (derived — add "sections" to the storyboard to name them)' : ''}:`);
  for (const s of sections) console.log(`  ${secs(s.start).padStart(5)}s – ${secs(s.end).padStart(4)}s  ${s.id.padEnd(16)} ${s.job ? `[${s.job}] ` : ''}${s.title}`);
};

/** The voice index as it is, once every sound file it names is known to be in the project's voice/ folder. */
export function checkVoiceFiles(index) {
  const named = [index?.track?.file, ...Object.values(index?.shots ?? {}).map(s => s?.file), ...(Array.isArray(index?.takes) ? index.takes : []).flatMap(t => [t?.file, t?.name])];
  const bad = named.find(file => file !== undefined && file !== null && !isProjectFile(file));
  if (bad !== undefined) throw Error(`voice/voice.json names ${JSON.stringify(String(bad).slice(0, 80))}, which is not in the project's voice/ folder. Make the narration again: npm run voice <project>`);
  return index;
}

/** Narration generated by `npm run voice`, or null if there is none yet. */
export function readVoice(project) {
  const file = join(root, 'projects', project, 'voice', 'voice.json');
  return existsSync(file) ? checkVoiceFiles(JSON.parse(readFileSync(file, 'utf8'))) : null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const storyboard = readStoryboard(process.argv[2]), size = sizeProblems(storyboard), problems = size.length ? size : [...cutProblems(process.argv[2], storyboard), ...styleProblems(process.argv[2], storyboard), ...captionProblems(process.argv[2], storyboard), ...planProblems(process.argv[2], storyboard), ...shotVisualProblems(process.argv[2], storyboard), ...problemsOf(storyboard)];
    if (!problems.length) problems.push(...ideaProblems(process.argv[2], storyboard));      // judged once the storyboard itself is sound
    if (problems.length) { console.error(`${problems.length} problem(s) in projects/${process.argv[2]}/storyboard.json:\n` + firstProblems(problems).map(p => '  - ' + p).join('\n')); process.exit(1); }
    if (storyboard.footage) {
      console.log(`"${storyboard.title}" · footage, ${storyboard.footage.duration}s · ${(storyboard.overlays ?? []).length} overlays · ${(storyboard.zooms ?? []).length} zooms · ${(storyboard.effects ?? []).length} effects · ${(storyboard.transitions ?? []).length} transitions${storyboard.layouts ? ` · ${storyboard.layouts.length} layout changes` : ''}${(() => { const c = soundCues(storyboard, storyboard.footage.duration), auto = c.filter(x => x.auto).length; return c.length ? ` · ${c.length} sounds${auto ? ` (${auto} automatic)` : ''}` : ''; })()}\n`);
      for (const o of [...(storyboard.overlays ?? [])].sort((a, b) => a.start - b.start)) console.log(`  ${o.start.toFixed(1).padStart(5)}s – ${o.end.toFixed(1).padStart(4)}s  ${o.piece}${o.theme ? `  [${o.theme}]` : ''}${o.cutaway ? '  (full screen)' : ''}${o.behind === 'person' ? '  (behind the person)' : o.behind === 'around' ? '  (round the person)' : o.behind ? '  (behind the clip)' : ''}${o.exit ? '  (slice exit)' : ''}`);
      for (const t of [...(storyboard.transitions ?? [])].sort((a, b) => a.at - b.at)) console.log(`  ${t.at.toFixed(1).padStart(5)}s  ⇄ ${t.name} (${t.seconds ?? .4}s)${t.theme ? `  [${t.theme}]` : ''}`);
      for (const k of [...(storyboard.layouts ?? [])].sort((a, b) => a.at - b.at)) console.log(`  ${k.at.toFixed(1).padStart(5)}s  ▣ ${k.to ?? 'custom'}`);
      printSections(process.argv[2], storyboard);
      console.log('\nStoryboard is valid.'); process.exit(0);
    }
    const timeline = buildTimeline(storyboard, 'all', readVoice(process.argv[2]));
    const basis = timeline.estimated === 0 ? 'timed to the voiceover' : `${timeline.estimated} shot(s) not narrated yet, estimated from word count`;
    console.log(`"${storyboard.title}" · ${timeline.shots.length} shots · ${timeline.duration.toFixed(1)}s (${basis})\n`);
    for (const shot of timeline.shots) {
      console.log(`  ${shot.start.toFixed(1).padStart(5)}s  ${shot.id}${shot.transition ? `   ⇄ ${shot.transition.name} (${shot.transition.seconds ?? .5}s) from the shot before` : ''}`);
      shot.candidates.forEach((candidate, n) => console.log(`          ${n === pickOf(shot) ? '→' : ' '} ${(candidate.status ?? 'draft').padEnd(8)}  ${describe(candidate)}`));
    }
    printSections(process.argv[2], storyboard);
    const ready = storyboard.shots.filter(shot => pickOf(shot) >= 0).length;
    console.log(`\n${ready} of ${storyboard.shots.length} shots have a usable piece (→ marks the one that goes in the cut). Storyboard is valid.`);
  } catch (error) { console.error(error.message); process.exit(1); }
}
