// Two to four steps, each a panel with a picture of the user's own. A full screen.
// Props: images (one for each step), items (one to three words each). times: when each step is said.
import {piece} from '../../kit.js';

export const meta = {duration: 4.2, live: true, says: true};
export const defaults = {images: [], items: ['Pick a topic', 'Film it', 'Post today']};
const AT = [.15, .9, 1.65, 2.4], ys = (n, from = 13, to = 627, gap = 12) => Array.from({length: n}, (_, i) => { const h = (to - from - gap * (n - 1)) / n; return [from + i * (h + gap), h]; });
/** The slanted gutters of a page of n panels. */
const page = (n, slope) => ys(n).map(([y, h], i) => { const up = i ? slope / 2 : 0, down = i < n - 1 ? slope / 2 : 0, s = i % 2 ? -1 : 1; return [[13, y + up * s * -1], [347, y + up * s], [347, y + h - down * s], [13, y + h + down * s]]; });

export const mount = piece(defaults, {
  cover: {beats: AT, draw(k, {items}, t) {
    const {scene, shown, block, badge, slam, thrown, g, W, C, P, caps, Y} = k, list = items.slice(0, 4), n = list.length, h = n > 3 ? 82 : 112, step = n > 3 ? 100 : 136, top = 100 + (3 - Math.min(3, n)) * 60;
    return scene(t, {cy: 290}) + list.map((s, i) => { const y = top + i * step, right = i % 2, x = right ? 30 : 112, size = Math.min(46, k.sized(caps(s), 46, 236, k.big)); return thrown(t, AT[i], shown(i, x, y, 218, h, {turn: right ? 3 : -4}), {dx: right ? -360 : 360}) + slam(t, AT[i] + .22, 180, y + h * .75, g({x: right ? 322 : 38, y: y + h * .82, turn: right ? 3 : -4}, block(0, 0, caps(s), size, W, {side: right ? P : C, a: right ? 'end' : 'start', n: 7, fit: 250}))) + slam(t, AT[i] + .1, right ? 322 : 40, y + 14, badge(right ? 316 : 46, y + 14, 25, i + 1)); }).join('');
  }},
  novel: {beats: AT, draw(k, {items}, t) {
    const {R, A, pane, art, opened, part, tag, tagWide, slam} = k, list = items.slice(0, 4), panes = page(list.length, 26);
    return R(0, 0, 360, 640, A) + list.map((s, i) => { const p = panes[i], y = Math.min(p[0][1], p[1][1]), h = Math.max(p[2][1], p[3][1]) - y, z = 21, text = `${i + 1}. ${s}`, w = Math.min(300, tagWide(text, z)), at = Math.max(p[0][1] + 24, 96); return opened(part(t, AT[i], .4), pane(p, art(i, 13, y, 334, h, 1.05 + .05 * part(t, AT[i], 3))), {y: y - 10, h: h + 20, from: i % 2 ? 'right' : 'left'}) + slam(t, AT[i] + .25, 28 + w / 2, at + 16, tag(28 + w / 2, at, text, z)); }).join('');
  }},
  half: {beats: AT, draw(k, {items}, t) {
    const {scene, shown, tag, thrown, slam, badge, Y, W} = k, list = items.slice(0, 4), n = list.length, h = n > 3 ? 78 : 104, step = n > 3 ? 100 : 134, top = 100 + (3 - Math.min(3, n)) * 60;
    return scene(t, {cy: 290}) + list.map((s, i) => { const y = top + i * step, x = i % 2 ? 150 : 32, left = i % 2; return thrown(t, AT[i], shown(i, x, y, 178, h, {turn: left ? 2.4 : -2.4}), {dx: left ? 360 : -360}) + slam(t, AT[i] + .2, left ? 118 : 246, y + h * .6, tag(left ? 122 : 238, y + h * .5, s, 25, {f: i % 2 ? W : Y, room: 210, turn: left ? -2 : 2})) + slam(t, AT[i] + .1, x + (left ? 164 : 14), y + 12, badge(x + (left ? 166 : 12), y + 12, 21, i + 1, left ? Y : W)); }).join('');
  }},
  manga: {beats: AT, draw(k, {items}, t) {
    const {R, W, K, P, pane, art, opened, part, edged, thrown, g} = k, list = items.slice(0, 4), n = list.length, all = ys(n), rise = 44;
    return R(0, 0, 360, 640, W) + list.map((s, i) => { const [y, h] = all[i], a = i ? rise / 2 : 0, b = i < n - 1 ? rise / 2 : 0, p = [[13, y + a], [347, y - a], [347, y + h - b], [13, y + h + b]], foot = Math.min(y + h * .72 + 6, 470 + 6 * i), z = Math.min(36, k.sized(s, 36, 232)); return opened(part(t, AT[i], .35), pane(p, art(i, 13, y - 24, 334, h + 48, 1.08)), {y: y - 34, h: h + 68, from: i % 2 ? 'right' : 'left'}) + thrown(t, AT[i] + .2, g({x: 34, y: foot, turn: -7}, edged(0, 6, i + 1, 62, P, {e: 7}) + edged(62, 2, s, z, K, {e: 6.5, fit: 240})), {dx: i % 2 ? 360 : -360}); }).join('');
  }},
});
