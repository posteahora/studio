// An envelope opens and the shot comes out of it as a card, with a line for the reader. For a newsletter, an invitation, a gift for
// subscribers. Props: title (on the envelope), note (under it).
import {moment, plain, out, glide, land, span, mix} from './_kit.js';

export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'A letter every Friday', note: 'link in the profile'};

export const mount = moment(defaults, {beats: [.1, 1.1], leave: 3.35}, (k, p) => {
  const {C} = k, X = 120, W = 840, Y = 880, H = 530;
  return t => ({back(c) {
    // the shot shrinks to the card, dips into the envelope and is drawn out again
    const small = glide(span(t, .05, .5)), full = glide(span(t, 3.4, .55)), in_ = glide(span(t, .45, .4)) * (1 - glide(span(t, 1.15, .6))), q = small * (1 - full), a = out(span(t, .3, .3)) * (1 - out(span(t, 3.3, .25)));
    k.ground(c, C.dark, C.floor); const w = mix(1080, 740, q), h = mix(1920, 980, q), x = 540 - w / 2, y = mix(0, 262 + in_ * 640, q), paper = C.light, dim = k.C.soft;
    c.save(); c.globalAlpha = a; const flap = glide(span(t, .85, .3)); k.box(c, X, Y, W, H, C.main); k.poly(c, [[X, Y], [X + W, Y], [540, Y + mix(300, -300, flap)]], flap > .5 ? C.main : paper); c.restore();
    c.save(); if (q > .5) { c.beginPath(); c.rect(0, 0, 1080, Y + H - 12); c.clip(); } const m = 16 * q; k.box(c, x - m, y - m, w + 2 * m, h + 2 * m, paper); k.lv(x, y, w, h); c.restore();
    c.save(); c.globalAlpha = a; k.poly(c, [[X, Y], [540, Y + 330], [X + W, Y], [X + W, Y + H], [X, Y + H]], paper); c.strokeStyle = dim; c.lineWidth = 5; c.beginPath(); c.moveTo(X, Y); c.lineTo(540, Y + 330); c.lineTo(X + W, Y); c.moveTo(X, Y + H); c.lineTo(400, Y + 214); c.moveTo(X + W, Y + H); c.lineTo(680, Y + 214); c.stroke();
    k.text(c, plain(p.title, 26), 540, Y + H - 106, 98, C.dark, 'center', W - 90); k.text(c, plain(p.note, 32), 540, Y + H - 40, 58, C.mute, 'center', W - 100); c.restore();
  }});
});
