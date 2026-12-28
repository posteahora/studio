// The shot goes down like a curtain, and the title of a part stands over it. For parts of a long story, a series, a
// change of subject. Props: kicker ("Part 2"), title.
import {moment, plain, out, glide, span, mix} from './_kit.js';
import {heading} from './_stand.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {kicker: 'Part 2', title: 'How we lost the first shop'};

export const mount = moment(defaults, {beats: [.1, .5], leave: 3.35}, (k, p) => {
  const {C} = k;
  return t => ({back(c) {
    const q = glide(span(t, .1, .6)) * (1 - glide(span(t, 3.35, .55))), a = out(span(t, .45, .35)) * (1 - out(span(t, 3.2, .2))), y = mix(0, 660, q), h = mix(1920, 1260, q);
    k.box(c, 0, 0, 1080, 1920, C.dark); k.lv(0, y, 1080, h, 0, 1 + .05 * glide(span(t, .5, 3)) * q); c.globalAlpha = a; k.plate(c, plain(p.kicker, 14), 70, 262, 92, C.main, C.onMain, out(span(t, .45, .35)));
    c.save(); c.beginPath(); c.rect(0, 370, 1080, 270); c.clip(); c.translate(0, (1 - out(span(t, .6, .5))) * 320); heading(k, c, p.title, 392, {z: 130}); c.restore(); k.box(c, 0, 650, 1080 * glide(span(t, .5, 2.7)), 10, C.main); c.globalAlpha = 1;
  }});
});
