// Pocket: the screens of a phone, in three looks. The drawings are shared by the calm themes (library/_shared/calm); here are the colours,
// the faces and the furniture of each look:
//
//   glass      a live picture and panes of frosted glass on it, round signs in bright squares, white letters
//   lock       the picture out of focus, a huge clock-like figure behind the head, messages and widgets of dark glass
//   settings   white lists on light grey, switches, the bubbles of a conversation, a sheet from below
import {hands, facesFrom, blend, contrast, glide, mix, part, range, soft, lit as lighter, FOOT, PI} from '/library/_shared/calm/hand.js';
import {light} from '/library/_shared/calm/light.js';

export * from '/library/_shared/calm/hand.js';
export const DEFAULT = {main: '#0A7BF2', dark: '#0B0B0F', light: '#F2F2F7', second: '#34C15B'};
const WEIGHTS = {'Plus Jakarta Sans': 600, 'Public Sans': 500, 'Nunito': 700, 'Rubik': 400, 'Golos Text': [600, 500], 'Hanken Grotesk': 600, 'Lexend': 400};
const FACES = {glass: [['Inter', 600, -.025], ['Inter', 500, -.01]], lock: [['Figtree', 600, -.025], ['Figtree', 500, 0]], settings: [['Inter', 700, -.03], ['Inter', 500, -.012]]};
const WHITE = '#FFFFFF';

/** What the three looks share: the bright square of an app with a sign or a figure on it, and a switch. */
function phone(k) {
  const {P, R, O, T} = k, hue = i => [k.main, k.second, '#FF9F0A', '#F0568A', '#1FA7B4', '#7A6BE8'][i % 6];
  return {
    hue,
    app: (x, y, s, i, sign) => { const c = hue(i); return k.within(`M${x + s * .27} ${y}H${x + s * .73}Q${x + s} ${y} ${x + s} ${y + s * .27}V${y + s * .73}Q${x + s} ${y + s} ${x + s * .73} ${y + s}H${x + s * .27}Q${x} ${y + s} ${x} ${y + s * .73}V${y + s * .27}Q${x} ${y} ${x + s * .27} ${y}Z`, k.fade(x, y, s, s, [[0, lighter(c, .28)], [1, c]])) + (sign === undefined ? '' : typeof sign === 'number' ? T(x + s / 2, y + s * .67, sign, s * .5, WHITE, {a: 'middle', fit: s * .8, weight: 600}) : k.sign(sign, x + s / 2, y + s / 2, s * .54, WHITE, 2.5)); },
    toggle: (x, y, q) => R(x, y, 50, 30, blend('#D5D5DC', k.second, q), 15) + k.raised(O(x + 15 + 20 * q, y + 15, 13, WHITE), {y: 2, b: 3, o: .25}),
    dial: (x, y, r, q, w, back, front) => O(x, y, r, null, {stroke: back, sw: w}) + (q > 0 ? P(k.arc(x, y, r, 0, Math.min(.9999, q)), null, {stroke: front, sw: w}) : ''),
  };
}

/** The wallpaper of the looks with glass: soft fields of light in the colours of the set, slowly on the move. */
const wallpaper = (k, t) => k.R(0, 0, 360, 640, k.G) + [[70, 120, 300, k.main, .75], [330, 300, 280, k.second, .5], [60, 520, 320, blend(k.main, k.G, .35), .9], [300, 640, 260, k.main, .6]].map(([x, y, r, c, o], i) => k.halo(x + 14 * Math.sin(t * .5 + i * 2), y + 12 * Math.cos(t * .4 + i), r, c, o)).join('');

function glass(k, dark = false) {
  const {R, T, M, O, P, K, S, Q, G} = k;
  let seen = '';                                                     // what lies behind the panes of this frame
  const behind = marks => { seen = marks; return marks; };
  const pane = (x, y, w, h, r = 26, o) => k.frost(x, y, w, h, r, seen, dark ? {tint: '#10151D', o: o ?? .42, much: 1.2} : {tint: blend(G, '#8C96A8', .3), o: o ?? .46});
  const back = (i, t) => { const p = k.photo(i, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4))); return behind(dark ? k.blur(p, 3) + R(0, 0, 360, 640, G, 0, .36) : p); };
  const sheet = t => behind(wallpaper(k, t) + (dark ? R(0, 0, 360, 640, G, 0, .34) : ''));
  /** The dock at the foot of a screen, or the two round buttons of a locked one. */
  const dock = (t, y = 552) => k.in(t, .25, dark ? pane(28, y, 54, 54, 27) + k.sign('bolt', 55, y + 27, 24, WHITE) + pane(278, y, 54, 54, 27) + k.sign('heart', 305, y + 27, 24, WHITE) + R(130, y + 58, 100, 4.6, WHITE, 3, .8)
    : pane(24, y - 4, 312, 72, 28) + ['chat', 'play', 'heart', 'bag'].map((s, i) => k.app(41 + i * 75, y + 6, 52, i, s)).join(''));
  return {
    size: dark ? 36 : 34, lead: 1.1, rad: 16, pad: 18, stroke: 2.3, behind, pane, back, sheet, dock, full: back,
    ground: t => sheet(t) + dock(t),
    title: (t, s, {size = k.size, y = 104, room} = {}) => dark ? k.in(t, .04, k.head(162, y + size * .84, s, size, K, {room: room ?? 268, a: 'middle'})) : k.in(t, .04, k.head(32, y + size * .84, s, size, K, {room: room ?? 264})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const h0 = title ? k.tall(title, size, dark ? 268 : 264) : 0, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 516 : Math.min(500, py - 4), top = dark && title ? 104 + h0 + 10 : 90, y0 = dark ? top + 14 : title ? 104 + h0 + 14 : 108;
      return {m: (i === null ? k.ground(t) : back(i, t) + (dark ? k.clip(16, py + 10, 296, 700, k.photo(i, 16, py + 10, 296, 640 - py - 10, 1.08 - .08 * soft(part(t, 0, 3.4))), 24) : '')) + pane(16, top, 296, foot - top) + (title ? k.title(t, title, {size}) : ''), x: 32, y: y0, w: 264, h: foot - 14 - y0, ax: 32, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), h0 = title ? k.tall(title, size, dark ? 268 : 264) : 0, q = glide(part(t, 0, .6)), top = dark && title ? 104 + h0 + 8 : 90, y0 = dark ? top + 12 : title ? 104 + h0 + 12 : 106;
      return {m: behind(dark ? k.blur(k.live(), 3) + R(0, 0, 360, 640, G, 0, .36) : k.blur(k.live(), 2.4)) + (q < 1 ? k.window(16, y, 296, 640 - y, q) : k.clip(16, y, 296, 700, k.window(16, y, 296, 640 - y, 1), 26)) + k.g({o: q}, pane(16, top, 296, y - 12 - top)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 32, y: y0, w: 264, h: y - 24 - y0, ax: 32, a: 'start', win: [16, y, 296, 640 - y]};
    },
    rule: (x, y, w, q = 1, colour) => R(x, y - .6, w * q, 1.2, colour ?? WHITE, 0, colour ? 1 : .26),
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const l = n === undefined ? x : x + 48, base = y + h / 2 + (sub ? -2 : 8), room = w - (l - x) - (value ? 84 : 0), s = Math.min(36, h - 16);
      return (n === undefined ? '' : k.app(x, y + h / 2 - s / 2, s, n - 1, n)) + T(l, base, head, 23, K, {fit: room}) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? M(x + w, base, value, 20, on ? K : S, {a: 'end', fit: 80}) : '') + k.rule(l, y + h, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : WHITE, 14, on ? 1 : .15),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size, room - size * 1.5, k.small), w = k.wide(s, z, k.small) + size * 1.5, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.24, w, size * 1.8, f, size, f === k.CARD ? .9 : 1) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w, weight: 600}); },
    hi: (x, y, w, size, q = 1) => R(x, y + size * .2, w * q, 4, Q, 2),
    ring: (x, y, r, q, {w = 20} = {}) => k.dial(x, y, r, q, w * .75, '#FFFFFF44', WHITE),
    bar: (x, y, w, h, q, {on = false} = {}) => R(x, y, w, h, WHITE, h / 2, .2) + R(x, y, w * q, h, on ? Q : WHITE, h / 2, on ? 1 : .72),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : WHITE, Math.min(8, w / 3), on ? 1 : .5),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 14),
    // over the speaker's video there is nothing to look through: the pane is smoked glass with its bright edge
    cardOf: (x, y, w, h) => k.raised(R(x, y, w, h, k.CARD, 24, dark ? .8 : .74), {y: 8, b: 16, o: .22}) + k.fade(x + 8, y + 1, w - 16, h * .5, [[0, WHITE, .12], [1, WHITE, 0]]) + P(`M${x + 24} ${y + .7}H${x + w - 24}A23.3 23.3 0 0 1 ${x + w - .7} ${y + 24}V${y + h - 24}A23.3 23.3 0 0 1 ${x + w - 24} ${y + h - .7}H${x + 24}A23.3 23.3 0 0 1 ${x + .7} ${y + h - 24}V${y + 24}A23.3 23.3 0 0 1 ${x + 24} ${y + .7}Z`, null, {stroke: '#FFFFFF66', sw: 1.2}),
    arrive: (q, x, y, w, h, marks) => k.g({at: [x + w / 2, y + h], y: 20 * (1 - q), s: .92 + .08 * q, o: Math.min(1, q * 1.6)}, marks),
  };
}

function settings(k) {
  const {R, T, M, O, P, G, K, S, Q, L, W} = k;
  const group = (x, y, w, h, r = 20) => R(x, y, w, h, W, r);
  /** A bubble of a conversation: mine in the colour at the right, theirs grey at the left. */
  const bubble = (x, y, w, h, mine = true, colour = mine ? Q : blend(G, K, .07)) => R(x, y, w, h, colour, 20) + P(mine ? `M${x + w - 20} ${y + h}C${x + w - 6} ${y + h} ${x + w + 2} ${y + h + 2} ${x + w + 7} ${y + h + 3}C${x + w} ${y + h - 4} ${x + w} ${y + h - 10} ${x + w} ${y + h - 20}Z` : `M${x + 20} ${y + h}C${x + 6} ${y + h} ${x - 2} ${y + h + 2} ${x - 7} ${y + h + 3}C${x} ${y + h - 4} ${x} ${y + h - 10} ${x} ${y + h - 20}Z`, colour);
  const tabs = t => k.in(t, .1, R(0, 546, 360, 94, W) + R(0, 546, 360, 1, L) + ['home', 'play', 'heart', 'chat'].map((s, i) => k.sign(s, 54 + i * 84, 578, 27, i ? S : Q, 2.3)).join('') + R(130, 616, 100, 4.6, K, 3));
  return {
    size: 37, lead: 1.08, rad: 14, pad: 18, group, bubble, tabs,
    ground: t => R(0, 0, 360, 640, G) + tabs(t),
    title: (t, s, {size = k.size, y = 96, room = 268} = {}) => k.in(t, .04, k.head(28, y + size * .84, s, size, K, {room})),
    page(t, {title = '', photo: i = null, share = .4, size = k.size} = {}) {
      const top = title ? 96 + k.tall(title, size, 268) + 10 : 92, py = i === null ? 0 : Math.round(640 * (1 - share)), foot = i === null ? 528 : Math.min(500, py - 12);
      return {m: (i === null ? k.ground(t) : R(0, 0, 360, 640, G) + k.clip(16, py, 296, 700, k.shown(t, .1, i, 16, py, 296, 660 - py), 20)) + group(16, top, 296, foot - top) + (title ? k.title(t, title, {size}) : ''), x: 32, y: top + 12, w: 264, h: foot - 26 - top, ax: 32, a: 'start'};
    },
    stage(t, {title = '', share = .52, size = k.size} = {}) {
      const y = Math.round(640 * (1 - share)), top = title ? 96 + k.tall(title, size, 268) + 8 : 90, q = glide(part(t, 0, .6));
      return {m: R(0, 0, 360, 640, G) + (q < 1 ? k.window(16, y, 296, 640 - y, q) : k.clip(16, y, 296, 700, k.window(16, y, 296, 640 - y, 1), 20)) + k.g({o: q}, group(16, top, 296, y - 12 - top)) + (title ? k.title(Math.max(0, t - .3), title, {size}) : ''), x: 32, y: top + 12, w: 264, h: y - 34 - top, ax: 32, a: 'start', win: [16, y, 296, 640 - y]};
    },
    row(x, y, w, h, {n, head, sub, value, on, q = 1}) {
      const s = Math.min(38, h - 14), l = n === undefined ? x : x + 50, base = y + h / 2 + (sub ? -2 : 8), room = w - (l - x) - (value ? 88 : 0);
      return (n === undefined ? '' : k.app(x, y + h / 2 - s / 2, s, n - 1, n)) + T(l, base, head, 22.5, K, {fit: room, weight: 600}) + (sub ? M(l, base + 23, sub, 18, S, {fit: room}) : '') + (value ? M(x + w, base, value, 20, on ? Q : S, {a: 'end', fit: 84}) : '') + k.rule(l, y + h, w - (l - x), q);
    },
    panel: (x, y, w, h, {on = false} = {}) => R(x, y, w, h, on ? Q : G, 14),
    tag(x, y, s, size = 18, {f = Q, c, a = 'start', room = 268} = {}) { const z = k.sized(s, size, room - size * 1.5, k.small), w = k.wide(s, z, k.small) + size * 1.5, l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return R(l, y - size * 1.24, w, size * 1.8, f, size) + M(l + w / 2, y, s, z, c ?? k.on(f), {a: 'middle', fit: w, weight: 600}); },
    ring: (x, y, r, q, {w = 20} = {}) => k.dial(x, y, r, q, w * .8, L, Q),
    bar: (x, y, w, h, q, {i = 0, on = false} = {}) => R(x, y, w, h, G, h / 2) + R(x, y, w * q, h, on ? Q : k.hue(i + 1), h / 2),
    col: (x, foot, w, h, q, {on = false} = {}) => R(x, foot - h * q, w, h * q, on ? Q : k.B, Math.min(7, w / 3)),
    pic: (i, x, y, w, h) => k.clip(x, y, w, h, k.photo(i, x, y, w, h), 14),
    cardOf: (x, y, w, h) => k.raised(bubble(x, y, w, h), {y: 5, b: 12, o: .2}),
    arrive: (q, x, y, w, h, marks) => k.g({at: [x + w, y + h], s: .7 + .3 * q, o: Math.min(1, q * 2)}, marks),
  };
}

const firm = (c, on) => contrast(c, on) >= 3 ? c : blend(c, '#000000', .3);
const roles = {ON: [WHITE], BIG: WHITE};
const night = ({main, dark, second}, deep) => { const G = blend(dark, main, deep), Q = contrast(main, G) >= 3 ? main : blend(main, WHITE, .3); return {...roles, main, second, G, K: WHITE, S: blend(WHITE, G, .2), Q, B: blend(G, WHITE, .4), W: WHITE, L: blend(G, WHITE, .28), CARD: blend(dark, '#3A4454', .5), CK: WHITE, CS: blend(WHITE, dark, .2), CQ: Q, CP: WHITE, CL: blend(G, WHITE, .36), N: dark, N2: blend(G, WHITE, .2), night: true, hues: [Q, second, blend(G, WHITE, .55), blend(main, WHITE, .5)]}; };
const wear = furniture => k => { Object.assign(k, light(k)); Object.assign(k, phone(k)); return furniture(k); };
export const {make, brush, piece, looks} = hands({fallback: DEFAULT, faces: facesFrom(FACES, ['Inter', 'Inter'], WEIGHTS), looks: {
  glass: {inks: set => night(set, .32), tools: wear(k => glass(k))},
  lock: {inks: set => night(set, .16), tools: wear(k => glass(k, true))},
  settings: {inks: ({main, dark: K, light: G, second}) => { const Q = firm(main, WHITE); return {...roles, main: Q, second, G, K, Q, S: blend(K, G, .46), B: blend(G, Q, .28), W: WHITE, L: blend(G, K, .1), CARD: Q, CK: WHITE, CS: blend(WHITE, Q, .16), CQ: WHITE, CP: WHITE, CL: blend(Q, WHITE, .35), hues: [Q, second, '#FF9F0A', blend(K, G, .5)]}; }, tools: wear(settings)},
}});
