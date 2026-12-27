// The objects of the modern theme: things and actions that stand for what is said (a contract being signed, a price tag
// that turns over, a scale that tips), drawn flat in the video's colours. Every piece of overlays/ that shows an object
// is built with this file; if two of them disagree about how an object looks or lands, the fix belongs here.
//
//   Look     Flat shapes, no outlines, no gradients. One slanted cut of shade across the main shape (cut) is the family's mark.
//   Place    'field'   on a dark field that rises under the face along a slant: the storyboard entry takes "raise": true,
//                      which moves the picture up by as much as the chin needs (pipeline/timeline.js, FIELD).
//            'chest'   flat plates low on the chest, nothing behind them.
//            'screen'  a full screen with a chart (charts.js): it opens and leaves on a slant, or stands open beside a transition.
//            'around'  round the speaker: with "behind": "around" (or "person") part of it passes behind the head.
//   Motion   The object lands with a small overshoot, does its one action on the word, holds, and leaves with the field.
//
// object(place, moments, draw) returns a piece's mount(). draw(t, p) gives the picture at t as SVG text (for 'around' a pair:
// what passes behind the person, what passes in front). `moments` are the seconds, in the drawing's own time, at which
// something happens in it (or a function of the props that gives them; draw gets them third); the storyboard's "times" say when each happens in the video, and the drawing waits for them.
// WORDS FROM A STORYBOARD ARE DATA: they reach the picture only through text() and words(), which escape them, and pictures
// only through photo(), which sets the address as an attribute. Never put a prop into a tag any other way.
import {AIR, C, F, fit, measure, stage} from './kit.js';
import {blend, contrast} from '/library/_shared/palette.js';

// ---------------------------------------------------------------- colours, put on when a piece mounts
export let main, shade, dark, light, grey, mute, soft, deep;
let white;
function paint() {
  main = C.mark; dark = C.coal; white = C.white; grey = C.graphite;
  // the light objects stay apart from the main ones when a colour set has the same white for both
  light = contrast(white, main) >= 1.25 ? white : contrast(C.second, main) >= 1.25 && contrast(C.second, dark) >= 4.5 ? C.second : blend(white, dark, .2);
  mute = blend(dark, white, .55); shade = blend(main, dark, .22); soft = blend(light, dark, .18);
  deep = contrast(shade, light) >= 3 ? shade : dark;       // the main colour as words on a light ground, where it can be read
}

// ---------------------------------------------------------------- numbers and easing
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, q) => a + (b - a) * q;
/** 0..1 over `len` seconds from `start`. */
export const span = (t, start, len) => clamp((t - start) / len);
export const snap = x => x >= 1 ? 1 : 1 - 2 ** (-10 * x), fall = x => x * x * x, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
/** Lands a little past its place and settles. */
export const land = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
/** A number from a storyboard, kept within limits. */
export const num = (value, from, to, fallback = from) => (typeof value === 'number' || typeof value === 'string') && value !== '' && Number.isFinite(Number(value)) ? clamp(Number(value), from, to) : fallback;
export const list = (value, most) => [].concat(value ?? []).slice(0, most);
/** Words from a storyboard: at most 200 letters of them, and nothing for what isn't text or a number. */
export const plain = value => typeof value === 'string' ? value.slice(0, 200) : typeof value === 'number' || typeof value === 'boolean' ? String(value) : '';
/** An amount on its way up to what the storyboard says ("+1,200", "1.200", "2.4 m"), in the storyboard's own way of writing it. */
export function counted(value, q) {
  const s = plain(value), m = s.match(/\d[\d.,]*\d|\d/); if (q >= 1 || !m) return s;
  const sep = /^\d{1,3}([.,]\d{3})+$/.test(m[0]) ? m[0].match(/[.,]/)[0] : null, cut_ = sep ? null : m[0].match(/^(\d+)[.,](\d+)$/), n = sep ? Number(m[0].replace(/[.,]/g, '')) : Number(m[0].replace(',', '.')) || 0;
  const now = sep ? String(Math.round(n * q)).replace(/\B(?=(\d{3})+$)/g, sep) : cut_ ? (n * q).toFixed(Math.min(6, cut_[2].length)).replace('.', m[0][cut_[1].length]) : String(Math.round(n * q));
  return s.slice(0, m.index) + now + s.slice(m.index + m[0].length);
}

// ---------------------------------------------------------------- shapes, as SVG text
const esc = s => plain(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), f1 = v => (Number(v) || 0).toFixed(1);
export const poly = (points, fill, more = '') => `<polygon points="${points.map(p => p.map(f1).join()).join(' ')}" fill="${fill}" ${more}/>`;
export const rect = (x, y, w, h, fill, more = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" fill="${fill}" ${more}/>`;
export const circle = (x, y, r, fill, more = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0, r))}" fill="${fill}" ${more}/>`;
export const line = (d, color, width, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${more}/>`;
/** Words at a size, baseline y. The light colour is always the plain white one in type. */
export const text = (s, x, y, size, fill = light, anchor = 'start') => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(size)}" fill="${fill === light ? white : fill}" text-anchor="${anchor}">${esc(s)}</text>`;
/** Words no wider than `width`: they are set smaller when they are longer. */
export const words = (s, x, y, size, width, fill = light, anchor = 'start') => text(s, x, y, sized(s, size, width), fill, anchor);
const sized = (s, size, width) => fit(plain(s) || ' ', width, size, {weight: 900, track: 0});
/** How wide words() sets them. */
export const widthOf = (s, size, width) => Math.min(width, measure(plain(s), size, {weight: 900, track: 0}));
export const group = (s, more) => `<g ${more}>${s}</g>`;
export const place = (x, y, turn = 0, scale = 1, s = '') => group(s, `transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn.toFixed(2)}) scale(${scale.toFixed(4)})"`);
export const fade = (q, s) => group(s, `opacity="${clamp(q).toFixed(3)}"`);
export const clip = (shape, s) => { const id = `${now.id}-${now.clips++}`; return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${s}</g>`; };
/** The family's mark: a shape with one slanted cut of shade. `shape(fill)` draws it. */
export const cut = (shape, fill = main, w = 700, dark_ = .17, dx = 0) => shape(fill) + clip(shape('#000'), poly([[dx + w * .12, -w], [dx + w, -w], [dx + w, w], [dx - w * .3, w]], '#000', `opacity="${dark_}"`));
/** A plate with leaning ends. */
export const bar = (x, y, w, h, fill, lean = .24) => poly([[x + h * lean, y], [x + w + h * lean, y], [x + w, y + h], [x, y + h]], fill);
export const paper = (x, y, w, h, s) => place(x, y, 0, 1, poly([[14, 16], [w + 14, 16], [w + 14, h + 16], [14, h + 16]], main) + rect(0, 0, w, h, light) + s);
export const check = (x, y, r, color, width = 16) => line(`M${x - r} ${y}l${r * .75} ${r * .75} ${r * 1.35} ${-r * 1.6}`, color, width);
export const cursor = (x, y, scale) => place(x, y, 0, scale, `<path d="M0 0L0 132L32 104L54 156L82 144L60 94L104 92Z" fill="${light}" stroke="${dark}" stroke-width="9" stroke-linejoin="round"/>`);
export const heart = (y, r, drop) => `M0 ${y}L${-r} ${y - drop}a28 28 0 0 1 50 -32a28 28 0 0 1 50 32z`;

/** The marks a card or a tile can carry, by name. */
const MARKS = {
  play: f => poly([[-34, -46], [50, 0], [-34, 46]], f), bars: f => rect(-48, 6, 24, 40, f) + rect(-12, -18, 24, 64, f) + rect(24, -46, 24, 92, f),
  chat: f => poly([[-54, -40], [54, -40], [54, 24], [-10, 24], [-40, 52], [-36, 24], [-54, 24]], f), camera: (f, b) => rect(-54, -30, 108, 74, f) + rect(-20, -46, 40, 20, f) + circle(0, 8, 24, b),
  mail: (f, b) => rect(-54, -38, 108, 76, f) + line('M-50 -34L0 8L50 -34', b, 10), heart: f => `<path d="${heart(50, 50, 52)}" fill="${f}"/>`,
  check: f => check(-6, 6, 40, f, 24), person: f => circle(0, -24, 26, f) + `<path d="M-50 50a50 52 0 0 1 100 0z" fill="${f}"/>`,
};
export const MARK_NAMES = Object.keys(MARKS);
export const mark = (name, i, fill, back) => (Object.hasOwn(MARKS, plain(name)) ? MARKS[plain(name)] : MARKS[MARK_NAMES[i % 6]])(fill, back);

// ---------------------------------------------------------------- pictures
const NS = 'http://www.w3.org/2000/svg', node = (tag, attrs) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };
/** The user's picture number i, filling a w x h box around its middle, or a drawn room where none is given. */
export const photo = (i, w = 760, h = 400) => now.pictures[i] ? `<svg width="${w}" height="${h}" viewBox="0 0 ${now.pictures[i].w} ${now.pictures[i].h}" preserveAspectRatio="xMidYMid slice"><use href="#${now.id}-p${i}"/></svg>` : `<svg width="${w}" height="${h}" viewBox="0 0 760 400" preserveAspectRatio="xMidYMid slice">${ROOMS[i % ROOMS.length]()}</svg>`;
const ROOMS = [
  () => rect(0, 0, 760, 400, '#BFD3DC') + poly([[0, 300], [760, 250], [760, 400], [0, 400]], '#7E8B6E') + poly([[190, 150], [430, 90], [430, 330], [190, 330]], '#F1EEE8') + poly([[430, 90], [620, 150], [620, 330], [430, 330]], '#CFC9BE') + poly([[160, 158], [430, 78], [430, 100], [160, 180]], '#3B3D44') + poly([[430, 78], [650, 146], [650, 168], [430, 100]], '#2A2C31') + poly([[230, 200], [330, 182], [330, 330], [230, 330]], '#5E7F8E') + poly([[360, 190], [406, 182], [406, 330], [360, 330]], '#8A5A3C') + poly([[470, 170], [590, 190], [590, 270], [470, 262]], '#4E6C7A'),
  () => rect(0, 0, 760, 400, '#E4DDD2') + rect(0, 290, 760, 110, '#A98A6B') + rect(120, 60, 190, 150, '#9DB9C4') + line('M215 60V210M120 135H310', '#FAF8F4', 8) + rect(330, 210, 320, 70, '#5C6B63') + rect(310, 180, 50, 140, '#4C5A53') + rect(630, 180, 50, 140, '#4C5A53') + rect(355, 270, 280, 40, '#6B7B72') + rect(470, 60, 120, 90, '#D4A24E') + rect(180, 300, 90, 14, '#5B4330') + circle(225, 280, 24, '#6F8F5C'),
  () => rect(0, 0, 760, 400, '#DCE3E1') + rect(0, 250, 760, 150, '#F4F1EB') + rect(0, 240, 760, 18, '#8E9B97') + rect(120, 40, 200, 110, '#C9A27A') + rect(440, 40, 200, 110, '#C9A27A') + rect(300, 170, 130, 80, '#4A4F55') + line('M365 170V120h40', '#4A4F55', 10) + circle(560, 215, 34, '#E0A33C') + rect(150, 180, 60, 62, '#7F9A6B'),
];

// ---------------------------------------------------------------- coming and going
let now = {id: 'object', clips: 0, clock: 0, end: 2.6, pictures: [], open: false, stays: false}, made = 0;
/** 0..1 of leaving, which every object starts with the end of its time, whatever the drawing is waiting for. */
export const bye = (late = 0, len = .36) => span(now.clock, now.end + late, len);
/** How far below its place an object still is while it lands. */
export const rise = (t, from = .12) => (1 - land(span(t, from, .5))) * 600;
/** The upper edge of the dark field at x: the same line as FIELD in pipeline/timeline.js. */
export const edge = x => 1172 - 140 / 1080 * x;
/** `s` over the whole frame, on a ground that opens and leaves on a slant. */
export function screen(t, ground, s) {
  const at = q => -1300 + 4000 * q, a = at(now.open ? 1 : snap(span(t, 0, .7))), b = at(now.stays ? 0 : fall(bye(0, .42)));
  return clip(poly([[b, -1000], [a, -1000], [a - 1217, 2900], [b - 1217, 2900]], '#000'), rect(-1200, -1000, 3480, 3900, ground) + s);
}
/** `s` on the dark field that comes up under the face. */
export const field = (t, s) => group(poly([[0, edge(0) - 22], [1080, edge(1080) - 22], [1080, 1920], [0, 1920]], main) + poly([[0, edge(0)], [1080, edge(1080)], [1080, 1930], [0, 1930]], dark) + s, `transform="translate(0 ${f1((1 - snap(span(t, 0, .5)) * (1 - fall(bye()))) * 900)})"`);
/** Keeps `s` inside the field: it comes out from behind its edge. */
export const under = s => clip(poly([[0, edge(0)], [1080, edge(1080)], [1080, 1930], [0, 1930]], '#000'), s);
/** `s` wiped open and closed on a slant; with `open` it comes in by its own movement and is only wiped away. */
export const wipe = (t, s, open = false) => { const a = open ? 1 : snap(span(t, 0, .4)), b = fall(bye(0, .32)); return clip(poly([[-500 + b * 1900, 1080], [-500 + a * 1900 + 260, 1080], [-760 + a * 1900 + 260, 1920], [-760 + b * 1900, 1920]], '#000'), s); };
export const plates = (t, s) => wipe(t, s, true);
/** Size of one of the things round the speaker as it leaves, the k-th a little later. */
export const leaving = (k = 0) => 1 - fall(bye(-.05 + k * .03, .3));
/** Things on a ring round the speaker: [the far half, the near half]. */
export function ring(t, n, draw, cy, ry, spin) {
  const e = land(span(t, .1, .7)), back = [], front = [];
  Array.from({length: n}, (_, k) => { const angle = k * 2 * Math.PI / n + spin * t + .35, z = Math.cos(angle); return {k, angle, z, x: 540 + Math.sin(angle) * 425 * e, y: cy + z * ry * mix(.4, 1, e), s: mix(.62, 1.04, (z + 1) / 2) * clamp(span(t, .1 + k * .05, .2)) * leaving(k)}; })
    .sort((p, q) => p.z - q.z).forEach(c => (c.z < -.05 ? back : front).push(place(c.x, c.y, 0, c.s, draw(c))));
  return [back.join(''), front.join('')];
}

// ---------------------------------------------------------------- the piece
/** The drawing's own time at t: it stops just short of each moment until the storyboard's time for it. */
export function waiting(t, moments, times) {
  let at = 0, from = 0;
  for (let i = 0; i < moments.length; i++) {
    const next = moments[i], due = Math.max(from + .02, num(times?.[i], 0, 600, from + next - at)), room = next - at;
    if (t < due) return Math.min(at + (t - from) * Math.max(1, room / (due - from)), next - .001);
    at = next; from = due;
  }
  return at + t - from;
}
export function object(kind, moments, draw) {
  return async function mount(el, props = {}) {
    paint();
    const st = stage(el, {mode: 'overlay'}), keys = typeof moments === 'function' ? moments(props) : moments, life = num(props.life, .5, 600, 3), id = `object-${++made}`, svg = st.root.node(), defs = svg.appendChild(node('defs', {})), sheet = svg.appendChild(node('g', {'font-family': F.head, 'font-weight': 900, 'word-spacing': `${AIR}em`}));
    // pictures are loaded once and stay in the page, so no frame is ever drawn before they are there
    const pictures = await Promise.all(list(props.images, 9).map(async (src, i) => {
      if (typeof src !== 'string' || !src) return null;
      const image = new Image(); image.src = src; try { await image.decode(); } catch { return null; }
      const w = image.naturalWidth, h = image.naturalHeight; defs.appendChild(node('image', {id: `${id}-p${i}`, href: src, width: w, height: h})); return {w, h};
    }));
    return {seek(t) {
      now = {id, clips: 0, clock: t, end: Math.max(.6, life - .42), pictures, open: Boolean(props.opened), stays: Boolean(props.stays)};
      const drawn = draw(waiting(t, keys, props.times), props, keys), parts = kind === 'around' ? drawn : ['', drawn];
      sheet.innerHTML = props.part === 'back' ? parts[0] : props.part === 'front' ? parts[1] : parts.join('');
    }};
  };
}
