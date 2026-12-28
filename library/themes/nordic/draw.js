// The Nordic theme's drawing kit. Everything it draws comes from two things: a hairline (look "line") and a window with a picture
// in it (look "window"). One light face, one large size and one small one, one margin of 24 at the left,
// the words over by RIGHT (the apps draw their buttons there), a lot of empty paper.
//
//   export const mount = piece(defaults, {draw, beats}, options);
//
// `draw(k, p, t)` answers the frame at second t on a sheet of 360 x 640; `beats` are the drawing's own seconds at which each of
// props.times lands. A drawing is put together from the tools below, k.T(…) + k.R(…) + k.clip(x, y, w, h, …): each answers a mark
// (a short string that stands for one stroke of the brush), so that what is inside a clip is written inside it, and the same words
// can be drawn twice, dark on the paper and white in the window they cross. The marks are painted on a canvas in their order.
// Words of a storyboard are only ever drawn, never written into a mark.
//
// options   over     stands on the picture: no ground, leaves by itself at the end of its life
//           around   partly behind the person: draw answers [behind, in front] ("behind": "around" in the storyboard)
//           shot     shows the person's own video (moments/): k.me, k.person and k.frost draw it; meta says `person: true` for the cut-out
//           stops    seconds of the drawing at which the video is held, the same list as `freeze` in the piece's meta: k.at(i, () => …)
//                    draws with the video as it was at stop i. With props.times stop i is the second word i is said
//           stills   more seconds to hold, which never follow the words (`stills` in the meta)
//           leaves   (with `over`) the drawing takes itself away: its fourth argument is {t, left}, the real second and how many are left
//           ground   what the paper is when the storyboard does not say ("ground": "paper", "soft" or "main")
//
// Colours are the video's four (theme.json "palettes"): `light` is the paper and `dark` the ink ("ground": "dark" turns them
// round), `main` fills areas, `second` is the soft ground. Nothing else is coloured but the pictures.
import {blend, contrast} from '/library/_shared/palette.js';
import {clamp, headOf, media, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';
import {PHOTOS} from '/library/_shared/samples.js';
import {waited, wordsOf} from '/library/_shared/timed.js';

export {clamp};
export const HAIR = 1.5, RIGHT = 284, LARGE = 54, SMALL = 20, STANDS = 4.2, WHITE = '#FFFFFF';
export const DEFAULT = {main: '#1D2022', dark: '#1D2022', light: '#EFF1F1', second: '#C3CDD1'};
export const mix = (a, b, q) => a + (b - a) * q;
/** How far something that starts at second `a` and takes `d` has got at `t`, 0 to 1, evenly. */
export const part = (t, a, d) => clamp((t - a) / d);
/** Quick, then still: how words and things arrive. */
export const soft = x => 1 - (1 - x) ** 4;
/** Slow at both ends: how lines, windows and the picture move. */
export const glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const range = n => Array.from({length: n}, (_, i) => i);
const FACE = {x: .32, y: .27, w: .36, h: .26};
const sizeOf = i => [i.videoWidth || i.naturalWidth || i.width, i.videoHeight || i.naturalHeight || i.height];

/** The colours of a video in this theme's own names. `ground` is what the screen is laid on. */
export function inksOf(palette, ground = 'paper') {
  const {main, dark, light, second} = palette, turned = palette.ground === 'dark', [paper, pen] = turned ? [dark, light] : [light, dark];
  const on = back => contrast(back, dark) >= contrast(back, light) ? dark : light, N = {soft: second, main}[ground] ?? paper, K = on(N), grey = q => blend(N, K, q);
  // an area has to be seen on the ground it lies on, and a photograph is always darkened with the darkest colour there is
  const M = contrast(main, N) >= 1.35 ? main : K, night = [pen, paper, main].reduce((a, b) => contrast(a, WHITE) > contrast(b, WHITE) ? a : b);
  return {N, K, M, on, A: contrast(second, N) >= 1.12 ? second : grey(.16), night, W: WHITE, cell: grey(.085), pale: grey(.14), grey: grey(.34), quiet: grey(.62), paper, pen};
}

let pen = null;
export function widthOf(words, size, font, weight, ls) {
  pen ??= document.createElement('canvas').getContext('2d'); pen.font = `${weight} 100px "${font}"`;
  return (pen.measureText(words).width / 100 + ls * words.length) * size;
}

/** The brush: tools that answer marks, and paint(c, marks), which draws them. `film` is what the video is at this moment. */
export function brush(C, fonts, pictures, film) {
  const {K, N, W, night} = C; let strokes = [];
  const mark = stroke => `\u0001${strokes.push(stroke) - 1};`;
  const paint = (c, marks) => { for (const [, i] of String(marks).matchAll(/\u0001(\d+);/g)) strokes[i](c); };
  const saved = (c, draw) => { c.save(); draw(); c.restore(); };
  const {head, body} = fonts, big = {w: 300, ls: -.04, font: head}, little = {w: 400, ls: -.01, font: body};

  // ---------- words
  const wide = (s, size, {w = big.w, ls = big.ls, font = big.font} = {}) => widthOf(String(s), size, font, w, ls);
  /** The size a line can have in `room`: `size`, or less where it would not fit. */
  const fitted = (s, size, room, o) => { const all = wide(s, size, o); return all > room ? size * Math.max(1, room) / all : size; };
  const T = (x, y, s, size, colour, {w = big.w, a = 'start', ls = big.ls, o = 1, font = big.font, fit = a === 'start' ? RIGHT - x : a === 'end' ? x - 14 : 2 * Math.min(x - 14, 310 - x)} = {}) => {
    const words = String(s), z = fit ? fitted(words, size, fit, {w, ls, font}) : size; if (o <= 0 || !words) return '';
    return mark(c => saved(c, () => { c.font = `${Math.round(w)} ${z}px "${font}"`; c.letterSpacing = `${ls * z}px`; c.textAlign = {start: 'left', end: 'right', middle: 'center'}[a]; c.fillStyle = colour; c.globalAlpha *= Math.min(1, o); c.fillText(words, a === 'middle' ? x + ls * z / 2 : x, y); }));
  };
  const S = (x, y, s, colour, a = 'start', o = 1, more = {}) => T(x, y, s, SMALL, colour, {...little, a, o, ...more});
  const small = (x, y, s, colour = C.quiet, a = 'start', o = 1, size = 17, more = {}) => T(x, y, s, size, colour, {...little, ls: -.005, a, o, ...more});

  // ---------- shapes
  const R = (x, y, w, h, colour, o = 1) => w <= 0 || h <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.fillStyle = colour; c.fillRect(x, y, w, h); }));
  const O = (x, y, r, colour, o = 1) => r <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.fillStyle = colour; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }));
  /** A filled outline, written as the path of an SVG. */
  const F = (d, colour, o = 1) => o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.fillStyle = colour; c.fill(new Path2D(d)); }));
  /** A line drawn along its way, `q` of it. A frame or a ring too: d is the path of an SVG. */
  const D = (d, q = 1, colour = W, width = HAIR, {o = 1, join = 'miter'} = {}) => q <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.strokeStyle = colour; c.lineWidth = width; c.lineJoin = join; if (q < 1) { const all = lengthOf(d); c.setLineDash([all * q, all * 2]); } c.stroke(new Path2D(d)); }));
  const inside = (add, marks, rule) => marks ? mark(c => saved(c, () => { const way = new Path2D(); add(way); c.clip(way, rule); paint(c, marks); })) : '';
  const clip = (x, y, w, h, marks) => w <= 0 || h <= 0 ? '' : inside(way => way.rect(x, y, w, h), marks);
  const poly = (points, marks) => inside(way => { points.forEach(([x, y], i) => i ? way.lineTo(x, y) : way.moveTo(x, y)); way.closePath(); }, marks);
  const round = (x, y, w, h, r, marks) => w <= 0 || h <= 0 ? '' : inside(way => way.roundRect(x, y, w, h, Math.max(0, r)), marks);
  const boxes = (list, marks) => list.length ? inside(way => list.forEach(b => way.rect(...b)), marks) : '';
  /** Moved, scaled and turned round a point; `o` lets the picture under it through. */
  const G = ({x = 0, y = 0, s = 1, sx = s, sy = s, turn = 0, at = [0, 0], o = 1}, marks) => o <= 0 || !marks ? '' : mark(c => saved(c, () => { c.globalAlpha *= Math.min(1, o); c.translate(at[0] + x, at[1] + y); if (turn) c.rotate(turn * Math.PI / 180); c.scale(sx, sy); c.translate(-at[0], -at[1]); paint(c, marks); }));
  const fade = (o, marks) => o >= 1 ? marks : G({o}, marks);
  /** The soft shadow a thing throws on the picture. */
  const shadow = (x, y, w, h, o = .2) => w <= 0 || h <= 0 || o <= 0 ? '' : mark(c => saved(c, () => { c.shadowColor = `rgba(11,13,14,${o})`; const q = c.getTransform().a; c.shadowBlur = 13 * q; c.shadowOffsetX = 2000 * q + 2 * q; c.shadowOffsetY = 7 * q; c.fillStyle = '#000'; c.fillRect(x - 2000, y, w, h); }));
  /** Dusk at the foot of the picture, for white words. */
  const shade = (y = 372, o = .54) => mark(c => { const g = c.createLinearGradient(0, y, 0, 640), dark = q => blendAlpha(night, q); g.addColorStop(0, dark(0)); g.addColorStop(.32, dark(o)); g.addColorStop(1, dark(o)); c.fillStyle = g; c.fillRect(-2, y, 364, 642 - y); });

  // ---------- moves. `a` is always the second a move starts
  const ease = (t, a, d) => glide(part(t, a, d)), come = (t, a, d) => soft(part(t, a, d));
  /** A window's way out of the full frame and, before the piece ends, back into it: the cut to the video is not seen. `bye` is what else fades by then. */
  const stay = (t, a, d, left) => Math.min(ease(t, a, d), glide(clamp((left - .05) / .55))), bye = left => clamp((left - .55) / .25);
  /** A line of words that comes up from under its own foot. */
  const up = (x, y, s, size, colour, t, a, o = {}) => clip(-20, y - size * 1.02, 400, size * 1.32, T(x, y + size * 1.32 * (1 - come(t, a, .5)), s, size, colour, o));
  const ups = (x, y, s, colour, t, a, an = 'start', more = {}) => clip(-20, y - 20, 400, 27, S(x, y + 27 * (1 - come(t, a, .45)), s, colour, an, 1, more));
  /** Words that take each other's place on one line, word i at second at[i]. */
  const swap = (x, y, words, at, size, colour, t, o = {}) => clip(-20, y - size * 1.02, 400, size * 1.32, words.map((s, i) => { const q = come(t, at[i], .5), gone = i < words.length - 1 ? come(t, at[i + 1], .5) : 0; return q <= 0 || gone >= 1 ? '' : T(x, y + size * 1.32 * (1 - q - gone), s, size, colour, o); }).join(''));
  /** A line cut into its words: {z, wide, words: [{s, x, w}]}, z being the size at which all of it fits in `room`. */
  const row = (words, x, size, room = RIGHT - x) => {
    const list = String(words).split(' ').filter(Boolean), gap = .24, all = list.reduce((sum, s) => sum + wide(s, 1), 0) + Math.max(0, list.length - 1) * gap, z = Math.min(size, room / Math.max(.01, all)); let at = x;
    return {z, wide: all * z, words: list.map(s => { const w = wide(s, z), word = {s, x: at, w}; at += w + gap * z; return word; })};
  };
  const line = (y, q, colour, from = 0) => R(24 + 336 * from, y, 336 * (q - from), HAIR, colour);
  /** What a full screen begins with: its small title on the hairline. */
  const titled = (t, s) => ups(24, 112, s, K, t, .1) + line(126, ease(t, .1, .7), K);
  /** A window with `marks` in it and words that cross its edge: dark on the paper, white on the picture. */
  const cross = (x, y, w, h, marks, words) => words(K) + clip(x, y, w, h, marks + words(W));
  const frame = (a, b, q) => a.map((v, i) => mix(v, b[i], q));

  // ---------- pictures
  const drawn = (c, picture, x, y, w, h, z = 1, [fx, fy] = [.5, .42]) => { const [iw, ih] = sizeOf(picture), q = Math.max(w / iw, h / ih) * z, sw = Math.min(iw, w / q), sh = Math.min(ih, h / q); c.drawImage(picture, (iw - sw) * fx, (ih - sh) * fy, sw, sh, x, y, w, h); };
  /** The user's picture number i, filling a box; `z` over 1 is closer, `dim` darkens it for words. */
  const ph = (i, x, y, w, h, z = 1, dim = 0) => w <= 0 || h <= 0 ? '' : mark(c => { const own = pictures[i % pictures.length]; if (own) drawn(c, own, x, y, w, h, Math.max(1, z)); else { c.fillStyle = C.pale; c.fillRect(x, y, w, h); } }) + (dim > 0 ? R(x, y, w, h, night, dim) : '');
  /** A picture that rises out of its own foot. */
  const rise = (i, x, y, w, h, t, a) => { const q = ease(t, a, .6); return q <= 0 ? '' : shadow(x, y + h * (1 - q), w, h * q, .24 * q) + clip(x, y + h * (1 - q), w, h * q, ph(i, x, y, w, h, 1.18 - .12 * part(t, a, 3))); };
  /** A sheet that unrolls downwards, with `marks` on it. */
  const card = (x, y, w, h, q, marks, colour = N) => q <= 0 ? '' : shadow(x, y, w, h * q, .2 * q) + clip(x, y, w, h * q, R(x, y, w, h, colour) + marks);

  // ---------- the person
  const [, crown] = headOf(FACE), headTop = () => clamp(film.face ? headOf(film.face)[1] : crown, 0, .7) * 640;
  /** The first row of the full frame that a window as wide as the video shows, so that the head and the shoulders are in it. */
  const rowFor = (w, h) => { const seen = 640 * h / (w * 16 / 9) || 640; return clamp(headTop() - Math.max(10, seen * .07), 0, Math.max(0, 640 - seen)); };
  /** The person's video in a window, always as wide as the window: `q` is how far it has gone from the full frame, 0 to 1. */
  const me = (x, y, w, h, q = 1) => clip(x, y, w, h, mark(c => { if (film.live) c.drawImage(film.live, x, y - rowFor(w, h) * q * w / 360, w, w * 16 / 9); }));
  /** The whole video, moved by dx, dy. Where that leaves a strip empty, the picture goes on in its mirror. */
  const live = (dx = 0, dy = 0) => mark(c => { if (!film.live) return; saved(c, () => { c.translate(dx, dy); c.drawImage(film.live, 0, 0, 360, 640); if (dx) saved(c, () => { c.translate(dx > 0 ? 0 : 720, 0); c.scale(-1, 1); c.drawImage(film.live, 0, 0, 360, 640); }); if (dy) saved(c, () => { c.translate(0, dy > 0 ? 0 : 1280); c.scale(1, -1); c.drawImage(film.live, 0, 0, 360, 640); }); }); });
  /** The person without the room, moved by dx, dy. */
  const person = (dx = 0, dy = 0) => mark(c => { if (film.cut) c.drawImage(film.cut, dx, dy, 360, 640); });
  /** A thin line round the person. */
  const contour = (dx, dy, colour, width = 1.6) => mark(c => { if (!film.cut) return; const sheet = outline(film.cut, colour, width); c.drawImage(sheet, dx, dy, 360, 640); });
  /**
   * Frosted glass over a part of the frame, with the video behind it moved by dx, dy like k.live(dx, dy). `edges` are the sides that
   * catch the light ("l", "r", "t", "b"), `veil` how milky it is, `ribbed` a glass with grooves.
   */
  const frost = (x, y, w, h, {dx = 0, dy = 0, veil = .36, edges = '', ribbed = false} = {}) => w <= 0 || h <= 0 ? '' : (w < 360 || h < 640 ? shadow(x, y, w, h, .2) : '') + clip(x, y, w, h, mark(c => { if (film.live) (ribbed ? grooves : c2 => c2.drawImage(misted(film.live), -120 + dx, -200 + dy, 600, 1040))(c, misted(film.live, true), dx, dy); }) + R(x, y, w, h, N, veil))
    + ['l', 'r', 't', 'b'].map((side, i) => edges.includes(side) ? R(i === 1 ? x + w - 1.2 : x, i === 3 ? y + h - 1.2 : y, i < 2 ? 1.2 : w, i < 2 ? h : 1.2, W, .85) : '').join('');
  /** Draws with the video as it was at stop i (options.stops, then options.stills). */
  const at = (i, make) => { const marks = make(); return mark(c => { const now = {live: film.live, cut: film.cut, face: film.face}; Object.assign(film, film.held[i] ?? {}); paint(c, marks); Object.assign(film, now); }); };

  return {...C, C, T, S, small, R, O, F, D, G, clip, poly, round, boxes, fade, shadow, shade, up, ups, swap, row, line, titled, cross, frame, ph, rise, card, me, live, person, contour, frost, at, wide, fitted, part, soft, glide, mix, ease, come, stay, bye, clamp, range, LARGE, HAIR, paint, mark,
    pictures: pictures.length, get headTop() { return headTop(); }, paper: () => R(0, 0, 360, 640, N), wipe() { strokes = []; }};
}

const blendAlpha = (hex, q) => `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join()},${q})`;
const lengths = new Map(), ruler = () => document.createElementNS('http://www.w3.org/2000/svg', 'path');
function lengthOf(d) { if (!lengths.has(d)) { if (lengths.size > 400) lengths.clear(); const way = ruler(); way.setAttribute('d', d); lengths.set(d, way.getTotalLength()); } return lengths.get(d); }

/** The video behind frosted glass: blurred, and wider than the frame (its mirror stands beside it), so that it can be moved. */
const mists = new WeakMap();
let sheets = null;
function misted(picture, lightly = false) {
  const [w, h] = lightly ? [600, 1040] : [150, 260], q = w / 600; sheets ??= [0, 1].map(() => [0, 1].map(() => document.createElement('canvas')));
  const [plain, blurred] = sheets[+lightly], kept = mists.get(blurred); if (kept?.picture === picture && kept.time === picture.currentTime && !(picture instanceof HTMLCanvasElement)) return blurred;
  for (const s of [plain, blurred]) Object.assign(s, {width: w, height: h});
  const c = plain.getContext('2d'); c.scale(q, q); c.translate(120, 200);
  for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { c.save(); c.translate(i * 360, j * 640); if (i) { c.translate(360, 0); c.scale(-1, 1); } if (j) { c.translate(0, 640); c.scale(1, -1); } c.drawImage(picture, 0, 0, 360, 640); c.restore(); }
  const b = blurred.getContext('2d'), wide = lightly ? 1.4 : 4.4;
  if ('filter' in b) { b.filter = `blur(${wide}px)`; b.drawImage(plain, 0, 0); b.filter = 'none'; }
  else { const less = document.createElement('canvas'); Object.assign(less, {width: Math.round(w / wide / 1.6), height: Math.round(h / wide / 1.6)}); const x = less.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(plain, 0, 0, less.width, less.height); b.imageSmoothingQuality = 'high'; b.drawImage(less, 0, 0, w, h); }
  mists.set(blurred, {picture, time: picture.currentTime}); return blurred;
}
/** Glass with upright grooves 18 wide: each shows a strip of the picture twice as wide as itself. */
function grooves(c, picture, dx, dy) {
  const q = picture.width / 600, step = 18;
  for (let x = -120 + dx % step; x < 480; x += step) {
    c.drawImage(picture, Math.max(0, (x - dx + 120 - step * .45) * q), 0, step * 1.9 * q, picture.height, x, -200 + dy, step + .4, 1040);
    const g = c.createLinearGradient(x, 0, x + step, 0); g.addColorStop(0, 'rgba(11,13,14,.20)'); g.addColorStop(.12, 'rgba(11,13,14,.05)'); g.addColorStop(.75, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x, -10, step + .4, 660);
  }
}

let ring = null;
/** The rim of the cut-out person in one colour, on a sheet of its own. */
function outline(cut, colour, width) {
  ring ??= [0, 1].map(() => document.createElement('canvas')); const [flat, sheet] = ring; for (const s of ring) Object.assign(s, {width: 720, height: 1280});
  const a = flat.getContext('2d'), b = sheet.getContext('2d'), gap = 2.6 * 2, stamp = r => { for (let i = 0; i < 24; i++) b.drawImage(flat, Math.cos(i * Math.PI / 12) * r, Math.sin(i * Math.PI / 12) * r); };
  a.drawImage(cut, 0, 0, 720, 1280); a.globalCompositeOperation = 'source-in'; a.fillStyle = colour; a.fillRect(0, 0, 720, 1280);
  stamp(gap + width * 2); b.globalCompositeOperation = 'destination-out'; stamp(gap); b.drawImage(flat, 0, 0); return sheet;
}

const OWN = /^(\/(projects|library)\/|https:\/\/)/;
/** The pictures given, or the sample ones of the piece (library/_shared/samples.js). */
async function load(images, most, samples = PHOTOS) {
  const asked = (Array.isArray(images) ? images : []).filter(src => typeof src === 'string' && OWN.test(src)).slice(0, most), wanted = asked.length ? asked : samples;
  const found = await Promise.all(wanted.map(async src => { const image = new Image(); image.src = src; try { await image.decode(); return image; } catch { return null; } })); return found.filter(Boolean);
}

export function piece(defaults, {draw, beats = []}, {over = false, around = false, shot: films = false, stops = [], stills = [], ground = 'paper', stands = STANDS, leaves = false} = {}) {
  return async (el, props = defaults, {look, palette, samples} = {}) => {
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%', objectFit: 'cover'}); el.append(canvas);
    const {ground: _, images, ...sample} = defaults, p = wordsOf(sample, props), life = Number(props?.life) || 0, times = Array.isArray(props?.times) ? props.times : [], said = times.some(Number.isFinite);
    const font = name => String(name).replace(/["\\]/g, ''), fonts = {head: font(look?.head ?? 'Albert Sans'), body: font(look?.body ?? 'Albert Sans')};
    const pictures = images === undefined ? [] : await load(props?.images, 12, samples), film = {live: null, cut: null, held: []};
    const k = brush(inksOf(palette ?? DEFAULT, ['paper', 'soft', 'main'].includes(props?.ground) ? props.ground : ground), fonts, pictures, film);
    const clockOf = said ? waited(beats, times, Math.max(stands, life)) : t => t, given = typeof props?.shot?.frame === 'function' ? props.shot : null, source = films ? given ?? await sampleShot() : null, held = [];
    // the seconds at which the video is held: pipeline/shots.mjs works them out the same way
    const holds = [...stops.map((s, i) => Number.isFinite(times[i]) ? times[i] : s), ...stills];
    el.__dispose = () => { if (source && !given) source.close(); };
    const show = (t, now) => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920); if (films && !now?.live) return;      // a pass that only measures the page has no picture
      if (films) Object.assign(film, {live: now.live, cut: now.cut ?? null, face: now.face, held});
      c.setTransform(3, 0, 0, 3, 0, 0); k.wipe();
      const own = clockOf(t), gone = over && !leaves && life ? part(t, life - .28, .24) : 0, marks = draw(k, p, own, life ? {t, left: life - t} : {t, left: Infinity}), [behind, front] = around ? marks : ['', marks];
      c.globalAlpha = 1 - gone; if (props?.part !== 'front') k.paint(c, behind); if (props?.part !== 'back') k.paint(c, front);
    };
    if (!films) return {seek(t) { show(t, null); }};
    const copy = now => { const still = {}; for (const kind of ['live', 'cut']) if (now?.[kind]) { const [w, h] = [540, 960], s = Object.assign(document.createElement('canvas'), {width: w, height: h}); s.getContext('2d').drawImage(now[kind], 0, 0, w, h); still[kind] = s; } return still; };
    let turn = Promise.resolve();
    return {seek(t) {
      const now = source.frame(t);
      if (!now?.then) { holds.forEach((s, i) => { if (now?.live && (!held[i] || Math.abs(t - s) < .05)) held[i] = copy(now); }); return show(t, now); }      // a live preview keeps the frames as they pass
      return turn = turn.catch(() => {}).then(async () => { const first = await now; await Promise.all(holds.map(async (s, i) => { held[i] ??= await source.frame(s); })); show(t, first); });
    }};
  };
}
