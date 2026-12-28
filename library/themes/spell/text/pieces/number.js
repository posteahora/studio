// One large figure with what it counts and a picture of the user's. A full screen.
// Props: images (one), value ("+38", "12 %"), label (one or two words), note (a few words). times: when the figure is said.
import {countUp, glide, make, part, soft} from '../../kit.js';

export const meta = {duration: 3.6, live: true, says: true};
export const defaults = {images: [], value: '+38', label: 'clients', note: 'in 30 days'};

export const mount = make({defaults, beats: [.3], draw: {parchment(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.sheet() + k.in(t, 0, k.chart(180, 250, 140, k.ink, 1.2, 8 * t) + k.O(180, 250, 84, k.W) + k.O(180, 250, 84, null, {stroke: k.ink, sw: 1.2}) + k.star8(180, 118, 17, k.Q)) + k.in(t, .2, k.T(180, 250 + 30, countUp(p.value, q), 84, k.K, {a: 'middle', fit: 146})) + k.in(t, .6, k.T(180, 432, p.label, 35, k.K, {a: 'middle', fit: 300}) + k.M(180, 464, p.note, 26, k.S, {a: 'middle', fit: 296, font: k.quill}), 1) + k.in(t, .9, k.within(k.oval(20, 494, 320, 300), k.photo(0, 20, 494, 320, 160)) + k.P(k.oval(20, 494, 320, 300), null, {stroke: k.K, sw: 2.4}), 2);
}, castle(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.night() + k.in(t, 0, k.moon(180, 216, 114)) + k.in(t, .2, k.T(180, 250, countUp(p.value, q), 98, k.on(k.Q), {a: 'middle', fit: 190})) + k.in(t, .6, k.T(180, 384, p.label, 36, k.Q, {a: 'middle', fit: 300}) + k.M(180, 418, p.note, 25, k.K, {a: 'middle', fit: 296}), 1) + k.in(t, .8, k.gate(70, 446, 220, k.photo(0, 70, 446, 220, 200)), 2) + k.candle(38, 500, .9, t) + k.candle(322, 520, .9, t + 2);
}, gazette(k, p, t) {
  const q = soft(part(t, .3, 1)); return k.paper() + k.masthead(t) + k.in(t, .2, k.T(180, 236, countUp(p.value, q), 128, k.K, {a: 'middle', fit: 250})) + k.double(260, 60, 240, glide(part(t, .5, .5))) + k.in(t, .5, k.M(180, 302, p.label, 33, k.K, {a: 'middle', fit: 300}) + k.M(180, 334, p.note, 25, k.Q, {a: 'middle', fit: 296, font: k.quill}), 1) + k.in(t, .8, k.framed(24, 354, 312, 210, k.photo(0, 24, 354, 312, 210, 1.06)), 2) + k.columns(580);
}}});
