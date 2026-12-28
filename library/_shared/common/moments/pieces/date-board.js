// A board like the one at a station turns its letters over behind the person until the date stands there. For a start of sales, an
// event, a deadline. Props: title (up to 8 signs), label (over it), note (under it).
import {moment, plain, out, span, range} from './_kit.js';
import {stand, opened, shown} from './_stand.js';

const SIGNS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', MOVES = 7;
export const meta = {duration: 4, live: true, opens: true, person: true};
export const defaults = {title: '14 MARCH', label: 'Doors open', note: 'first 20 places at half price'};

export const mount = moment(defaults, {beats: [.35, 1.9], leave: 3.35}, (k, p) => {
  const {C} = k, word = plain(p.title, 12).toUpperCase(), parts = word.length > 8 && word.includes(' ') ? [word.slice(0, word.lastIndexOf(' ')), word.slice(word.lastIndexOf(' ') + 1)] : [word], s = stand(k, {top: 860, room: null, fill: C.main}), many = Math.max(...parts.map(e => e.length)), w = Math.min(180, 952 / Math.max(1, many)), h = parts.length > 1 ? 190 : Math.min(300, w * 1.75), r = k.lean ? 4 : Math.min(k.round, 18);
  return t => { const a = shown(t, .2); return {back(c) { s.wall(c, opened(t), () => { c.globalAlpha = a; k.text(c, plain(p.label, 24), 540, 350, 120, C.onMain, 'center', 940);
      parts.forEach((part, row) => [...part.padEnd(1)].forEach((sign, i) => { const x = 540 - part.length * w / 2 + i * w, y = 410 + row * (h + 16), at = .35 + (row * many + i) * .07, step = Math.min(MOVES, Math.floor((t - at) / .11)), f = step >= MOVES ? 1 : Math.max(0, (t - at) / .11 % 1), show = n => n <= 0 ? ' ' : n >= MOVES || sign === ' ' ? sign : SIGNS[(i * 7 + n * 5 + row * 3) % SIGNS.length], bw = w - 10;
        const half = (letter, top, squeeze, shade) => { c.save(); c.translate(x + 5, y + h / 2); c.scale(1, squeeze); c.beginPath(); c.rect(0, top ? -h / 2 : 1, bw, h / 2 - 1); c.clip(); k.box(c, 0, -h / 2, bw, h, C.dark, r); k.text(c, letter, bw / 2, k.sizeFor(h * .84) * k.cap / 2, h * .84, C.light, 'center', bw - 14); if (shade) { c.globalAlpha *= shade; k.box(c, 0, -h / 2, bw, h, '#000'); } c.restore(); };
        const old = show(step), next = show(step + 1), moving = step < MOVES && t > at; half(moving ? next : old, true, 1); half(old, false, 1); if (moving) f < .5 ? half(old, true, 1 - 2 * f, f * .5) : half(next, false, 2 * f - 1, (1 - f) * .5); })); c.globalAlpha = 1; }); },
    front(c) { if (a > 0) { c.globalAlpha = a; k.plate(c, plain(p.note, 40), 540, 410 + parts.length * (h + 16) + 24, 96, C.dark, C.light, out(span(t, 1.9, .35)), 'center'); c.globalAlpha = 1; } }}; };
});
