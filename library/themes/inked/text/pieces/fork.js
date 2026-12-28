// A choice and what each way leads to; the better one is ringed. A full screen.
// Props: question, items (two {label, value}: the choice and what follows), good (the number of the better one). times: the first way, the second, the ring.
import {piece} from '../../kit.js';

export const meta = {duration: 4.8, live: true, says: true};
export const defaults = {question: 'They ask for a discount', items: [{label: 'Say yes', value: 'They ask again next time'}, {label: 'Offer less for less', value: 'The price keeps its worth'}], good: 2};

export const mount = piece(defaults, {beats: [.6, 1.7, 3], draw(k, {question, items, good}, t) {
  const {is, look, scene, heading, low, pane, slant, R, W, K, A, C, D, Y, P, H, blend, dots, hatch, rays, wrap, words, big, small, mid, opened, part, tag, slam, sign, badge, g, quake, line, sparks, oval, mark, PI} = k, top = low(question) + 24, w = 148, h = 486 - top, a = [.6, 1.7];
  const say = (s, x, y, z, c, face, room) => { const o = wrap(s, z, room, 3, face); return o.rows.map((r, i) => words(face, x, y + i * o.size * 1.12, r, o.size, c, {a: 'middle', fit: room})).join(''); };
  return scene(t, {cy: 330, calm: look !== 'manga', f: is(C, C)}) + heading(t, question) + items.slice(0, 2).map((o, i) => { const x = i ? 186 : 26, yes = i === good - 1, f = yes ? is(Y, Y, Y, W) : is(blend(D, C, .25), blend(C, A, .75), W, blend(W, K, .12)), c = k.on(f); return opened(part(t, a[i], .35), g(yes ? quake(t, 3, 4) : {}, pane(slant(x, top, w, h, is(8, 0, 0, 14) * (i ? -1 : 1)), R(x - 2, top - 20, w + 4, h + 40, f) + (look === 'manga' && !yes ? hatch(x, top, w, h, K, 9, 1, .35) : dots(blend(f, K, yes ? .12 : .16), top + h * .55, h * .5, 0, 4.4, {p: 11, x, w}))) + g({x: x + w / 2, y: top + 62}, sign(yes ? 'arrow' : 'down', 0, 0, 34, yes ? H : c, 6)) + say(o.label, x + w / 2, top + 122, 28, c, big, w - 24) + say(o.value, x + w / 2, top + 134 + wrap(o.label, 28, w - 24, 3, big).rows.length * 31, 20, c, small, w - 26)), {x, w, y: top - 20, h: h + 40, from: i ? 'right' : 'left'}); }).join('')
    + (good ? mark(c => { const q = part(t, 3, .45); if (!q) return; c.save(); c.strokeStyle = P; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.ellipse(good === 2 ? 260 : 100, top + h / 2, 92, h / 2 + 10, .06, -2, -2 + 6.6 * q); c.stroke(); c.restore(); }) : '');
}});
