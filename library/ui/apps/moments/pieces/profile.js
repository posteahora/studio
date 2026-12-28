// The page of a blog: the shot is its round picture, the followers count up, the videos fall into their places, and "Follow" is
// pressed. For asking to follow, growth of a blog. Props: name, title (one line about it), value (followers), label ("followers"), text (the button), items (up to 6 pictures).
import {app, out, span, glide, land, plain, list, object, number, figure, PLACES} from '../../app.js';
import {STILLS} from '/library/_shared/samples.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {name: 'mivu.app', title: 'Yoga for ordinary days', value: 48200, label: 'followers', text: 'Follow', after: 'Following', items: STILLS};

export const mount = app(defaults, {beats: [.4, 2.3]}, {name: p => p.name, icon: 'user', tone: 'day', accent: '#6A3DE8', full: true}, (a, p) => {
  const shows = list(p.items, 6, PLACES).map(e => a.show(typeof e === 'string' ? e : object(e).src ?? PLACES[0]));
  return (t, c) => {
    const ring = c.createLinearGradient(40, 400, 320, 140); ['#F5A03C', '#E1306C', '#6A3DE8'].forEach((s, i) => ring.addColorStop(i / 2, s)); a.dot(180, 276, 142, ring); a.dot(180, 276, 130, a.bg); a.face(180, 276, 122);
    a.text(figure(number(p.value) * glide(span(t, .4, 1.6)), p.thousands ?? ','), 364, 206, 108, {w: 700, max: 550}); a.text(plain(p.label, 20), 364, 290, 44, {fill: a.soft}); a.text(plain(p.title, 34), 364, 360, 42, {max: 556});
    const on = t > 2.45; a.button(plain(on ? p.after : p.text, 18), 40, 446, 880, 104, {fill: on ? a.panel : a.accent, ink: on ? a.ink : '#FFFFFF', press: span(t, 2.3, .3), z: 48, r: 32});
    shows.forEach((show, i) => a.come(land(span(t, .6 + i * .13, .4)), () => a.pic(show, 40 + i % 3 * 299, 584 + Math.floor(i / 3) * 316, 282, 300, 24), 60));
  };
});
