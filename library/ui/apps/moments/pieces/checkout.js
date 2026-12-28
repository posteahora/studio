// An order: the thing, its price, the total, and "Pay" is pressed and turns into a tick. For a shop, a product, a course. Props: title
// (the thing), note (one line), price, text (the button), after (what it says when paid), src.
import {app, out, span, glide, land, plain, clamp, mix, PLACES} from '../../app.js';

export const meta = {duration: 4.5, live: true, opens: true, person: true};
export const defaults = {title: 'Leather bag', note: 'hand made, brown', price: '$120', text: 'Pay', after: 'Paid', src: PLACES[5]};

export const mount = app(defaults, {beats: [.4, 2]}, {name: 'Your order', icon: 'bag', tone: 'day', accent: '#1E9E62', h: 590}, (a, p) => {
  const show = a.show(p.src);
  return (t, c) => {
    a.come(out(span(t, .3, .4)), () => { a.pic(show, 40, 132, 260, 260, 36); a.text(plain(p.title, 22), 336, 186, 58, {w: 650, max: 580}); a.text(plain(p.note, 30), 336, 252, 42, {fill: a.soft, max: 580}); a.text(plain(p.price, 12), 336, 344, 88, {w: 700, max: 580}); });
    const press = span(t, 2, .3), q = glide(span(t, 2.2, .35)), w = mix(880, 128, Math.sin(clamp(q) * Math.PI)), on = q > .5, x = 480 - w / 2; a.come(out(span(t, .6, .4)), () => { a.button('', x, 430, w, 122, {fill: on ? a.accent : a.ink, press, r: 61}); c.save(); c.globalAlpha *= clamp(Math.abs(q - .5) * 4 - 1); if (!on) a.text(`${plain(p.text, 14)} ${plain(p.price, 12)}`, 480, 491, 54, {w: 650, fill: '#FFFFFF', al: 'center'}); else { const s = plain(p.after, 14), l = a.width(s, 54, 650); a.icon('check', 480 - l / 2 - 20, 491, 60, '#FFFFFF', {wide: 3}); a.text(s, 480 - l / 2 + 30, 491, 54, {w: 650, fill: '#FFFFFF'}); } c.restore(); });
  };
});
