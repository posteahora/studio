// Two sides of one thing, one above the other: before and now, theirs and yours. A full screen.
// Props: images (two), first and second {title, value}. The second is the one that wins. times: when each is said.
import {glide, make, part} from '../../kit.js';

export const meta = {duration: 4, live: true, says: true};
export const defaults = {images: [], first: {title: 'Before', value: '3 hours'}, second: {title: 'Now', value: '20 min'}};

export const mount = make({defaults, beats: [.1, 1.2], draw: {parchment(k, p, t) {
  const side = (o, i, a) => { const x = i ? 262 : 98; return k.in(t, a, k.T(x, 142, o.title, 34, k.K, {a: 'middle', fit: 140}) + k.inOval(x - 58, 166, 116, 180, k.photo(i, x - 58, 166, 116, 180), 2.8) + k.text(x, 388, o.value, 29, k.K, {a: 'middle', room: 140}) + k.star4(x, 458, 13, i ? k.Q : k.ink), i); }; return k.ground(t) + k.aside(k.D([[180, 104], [180, 492]], k.ink, 1.4, glide(part(t, .1, .8))) + side(p.first, 0, .2) + side(p.second, 1, 1.4));
}, castle(k, p, t) {
  const side = (o, i, a) => { const x = i ? 190 : 24, lit = i ? glide(part(t, a, .6)) : 0; return k.in(t, a, k.arched(x, 104, 146, 290, k.photo(i, x, 104, 146, 290) + (i ? '' : k.R(x, 104, 146, 290, k.N, 0, .5)), {o: i ? lit : .25, sw: 5}) + k.R(x + 71.5, 112, 3, 280, k.N, 0, .7) + k.R(x + 4, 246, 138, 3, k.N, 0, .7) + k.T(x + 73, 434, o.title, 28, i ? k.Q : k.S, {a: 'middle', fit: 150}) + k.M(x + 73, 466, o.value, 24, i ? k.K : k.S, {a: 'middle', fit: 150}), i); }; return k.ground(t) + k.aside(side(p.first, 0, .2) + side(p.second, 1, 1.4));
}, gazette(k, p, t) {
  const side = (o, i, a) => { const x = i ? 188 : 24; return k.in(t, a, k.T(x + 74, 150, o.title, 32, k.K, {a: 'middle', fit: 146}) + k.framed(x, 168, 148, 216, k.photo(i, x, 168, 148, 216)) + k.text(x + 74, 418, o.value, 28, i ? k.Q : k.K, {a: 'middle', room: 146}) + k.print(x, 466, 148, 18), i); }; return k.paper() + k.masthead(t) + k.aside(k.D([[180, 112], [180, 640]], k.K, 1, glide(part(t, .1, .8))) + side(p.first, 0, .2) + side(p.second, 1, 1.4));
}}});
