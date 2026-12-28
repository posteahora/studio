// A detail of the shot in a small frame, and the same detail large beside it. Props: at ("x y" on a frame of 360 x 640: the middle of the
// detail), name (what it is, two or three words). times: when the detail is said.
import {number} from '/library/_shared/common/moments/pieces/_kit.js';
import {HAIR, WHITE, piece} from '../../draw.js';

export const meta = {duration: 4.2, live: true, opens: true, says: true};
export const defaults = {at: '69 515', name: 'painted by hand'};

export const mount = piece(defaults, {
  draw({live, shade, D, G, clip, shadow, card, T, K, wide, ease, mix, clamp}, {at, name}, t) {
    const [cx, cy] = String(at).split(/[ ,;]+/).map(number), s = 34, sx = clamp(cx - 17, 14, 312), sy = clamp(cy - 17, 90, 590), q = ease(t, .35, .7), x = mix(sx, sx > 170 ? 24 : 230, q), y = mix(sy, 386, q), w = mix(s, 106, q), k = w / s, tab = Math.min(200, wide(name, 24) + 26), left = sx > 170;
    const box = (a, b, c, o = 1) => D(`M${a} ${b}h${c}v${c}h${-c}Z`, 1, WHITE, HAIR, {o});
    return live() + box(sx, sy, s, ease(t, .05, .35)) + (q > 0 ? D(`M${left ? sx : sx + s} ${sy}L${left ? x + w : x} ${y}M${left ? sx : sx + s} ${sy + s}L${left ? x + w : x} ${y + w}`, 1, WHITE, 1, {o: .8 * q}) + shadow(x, y, w, w) + clip(x, y, w, w, G({x: x - sx * k, y: y - sy * k, s: k}, live())) + box(x, y, w) : '')
      + (q > .8 && name ? card(left ? 136 : 224 - tab, 452, tab, 40, ease(t, 1.1, .4), T(left ? 149 : 224 - tab + 13, 480, name, 24, K, {fit: tab - 20})) : '');
  },
  beats: [.35],
}, {shot: true});
