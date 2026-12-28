// The other half of the theme's kit (draw.js holds the colours and the shapes): pieces whose every frame is drawn anew
// from its second. Text scenes, overlays and diagrams use it, where letters, counters and lengths change all the time.
//
// `export const mount = film(defaults, {talk, bolt, ui, cutout}, {over})`. Each look is {draw(k, p, t), beats}: `draw` returns
// the SVG of the 360 x 640 frame at second t, `beats` are the drawing's own seconds at which each of props.times lands.
// `over: true` is for a piece that stands on the picture: no ground, and it leaves by itself at the end of its life. `lift`
// raises such a piece, so that its words stay above the apps' own buttons and below the chin; a look may set its own.
// `around: true` is for a piece that is partly behind the person: `draw` returns [behind, in front], the storyboard entry takes
// "behind": "around", and `lift` moves only the front.
//
// The user's pictures come in props.images. They are loaded once, before the first frame, and drawn with k.photo(i, x, y, w, h);
// a drawing with more places than pictures shows them again, and one without any draws samples in the colours of the video.
// Their addresses are only ever set as an attribute.
//
// `k` has every tool of draw.js and the moves below. Words go through k.T or k.M, measured whole before they are drawn, so
// a line that is still being typed (`of`: the whole line) has the size it will end with. A line that has to be made smaller
// keeps its middle where it was.
import {countUp} from '/library/_shared/counted.js';
import {contrast} from '/library/_shared/palette.js';
import {glide, inksOf, land, mix, NS, part, soft, tools, waited, wordsOf} from './draw.js';

const escape = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const snap = x => 1 - (1 - x) ** 5, STANDS = 3.4;
let measuring = null;

/** The width of a line in frame units. */
function widthOf(s, size, weight, font, ls) {
  measuring ??= document.createElement('canvas').getContext('2d');
  measuring.font = `${weight} 100px "${font}"`;
  return (measuring.measureText(String(s)).width / 100 + ls * String(s).length) * size;
}

/** The moves, for tools `k` and faces `fonts`. `a` is always the second a move starts, `d` how long it takes. */
function moves(k, fonts, pictures) {
  const {G, P, R, O, clip, points, torn, rot, sow, on, V, V3, D, W, L, WH} = k, g = (transform, s, opacity = 1) => opacity <= 0 ? '' : `<g transform="${transform}"${opacity < 1 ? ` opacity="${opacity.toFixed(3)}"` : ''}>${s}</g>`;
  const T = (x, y, s, size, fill, {w = 800, a = 'start', fit = a === 'start' ? 344 - x : a === 'end' ? x - 16 : 2 * Math.min(x - 14, 346 - x), ls = -.025, font = fonts.head, of = s, more = ''} = {}) => {
    const wide = widthOf(of, size, w, font, ls), z = wide > fit ? size * Math.max(1, fit) / wide : size;
    return `<text x="${x}" y="${(y - (size - z) * .35).toFixed(2)}" font-family="${escape(font)}" font-size="${z.toFixed(2)}" font-weight="${w}" fill="${fill}" text-anchor="${a}" letter-spacing="${ls}em" ${more}>${escape(s)}</text>`;
  };
  const M = (x, y, s, size, fill, o = {}) => T(x, y, s, size, fill, {w: 700, font: fonts.body, ls: 0, ...o});
  const span = (s, size, {w = 800, ls = -.025, font = fonts.head} = {}) => widthOf(s, size, w, font, ls);
  const poly = (p, s) => clip(`<polygon points="${points(p)}"/>`, s);
  const pop = (t, a, x, y, s, d = .4) => { const u = part(t, a, d); return u <= 0 ? '' : g(`translate(${x} ${y}) scale(${Math.max(.001, land(u))}) translate(${-x} ${-y})`, s, Math.min(1, u * 4)); };
  const up = (t, a, s, far = 18) => { const q = soft(part(t, a, .32)); return g(`translate(0 ${far * (1 - q)})`, s, q); };
  const drop = (t, a, x, y, r, s) => { const q = snap(part(t, a, .34)); return q <= 0 ? '' : g(`translate(${x} ${y - 34 * (1 - q)}) rotate(${r * (1 - q)}) scale(${mix(1.3, 1, q)}) translate(${-x} ${-y})`, s, Math.min(1, q * 2)); };
  const slide = (t, a, x, s, d = .4) => g(`translate(${x * (1 - snap(part(t, a, d)))} 0)`, s);
  /** A line drawn along its way, `q` of it. */
  const draw = (d, c, w, q) => q <= 0 ? '' : P(d, 'none', `pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="${(1 - q).toFixed(4)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  const typed = (s, t, a, d) => String(s).slice(0, Math.round(String(s).length * part(t, a, d)));
  /** Words cut along a slant: the two halves come from opposite sides and meet. y and size are the line's own. */
  const cut = (t, a, y, size, s) => {
    const q = snap(part(t, a, .42)), m = y - size * .33; if (q <= 0) return ''; if (q >= 1) return s;
    return g(`translate(${-300 * (1 - q)} 0)`, poly([[-400, m - 200], [800, m - 200], [800, m - 12], [-400, m + 20]], s)) + g(`translate(${300 * (1 - q)} 0)`, poly([[-400, m + 20], [800, m - 12], [800, m + 200], [-400, m + 200]], s));
  };
  const shake = (t, a) => t > a && t < a + .2 ? Math.sin((t - a) * 110) * 5 * (1 - (t - a) / .2) : 0;
  /** Calls each(letter, its centre, i, its width) for a word that starts at x, made smaller where it would be wider than `fit`. */
  const letters = (s, x, size, fit, each, o = {w: 800, ls: 0}) => {
    const list = [...String(s)], whole = list.reduce((sum, c) => sum + span(c, size, o), 0), z = Math.min(1, fit / whole) * size; let at = x;
    return list.map((c, i) => { const w = span(c, z, o), s1 = each(c, at + w / 2, i, w, z); at += w; return s1; }).join('');
  };
  /** A word on scissored letters. */
  const ransom = (t, a, word, x, y, size, seed, fit, step = .05) => {
    const looks = [[L, on(L)], [WH, D], [D, on(D)]];
    return letters(word, x, size, fit, (c, cx, i, w, z) => { if (c === ' ') return ''; sow(seed + i * 31); const [back, ink] = looks[(i + seed) % 3], r = (i * 37 + seed) % 13 - 6; return drop(t, a + i * step, cx, y, i % 2 ? 26 : -26, rot(r, cx, y, torn(cx - w / 2 - 2, y - z * .66, w + 4, z * 1.12, back, {edge: false, j: 3}) + T(cx, y + z * .2, c, z, ink, {a: 'middle', ls: 0, fit: 400}))); }, {w: 800, ls: 0});
  };
  /** `c` where it can be read on `ground`, else the colour of plain words there. */
  const ink = (c, ground) => contrast(c, ground) >= 3 ? c : on(ground);
  /** Comes in from (dx, dy) away. */
  const come = (t, a, dx, dy, s, d = .45) => { const q = snap(part(t, a, d)); return q <= 0 ? '' : g(`translate(${dx * (1 - q)} ${dy * (1 - q)})`, s, Math.min(1, q * 3)); };
  /** Lifts a thing off the picture under it. */
  const raised = (s, q = .28) => `<g style="filter:drop-shadow(0 6px 9px rgba(11,7,20,${q}))">${s}</g>`;
  /** What stands for a picture that was not given: somebody talking, a room, bars, a clip. */
  const sample = i => { const [back, a, b] = [[V3, D, L], [L, D, V], [D, V, L], [W, V3, D]][i % 4]; return R(0, 0, 100, 100, 0, back) + [O(50, 40, 17, a) + P('M18 100a32 36 0 0 1 64 0z', b), R(0, 70, 100, 30, 0, a) + R(16, 48, 42, 26, 5, b) + O(76, 28, 11, WH), R(18, 56, 16, 44, 0, a) + R(42, 38, 16, 62, 0, a) + R(66, 20, 16, 80, 0, b), O(50, 50, 25, a) + G([[43, 37], [64, 50], [43, 63]], b)][(i * 3 + (i >> 2)) % 4]; };
  /** The user's picture number i, filling a box round its middle. */
  const photo = (i, x, y, w, h) => { const own = pictures[i % pictures.length]; return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${own ? `${own.w} ${own.h}` : '100 100'}" preserveAspectRatio="xMidYMid slice">${own ? `<use href="#${own.id}"/>` : sample(i)}</svg>`; };
  /** The same with round corners and an edge. */
  const card = (i, x, y, w, h, r, e = 0, edge = WH) => (e ? R(x - e, y - e, w + 2 * e, h + 2 * e, r + e, edge) : '') + clip(R(x, y, w, h, r, D), photo(i, x, y, w, h));
  const slanted = (x, y, w, h, s = 12) => [[x + s, y], [x + w, y], [x + w - s, y + h], [x, y + h]];
  return {...k, g, T, M, span, poly, pop, up, drop, slide, come, raised, photo, card, slanted, count: countUp, draw, typed, cut, shake, letters, ransom, ink, part, soft, snap, glide, land, mix};
}

/** A line in two parts of about the same length. One word alone is the second part, the one that is set larger. */
export function halves(s) {
  const words = String(s).trim().split(/\s+/); if (words.length < 2) return ['', words[0] ?? ''];
  let best = null;
  for (let i = 1; i < words.length; i++) { const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')], long = Math.max(two[0].length, two[1].length); if (!best || long < best.long) best = {long, two}; }
  return best.two;
}

let made = 0;
/** The user's pictures, loaded and put into the drawing's defs, so that no frame is drawn before they are there. */
const load = (images, defs, most) => Promise.all((Array.isArray(images) ? images : []).slice(0, most).map(async src => {
  if (typeof src !== 'string' || !/^(\/(projects|library)\/|https:\/\/)/.test(src)) return null;
  const image = new Image(); image.src = src; try { await image.decode(); } catch { return null; }
  const own = {id: `film-${++made}`, w: image.naturalWidth, h: image.naturalHeight}, node = document.createElementNS(NS, 'image');
  for (const [key, value] of Object.entries({id: own.id, href: src, width: own.w, height: own.h})) node.setAttribute(key, value);
  defs.append(node); return own;
}));

export function film(defaults, drawings, {over = false, around = false, lift: raise = 0, stands = STANDS} = {}) {
  return async (el, props, {look, palette, variant, samples = []} = {}) => {
    const {draw, beats = [], lift = raise} = drawings[variant] ?? drawings.talk, C = inksOf(palette ?? {main: '#824CFF', dark: '#14161C', light: '#F6F7F9', second: '#E6F75A'}), fonts = {head: look?.head ?? 'Outfit', body: look?.body ?? 'Manrope'};
    const svg = document.createElementNS(NS, 'svg'), defs = document.createElementNS(NS, 'defs'), sheet = document.createElementNS(NS, 'g'), p = wordsOf(defaults, props), life = Number(props?.life) || 0;
    svg.setAttribute('viewBox', '0 0 360 640'); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); Object.assign(svg.style, {display: 'block', width: '100%', height: '100%', overflow: 'hidden'}); svg.append(defs, sheet); el.append(svg);
    // on the library's pages, which give no "life", published posts stand in for the pictures; a video without any keeps the drawn samples
    const pictures = (await load(!life && !props?.images?.length ? samples : props?.images, defs, 8)).filter(Boolean);
    const clockOf = Array.isArray(props?.times) && props.times.some(Number.isFinite) ? waited(beats, props.times, Math.max(stands, life)) : t => t;
    return {seek(t) {
      const gone = over && life ? part(t, life - .22, .2) : 0, k = moves(tools(C, fonts), fonts, pictures), drawn = draw(k, p, clockOf(t));
      const placed = (s, up) => s && (gone || up) ? k.g(`translate(0 ${30 * gone - up})`, s, 1 - gone) : s, [behind, front] = around ? drawn : ['', drawn];
      sheet.innerHTML = (props?.part === 'front' ? '' : placed(behind, 0)) + (props?.part === 'back' ? '' : placed(front, lift));
    }};
  };
}
