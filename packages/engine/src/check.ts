import type { Collection } from '@contentskills/library';
import { paletteProblem } from '../vendor/palette.js';
import { captionVariantProblems, namedVariantProblems, variantOf, variantProblem } from '../vendor/variant.js';
import { checkIdeas, checkSections, editMoves, mostMoves, ROOM, sectionsOf, secs } from '../vendor/sections.js';
import {
  buildTimeline,
  checkFootageStoryboard,
  checkStoryboard,
  DEFAULT_THEME,
  describe,
  entriesOf,
  isObject,
  LAYOUT_PRESETS,
  objectsOf,
  pickOf,
  sizeProblems,
  firstProblems,
  soundCues,
  type LibrarySets,
  type Storyboard,
} from '../vendor/timeline.js';
import {
  captionStylesOf,
  namedItemsOf,
  isHidden,
  librarySetsOf,
  musicOf,
  pieceLimitsOf,
  samplePropsByPiece,
  soundsOf,
  wordPiecesOf,
  type ThemeLookup,
} from './library-sets';

/* eslint-disable @typescript-eslint/no-explicit-any */

/** A project as the checker sees it. Everything but the storyboard is optional. */
export interface CheckInput {
  storyboard: Storyboard;
  /** The visual plan (beats), required when the storyboard says `"plan"`. */
  plan?: { beats?: any[] } | null;
  /** The clean-up cut's record, for footage projects. */
  edl?: any | null;
  /** Face track and caption-band measurements, for footage projects. */
  faces?: any | null;
  /** The recorded or generated voice, which sets shot timing. */
  voice?: any | null;
  /** A video has already been made: it keeps the rules it was made under. */
  made?: boolean;
  /** The user's style profile, for a storyboard that says `"style": "profile"`. */
  style?: Record<string, any> | null;
  /** The user's reference styles, by name. */
  styles?: Record<string, Record<string, any>>;
  /** The ids of the user's own music beds. */
  music?: string[];
  /** The voice level every video is normalised to, in LUFS. */
  houseLufs?: number;
  themes: ThemeLookup;
  /** The collection every theme can use (shared overlays, sounds, effects). */
  shared: Collection;
  /** The safe zone of the vertical-video apps, in 1080x1920 frame pixels. */
  safeZone: SafeZones;
}

export interface CheckResult {
  problems: string[];
  /** The running order, when the storyboard is valid. */
  summary: string | null;
}

const PLAN_KINDS = ['talk', 'text', 'ui', 'diagram', 'chart', 'object', 'demo', 'footage'];
const PICTURE = ['ui', 'diagram', 'chart', 'object', 'demo'];
/** What a plan beat and a beat's moment are, for a message about an entry that is not one (entriesOf). */
const BEAT: [string, string, string] = ['a beat', 'beats', 'A beat is an object with "said" and "kind" (and "idea", "visual" and "piece" unless its "kind" is "talk").'];
const MOMENT: [string, string, string] = ['a moment', 'moments', 'A moment is an object with "at" (seconds) and "what" lands then.'];

class UnknownTheme extends Error {}

function context(input: CheckInput) {
  const cache = new Map<string, { theme: Collection; sets: LibrarySets }>();
  const find = (slug: string) => {
    const hit = cache.get(slug);
    if (hit) return hit;
    const theme = input.themes(slug);
    if (!theme) throw new UnknownTheme(`No such theme "${slug}". List the themes to see which exist.`);
    const entry = { theme, sets: librarySetsOf(theme, input.shared) };
    cache.set(slug, entry);
    return entry;
  };
  const base = input.storyboard.theme ?? DEFAULT_THEME;
  return {
    base,
    theme: (slug: string = base) => find(slug).theme,
    sets: (slug: string = base) => find(slug).sets,
    sounds: soundsOf(input.shared),
  };
}
type Context = ReturnType<typeof context>;

/**
 * The visual plan, written before the storyboard: for each beat, the idea the
 * viewer must get and the picture that explains it. Ported from `planProblems`.
 */
function planProblems(input: CheckInput, ctx: Context): string[] {
  const { storyboard } = input;
  if (!storyboard.plan) return [];
  const plan = input.plan;
  if (!plan) return ['The storyboard asks for a visual plan but the project has none. Write the plan first: one beat per idea, with what is said, the idea and the visual that explains it.'];
  // read: each beat that is an object, with its position. A beat that is not an object, or "beats" that is not a list,
  // is one problem, and the rest of the plan is still checked.
  const beats: any = plan.beats;
  const problems: string[] = [];
  const read = entriesOf(beats, problems, '"beats" in the plan', (i) => `Plan beat ${i + 1}`, BEAT);
  if (!Array.isArray(beats) || !beats.length) return problems.length ? problems : ['The plan has no "beats".'];

  const sfx = ctx.sounds;
  const cues = storyboard.footage ? soundCues(storyboard, storyboard.footage.duration) : [];
  const words = wordPiecesOf(ctx.theme(), input.shared);
  const overlays = [
    ...objectsOf(storyboard.overlays),
    ...(storyboard.shots ?? []).flatMap((shot: any) => [shot?.candidates?.[0]?.visual].filter(Boolean)),
  ];

  read.forEach(([b, i]) => {
    const name = `Plan beat ${i + 1}${b.said ? ` ("${String(b.said).slice(0, 40)}")` : ''}`;
    for (const key of b.kind === 'talk' ? ['said'] : ['said', 'idea', 'visual']) if (!b[key]) problems.push(`${name}: needs "${key}".`);
    if (!PLAN_KINDS.includes(b.kind)) problems.push(`${name}: "kind" must be one of ${PLAN_KINDS.join(', ')}.`);
    const cue = b.sound?.cue;
    if (b.sound && (!isObject(b.sound) || !('cue' in b.sound))) problems.push(`${name}: "sound" needs "cue" (a sound from the shared sfx, or null) and "why".`);
    if (cue && !sfx.has(cue)) problems.push(`${name}: sound "${cue}" is not in the shared sfx. Options: ${[...sfx].join(', ')}.`);
    else if (cue && b.at != null && storyboard.footage && !cues.some((x) => x.name === cue && x.at >= b.at - 2.5 && x.at <= b.at + 1)) {
      problems.push(`${name}: the plan wants "${cue}" here (${b.sound.why ?? 'no reason given'}) but the storyboard has none around ${b.at}s. Set "sound": "${cue}" on that beat's overlay, or add it to "sounds".`);
    }
    if (b.kind === 'talk') return;
    if (!b.piece) {
      problems.push(`${name}: no "piece" yet. Use a piece from the "${ctx.base}" theme that shows "${b.visual ?? '…'}".`);
      return;
    }
    let lib: LibrarySets;
    try {
      lib = ctx.sets(b.theme ?? ctx.base);
    } catch (error) {
      problems.push(`${name}: ${(error as Error).message}`);
      return;
    }
    if (!lib.pieces.has(b.piece)) problems.push(`${name}: piece "${b.piece}" does not exist${b.theme ? ` in ${b.theme}` : ''}.`);
    if (b.kind !== 'text' && !b.theme && words.has(b.piece)) problems.push(`${name}: "${b.visual}" is a picture, but "${b.piece}" only sets words. Show the idea, not the sentence.`);
    if (b.at != null && storyboard.footage && !overlays.some((o: any) => o.piece === b.piece && o.start <= b.at + 1.5 && o.end >= b.at - 0.5)) {
      problems.push(`${name}: the storyboard does not show "${b.piece}" around ${b.at}s.`);
    }
  });

  if (storyboard.footage) return [...problems, ...(input.made ? [] : talkingHeadProblems(input, ctx, read))];

  // Variety: consecutive beats with the same piece count as one moment.
  const groups = read.reduce((g: { kind: string; n: number[] }[], [b, i]) => {
    const last = g.at(-1);
    if (last && b.piece && b.piece === beats[i - 1]?.piece) last.n.push(i + 1);
    else g.push({ kind: b.kind, n: [i + 1] });
    return g;
  }, []);
  const minimal = storyboard.visuals === 'minimal';
  for (let i = 2; !minimal && i < groups.length; i++) {
    const [a, b, c] = [groups[i - 2]!, groups[i - 1]!, groups[i]!];
    if (c.kind && c.kind === b.kind && c.kind === a.kind) {
      problems.push(`Plan beats ${a.n[0]}-${c.n.at(-1)} are three "${c.kind}" moments in a row. Mix it up: big text, just talking, an explainer visual, then text again.`);
    }
  }

  // Pace: something new lands about every 1-1.5 s; a "talk" beat is a short breather.
  const times: number[] = read
    .flatMap(([b]) => [b.at, ...objectsOf(b.moments).map((m) => m.at)])
    .filter((t) => typeof t === 'number')
    .sort((a, b) => a - b);
  read.forEach(([b, i]) =>
    entriesOf(b.moments, problems, `Plan beat ${i + 1}: "moments"`, (k) => `Plan beat ${i + 1}: moment ${k + 1}`, MOMENT).forEach(([m, k]) => {
      if (!(m.at >= 0) || !m.what) problems.push(`Plan beat ${i + 1}: moment ${k + 1} needs "at" (seconds) and "what" lands then.`);
    }),
  );
  if (times.length > 2) {
    const talking = (t0: number, t1: number) =>
      beats.some((b: any, i: number) => b?.kind === 'talk' && b.at != null && b.at <= t0 + 0.05 && (beats[i + 1]?.at ?? Infinity) >= t1 - 0.05);
    let worst: { gap: number; at: number } | null = null;
    for (let i = 1; i < times.length; i++) {
      const gap = times[i]! - times[i - 1]!;
      if (!talking(times[i - 1]!, times[i]!) && (!worst || gap > worst.gap)) worst = { gap, at: times[i - 1]! };
    }
    if (worst && worst.gap > 3) problems.push(`Nothing new lands for ${worst.gap.toFixed(1)} s after ${worst.at}s. Split that sentence into phrase beats, or give the beat moments ("at" on the stressed words), about every 1-1.5 s.`);
    read.forEach(([b, i]) => {
      const next = beats[i + 1]?.at;
      if (b.kind === 'talk' && b.at != null && next != null && next - b.at > 4) problems.push(`Plan beat ${i + 1} is ${(next - b.at).toFixed(1)} s of just talking. A breather works up to about 3 s; then something should land.`);
    });
  }

  const kinds = new Set(read.map(([b]) => b.kind));
  const pictures = read.filter(([b]) => PICTURE.includes(b.kind)).length;
  if (!minimal && read.length >= 6 && kinds.size < 3) problems.push(`The plan uses only ${[...kinds].join(' and ')}. Use at least three kinds of moment (talk, text, ui, diagram, chart, object, demo).`);
  // A third; a video that exists keeps the quarter it was made under.
  const needed = Math.ceil(read.length / (input.made ? 4 : 3));
  if (!minimal && read.length >= 4 && pictures < needed) {
    problems.push(`Only ${pictures} of ${read.length} beats explain with a picture (ui, diagram, chart, object, demo). Lots of visuals is the default: give at least ${needed} of the beats a visual that clarifies the idea. Only if the user asked for a minimal, text-led video, set "visuals": "minimal" in the storyboard.`);
  }
  return problems;
}

/** The longest stretch of a talking head without any move, in seconds. */
const QUIET = 8;

/**
 * A talking head is carried by the person, so its plan is judged the other way round from a faceless video: few moves,
 * each with a reason in the words, and no quota of pictures or kinds. Ported from `talkingHeadProblems`.
 */
function talkingHeadProblems(input: CheckInput, ctx: Context, read: [any, number][]): string[] {
  const { storyboard } = input;
  const problems: string[] = [];
  const moves = editMoves(storyboard);
  const D = storyboard.footage.duration;
  const most = mostMoves(storyboard);
  for (const [b, i] of read) {
    if (b.kind !== 'talk' && !b.why) problems.push(`Plan beat ${i + 1}${b.said ? ` ("${String(b.said).slice(0, 40)}")` : ''}: needs "why": what the viewer would miss without this move. If there is no answer, make it a "talk" beat.`);
  }
  if (moves.length > most) {
    problems.push(`${moves.length} moves in ${D} s of talking head (${moves.map((m) => `${+m.at.toFixed(1)}s ${m.names.join(' + ')}`).join(', ')}): at most ${most}, one per ${ROOM} s on average. Keep the ones on the strongest words and cut the rest.`);
  }
  const stops = [0, ...moves.map((m) => m.at), D];
  let worst = { gap: 0, at: 0 };
  for (let i = 1; i < stops.length; i++) {
    const gap = stops[i]! - stops[i - 1]!;
    if (gap > worst.gap) worst = { gap, at: stops[i - 1]! };
  }
  if (worst.gap > QUIET) problems.push(`Nothing changes for ${worst.gap.toFixed(1)} s after ${+worst.at.toFixed(1)}s. Give the strongest word in that stretch one move, or trim the stretch.`);
  const samples = new Map<Collection, Map<string, string[]>>();
  for (const o of objectsOf(storyboard.overlays)) {
    let theme: Collection;
    try {
      theme = ctx.theme(o.theme);
    } catch {
      continue; // An unknown accent theme is reported with the overlay itself.
    }
    const byPiece = samples.get(theme) ?? samplePropsByPiece(theme, input.shared);
    samples.set(theme, byPiece);
    const left = (byPiece.get(o.piece) ?? []).filter((key) => !(key in (o.props ?? {})));
    if (left.length) problems.push(`overlay "${o.piece}" at ${o.start}s: nothing is set for ${left.map((key) => `"${key}"`).join(', ')}, so the piece would show its sample words and figures as if they were true. Set each in "props" ("" leaves a label out).`);
  }
  return problems;
}

/**
 * A style that carries colours repaints every piece and caption of the theme under it. One video, one palette: a style
 * that sets colours may only sit on the theme it was made for (its "theme" field), or be type-only. A video that is
 * already made keeps going, so old cuts still re-make. Ported from `styleProblems`.
 */
function styleProblems(input: CheckInput): string[] {
  const { storyboard } = input;
  const spec = storyboard.style;
  if (!spec) return [];
  let style = spec;
  let name = 'inline style';
  if (typeof spec === 'string') {
    name = `style "${spec}"`;
    if (spec === 'profile') {
      if (!input.style) return ['The storyboard says "style": "profile" but the user has no style profile yet. Remove "style" from the storyboard, or save a style profile first.'];
      style = input.style;
    } else {
      // A reference style of the user's, by name.
      const named = input.styles?.[spec];
      const known = Object.keys(input.styles ?? {});
      if (!named) return [`${name} does not exist${known.length ? ` (the user's reference styles: ${known.join(', ')})` : ''}. Use "style": "profile" for the user's own style, a reference style's name, an inline style object, or remove "style" from the storyboard.`];
      style = named;
    }
  }
  if (typeof style !== 'object' || Array.isArray(style)) return ['"style" is "profile" or a style object.'];
  const paints = Object.keys(style.colors ?? {}).length || style.captions?.background?.color || style.captions?.highlight?.color;
  if (!paints || style.theme === storyboard.theme || input.made) return [];
  return [
    `${name} sets its own colours${style.theme ? ` (made for the "${style.theme}" theme)` : ' and says no theme'}, so it would repaint the "${storyboard.theme}" theme and mix two palettes. Remove "style" from the storyboard (the theme's own colours stay), or keep only its fonts, pace and notes, or use the theme it was made for.`,
  ];
}

/** Lots of visuals is the default for a shot storyboard. Ported from `shotVisualProblems`. */
function shotVisualProblems(input: CheckInput, ctx: Context): string[] {
  const { storyboard } = input;
  const shots: any[] = Array.isArray(storyboard.shots) ? storyboard.shots : [];
  if (!shots.length || storyboard.visuals === 'minimal' || input.made) return [];
  const cache = new Map<string, Set<string>>();
  const wordsOf = (slug: string) => {
    let set = cache.get(slug);
    if (!set) cache.set(slug, (set = wordPiecesOf(ctx.theme(slug), input.shared)));
    return set;
  };
  const wordsOnly = (shot: any) => {
    // A shot or a candidate that is not an object is checkStoryboard's to name, once: it is not also counted here as words-only.
    const i = pickOf(shot);
    const c = Array.isArray(shot?.candidates) ? shot.candidates[i >= 0 ? i : 0] : null;
    if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
    const slots = [c.background, c.visual, c.overlay].flat().filter((slot: any) => slot?.piece);
    return (
      !slots.length ||
      slots.every((slot: any) => {
        try {
          return wordsOf(slot.theme ?? ctx.base).has(slot.piece);
        } catch {
          return false;
        }
      })
    );
  };
  const flags = shots.map(wordsOnly);
  const pictures = flags.filter((flag) => !flag).length;
  const problems: string[] = [];
  if (shots.length >= 2 && pictures < Math.ceil(shots.length / 2)) {
    problems.push(`Only ${pictures} of ${shots.length} shots show a picture; the rest only set words. Lots of visuals is the default: give at least half the shots a piece that draws the idea (d3/ charts, three/ scenes, lottie/, drawn overlays). Only if the user asked for a minimal, text-led video, set "visuals": "minimal" in the storyboard.`);
  }
  for (let i = 2; i < flags.length; i++) {
    if (flags[i] && flags[i - 1] && flags[i - 2]) {
      problems.push(`Shots "${shots[i - 2].id}" to "${shots[i].id}" are three words-only shots in a row. Put a picture between them.`);
      break;
    }
  }
  return problems;
}

/** A footage project must be built on the clean-up cut. Ported from `cutProblems`. */
function cutProblems(input: CheckInput): string[] {
  const { storyboard, edl } = input;
  if (!storyboard.footage || storyboard.footage.uncut) return [];
  if (!edl) return ['The footage was never cut: clean the raw take first (silences, fillers and false starts removed). Only for an already edited or very short clip: set "footage": {"uncut": true}.'];
  const problems: string[] = [];
  const after = edl.duration?.after;
  const length = input.faces?.duration;
  const lufs = edl.audio?.after?.lufs;
  const target = edl.settings?.targetLufs ?? input.houseLufs ?? -14;
  if (after && length && Math.abs(after - length) > 0.25) problems.push(`The footage (${length}s) is not the clean cut (${after}s). Prepare the footage again from the clean cut.`);
  if (lufs != null && Math.abs(lufs - target) > 1) problems.push(`The cut's loudness is ${lufs} LUFS, not ${target}: cut the footage again.`);
  return problems;
}

/** "palette": one of the theme's colour sets, or the user's own four colours. */
function paletteProblems(input: CheckInput, ctx: Context): string[] {
  const problem = paletteProblem(input.storyboard.palette, ctx.theme().manifest.palettes, ctx.base);
  return problem ? [problem] : [];
}

/** "variant": one of the looks of the theme, and captions, transitions and effects that go with it. */
function variantProblems(input: CheckInput, ctx: Context): string[] {
  const { variants } = ctx.theme().manifest;
  const problem = variantProblem(input.storyboard.variant, variants, ctx.base);
  if (problem) return [problem];
  const named = (['transitions', 'effects'] as const).flatMap((list) => namedVariantProblems(input.storyboard, list, namedItemsOf(ctx.theme(), list), variants, ctx.base));
  return [...captionVariantProblems(input.storyboard, captionStylesOf(ctx.theme(), input.shared), variants, ctx.base), ...named];
}

/** Captions that will not be readable over a bright or busy picture. Ported from `captionProblems`. */
function captionProblems(input: CheckInput, ctx: Context): string[] {
  const { storyboard } = input;
  const { light = 0, busy = 0 } = (storyboard.footage && input.faces?.captionBand) || {};
  if (light <= 0.15 && busy <= 0.3) return [];
  const why = [light > 0.15 ? `bright for ${Math.round(light * 100)}% of the clip` : '', busy > 0.3 ? `busy for ${Math.round(busy * 100)}% of ${light > 0.15 ? 'it' : 'the clip'}` : ''].filter(Boolean).join(' and ');
  let styles: ReturnType<typeof captionStylesOf>;   // backed: own box or outline, or dark ink by itself on bright pictures (inkOnLight)
  try {
    styles = captionStylesOf(ctx.theme(), input.shared);
  } catch {
    return [];
  }
  const used: string[] = [storyboard.captions, ...objectsOf(storyboard.captionTrack).filter((c) => !c.theme).map((c) => c.style)].filter(Boolean);
  const worn = variantOf(storyboard.variant, ctx.theme().manifest.variants);
  const backed = styles.filter((style) => style.backed && (!style.variant || style.variant === worn) && !isHidden('captionTrack', { style: style.id }, ctx.theme(), input.shared)).map((style) => style.id);
  const weak = [...new Set(used)].filter((id) => styles.some((style) => style.id === id && !style.backed));
  return weak.length && backed.length
    ? [`captions "${weak.join('", "')}": plain letters with no box, and the picture behind the captions is ${why}, so they would be hard to read. Use a style with its own box or outline: ${backed.join(', ')}.`]
    : [];
}

type Zone = Record<'left' | 'top' | 'right' | 'rightLow' | 'split' | 'bottom', number>;
/** library/_shared/safe-zone.json: the zone of a video drawn from scenes, and each app's own. */
export type SafeZones = Zone & { platforms: Record<string, Zone & { adsBottom: number }> };

/** The part of the zone the check reads, for the apps a storyboard is for. Ported from `safeZone` in library/_shared/placement.js. */
function safeZoneOf(storyboard: Storyboard, zones: SafeZones): { top: number; bottom: number } {
  const all = Object.keys(zones.platforms);
  const named = Array.isArray(storyboard.platforms) ? all.filter((id) => storyboard.platforms.includes(id)) : [];
  if (!storyboard.footage && !named.length) return zones;
  const list = Object.entries(zones.platforms).filter(([id]) => !named.length || named.includes(id)).map(([, zone]) => zone);
  return {
    top: Math.max(...list.map((zone) => zone.top)),
    bottom: Math.min(...list.map((zone) => (storyboard.ads === true ? zone.adsBottom : zone.bottom))),
  };
}

/** The app safe zone, decided in the storyboard. Ported from `safeZoneProblems`. */
function safeZoneProblems(input: CheckInput): string[] {
  const { storyboard, safeZone } = input;
  const { platforms, ads } = storyboard;
  const known = Object.keys(safeZone.platforms);
  const out: string[] = [];
  if (platforms !== undefined && !(Array.isArray(platforms) && platforms.length && platforms.every((id) => known.includes(id)))) {
    out.push(`"platforms" lists the apps the video is for: any of ${known.map((id) => `"${id}"`).join(', ')}. Leave it out to keep it safe on all of them.`);
  }
  if (ads !== undefined && typeof ads !== 'boolean') out.push('"ads" is true (the video runs as an ad, so the app draws a button over more of the bottom) or false.');
  if (!storyboard.footage) return out;
  const { top, bottom } = safeZoneOf(storyboard, safeZone);
  // A box may be wider than its words: the sides here are only the frame's margin, and the quality check measures the words.
  const { left, right } = safeZone;
  const tol = 10;
  const box = (r: any) => `y ${Math.round(r.y)} to ${Math.round(r.y + r.height)}`;
  // An entry that is not an object is checkFootageStoryboard's to name.
  for (const o of objectsOf(storyboard.overlays)) {
    const r = o.region;
    if (!r || o.cutaway || o.behind) continue;
    if (r.width >= 1000 && r.height >= 1700) continue; // a whole-frame scene, not a box
    const where = `overlay "${o.piece}" at ${o.start}s (region ${box(r)})`;
    if (r.y < top - tol) out.push(`${where} starts under the app's top bar and search field (above y ${top}). Move the region down to y ${top}+ or make it smaller.`);
    else if (r.y + r.height > bottom + tol) out.push(`${where} runs into the app's caption and buttons (below y ${bottom}). Raise it or make it shorter so it ends by y ${bottom}.`);
    else if (r.x < left - 30 || r.x + r.width > right + 30) out.push(`${where} runs off the side margin (x ${left} to ${right}). Bring it in from the edge.`);
  }
  // The face sits at "face" [u, v] of the clip's window; with the forehead, its top is about 15% of the window above that.
  for (const l of objectsOf(storyboard.layouts)) {
    const preset = LAYOUT_PRESETS[l.to ?? 'full'];
    const m = { ...LAYOUT_PRESETS.full, ...(preset ?? {}), ...l };
    const fy = (l.face ?? preset?.face ?? m.face)[1];
    const faceTop = m.y + (fy - 0.15 * (m.zoom ?? 1)) * m.height;
    if (faceTop < top - tol) out.push(`layout at ${l.at}s puts the face at about y ${Math.round(faceTop)}, under the app's top bar and search field: keep it below y ${top}. Lower the window ("y") or the face in it ("face" v).`);
  }
  return out;
}

/** Pieces used in more shots than their catalog entry allows. Ported from `overuseProblems`. */
function overuseProblems(input: CheckInput, ctx: Context): string[] {
  const limits = pieceLimitsOf(ctx.theme(), input.shared);
  const used = new Map<string, string[]>();
  for (const shot of input.storyboard.shots ?? []) {
    // A shot or candidate that is not an object uses no piece.
    const candidates: any[] = Array.isArray(shot?.candidates) ? shot.candidates : [];
    const pick = candidates.find((c: any) => c?.status !== 'rejected') ?? candidates[0];
    for (const spec of [pick?.background, pick?.visual, pick?.overlay].flat()) {
      const piece = spec?.theme ? null : spec?.piece;
      if (!piece) continue;
      const shotIds = used.get(piece);
      if (shotIds) shotIds.push(shot.id);
      else used.set(piece, [shot.id]);
    }
  }
  return [...used]
    .filter(([piece, shotIds]) => (limits.get(piece) ?? Infinity) < shotIds.length)
    .map(([piece, shotIds]) => `"${piece}" is used in ${shotIds.length} shots (${shotIds.join(', ')}); at most ${limits.get(piece)} per video. Give the other lines their own picture.`);
}

/** Pieces, effects, transitions, sounds, then the storyboard's own sections. Ported from `problemsOf`. */
function storyboardProblems(input: CheckInput, ctx: Context): string[] {
  const { storyboard } = input;
  const library = ctx.sets();
  const libraryOf = (slug: string) => ctx.sets(slug);
  const problems = storyboard.footage
    ? checkFootageStoryboard(storyboard, library, libraryOf, ctx.sounds)
    : checkStoryboard(storyboard, library, ctx.sounds, libraryOf);
  problems.push(...overuseProblems(input, ctx));
  if (storyboard.music?.name) {
    const beds = [...musicOf(input.shared), ...(input.music ?? [])];
    if (!beds.includes(storyboard.music.name)) {
      problems.push(`music "${storyboard.music.name}" is not a music bed (${beds.length ? `beds: ${beds.join(', ')}` : 'the user has not added any music beds'}). Remove "music" from the storyboard, or have the user add a track of their own.`);
    }
  }
  problems.push(...safeZoneProblems(input));
  // Sections are judged once the rest is sound: they need a duration, or the shots.
  return problems.length ? problems : checkSections(storyboard);
}

function sectionLines(input: CheckInput, timeline: any): string[] {
  const sections = sectionsOf(input.storyboard, { timeline });
  if (!sections.length) return [];
  return ['', 'Sections:', ...sections.map((s) => `  ${secs(s.start).padStart(5)}s – ${secs(s.end).padStart(5)}s  ${s.id}${s.title && s.title !== s.id ? `  "${s.title}"` : ''}${s.job ? `  (${s.job})` : ''}`)];
}

/** The running order `npm run check` prints for a valid storyboard. */
function summarise(input: CheckInput): string {
  const { storyboard } = input;
  const lines: string[] = [];
  if (storyboard.footage) {
    const cues = soundCues(storyboard, storyboard.footage.duration);
    const auto = cues.filter((cue) => cue.auto).length;
    lines.push(
      `"${storyboard.title}" · footage, ${storyboard.footage.duration}s · ${(storyboard.overlays ?? []).length} overlays · ${(storyboard.zooms ?? []).length} zooms · ${(storyboard.effects ?? []).length} effects · ${(storyboard.transitions ?? []).length} transitions` +
        (storyboard.layouts ? ` · ${storyboard.layouts.length} layout changes` : '') +
        (cues.length ? ` · ${cues.length} sounds${auto ? ` (${auto} automatic)` : ''}` : ''),
      '',
    );
    for (const o of [...(storyboard.overlays ?? [])].sort((a, b) => a.start - b.start)) {
      lines.push(`  ${o.start.toFixed(1).padStart(5)}s – ${o.end.toFixed(1).padStart(4)}s  ${o.piece}${o.theme ? `  [${o.theme}]` : ''}${o.cutaway ? '  (full screen)' : ''}${o.behind === 'person' ? '  (behind the person)' : o.behind === 'around' ? '  (round the person)' : o.behind ? '  (behind the clip)' : ''}${o.exit ? '  (slice exit)' : ''}`);
    }
    for (const t of [...(storyboard.transitions ?? [])].sort((a, b) => a.at - b.at)) lines.push(`  ${t.at.toFixed(1).padStart(5)}s  ⇄ ${t.name} (${t.seconds ?? 0.4}s)${t.theme ? `  [${t.theme}]` : ''}`);
    for (const k of [...(storyboard.layouts ?? [])].sort((a, b) => a.at - b.at)) lines.push(`  ${k.at.toFixed(1).padStart(5)}s  ▣ ${k.to ?? 'custom'}`);
    lines.push(...sectionLines(input, null), '', 'Storyboard is valid.');
    return lines.join('\n');
  }

  const timeline = buildTimeline(storyboard, 'all', input.voice ?? null);
  const basis = timeline.estimated === 0 ? 'timed to the voiceover' : `${timeline.estimated} shot(s) not narrated yet, estimated from word count`;
  lines.push(`"${storyboard.title}" · ${timeline.shots.length} shots · ${timeline.duration.toFixed(1)}s (${basis})`, '');
  for (const shot of timeline.shots) {
    lines.push(`  ${shot.start.toFixed(1).padStart(5)}s  ${shot.id}${shot.transition ? `   ⇄ ${shot.transition.name} (${shot.transition.seconds ?? 0.5}s) from the shot before` : ''}`);
    shot.candidates.forEach((candidate: any, n: number) => lines.push(`          ${n === pickOf(shot) ? '→' : ' '} ${(candidate.status ?? 'draft').padEnd(8)}  ${describe(candidate)}`));
  }
  lines.push(...sectionLines(input, timeline));
  const ready = storyboard.shots.filter((shot: any) => pickOf(shot) >= 0).length;
  lines.push('', `${ready} of ${storyboard.shots.length} shots have a usable piece (→ marks the one that goes in the cut). Storyboard is valid.`);
  return lines.join('\n');
}

/**
 * Everything `npm run check` checks, on a storyboard held in memory: pieces,
 * captions, effects, transitions and sounds exist in the theme; the plan is
 * complete and varied; the safe zone is respected; sections are sound.
 */
export function checkProject(input: CheckInput): CheckResult {
  const { storyboard } = input;
  if (!storyboard || typeof storyboard !== 'object' || Array.isArray(storyboard)) {
    return { problems: ['A storyboard is a JSON object.'], summary: null };
  }
  const size = [...sizeProblems(storyboard), ...sizeProblems(input.plan, 'plan')];
  if (size.length) return { problems: firstProblems(size), summary: null };
  try {
    const ctx = context(input);
    ctx.sets(); // An unknown theme is reported once, before anything else.
    const problems = [
      ...cutProblems(input),
      ...styleProblems(input),
      ...paletteProblems(input, ctx),
      ...variantProblems(input, ctx),
      ...captionProblems(input, ctx),
      ...planProblems(input, ctx),
      ...shotVisualProblems(input, ctx),
      ...storyboardProblems(input, ctx),
    ];
    // Ideas are judged once the storyboard itself is sound: each as the storyboard would be with it in place.
    if (!problems.length) {
      problems.push(
        ...checkIdeas(storyboard, (tried, full) => {
          const size = sizeProblems(tried);
          if (size.length) return size;
          const next = { ...input, storyboard: tried };
          return [...captionProblems(next, ctx), ...storyboardProblems(next, ctx), ...(!full || input.made ? [] : talkingHeadProblems(next, ctx, []))];
        }, (list, entry) => ['overlays', 'effects', 'transitions', 'captionTrack'].includes(list) && isHidden(list, entry, ctx.theme(entry.theme || undefined), input.shared)),
      );
    }
    if (problems.length) return { problems: firstProblems(problems), summary: null };
    return { problems: [], summary: summarise(input) };
  } catch (error) {
    if (error instanceof UnknownTheme) return { problems: [error.message], summary: null };
    // The vendored checks assume well-formed JSON in places; malformed input lands here.
    return { problems: [`The storyboard could not be read: ${(error as Error).message}`], summary: null };
  }
}
