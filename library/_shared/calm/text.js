// Text scenes of the restrained themes: what stands in them. How each theme sets it is in the hand (hand.js) and in the theme's kit.js.
import {clamp, glide, mix, part, range, soft, countUp} from './hand.js';

const two = (k, b, i, n, gap = 14) => { const w = (b.w - gap) / 2, h = (b.h - gap * (Math.ceil(n / 2) - 1)) / Math.ceil(n / 2); return [b.x + (i % 2) * (w + gap), b.y + (i / 2 | 0) * (h + gap), w, h]; };

export const chapter = {defaults: {images: [], number: 2, label: 'Part', title: 'The first line'}, beats: [.6], draw(k, p, t) {
  const b = k.page(t, {photo: 0, share: .56, need: 26 + 14 + k.tall(p.title, 44, 270)}); return b.m + k.in(t, .15, k.tag(b.ax, b.y + 26, `${p.label} ${p.number}`, 19, {a: b.a})) + k.in(t, .6, k.head(b.ax, b.y + 82, p.title, 44, k.K, {a: b.a, room: b.w}), 1);
}};

export const list = {defaults: {title: 'You will need', items: ['A phone', 'Window light', 'One idea', 'Ten minutes']}, beats: range(5).map(i => .5 + i * .5), draw(k, p, t) {
  const b = k.page(t, {title: p.title}); return b.m + k.rows(t, b, p.items.slice(0, 5).map((head, i) => ({n: i + 1, head})), {step: .5});
}};

export const mistake = {defaults: {wrong: 'Hello, today I will tell you', right: 'You lose clients here'}, beats: [.2, 1.6], draw(k, p, t) {
  const b = k.page(t), w = k.wrap(p.wrong, 30, b.w, 2, k.small), q = part(t, 1, .5), n = w.rows.length, y = b.y + 40;
  return b.m + k.in(t, .2, w.rows.map((r, i) => { const l = k.wide(r, w.size, k.small), x = b.a === 'middle' ? b.ax - l / 2 : b.ax; return k.M(x, y + i * w.size * 1.24, r, w.size, k.S, {fit: b.w}) + k.strike(x - 4, y + i * w.size * 1.24 - w.size * .3, l + 8, clamp(q * n - i)); }).join('')) + k.in(t, 1.6, k.head(b.ax, y + n * w.size * 1.24 + 62, p.right, 46, k.K, {a: b.a, room: b.w, most: 3}), 1);
}};

export const question = {defaults: {question: 'What makes people stay?', items: ['The first line', 'The music', 'The price'], right: 1}, beats: [.6, 1.1, 1.6, 2.8], draw(k, p, t) {
  const b = k.page(t, {title: p.question}), h = Math.min(74, b.h / p.items.length), done = part(t, 2.8, .4);
  return b.m + p.items.slice(0, 4).map((s, i) => { const lit = p.right === i + 1 && done > 0, y = b.y + i * h; return k.in(t, .6 + i * .5, k.g({o: done && !lit && p.right ? 1 - .55 * done : 1}, k.panel(b.x, y, b.w, h - 10, {on: lit, i}) + k.T(b.x + 20, y + (h - 10) / 2 + 9, s, 25, k.inkOf(lit), {fit: b.w - 74}) + (lit ? k.tick(b.x + b.w - 28, y + (h - 10) / 2, 22, done, k.inkOf(true)) : '')), i); }).join('');
}};

export const word_card = {defaults: {word: 'aprovechar', sound: 'a-pro-ve-CHAR', meaning: 'to make the most of', example: 'Aprovecha la luz de la mañana'}, beats: [.2, 1, 1.9], draw(k, p, t) {
  const b = k.page(t), z = k.sized(p.word, 58, Math.min(b.w, 262)), w = k.wide(p.word, z), x = b.a === 'middle' ? b.ax - w / 2 : b.ax;
  return b.m + k.in(t, .2, k.hi(x, b.y + 70, w, z, glide(part(t, .7, .5))) + k.T(x, b.y + 70, p.word, z, k.K, {fit: 280}) + k.M(b.ax, b.y + 108, p.sound, 20, k.S, {a: b.a, fit: b.w})) + k.in(t, 1, k.head(b.ax, b.y + 176, p.meaning, 31, k.K, {a: b.a, room: b.w}), 1) + k.in(t, 1.9, k.rule(b.x, b.y + 244, b.w, glide(part(t, 1.9, .6)), k.Q) + k.text(b.ax, b.y + 282, p.example, 22, k.K, {a: b.a, room: b.w}), 2);
}};

export const fill_gap = {defaults: {title: 'Which word fits?', text: 'She ___ coffee every morning', items: ['drink', 'drinks', 'drank'], right: 2}, beats: [.4, 2.4], draw(k, p, t) {
  const b = k.page(t, {title: p.title}), right = p.items[clamp(p.right - 1, 0, p.items.length - 1)] ?? '', q = glide(part(t, 2.4, .5)), [before = '', after = ''] = p.text.split(/_{2,}/), words = [...before.trim().split(/\s+/).filter(Boolean), null, ...after.trim().split(/\s+/).filter(Boolean)], small = b.h < 300 || b.w < 262; let z = small ? 29 : 34, gw = 0, rows = [[]], x = 0, spot = [0, 0];
  const lay = () => { gw = k.wide(right, z) + 14; rows = [[]]; x = 0; for (const s of words) { const w = s === null ? gw : k.wide(s, z); if (x + w > b.w && rows.at(-1).length) { rows.push([]); x = 0; } rows.at(-1).push([s, x, w]); x += w + z * .28; } };
  lay(); while (rows.length > 2 && z > 24) { z -= 2; lay(); }
  const y0 = b.y + 44, said = rows.map((r, j) => { const l = r.at(-1)[1] + r.at(-1)[2], dx = b.a === 'middle' ? b.ax - l / 2 : b.x; return r.map(([s, u, w]) => { if (s === null) { spot = [dx + u + w / 2, y0 + j * z * 1.35]; return k.line(dx + u, y0 + j * z * 1.35 + 7, dx + u + w, y0 + j * z * 1.35 + 7, k.K, 2); } return k.T(dx + u, y0 + j * z * 1.35, s, z, k.K, {fit: 320}); }).join(''); }).join('');
  const y1 = y0 + rows.length * z * 1.35 + 22, h = Math.min(58, (b.y + b.h - y1) / p.items.length);
  return b.m + k.in(t, .4, said) + p.items.slice(0, 3).map((s, i) => { const mine = i === p.right - 1, y = y1 + i * h; return k.in(t, .9 + i * .2, k.panel(b.x, y, b.w, h - 8, {i}) + (mine && q > 0 ? '' : k.T(b.x + 20, y + (h - 8) / 2 + 8, s, 24, k.inkOf(false), {fit: b.w - 40})), i); }).join('')
    + (q > 0 ? (() => { const y = y1 + (p.right - 1) * h + (h - 8) / 2 + 8, w = k.wide(right, z); return k.T(mix(b.x + 20, spot[0] - w / 2, q), mix(y, spot[1], q), right, mix(24, z, q), k.K, {fit: 300}) + (q >= 1 ? k.hi(spot[0] - w / 2, spot[1], w, z, 1) + k.T(spot[0] - w / 2, spot[1], right, z, k.K, {fit: 300}) : ''); })() : '');
}};

export const recipe = {defaults: {images: [], title: 'Three things and a dessert', items: ['Berries', 'Cream', 'Biscuit'], result: 'Ready in 10 minutes'}, beats: [.4, .9, 1.4, 2.4], draw(k, p, t) {
  const n = Math.min(4, p.items.length), b = k.page(t, {title: p.title}), gap = 10, h = (b.h - 62) / n - gap;
  return b.m + p.items.slice(0, n).map((s, i) => { const y = b.y + i * (h + gap); return k.in(t, .4 + i * .5, k.pic(i, b.x, y, 124, h) + k.T(b.x + 142, y + h / 2 + 10, s, 29, k.K, {fit: b.w - 144}) + k.rule(b.x + 142, y + h, b.w - 142, glide(part(t, .5 + i * .5, .6))), i); }).join('') + k.in(t, 2.4, k.tag(b.a === 'middle' ? b.ax : b.x, b.y + b.h - 14, p.result, 21, {a: b.a}), n);
}};

export const fork = {defaults: {question: 'They ask for a discount', items: [{label: 'Say yes', value: 'They ask again next time'}, {label: 'Offer less for less', value: 'The price keeps its worth'}], good: 2}, beats: [.5, 1.4, 2.6], options: {exact: ['items']}, draw(k, p, t) {
  const b = k.page(t, {title: p.question}), h = Math.min(126, b.h / 2 - 8), q = glide(part(t, 2.6, .4));
  return b.m + p.items.map((o, i) => { const lit = q > 0 && p.good === i + 1, y = b.y + i * (h + 14); return k.in(t, .5 + i * .9, k.panel(b.x, y, b.w, h, {on: lit, i}) + k.head(b.x + 20, y + 40, o.label, 27, k.inkOf(lit), {room: b.w - 74, most: 1}) + k.text(b.x + 20, y + 70, o.value, 19, k.inkOf(lit), {room: b.w - 60}) + (q > 0 && p.good ? lit ? k.tick(b.x + b.w - 28, y + 31, 22, q, k.inkOf(true)) : k.cross(b.x + b.w - 28, y + 31, 20, q, k.quietOf(false)) : ''), i); }).join('');
}};

export const book = {defaults: {images: [], title: 'The quiet kitchen', author: 'Ana Rey', items: ['Cook the same dish ten times', 'Write down every mistake', 'Taste before you add salt']}, beats: [1, 1.8, 2.6], draw(k, p, t) {
  const b = k.page(t), ch = 152; return b.m + k.in(t, .1, k.pic(0, b.x, b.y, 112, ch)) + k.in(t, .3, k.head(b.x + 130, b.y + 34, p.title, 30, k.K, {room: b.w - 132, most: 3}) + k.M(b.x + 130, b.y + ch - 6, p.author, 19, k.S, {fit: b.w - 132}), 1)
    + k.rows(t, {...b, y: b.y + ch + 14, h: b.h - ch - 14}, p.items.slice(0, 3), {a: 1, step: .8, draw: (s, i, x, y, w, h) => k.T(x, y + h / 2 + 10, i + 1, 28, k.pen) + k.text(x + 34, y + h / 2 + (k.wrap(s, 20, w - 36, 2, k.small).rows.length > 1 ? -5 : 7), s, 20, k.K, {room: w - 36}) + k.rule(x, y + h, w)});
}};

export const coupon = {defaults: {value: '-20%', label: 'on your first order', code: 'HOLA20', note: 'until Sunday'}, beats: [.3, 1.3], draw(k, p, t) {
  const b = k.page(t), h = Math.min(330, b.h); return b.m + k.in(t, .05, k.panel(b.x, b.y, b.w, h) + k.T(b.x + b.w / 2, b.y + 108, p.value, 82, k.inkOf(false), {a: 'middle', fit: b.w - 48}) + k.M(b.x + b.w / 2, b.y + 146, p.label, 22, k.quietOf(false), {a: 'middle', fit: b.w - 40}))
    + k.D([[b.x + 14, b.y + 182], [b.x + b.w - 14, b.y + 182]], k.quietOf(false), 1.6, glide(part(t, .8, .5)), {dash: [5, 6]}) + k.in(t, 1.3, k.tag(b.x + b.w / 2, b.y + 246, p.code, 34, {a: 'middle', room: b.w - 40}) + k.M(b.x + b.w / 2, b.y + 298, p.note, 20, k.quietOf(false), {a: 'middle', fit: b.w - 40}), 1);
}};

export const giveaway = {defaults: {images: [], title: 'We give one away', items: ['Follow the page', 'Tag a friend', 'Save this reel'], note: 'winner on Friday'}, beats: [.8, 1.4, 2], draw(k, p, t) {
  const b = k.page(t, {title: p.title, photo: 0, share: .34}); return b.m + k.rows(t, {...b, h: b.h - 34}, p.items.slice(0, 3).map((head, i) => ({n: i + 1, head})), {a: .8, step: .6, most: 60}) + k.in(t, 2.7, k.M(b.ax, b.y + b.h - 2, p.note, 19, k.S, {a: b.a, fit: b.w}), 3);
}};

export const app = {defaults: {images: [], title: 'An app for your menu', items: ['Take a photo', 'Set the price', 'Share the link']}, beats: [.9, 1.5, 2.1], draw(k, p, t) {
  const b = k.page(t, {title: p.title}), h = Math.min(b.h, 280), w = h * .5; return b.m + k.in(t, .1, k.R(b.x, b.y, w, h, k.K, 20) + k.clip(b.x + 6, b.y + 6, w - 12, h - 12, k.photo(0, b.x + 6, b.y + 6, w - 12, h - 12), 15))
    + k.rows(t, {x: b.x + w + 20, y: b.y, w: b.w - w - 20, h}, p.items.slice(0, 3), {a: .9, step: .6, most: 94, draw: (s, i, x, y, ww, hh) => k.head(x, y + hh / 2 - 6, s, 25, k.K, {room: ww}) + k.rule(x, y + hh - 6, ww)});
}};

export const showcase = {defaults: {images: [], title: 'Pick your box', items: [{label: 'Citrus', value: '$12'}, {label: 'Coffee', value: '$14'}, {label: 'Berries', value: '$15'}, {label: 'Mint', value: '$12'}], best: 3}, beats: [.4, .8, 1.2, 1.6, 2.6], draw(k, p, t) {
  const list = p.items.slice(0, 4), b = k.page(t, {title: p.title, size: 34}), q = part(t, 2.6, .4); return b.m + list.map((o, i) => { const [x, y, w, h] = two(k, b, i, list.length), lit = q > 0 && p.best === i + 1; return k.in(t, .4 + i * .4, k.pic(i, x, y, w, h - 34) + k.M(x, y + h - 9, o.label, 20, k.K, {fit: w - 58}) + (lit ? k.tag(x + w, y + h - 10, o.value, 18, {a: 'end'}) : k.M(x + w, y + h - 9, o.value, 20, k.S, {a: 'end', fit: 54})), i); }).join('');
}};

export const passport = {defaults: {images: [], title: 'Flat by the park', price: '$98,000', items: [{label: 'area', value: '64 m²'}, {label: 'rooms', value: '3'}, {label: 'floor', value: '5 of 9'}, {label: 'to the metro', value: '4 min'}]}, beats: [.7, 1.3, 1.6, 1.9, 2.2], draw(k, p, t) {
  const b = k.page(t, {title: p.title, photo: 0, share: .36, size: 34}), list = p.items.slice(0, 4), h = (b.h - 54) / Math.ceil(list.length / 2); return b.m + k.in(t, .7, k.T(b.ax, b.y + 34, p.price, 40, k.K, {a: b.a, fit: b.w}), 1) + list.map((o, i) => { const x = b.x + (i % 2) * (b.w / 2 + 6), y = b.y + 54 + (i / 2 | 0) * h; return k.in(t, 1.3 + i * .3, k.rule(x, y, b.w / 2 - 6) + k.T(x, y + 30, o.value, 24, k.K, {fit: b.w / 2 - 8}) + k.M(x, y + 50, o.label, 17, k.S, {fit: b.w / 2 - 8}), i); }).join('');
}};

export const route = {defaults: {images: [], title: 'One day in the old town', items: [{label: 'Breakfast', value: '9:00'}, {label: 'Museum', value: '11:00'}, {label: 'Roof', value: '18:30'}]}, beats: [.4, 1.2, 2], draw(k, p, t) {
  const b = k.page(t, {title: p.title, size: 34}), list = p.items.slice(0, 4), n = list.length, h = b.h / n, y = i => b.y + (i + .5) * h - 5; return b.m + k.line(b.x + 8, y(0), b.x + 8, y(n - 1), k.pen, 2.4, glide(part(t, .4, .8 * (n - 1) + .4))) + list.map((o, i) => k.in(t, .4 + i * .8, k.O(b.x + 8, y(i), 8, k.G, {stroke: k.pen, sw: 3}) + k.pic(i, b.x + 34, b.y + i * h + 2, 108, h - 14) + k.T(b.x + 158, y(i) - 4, o.label, 27, k.K, {fit: b.w - 160}) + k.M(b.x + 158, y(i) + 22, o.value, 20, k.S, {fit: b.w - 160}), i)).join('');
}};

export const workout = {defaults: {images: [], name: 'Squats', value: 12, unit: 'reps', rounds: 4, done: 2, next: 'Plank, 30 seconds'}, beats: [.7], draw(k, p, t) {
  const b = k.page(t, {title: p.name, photo: 0, share: .38}), n = Math.min(8, Math.max(1, p.rounds)), z = 92, s = countUp(String(p.value), soft(part(t, .4, .9))), w = k.wide(String(p.value), z); return b.m + k.in(t, .3, k.T(b.x, b.y + 74, s, z, k.K, {fit: 200}) + k.M(b.x + Math.min(200, w) + 14, b.y + 74, p.unit, 26, k.S, {fit: 90})) + k.range(n).map(i => k.bar(b.x + i * (b.w + 8) / n, b.y + 100, (b.w + 8) / n - 8, 10, i < p.done ? glide(part(t, .9 + i * .25, .4)) : 0, {on: true})).join('') + k.in(t, 1.8, k.M(b.x, b.y + 146, p.next, 21, k.K, {fit: b.w}), 1);
}};

export const chat = {defaults: {title: 'How to say no', items: ['Can you do it by tonight?', 'I can by Thursday', 'And if we pay more?', 'Then I move another client'], names: ['Client', 'You']}, beats: [.4, 1.4, 2.4, 3.4], options: {exact: ['names']}, draw(k, p, t) {
  const b = k.page(t, {title: p.title}), list = p.items.slice(0, 4), h = Math.min(82, b.h / list.length); return b.m + list.map((s, i) => { const mine = i % 2 === 1, w = 236, x = mine ? b.x + b.w - w : b.x, y = b.y + i * h, r = k.wrap(s, 20, w - 32, 2, k.small); return k.in(t, .4 + i, k.panel(x, y, w, h - 12, {on: mine, i}) + r.rows.map((row, j) => k.M(x + 16, y + (h - 12) / 2 + 7 + (j - (r.rows.length - 1) / 2) * r.size * 1.2, row, r.size, k.inkOf(mine), {fit: w - 32})).join(''), i); }).join('');
}};

export const before_after = {defaults: {images: [], names: ['Before', 'After'], note: 'one weekend, $60'}, beats: [1.4], options: {exact: ['names']}, draw(k, p, t) {
  const q = glide(part(t, 1.4, .8)), y = mix(640, 320, q); return k.ground(t) + k.photo(0, 0, 0, 360, mix(640, 318, q), 1.06) + k.clip(0, y + 2, 360, 640, k.photo(1, 0, 322, 360, 318, 1.04)) + k.R(0, y - 2, 360, 4, k.CARD) + k.in(t, .2, k.tag(28, 124, p.names[0], 24, {f: k.CARD, c: k.CK})) + k.in(t, 1.9, k.tag(28, 372, p.names[1], 24), 1) + k.in(t, 2.4, k.tag(28, 482, p.note, 20, {f: k.CARD, c: k.CK}), 2);
}};

export const comment = {defaults: {name: 'Vera', text: 'And if I have no camera?'}, beats: [.2], options: {over: true}, draw: (k, p, t) => k.plate(t, {h: 104}, b => k.M(b.x, b.y + 32, p.name, 18, k.CS, {fit: b.w}) + k.in(t, .35, k.head(b.x, b.y + (k.wrap(p.text, 25, b.w, 2).rows.length > 1 ? 58 : 70), p.text, 25, k.CK, {room: b.w})))};
