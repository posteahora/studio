// The drawing kit of the PosteAhora screens (moments/pieces). The older pieces of the theme draw with kit.js instead.
//
// A video in this theme wears one of four looks ("variant" in the storyboard, theme.json "variants"), and every screen is
// drawn four times, once for each:
//   talk    everything is said in speech bubbles, the shape of the brand's sign (the default)
//   bolt    fields and plates are cut by the bolt of the brand's sign
//   ui      a cursor, selection frames, tracks and buttons as large as the frame
//   cutout  people and words cut out of paper, tape, a marker
//
// A screen is `export const mount = screen(defaults, {talk, bolt, ui, cutout})`. Each drawing is {draw(k, p), moves, beats}:
//   draw    returns SVG for a 360 x 640 frame, made with the tools in `k`. All words come from `p` and go through k.T or
//           k.M, which escape them and make them smaller where they would not fit.
//   moves   what happens to which part, one line each: "children kind start duration options" (see `choreograph`).
//           Children are counted from 0, "2.1" is child 1 of child 2; clipPaths are not counted.
//   beats   the drawing's own seconds at which each of props.times lands, so that a part can wait for its word.
//
// Colour never comes as a hex. Grounds are `field` (the main colour), `paper` (light) and `night` (dark): each has g (the
// ground), i (words on it), a (the words that stand out) and o (a block on it). Objects are V main, L second, D dark,
// W light, WH a white card; on(c) is the text colour on any of them and hi(c) the one that stands out there.
import {blend, contrast} from '/library/_shared/palette.js';
import {clamp, headOf, plain, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';

const BOLT = 'M360.335 519.477L568.407 295.728L510.926 450.119H633.964L426.842 673.868L483.373 519.477H360.335Z', BUBBLE = 'M602.611 211.169C704.933 211.169 787.881 294.117 787.881 396.439V561.757C787.881 664.079 704.933 747.027 602.611 747.027H442.725C438.669 747.027 434.687 748.109 431.188 750.16L330.739 809.078C311.103 820.415 286.559 806.245 286.559 783.571V720.848C286.559 713.71 283.157 707.051 277.74 702.402C238.15 668.424 213.069 618.02 213.069 561.757V396.439C213.069 294.117 296.017 211.169 398.339 211.169H602.611Z';
export {BOLT, BUBBLE};
export const LOOKS = ['talk', 'bolt', 'ui', 'cutout'];
/** The seconds a screen takes to build; it stands still after them. */
export const BUILT = 3.2;
const escape = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

// ---------------------------------------------------------------- colour
/** The colours of the drawings, from the four of the video. `ground` (a colour set may have it) puts every screen on one ground. */
export function inksOf({main, dark: D, light: W, second, ground = 'own'}) {
  const WH = '#FFFFFF'; let V = main, L = second; const bright = contrast(V, WH) < 2.6;
  if (bright) [V, L] = [contrast(second, WH) >= 3 ? second : blend(D, W, .17), main];      // a pale main colour cannot carry white words: it becomes the one that stands out
  if (contrast(V, D) < 1.35) V = blend(D, W, .17);
  const on = c => contrast(c, WH) >= 3 || contrast(c, WH) >= contrast(c, D) ? WH : D;
  const hi = c => [L, V].find(x => contrast(x, c) >= 3 && contrast(x, on(c)) >= 1.15) ?? on(c);
  const stand = (g, ...from) => ({g, i: on(g), a: hi(g), o: from.find(c => contrast(c, g) >= 1.35) ?? from[0]});
  const lead = bright ? [L, V] : [V, L];      // on a dark ground the set's main colour paints the objects, a bright one too
  const at = own => ({own, dark: D, main: V, light: W}[ground] ?? own);
  return {V, L, D, W, WH, on, hi, field: stand(at(V), D, ...lead), paper: stand(at(W), V, D), night: stand(at(D), ...lead, D),
    V2: blend(V, '#000000', .28), V3: blend(V, WH, .42), V4: blend(V, WH, .27), pale: blend(V, WH, .87), shadow: blend(D, '#000000', .5),
    grey: q => blend(D, W, q)};
}

// ---------------------------------------------------------------- tools
export function tools(C, fonts) {
  const {V, L, D, W, WH, V2, shadow} = C; let ids = 0, seed = 7; const own = `pa${++mounts}-`;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, f1 = n => +n.toFixed(2);
  const g = (transform, s, opacity) => `<g transform="${transform}"${opacity ? ` opacity="${opacity}"` : ''}>${s}</g>`, rot = (r, x, y, s) => g(`rotate(${r} ${x} ${y})`, s);
  const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`, points = p => p.map(q => q.join(',')).join(' '), G = (p, fill, more = '') => `<polygon points="${points(p)}" fill="${fill}" ${more}/>`;
  const R = (x, y, w, h, r, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`, O = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
  let under = null;      // the ground of this drawing
  const ground = c => { under = c; return R(0, 0, 360, 640, 0, c); };
  /** The colour of a bubble or a plate: on a ground of that very colour it takes a neighbouring shade, or nobody would see it. */
  const seen = c => c !== under ? c : c === V ? V2 : c === D ? C.grey(.17) : c;
  const pen = (d, c = L, w = 9) => P(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
  /** A line of words in the heading face, baseline at y. `fit`: the widest it may be; without it, up to the edge of the frame. */
  const T = (x, y, s, size, fill, {w = 800, a = 'start', fit, ls = -.025, font = fonts.head, more = ''} = {}) => `<text x="${x}" y="${y}" font-family="${escape(font)}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${a}" letter-spacing="${ls}em" data-fit="${Math.max(20, fit ?? (a === 'start' ? 344 - x : a === 'end' ? x - 16 : 2 * Math.min(x - 14, 346 - x)))}" ${more}>${escape(s)}</text>`;
  /** The same in the face for small words. */
  const M = (x, y, s, size, fill, o = {}) => T(x, y, s, size, fill, {w: 700, font: fonts.body, ls: 0, ...o});
  const clip = (shape, inner) => { const id = own + ++ids; return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  // the person's video: "live" the whole frame, "tile" a crop round the head, "cut" the person alone, "fit" the same with the head where the drawing expects it, "line" that with a paper edge
  const shot = (kind, x, y, w, h, px) => `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><canvas xmlns="http://www.w3.org/1999/xhtml" data-shot="${kind}" width="${Math.round(w * px)}" height="${Math.round(h * px)}" style="display:block;width:${w}px;height:${h}px"></canvas></foreignObject>`;
  const tile = (x, y, w, h) => shot('tile', x, y, w, h, 3), photo = () => shot('live', 0, 0, 360, 640, 3), man = () => shot('cut', 0, 0, 360, 640, 3), guy = (x, y, k) => g(`translate(${x} ${y}) scale(${k})`, shot('fit', 0, 0, 360, 640, Math.max(1, k * 3))), paperMan = (x, y, k) => g(`translate(${x} ${y}) scale(${k})`, shot('line', 0, 0, 360, 640, 2));
  // signs
  const bolt = (x, y, h, fill, r = -10) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${h / 378}) translate(-497 -485)">${P(BOLT, fill)}</g>`;
  const logo = (x, y, h, fill, inner, r = -10) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${h / 600}) translate(-500 -510)">${P(BUBBLE, fill)}${P(BOLT, inner)}</g>`;
  const check = (x, y, s, c, w = .2) => P(`M${x - s * .5} ${y}l${s * .36} ${s * .36}l${s * .66} ${-s * .74}`, 'none', `stroke="${c}" stroke-width="${s * w}" stroke-linecap="round" stroke-linejoin="round"`);
  const send = (x, y, r, back, c) => O(x, y, r, back) + P(`M${x} ${y + r * .47}V${y - r * .4}M${x - r * .4} ${y - r * .02}L${x} ${y - r * .42}L${x + r * .4} ${y - r * .02}`, 'none', `stroke="${c}" stroke-width="${r * .21}" stroke-linecap="round" stroke-linejoin="round"`);
  const play = (x, y, r, back, c) => O(x, y, r, back) + G([[x - r * .3, y - r * .45], [x + r * .5, y], [x - r * .3, y + r * .45]], c);
  const cursor = (x, y, s) => P('M0 0L0 29L7.6 22L12.6 33.5L18.6 30.9L13.6 19.8L23.6 19.2Z', WH, `transform="translate(${x} ${y}) scale(${s})" stroke="${D}" stroke-width="2.6" stroke-linejoin="round"`);
  /** The mark where the next letter goes: it stands after the line of words drawn just before it. */
  const caret = (y, h, fill) => R(0, y, 5, h, 2.5, fill, 'data-caret=""');
  const dots = (x, y, colours) => colours.map((c, i) => O(x + i * 17, y, 5.5, c)).join('');
  /** Four networks as plain signs (a camera, a note, a player, an f), about 40 wide. */
  const net = (i, x, y, s, c, knock) => g(`translate(${x} ${y}) scale(${s})`, [
    R(-17, -17, 34, 34, 11, 'none', `stroke="${c}" stroke-width="5"`) + O(0, 0, 7.5, 'none', `stroke="${c}" stroke-width="5"`) + O(9.5, -9.5, 2.4, c),
    P('M3 -19V8a9 9 0 1 1-9-9M3 -19c1 8 6 12 13 12', 'none', `stroke="${c}" stroke-width="6.5"`),
    R(-21, -15, 42, 30, 9, c) + P('M-5 -7L8 0L-5 7Z', knock),
    P('M3.5 20V3H10l1.5-8H3.5v-4c0-3 1.4-4.5 4.5-4.5h4v-7c-1-.2-3-.5-5-.5C.5 -21-4 -17-4 -10v5h-7v8h7v17Z', c)][i % 4]);
  // bolt
  const shard = (x, y, w, h, fill, side = 'r') => G(side === 'r' ? [[x + 8, y], [x + w, y], [x + w - 13, y + h * .46], [x + w + 7, y + h * .42], [x + w - 14, y + h], [x - 6, y + h]] : [[x, y], [x + w, y - 3], [x + w - 9, y + h], [x - 14, y + h], [x + 7, y + h * .42], [x - 13, y + h * .46]], seen(fill));
  /** The edge of a field cut twice by the bolt, from the left edge of the frame to the right one. */
  const edge = y => [[0, y], [138, y - 44], [120, y - 6], [256, y - 56], [238, y - 20], [360, y - 68]];
  // talk
  const bubblePath = (x, y, w, h, {t = 'bl', r = Math.min(34, h * .42)} = {}) => {
    const s = Math.min(26, h * .34), b = y + h, e = x + w;
    return `M${x + r} ${y}H${e - r}Q${e} ${y} ${e} ${y + r}V${b - r}` + (t === 'br' ? `Q${e} ${b - r * .75} ${e - r * .2} ${b - r * .4}L${e - r * .12} ${b + s * .7}Q${e - r * .1} ${b + s * 1.1} ${e - r * .35 - 2} ${b + s * .95}L${e - r - s * 1.5} ${b}` : `Q${e} ${b} ${e - r} ${b}`)
      + (t === 'bl' ? `L${x + r + s * 1.5} ${b}L${x + r * .35 + 2} ${b + s * .95}Q${x + r * .1} ${b + s * 1.1} ${x + r * .12} ${b + s * .7}L${x + r * .2} ${b - r * .4}Q${x} ${b - r * .75} ${x} ${b - r}` : `H${x + r}Q${x} ${b} ${x} ${b - r}`) + `V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  };
  const bub = (x, y, w, h, fill, o) => P(bubblePath(x, y, w, h, o), seen(fill)), within = (x, y, w, h, o, inner) => clip(P(bubblePath(x, y, w, h, o), D), inner);
  /** The person inside a bubble. */
  const face = (x, y, w, h, o) => bub(x, y, w, h, V, o) + within(x, y, w, h, o, tile(x - 4, y, w + 8, h + 30));
  // ui
  const select = (x, y, w, h, c) => R(x, y, w, h, 0, 'none', `stroke="${c}" stroke-width="3"`) + [[0, 0], [.5, 0], [1, 0], [0, 1], [.5, 1], [1, 1], [0, .5], [1, .5]].map(([a, b]) => R(x + w * a - 6, y + h * b - 6, 12, 12, 0, WH, `stroke="${c}" stroke-width="3"`)).join('');
  const solid = (p, dx, dy, fill, side) => Array.from({length: 10}, (_, i) => G(p.map(([a, b]) => [a + dx * (i + 1) / 10, b + dy * (i + 1) / 10]), side)).join('') + G(p, fill);
  /** A phone `k` times 200 x 410; `screen` is drawn in those units. */
  const phone = (x, y, k, screen, {body = D, back = W, r = 0} = {}) => g(`translate(${x} ${y}) rotate(${r}) scale(${k})`, R(-9, -9, 218, 428, 38, body) + clip(R(0, 0, 200, 410, 30, back), R(0, 0, 200, 410, 0, back) + screen) + R(68, 9, 64, 17, 9, body));
  const input = (x, y, w, s) => R(x, y, w, 38, 19, WH, `stroke="${C.grey(.86)}" stroke-width="1.5"`) + M(x + 16, y + 24, s, 13, C.grey(.4), {w: 600, fit: w - 60}) + send(x + w - 19, y + 19, 14, V, C.on(V));
  // cutout
  const torn = (x, y, w, h, fill, {j = 5, edge: rim = true} = {}) => {
    const pt = [], side = (ax, ay, bx, by) => { const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 13)); for (let i = 0; i < n; i++) pt.push([f1(ax + (bx - ax) * i / n + (rnd() - .5) * j), f1(ay + (by - ay) * i / n + (rnd() - .5) * j)]); };
    side(x, y, x + w, y); side(x + w, y, x + w, y + h); side(x + w, y + h, x, y + h); side(x, y + h, x, y);
    return G(pt, shadow, 'opacity=".22" transform="translate(4 7)"') + (rim ? G(pt, WH, `stroke="${WH}" stroke-width="7" stroke-linejoin="round"`) : '') + G(pt, seen(fill));
  };
  const tape = (x, y, r) => R(x - 34, y - 11, 68, 22, 0, L, `opacity=".88" transform="rotate(${r} ${x} ${y})"`), sheet = (x, y, w, h, s) => R(x + 5, y + 8, w, h, 2, shadow, 'opacity=".2"') + R(x, y, w, h, 2, WH) + s;
  return {...C, V2, seen, bubblePath, sow: n => { seed = n; }, g, rot, P, G, R, O, T, M, points, ground, pen, clip, photo, man, guy, paperMan, tile, bolt, logo, check, send, play, cursor, caret, dots, net, shard, edge, bub, within, face, select, solid, phone, input, torn, tape, sheet};
}
let mounts = 0;

// ---------------------------------------------------------------- motion
export const NS = 'http://www.w3.org/2000/svg';
const part = (t, at, len) => clamp((t - at) / len), soft = x => 1 - (1 - x) ** 3, glide = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, land = x => 1 + 2.1 * (x - 1) ** 3 + 1.1 * (x - 1) ** 2, mix = (a, b, q) => a + (b - a) * q;
export {part, soft, glide, land, mix};
const kids = e => e.__kids ??= [...e.children].filter(x => x.tagName !== 'clipPath');
/** Moves a part away from where it was drawn. */
export const shift = (e, x, y) => { e.dataset.home ??= e.getAttribute('transform') ?? ''; e.setAttribute('transform', `translate(${x} ${y}) ${e.dataset.home}`); };
/** Three dots of somebody typing. */
export const typing = (...n) => (t, N) => n.forEach((i, k) => shift(N(i), 0, -Math.max(0, Math.sin(t * 9 - k * .9)) * 6));

/**
 * Turns the lines of `moves` into draw(t). Kinds: up and fade; pop (o = the point it grows from: "x,y", bl or br) and drop (laid
 * down from above); L, R, T, B (slides in from that side; d = how far, y = how much lower it starts, solid = never faded);
 * wipe and wipeD (opens to the right, downwards); type (letters); draw (a line along its way); cur (a cursor comes and clicks);
 * pulse. A function (t, N) moves parts by itself; N("2.1") finds one.
 */
function choreograph(svg, moves) {
  const walk = e => { if (e.tagName !== 'foreignObject') for (const k of kids(e)) walk(k); }; walk(svg);
  const N = path => String(path).split('.').reduce((e, i) => kids(e)[+i], svg), run = [];
  for (const [index, line] of moves.entries()) {
    if (typeof line === 'function') { run.push(t => line(t, N)); continue; }
    const [sel, kind, a, d, ...rest] = line.split(' '), o = {};
    for (const x of [d, ...rest]) { if (x === 'solid') o.solid = true; else if (x?.includes('=')) { const [key, value] = x.split('='); o[key] = value; } }
    const at = +a, len = d && !Number.isNaN(+d) ? +d : {pop: .38, drop: .35}[kind] ?? .3, [, base, from, to] = sel.match(/^(.*?)(\d+)(?:-(\d+))?$/), els = [];
    for (let i = +from; i <= +(to ?? from); i++) els.push(N(base + i));
    if (els.some(e => !e)) throw Error(`This drawing has no part "${sel}".`);
    if (kind === 'type') { const [e] = els, text = e.textContent; run.push(t => { e.textContent = text.slice(0, Math.round(text.length * part(t, at, len))); }); continue; }
    if (kind === 'draw') {
      const e = els[0].tagName === 'g' ? els[0].firstElementChild : els[0], way = e.getAttribute('d'), pieces = way && /^[^a-z]*$/.test(way) ? way.split(/(?=M)/).filter(Boolean) : [null];
      const lines = pieces.map((v, i) => { if (!i) { if (v) e.setAttribute('d', v); return e; } const n = e.cloneNode(); n.setAttribute('d', v); e.after(n); return n; });
      const lengths = lines.map(x => x.getTotalLength()), sum = lengths.reduce((x, y) => x + y); let start = 0;
      const shares = lengths.map(l => { const s = start / sum; start += l; return [s, l / sum]; });
      lines.forEach(x => { x.setAttribute('pathLength', 1); x.setAttribute('stroke-dasharray', '1 1.2'); });
      run.push(t => { const q = glide(part(t, at, len)); lines.forEach((x, i) => { const v = part(q, ...shares[i]); x.setAttribute('stroke-dashoffset', 1 - v); x.style.visibility = v > 0 ? '' : 'hidden'; }); }); continue;
    }
    // the parts go into a group of their own; some may already sit in groups of earlier moves, so it takes the outermost ones
    const wrap = document.createElementNS(NS, 'g'), first = els[0].previousElementSibling?.tagName === 'clipPath' && els[0].hasAttribute('clip-path') ? els[0].previousElementSibling : els[0], last = els.at(-1);
    let parent = first.parentNode; while (!parent.contains(last)) parent = parent.parentNode;
    const top = e => { while (e.parentNode !== parent) e = e.parentNode; return e; }, stop = top(last); let x = top(first); parent.insertBefore(wrap, x);
    while (x) { const next = x.nextElementSibling; wrap.append(x); if (x === stop) break; x = next; }
    const b = wrap.getBBox(), pivot = o.o === 'bl' ? [b.x + 12, b.y + b.height] : o.o === 'br' ? [b.x + b.width - 12, b.y + b.height] : o.o ? o.o.split(',').map(Number) : [b.x + b.width / 2, b.y + b.height / 2];
    const place = s => wrap.setAttribute('transform', s), see = q => wrap.setAttribute('opacity', q), scaled = (q, r = 0) => `translate(${pivot[0]} ${pivot[1]}) rotate(${r}) scale(${Math.max(.001, q)}) translate(${-pivot[0]} ${-pivot[1]})`;
    if (kind.startsWith('wipe')) {
      const id = `pam${++mounts}`, clipper = document.createElementNS(NS, 'clipPath'), r = document.createElementNS(NS, 'rect'), down = kind === 'wipeD', w = b.width + 28, h = b.height + 28;
      clipper.id = id; clipper.append(r); wrap.before(clipper); wrap.setAttribute('clip-path', `url(#${id})`); r.setAttribute('x', b.x - 14); r.setAttribute('y', b.y - 14);
      run.push(t => { const q = glide(part(t, at, len)); r.setAttribute('width', down ? w : w * q); r.setAttribute('height', down ? h * q : h); }); continue;
    }
    const side = {L: [-1, 0], R: [1, 0], T: [0, -1], B: [0, 1]}[kind], tilt = index % 2 ? 7 : -7;
    run.push(t => {
      const u = part(t, at, len);
      if (kind === 'up') { const q = soft(u); place(`translate(0 ${(+o.d || 16) * (1 - q)})`); see(q); }
      else if (kind === 'fade') see(u);
      else if (kind === 'pop') { place(scaled(u ? land(u) : 0)); see(clamp(u * 4)); }
      else if (kind === 'drop') { const q = soft(u); place(`translate(0 ${-22 * (1 - q)}) ${scaled(mix(1.16, 1, q), tilt * (1 - q))}`); see(clamp(u * 3)); }
      else if (kind === 'pulse') place(scaled(1 + (+o.k || .07) * Math.sin(u * Math.PI)));
      else if (kind === 'cur') { const q = glide(u), click = Math.sin(part(t, at + len, .2) * Math.PI); place(`translate(${110 * (1 - q)} ${90 * (1 - q)}) translate(${b.x} ${b.y}) scale(${1 - .16 * click}) translate(${-b.x} ${-b.y})`); see(clamp(q * 5)); }
      else { const q = soft(u), far = +o.d || (side[0] ? 380 : 660); place(`translate(${side[0] * far * (1 - q)} ${side[1] * far * (1 - q) + (+o.y || 0) * (1 - q)})`); see(o.solid ? 1 : o.d ? clamp(u * 3) : u > 0 ? 1 : 0); }
    });
  }
  return t => run.forEach(f => f(t));
}

// ---------------------------------------------------------------- the person's video
/** Where the top of the head is in the drawings, as a share of the frame. */
export const HEAD_AT = .2135, FACE = {x: .32, y: .27, w: .36, h: .26};
const sizeOf = i => [i.videoWidth || i.naturalWidth || i.width, i.videoHeight || i.naturalHeight || i.height];
const flat = {};
function paint(canvas, now) {
  const c = canvas.getContext('2d'), {width: w, height: h} = canvas, kind = canvas.dataset.shot, whole = kind === 'live' || kind === 'tile', picture = whole ? now?.live : now?.cut;
  c.clearRect(0, 0, w, h); if (!picture) return;
  const face = now.face ?? FACE, [iw, ih] = sizeOf(picture), [left, top, right] = headOf(face), head = clamp(top, 0, .6), middle = (left + right) / 2;
  if (kind === 'tile') {      // as wide as the frame, from just above the head down, so the head and the shoulders are in it
    const high = 1080 * h / w / 1920, sw = Math.min(1, 1 / high), sh = Math.min(1, high), x = clamp(middle - sw / 2, 0, 1 - sw), y = clamp(head - sh * .09, 0, 1 - sh);
    c.drawImage(picture, x * iw, y * ih, sw * iw, sh * ih, 0, 0, w, h); return;
  }
  if (kind === 'live' || kind === 'cut') { c.drawImage(picture, 0, 0, w, h); return; }
  // the head at the height the drawing has it, the body down to the lower edge
  const q = (1 - HEAD_AT) / (1 - head), x = (.5 - clamp(middle, .3, .7) * q) * w, y = (1 - q) * h;
  if (kind === 'line') {
    const sheet = flat.sheet ??= document.createElement('canvas'), s = Object.assign(sheet, {width: w, height: h}).getContext('2d'), wide = w * .014;
    s.drawImage(picture, x, y, w * q, h * q); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#FFFFFF'; s.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) c.drawImage(sheet, Math.cos(i * Math.PI / 8) * wide, Math.sin(i * Math.PI / 8) * wide);
  }
  c.drawImage(picture, x, y, w * q, h * q);
}

// ---------------------------------------------------------------- the screen
/** Words of a storyboard for the drawings: every string plain and short, every list as long as the piece's own. */
export function wordsOf(defaults, props) {
  const out = {};
  for (const [key, sample] of Object.entries(defaults)) {
    const given = props?.[key];
    if (Array.isArray(sample)) out[key] = Array.isArray(given) && given.length ? sample.map((_, i) => plain(given[i], 40)) : sample;
    else if (typeof sample === 'number') out[key] = (typeof given === 'number' || typeof given === 'string') && given !== '' && Number.isFinite(Number(given)) ? Number(given) : sample;
    else out[key] = given === undefined || given === null ? sample : plain(given, 60);
  }
  return out;
}

export function screen(defaults, drawings) {
  return async (el, props, {look, palette, variant} = {}) => {
    const {draw, moves, beats = []} = drawings[variant] ?? drawings.talk, C = inksOf(palette ?? {main: '#824CFF', dark: '#14161C', light: '#F6F7F9', second: '#E6F75A'});
    const k = tools(C, {head: look?.head ?? 'Outfit', body: look?.body ?? 'Manrope'}), svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 360 640'); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); Object.assign(svg.style, {display: 'block', width: '100%', height: '100%', overflow: 'hidden', background: C.D}); el.append(svg);
    svg.innerHTML = draw(k, wordsOf(defaults, props));
    for (const e of svg.querySelectorAll('[data-fit]')) { const wide = e.getComputedTextLength(), most = +e.dataset.fit; if (wide > most) e.setAttribute('font-size', +e.getAttribute('font-size') * most / wide); }
    for (const e of svg.querySelectorAll('[data-caret]')) { const b = e.previousElementSibling.getBBox(); e.setAttribute('x', b.x + b.width + 7); }
    const canvases = [...svg.querySelectorAll('canvas[data-shot]')], move = choreograph(svg, moves), given = typeof props?.shot?.frame === 'function' ? props.shot : null, own = canvases.length > 0 && !given, shot = canvases.length ? given ?? await sampleShot() : null;
    const clockOf = Array.isArray(props?.times) && props.times.some(Number.isFinite) ? waited(beats, props.times, Math.max(BUILT, Number(props.life) || 0)) : t => t;
    el.__dispose = () => { if (own) shot.close(); };
    return {seek(t) {
      move(clockOf(t));
      if (!shot) return null;
      const now = shot.frame(t), show = picture => { for (const c of canvases) paint(c, picture); };
      return now?.then ? now.then(show) : show(now);
    }};
  };
}
/** The drawing's own second at `t`: it runs at its own speed and waits before each beat until its word is said (`times`); a word said early hurries it. */
export function waited(beats, times, life) {
  const stops = [[0, 0]];
  beats.forEach((beat, i) => { if (Number.isFinite(times[i])) stops.push([clamp(times[i], stops.at(-1)[0], life), beat]); });
  return t => {
    const i = Math.max(0, stops.findLastIndex(([when]) => t >= when)), [when, from] = stops[i], next = stops[i + 1];
    if (!next) return from + t - when;
    const room = next[0] - when, gap = next[1] - from;
    return room < gap ? from + (t - when) / room * gap : Math.min(next[1], from + t - when);
  };
}
