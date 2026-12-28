// Kit for the moments (library/_shared/common/moments): short scenes with the user's own video inside them. The shot
// leaves its full frame, becomes part of a drawn scene for a few seconds, and is back as the full frame at the end.
//
// The motion is written once, here and in the pieces. The styling comes from the theme: its colours (or the video's
// "palette"), its display font, how its plates are cut (theme.json "look": radius) and whether its edges lean ("lean", 0 to 1).
//
// A piece is `export const mount = moment(defaults, options, build)`. build(k, p) is called once and returns
// draw(t) => {back(c), front(c)}: `t` runs from 0 to 4 whatever the length of the moment is (see `clock`), `c` is a 2D
// context of 1080x1920. A solid piece (options.solid) also gets a three.js scene (_solid.js), drawn between the two.
//
// The picture: k.live is the shot at this moment, k.cut the same with everything but the person cut away (pieces with
// `person: true` in their meta). In a render both are the finished picture (after zooms, look and layout), made for
// each frame by pipeline/composite.py. In the live preview the cut-out is a soft outline round the face.
import {blend, contrast, shadesOf} from '/library/_shared/palette.js';

export const PI = Math.PI;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** How far t is through the stretch that starts at `at` and takes `len` seconds, 0 to 1. */
export const span = (t, at, len) => clamp((t - at) / len);
export const out = x => x >= 1 ? 1 : 1 - 2 ** (-10 * x);
export const fall = x => x * x * x;
export const glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
export const mix = (a, b, q) => a + (b - a) * q;
export const mixAll = (a, b, q) => a.map((v, i) => mix(v, b[i], q));
export const land = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
export const range = n => Array.from({length: n}, (_, i) => i);
export const FULL = [0, 0, 1080, 1920];

/** Text from a storyboard: any value as a short plain string. */
export const plain = (value, most = 60) => {
  const text = (typeof value === 'string' || typeof value === 'number' ? String(value).slice(0, 400) : '').replace(/\s+/g, ' ').trim(); if (text.length <= most) return text;
  // too long: cut between words, and never inside a figure
  const space = text.lastIndexOf(' ', most), first = text.split(' ', 1)[0]; return space > 0 ? text.slice(0, space) : /\d/.test(first) ? first.slice(0, 24) : text.slice(0, most);
};
/** A list from a storyboard, at most `most` long, never empty when there is a sample. */
export const list = (value, most, sample = []) => { const from = Array.isArray(value) && value.length ? value : sample; return from.slice(0, most); };
export const object = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
export const number = value => { const n = typeof value === 'number' || typeof value === 'string' ? Number(value) : NaN; return Number.isFinite(n) ? clamp(n, -1e12, 1e12) : 0; };
/** 12480 as "12.480" or "12,480": the separator is the storyboard's. */
export const figure = (n, thousands = ',') => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, plain(thousands, 1) || ' ');

const REELS = '/library/_shared/signature/reels/';
/** The sample reels a piece is demonstrated with. */
export const SAMPLES = ['batch_filming_day', 'hooks_that_stop_the_scroll', 'my_first_viral_reel', 'one_video_five_networks', 'plan_a_week_of_posts', 'posting_without_burnout', 'reply_to_every_comment', 'what_to_post_on_monday'].map(name => `${REELS}${name}.mp4`);

// ---------- time ----------
/**
 * The piece's own seconds, 0 to 4, for `t` seconds into a moment `life` seconds long. `beats` are the piece's seconds at
 * which things land; `times` (props.times) are the seconds the words are said, one for each. Between two beats the piece
 * runs at its own speed and waits; with `flow` it is stretched instead, for a camera that must never stop. The way back
 * to the full frame starts at `leave` and always ends with the moment.
 */
export function clock({beats = [], leave = 4, flow = false}, life, times) {
  const short = Math.min(1, life / 4), at = [[0, 0]];
  beats.forEach((beat, i) => { const said = Array.isArray(times) && Number.isFinite(times[i]) ? times[i] : flow ? beat * life / 4 : beat * short; at.push([clamp(said, at.at(-1)[0], life), beat]); });
  const back = (4 - leave) * short;
  if (leave < 4) at.push([Math.max(at.at(-1)[0], life - back), leave]);
  at.push([life, 4]);
  return t => {
    const i = Math.max(1, at.findIndex(([when]) => t < when)), [from, a] = at[t >= life ? at.length - 1 : i - 1], [to, b] = at[t >= life ? at.length - 1 : i];
    if (to <= from) return b;
    return flow || to - from < b - a ? a + (t - from) / (to - from) * (b - a) : Math.min(b, a + t - from);
  };
}

// ---------- pictures ----------
const VIDEO = /\.(mp4|webm|mov|m4v)$/i;
const heard = (node, name) => new Promise((ok, bad) => { const late = setTimeout(() => bad(Error('A clip did not answer in 15 s.')), 15000); node.addEventListener(name, () => { clearTimeout(late); ok(); }, {once: true}); node.addEventListener('error', () => { clearTimeout(late); bad(Error('A clip cannot be played. Save it as H.264 .mp4.')); }, {once: true}); });
/** A picture or a clip of the project ("/projects/<project>/assets/<file>") or a sample reel. `ready(t)` puts a clip on that moment. */
export async function media(src, exact) {
  if (typeof src !== 'string' || !/^\/(projects|library)\//.test(src)) throw Error(`"${plain(src)}" is not a picture or clip of this project. Write it as "/projects/<project>/assets/<file>".`);
  if (!VIDEO.test(src.split('?')[0])) { const picture = new Image(); picture.src = src; try { await picture.decode(); } catch { throw Error(`The picture could not be read: ${src}`); } return {picture, ready() {}, close() {}}; }
  const answer = await fetch(src); if (!answer.ok) throw Error(`The clip could not be read: ${src}`);
  const address = URL.createObjectURL(await answer.blob()), video = Object.assign(document.createElement('video'), {muted: true, playsInline: true, preload: 'auto', loop: true});
  const loaded = heard(video, 'loadeddata'); video.src = address; await loaded;
  const close = () => { video.pause(); video.removeAttribute('src'); video.load(); URL.revokeObjectURL(address); };
  let idle = 0;
  return {picture: video, close, ready(t) {
    if (!exact) { clearTimeout(idle); idle = setTimeout(() => video.pause(), 200); if (video.paused) video.play().catch(() => {}); return null; }
    const want = Math.floor(t * 15) / 15 % Math.max(.1, video.duration - .1) + .01;
    if (Math.abs(video.currentTime - want) < 1e-3) return null;
    const there = heard(video, 'seeked'); video.currentTime = want; return there;
  }};
}
const sizeOf = i => [i.videoWidth || i.naturalWidth || i.width, i.videoHeight || i.naturalHeight || i.height];

/** The sample shot of the library's pages, where there is no video of the user's: a clip, and its person cut out. */
export async function sampleShot() {
  const load = async name => { const video = Object.assign(document.createElement('video'), {muted: true, playsInline: true, loop: true, preload: 'auto', src: `/library/_shared/sample/${name}`}); await heard(video, 'loadeddata'); video.play().catch(() => {}); return video; };
  const [live, cut] = await Promise.all([load('clip.mp4'), load('person.webm')]);
  return {frame: () => ({live, cut}), close() { live.pause(); cut.pause(); }};
}

// ---------- style ----------
/** How wide 'Hamburg 2048 vistas' is at 100 px in the face the scenes were drawn with (Sofia Sans Extra Condensed, 900). */
const MODEL = 906;
export function styleOf(look, palette) {
  const s = palette ? shadesOf(palette) : null, [dark, light] = s ? [s.dark, s.light] : contrast(look.surface, '#FFFFFF') > contrast(look.ink, '#FFFFFF') ? [look.surface, look.ink] : [look.ink, look.surface];
  const main = s ? s.mark : [look.accent, look.accent2, light].find(c => contrast(c, dark) >= 3) ?? light;
  const on = back => contrast(back, dark) >= contrast(back, light) ? dark : light;
  const C = {main, dark, light, onMain: on(main), shade: blend(main, '#000000', .16), grey: blend(dark, light, .14), floor: blend(dark, light, .07), mute: blend(dark, light, .5), soft: blend(light, dark, .2), pale: blend(light, dark, .08), on,
    // what a plate or an edge is drawn in where it lies on the main colour or beside a light plate
    edge: contrast(main, light) >= 1.25 ? light : dark, mark: contrast(main, light) >= 1.25 ? main : dark};
  // Every size is written for a condensed face; a wider one is set smaller, so that lines keep their length.
  const pen = document.createElement('canvas').getContext('2d'), family = `"${String(look.head).replace(/"/g, '')}"`, weight = look.headWeight ?? 800;
  pen.font = `${weight} 100px ${family}`; const wide = pen.measureText('Hamburg 2048 vistas').width, high = pen.measureText('H').actualBoundingBoxAscent / 100;
  return {C, lean: clamp(Number(look.lean) || 0), round: Number(look.radius) || 0, fit: clamp(MODEL / wide, .5, 1), cap: high || .7, font: size => `${weight} ${size}px ${family}`};
}

/** The drawing tools of one piece, all in the theme's style. */
export function tools(style) {
  const {C, lean, round, font} = style, sizeFor = z => z * style.fit;
  const poly = (c, points, fill) => { c.fillStyle = fill; c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); };
  const box = (c, x, y, w, h, fill, r = 0) => { c.fillStyle = fill; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); };
  const width = (c, s, z) => { c.font = font(sizeFor(z)); return c.measureText(s).width; };
  /** One line of text, at most `most` px wide. */
  const text = (c, s, x, y, z, fill = C.light, align = 'left', most = 1000) => { const w = width(c, s, z), q = Math.min(1, most / Math.max(1, w)); if (q < 1) c.font = font(sizeFor(z) * q); c.fillStyle = fill; c.textAlign = align; c.fillText(s, x, y); return w * q; };
  /** A picture that fills a box; [fx, fy] is the point kept in view, `zoom` a closer crop. */
  const picture = (c, i, x, y, w, h, r = 0, fx = .5, fy = .4, zoom = 1) => {
    if (!i) return box(c, x, y, w, h, C.grey, r);
    const [iw, ih] = sizeOf(i), q = Math.max(w / iw, h / ih) * zoom, sw = w / q, sh = h / q;
    c.save(); if (r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); } c.drawImage(i, (iw - sw) * fx, (ih - sh) * fy, sw, sh, x, y, w, h); c.restore();
  };
  /** A line of text on a plate of its own that opens from the left. `p` 0 to 1. Cut on the slant in a leaning theme, rounded in a round one. */
  const plate = (c, s, x, y, h, fill, colour, p = 1, align = 'left') => {
    if (p <= 0 || !s) return;
    const l = h * .24 * lean, most = (align === 'center' ? 960 : align === 'right' ? x - 60 : 1010 - x) - l - h * .7; let z = h * .86; const w0 = width(c, s, z); if (w0 > most) z *= most / w0;
    const w = Math.min(w0, most) + h * .7, r = lean ? 0 : Math.min(round, h / 2); if (align !== 'left') x -= (w + l) / (align === 'center' ? 2 : 1);
    c.save(); c.beginPath(); const e = (w + l) * p; [[x - 9, y - 9], [x + e + l, y - 9], [x + e, y + h + 9], [x - 9, y + h + 9]].forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.clip();
    if (l) poly(c, [[x + l, y], [x + w + l, y], [x + w, y + h], [x, y + h]], fill); else box(c, x, y, w, h, fill, r);
    c.font = font(sizeFor(z)); c.fillStyle = colour; c.textAlign = 'center'; c.fillText(s, x + (w + l) / 2, y + h / 2 + sizeFor(z) * style.cap / 2); c.restore();
  };
  const heart = (c, x, y, q, fill) => { c.fillStyle = fill; c.beginPath(); c.moveTo(x, y + q); c.lineTo(x - q, y - .05 * q); c.arc(x - q * .5, y - .25 * q, q * .55, PI * .8, PI * 1.95); c.arc(x + q * .5, y - .25 * q, q * .55, PI * 1.05, PI * .2); c.closePath(); c.fill(); };
  /** The ground: one colour, and a second one below a line that leans with the theme. */
  const ground = (c, top, below, y0 = 1390, y1 = 1230) => { box(c, 0, 0, 1080, 1920, top); if (below) poly(c, [[0, edge(y0, y1)], [1080, edge(y1, y0)], [1080, 1920], [0, 1920]], below); };
  /** The height of the left end of a line drawn from y0 to y1 in a leaning theme; level in a straight one. */
  const edge = (y0, y1) => mix((y0 + y1) / 2, y0, lean);
  /** Draws inside a strip of the frame from x0 to x1, whose sides lean. */
  const strip = (c, x0, x1, draw, l = 300 * lean) => { c.save(); c.beginPath(); c.moveTo(x0 + l / 2, 0); c.lineTo(x1 + l / 2, 0); c.lineTo(x1 - l / 2, 1920); c.lineTo(x0 - l / 2, 1920); c.clip(); draw(); c.restore(); };
  return {poly, box, text, width, picture, plate, heart, ground, edge, strip, sizeFor};
}

/** Where a face usually is in an upright shot: used when nobody has looked for it. Parts of the frame, from its top left. */
const FACE = {x: .32, y: .27, w: .36, h: .26};
/** The head with its hair, down to the neck: [left, top, right, bottom]. */
export const headOf = ({x, y, w, h}) => [x - w * .2, y - h * .4, x + w * 1.2, y + h * 1.15];
/** The crop, as the point [fx, fy] of `picture`, that keeps the head of a 9:16 shot in the middle of what is left of it. */
function roundTheHead(face, w, h, zoom) {
  const q = Math.max(w / 1080, h / 1920) * zoom, wide = w / q / 1080, high = h / q / 1920, [left, top, right, bottom] = headOf(face);
  const at = (start, seen) => seen > .999 ? .5 : clamp(start / (1 - seen));
  // the head stands just under the top edge, or in the middle of a crop that is little higher than it: the rest is for the shoulders
  return [at((left + right - wide) / 2, wide), at(Math.min(top - .03, Math.max(top - high * .12, (top + bottom - high) / 2)), high)];
}

/** Wraps a piece: loads what it shows, keeps its clock, and draws it. `solid` pieces bring makeSolid from _solid.js. */
export function moment(defaults, timing, build, makeSolid = null) {
  return async (el, props = defaults, {look, palette = null} = {}) => {
    const p = {...defaults, ...props}, query = new URLSearchParams(location.search), exact = query.has('render') && !query.has('embed');
    const style = styleOf(look, palette), k = {...style, ...tools(style), live: null, cut: null, exact};
    k.face = FACE;
    const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: 1920}), c = canvas.getContext('2d'); el.append(canvas);
    const shot = p.shot ?? await sampleShot(), loaded = new Map(), at = clock(timing, Number(p.life) || 4, p.times);
    /** Something to show for one entry: its "src", or the user's own shot where it has none. */
    k.show = entry => { const src = typeof entry === 'string' ? entry : object(entry).src; if (!src) return {get picture() { return k.live; }, own: true}; if (!loaded.has(src)) loaded.set(src, {file: media(src, exact)}); const held = loaded.get(src); return {get picture() { return held.ready?.picture ?? null; }}; };
    /** The shot in a box. Where the box is lower than the shot, or closer, the crop is taken round the head, so it is never cut. */
    k.lv = (x, y, w, h, r = 0, zoom = 1) => { const [fx, fy] = roundTheHead(k.face, w, h, zoom); k.picture(c, k.live, x, y, w, h, r, fx, fy, zoom); };
    k.edited = edited(k, c);
    k.person = person(k, c);
    const solid = makeSolid ? makeSolid(k, c) : null, draw = build(k, p, solid);
    for (const held of loaded.values()) held.ready = await held.file;
    el.__dispose = () => { for (const held of loaded.values()) held.ready.close(); if (!p.shot) shot.close(); solid?.close(); };
    const frozen = timing.freeze ? (Array.isArray(p.times) && Number.isFinite(p.times[0]) ? p.times[0] : timing.freeze[0] * Math.min(1, (Number(p.life) || 4) / 4)) : 0;      // the second of the frame that is held (pipeline/shots.mjs works it out the same way)
    const paint = (t, now) => {
      if (!now?.live) { c.clearRect(0, 0, 1080, 1920); return; }      // a pass that only measures the page: there is no picture to draw with
      Object.assign(k, {live: now.live, cut: now.cut, face: now.face ?? FACE});
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, 1080, 1920);
      solid?.start(); const {back, front} = draw(t); back?.(c); solid?.draw(c); front?.(c);
    };
    let turn = Promise.resolve();
    return {seek(t) {
      const own = at(t), freeze = timing.freeze && own >= timing.freeze[0] && own < timing.freeze[1];
      const now = shot.frame(freeze ? frozen : t), waits = [...loaded.values()].map(held => held.ready.ready(t)).filter(Boolean);
      if (!exact && !now?.then) return paint(own, now);
      return turn = turn.catch(() => {}).then(async () => { const [picture] = await Promise.all([now, ...waits]); paint(own, picture); });
    }};
  };
}

/** The shot as an edited video: closer, with a title and captions that change. Drawn into a box. */
const edited = (k, c) => (x, y, w, h, r, t, {title = '', captions = [], zoom = 1.16, open = 1, words = true} = {}) => {
  const {C} = k; c.save(); if (r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); }
  const q = w / 1080, H = h / q; c.translate(x, y); c.scale(q, q); k.lv(0, 0, 1080, H, 0, zoom); k.plate(c, title, 90, H * .13, 170, C.main, C.onMain, open);
  if (words && captions.length) {
    const said = captions[Math.floor(t / .42) % captions.length].split(' '), whole = said.join(' '), z = 120 * Math.min(1, 860 / k.width(c, whole, 120)), W = k.width(c, whole, z); let at = 540 - W / 2;
    k.box(c, at - 40, H * .735, W + 80, 150, C.dark, k.lean ? 0 : Math.min(k.round, 40));
    said.forEach((word, i) => { k.text(c, word, at, H * .735 + 75 + k.sizeFor(z) * k.cap / 2, z, i === said.length - 1 ? C.main : C.light); at += k.width(c, word + ' ', z); });
  }
  c.restore();
};

/** The person without the room, with an outline like a cut-out of paper (`line` px, 0 for none). */
function person(k, c) {
  const flat = document.createElement('canvas'), round = range(20).map(i => [Math.cos(i / 10 * PI), Math.sin(i / 10 * PI)]);
  return ({line = 0, colour = k.C.light, scale = 1, dx = 0, dy = 0} = {}) => {
    if (!k.cut) return;
    c.save(); c.translate(540 + dx, 1920 + dy); c.scale(scale, scale); c.translate(-540, -1920);
    if (line) {
      const [w, h] = sizeOf(k.cut); Object.assign(flat, {width: Math.min(w, 720), height: Math.round(Math.min(w, 720) * h / w)});
      const x = flat.getContext('2d'); x.drawImage(k.cut, 0, 0, flat.width, flat.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = colour; x.fillRect(0, 0, flat.width, flat.height);
      for (const [a, b] of round) c.drawImage(flat, a * line, b * line, 1080, 1920);
    }
    c.drawImage(k.cut, 0, 0, 1080, 1920); c.restore();
  };
}
