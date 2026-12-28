// Scenes with the speaker for the restrained themes. The speaker is never cropped at the head: a window always shows the head with the
// shoulders (sheet.js, k.me). Words stand above the window or on a plate under the face.
import {clamp, glide, mix, part, range, soft} from './hand.js';

const shot = {shot: true};
/** A line on a plate under the face, for scenes where the picture fills the frame. */
const under = (k, t, s, note, {a = .5, h = note ? 88 : 68, foot} = {}) => s ? k.plate(t, {h, a, foot}, b => k.T(b.x, b.y + (note ? 41 : h / 2 + 10), s, 29, k.CK, {fit: b.w}) + (note ? k.M(b.x, b.y + 69, note, 20, k.CS, {fit: b.w}) : '')) : '';

export const in_panels = {defaults: {images: [], items: ['I opened at six', 'Coffee was free', 'They came back']}, beats: [.1, 1.1, 2.1], options: shot, draw(k, p, t) {
  const q = glide(part(t, .05, .6)), y = 344; return k.ground(t) + range(2).map(i => k.shown(t, 1 + i, i, i * 182, y, 178, 640 - y)).join('') + k.window(0, 0, 360, mix(640, y - 4, q), 1) + [[180, y - 22, 300], [89, 478, 160], [271, 478, 160]].map(([x, b, room], i) => p.items[i] ? k.in(t, [.5, 1.4, 2.4][i], k.tag(x, b, p.items[i], i ? 18 : 23, {a: 'middle', f: k.CARD, c: k.CK, room})) : '').join('');
}};
export const steps_out = {defaults: {images: [], title: 'Out of the office', note: 'a year later'}, beats: [.6], options: shot, draw(k, p, t) {
  const q = glide(part(t, 0, .7)), low = TOP_OF(k, p.title), s = Math.min(1, (640 - low - 8) / (640 - Math.max(40, k.headTop))); return k.ground(t) + k.clip(28, low + 62 + 300 * (1 - q), 304, 640, k.photo(0, 28, low + 62, 304, 578 - low, 1.06 - .06 * soft(part(t, 0, 3)))) + k.person(0, 0, mix(1, s, q)) + k.title(t - .3, p.title) + (p.note ? k.plate(t, {h: 58, a: 1}, b => k.M(b.x, b.y + 37, p.note, 23, k.CK, {fit: b.w})) : '');
}};
const TOP_OF = (k, title) => 104 + k.tall(title, k.size) + 14;
export const word_behind = {defaults: {word: 'Profit', note: 'starts with the price'}, beats: [.15], options: shot, draw(k, p, t) {
  const z = k.sized(p.word, 104, 296), foot = clamp(k.headTop + z * .34, 96 + z * .72, 230), q = glide(part(t, .15, .7)); return k.live() + k.R(0, 0, 360, 640, k.N, 0, .16 * q) + k.clip(0, foot - z, 360, z * 1.3, k.g({y: z * 1.2 * (1 - q)}, k.T(180, foot, p.word, z, k.BIG ?? k.W, {a: 'middle', fit: 300}))) + k.person() + under(k, t, p.note, '', {a: .9});
}};
export const dialogue = {defaults: {who: 'Lucía asks', question: 'What if I have no time to film?', answer: 'Film once a week'}, beats: [.3, 1.9], options: shot, draw(k, p, t) {
  const b = k.stage(t, {share: .56}); return b.m + k.in(t, .35, k.M(b.ax, b.y + 18, p.who, 20, k.S, {a: b.a, fit: b.w}) + k.head(b.ax, b.y + 58, p.question, 33, k.K, {a: b.a, room: b.w})) + k.in(t, 1.9, k.tag(b.ax, b.win[1] + 8, p.answer, 27, {a: b.a, room: b.w}));
}};
export const half_and_picture = {defaults: {images: [], one: 'I plan', two: 'You cook'}, beats: [.7], options: shot, draw(k, p, t) {
  const q = glide(part(t, .05, .6)), y = 306; return k.ground(t) + k.window(0, mix(0, y, q), 360, mix(640, 640 - y, q), q) + k.clip(0, 0, 360, (y - 4) * q, k.photo(0, 0, 0, 360, y - 4, 1.06 - .06 * soft(part(t, 0, 3.4)))) + k.in(t, .8, k.tag(28, y - 24, p.two, 25, {f: k.CARD, c: k.CK})) + k.in(t, .3, k.tag(28, 482, p.one, 25), 1);
}};
export const place = {defaults: {images: [], place: 'Centro, Córdoba', note: 'from 9 to 18'}, beats: [.4], options: shot, draw(k, p, t) {
  const q = glide(part(t, .05, .6)), r = 92 * q, y = 236; return k.photo(0, 0, 0, 360, 640, 1.08 - .08 * soft(part(t, 0, 3.4))) + (r > 2 ? k.O(180, y, r + 5, k.CARD) + k.round(180, y, r, k.me(180 - r, y - r, 2 * r, 2 * r)) : '') + k.plate(t, {h: 88, a: .4}, b => k.drop(t, .7, k.sign('pin', b.x + 12, b.y + 44, 30, k.CQ), {far: 30}) + k.T(b.x + 40, b.y + 41, p.place, 29, k.CK, {fit: b.w - 42}) + k.M(b.x + 40, b.y + 69, p.note, 20, k.CS, {fit: b.w - 42}));
}};
export const page_turn = {defaults: {images: [], title: 'How it went', items: ['Monday', 'Wednesday', 'Friday']}, beats: [.2, 1.3, 2.4, 3.4], options: shot, draw(k, p, t) {
  const n = clamp(p.items.length, 1, 4), q = glide(part(t, .1, .6)), at = range(n).reduce((m, i) => t >= .2 + i * 1.1 ? i : m, 0); return k.ground(t) + range(n).map(i => { const e = i ? glide(part(t, .2 + i * 1.1, .6)) : 1; return e > 0 ? k.clip(0, 640 * (1 - e), 360, 640 * e, k.photo(i, 0, 0, 360, 640, 1.08 - .06 * e)) : ''; }).join('')
    + k.window(mix(0, 28, q), mix(0, 104, q), mix(360, 132, q), mix(640, 152, q), q) + k.plate(t, {h: 92, a: .5}, b => k.M(b.x, b.y + 34, `${p.title}`, 19, k.CS, {fit: b.w - 60}) + k.M(b.x + b.w, b.y + 34, `${at + 1} / ${n}`, 19, k.CS, {a: 'end', fit: 56}) + k.in(t, .25 + at * 1.1, k.T(b.x, b.y + 70, p.items[at] ?? '', 32, k.CK, {fit: b.w})));
}};
export const gallery = {defaults: {images: [], title: 'Forty kitchens later'}, beats: [1.2], options: shot, draw(k, p, t) {
  const q = glide(part(t, .1, .8)), move = t * 5; return k.ground(t) + range(8).map(i => { const h = 206, x = i % 2 * 182, y = (i / 2 | 0) * (h + 4) + (i % 2 ? -move : move - 60); return k.clip(x, y, 178, h, k.photo(i, x, y, 178, h)); }).join('') + k.R(mix(0, 72, q), mix(0, 128, q), mix(360, 216, q), mix(640, 262, q), k.CARD, k.rad) + k.window(mix(0, 78, q), mix(0, 134, q), mix(360, 204, q), mix(640, 250, q), q) + under(k, t, p.title, '', {a: 1.2, h: 74});
}};
export const checklist = {defaults: {items: ['Write the hook', 'Film in one take', 'Cut the pauses']}, beats: [.5, 1.3, 2.1, 2.9], options: shot, draw(k, p, t) {
  const b = k.stage(t, {share: .52}), list = p.items.slice(0, 4), h = b.h / Math.max(3, list.length); return b.m + list.map((s, i) => { const y = b.y + i * h, a = .5 + i * .8; return k.in(t, a, k.tick(b.x + 13, y + h / 2, 25, part(t, a + .25, .3), k.contrast(k.Q, k.G) >= 1.9 ? k.Q : k.K) + k.T(b.x + 44, y + h / 2 + 10, s, 28, k.K, {fit: b.w - 46}) + (i < list.length - 1 ? k.rule(b.x, y + h, b.w) : ''), i); }).join('');
}};
export const look_closer = {defaults: {images: [], label: 'Look at the light', x: .56, y: .4}, beats: [1.1], draw(k, p, t) {
  const q = glide(part(t, .3, .9)), x = mix(80, 40 + 280 * p.x, q), y = mix(470, 120 + 250 * p.y, q), r = 84, z = mix(1, 1.8, q); return k.photo(0, 0, 0, 360, 640) + k.R(0, 0, 360, 640, k.N, 0, .34 * q) + k.O(x, y, r + 4, k.CARD) + k.round(x, y, r, k.g({at: [x, y], s: z}, k.photo(0, 0, 0, 360, 640))) + under(k, t, p.label, '', {a: 1.2, h: 72});
}};
export const two_voices = {defaults: {one: 'Buy a camera first', two: 'Film today'}, beats: [.4, 1.6], options: shot, draw(k, p, t) {
  const b = k.page(t), x2 = Math.max(196, b.x + b.w / 2 + 6), q = glide(part(t, 0, .6)), lit = soft(part(t, 1.6, .4)), y = 326, half = (x, s, a, on, i) => k.in(t, a, k.g({o: on}, k.head(x, b.y + 46, s, 32, k.K, {room: Math.min(146, b.w / 2 - 6), most: 4})), i); return b.m + k.window(0, mix(0, y, q), mix(360, 178, q), mix(640, 640 - y, q), q) + k.window(mix(360, 182, q), mix(0, y, q), mix(360, 178, q), mix(640, 640 - y, q), q) + k.R(0, y, 178, 314, k.G, 0, .55 * lit) + half(b.x, p.one, .4, 1 - .6 * lit, 0) + half(x2, p.two, 1.6, 1, 1) + k.rule(x2, b.y + 10, Math.min(136, b.x + b.w - x2), lit, k.pen);
}};
export const hero_card = {defaults: {name: 'Clara Ruiz', role: 'pastry chef', items: [{label: 'Dough', value: 9}, {label: 'Patience', value: 7}]}, beats: [.3, 1.2, 1.7, 2.2], options: shot, draw(k, p, t) {
  const b = k.stage(t, {title: p.name, share: .52}), list = p.items.slice(0, 3), h = Math.min(46, (b.h - 30) / list.length); return b.m + k.in(t, .6, k.M(b.ax, b.y + 14, p.role, 22, k.S, {a: b.a, fit: b.w})) + list.map((o, i) => { const y = b.y + 32 + i * h, a = 1.1 + i * .5; return k.in(t, a, k.M(b.x, y + h / 2 + 7, o.label, 21, k.K, {fit: 104}) + k.bar(b.x + 112, y + h / 2 - 5, b.w - 152, 11, clamp(o.value / 10) * glide(part(t, a, .7)), {on: true}) + k.T(b.x + b.w, y + h / 2 + 8, o.value, 23, k.K, {a: 'end', fit: 34}), i); }).join('');
}};
export const to_be_continued = {defaults: {title: 'To be continued', note: 'part two on Friday'}, beats: [.7], options: shot, draw(k, p, t) {
  const b = k.stage(t - .1, {share: .62}), q = glide(part(t, .9, .8)), y = b.y + 92; return b.m + k.in(t, .5, k.head(b.ax, b.y + 32, p.title, 40, k.K, {a: b.a, room: b.w, most: 1}) + k.M(b.ax, b.y + 64, p.note, 21, k.S, {a: b.a, fit: b.w})) + k.line(b.x, y, b.x + b.w * q, y, k.pen, 2.6) + (q > .05 ? k.D([[b.x + b.w * q - 10, y - 8], [b.x + b.w * q, y], [b.x + b.w * q - 10, y + 8]], k.pen, 2.6) : '');
}};
export const quote = {defaults: {images: [], text: 'People buy from those they already trust', name: 'Vera Soto', role: 'bakery owner'}, beats: [.3, 1.6], options: shot, draw(k, p, t) {
  const b = k.page(t, {photo: 0, share: .4}), r = 27, foot = b.y + b.h - 10;
  return b.m + k.head(b.ax, b.y + 32, p.text, 37, k.K, {a: b.a, room: b.w, most: 4, q: part(t, .3, 1.5)}) + k.in(t, 1.6, k.round(b.x + r, foot - r, r, k.me(b.x, foot - 2 * r, 2 * r, 2 * r)) + k.T(b.x + 2 * r + 14, foot - r - 1, p.name, 23, k.K, {fit: b.w - 72}) + k.M(b.x + 2 * r + 14, foot - r + 21, p.role, 18, k.S, {fit: b.w - 72}));
}};
export const numbers_beside = {defaults: {items: [{value: '12', label: 'clients a month'}, {value: '3', label: 'hours a day'}, {value: '0', label: 'ads'}]}, beats: [.3, 1.1, 1.9], options: shot, draw(k, p, t) {
  const q = glide(part(t, 0, .6)), [one, ...rest] = p.items.slice(0, 3), b = k.page(t), x = b.x, left = Math.max(148, x + 100), room = left - x - 12; return b.m + k.window(left * q, mix(0, 264, q), 360 - left * q, mix(640, 376, q), q) + (one ? k.in(t, .35, k.T(x, b.y + 80, one.value, 88, k.K, {fit: b.w}) + k.M(x + 2, b.y + 114, one.label, 23, k.S, {fit: b.w})) : '') + rest.map((o, i) => k.in(t, 1.1 + i * .8, k.T(x, 326 + i * 104, o.value, 52, k.K, {fit: room}) + k.text(x + 1, 352 + i * 104, o.label, 19, k.S, {room}), i + 1)).join('');
}};
export const before_picture = {defaults: {images: [], title: 'This is the kitchen'}, beats: [.4], options: shot, draw(k, p, t) {
  const q = glide(part(t, 0, .7)), s = mix(1, .86, q); return k.photo(0, 0, 0, 360, 640, 1.1 - .1 * soft(part(t, 0, 3.6))) + k.person(0, 0, s) + under(k, t, p.title, '', {a: .5, h: 70});
}};
