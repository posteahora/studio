// The shot goes up into a small round window, and a client's words are written under it with the stars. For reviews, quotes,
// thanks. Props: title (the words), name, stars (1 to 5, 0 for none).
import {moment, plain, number, mix, out, glide, land, span, PI} from './_kit.js';

export const meta = {duration: 5, live: true, opens: true};
export const defaults = {title: 'The kitchen was ready a day early, and nobody had to be called twice', name: 'Clara, flat in the centre', stars: 5};

const star = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .44 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
export const mount = moment(defaults, {beats: [.1, .6, 1], leave: 3.35}, (k, p) => {
  const {C} = k, words = plain(p.title, 96).split(' '), stars = Math.round(Math.max(0, Math.min(5, number(p.stars))));
  return t => ({back(c) {
    const q = glide(span(t, .1, .6)) * (1 - glide(span(t, 3.35, .55))), a = out(span(t, .5, .3)) * (1 - out(span(t, 3.2, .2))), r = mix(1130, 250, q), y = mix(960, 520, q);
    k.box(c, 0, 0, 1080, 1920, C.light); if (q > 0) { c.globalAlpha = q; k.box(c, 0, 0, 1080, k.edge(560, 480), C.main); c.globalAlpha = 1; }
    c.save(); c.beginPath(); c.arc(540, y, r, 0, 2 * PI); c.clip(); const w = mix(1080, 560, q), h = mix(1920, 560, q); k.lv(540 - w / 2, y - h / 2, w, h, 0, 1); c.restore(); if (q > .02) { c.lineWidth = 14 * q; c.strokeStyle = C.light; c.beginPath(); c.arc(540, y, r, 0, 2 * PI); c.stroke(); }
    if (a <= 0) return; for (let i = 0; i < stars; i++) { const e = land(span(t, .6 + i * .08, .35)); if (e > 0) star(c, 540 + (i - (stars - 1) / 2) * 92, 850, 38 * e, C.mark); }
    const z = words.join(' ').length > 60 ? 104 : 124, rows = ['']; for (const word of words) { const next = `${rows.at(-1)} ${word}`.trim(); if (rows.at(-1) && k.width(c, next, z) > 900) rows.push(word); else rows[rows.length - 1] = next; }
    let n = 0; rows.slice(0, 5).forEach((row, i) => { c.globalAlpha = a * out(span(t, .8 + i * .16, .4)); k.text(c, row, 540, 1010 + i * k.sizeFor(z) * 1.08, z, C.dark, 'center', 920); n = i; });
    c.globalAlpha = a * out(span(t, 1.6, .3)); k.text(c, plain(p.name, 34), 540, 1010 + (n + 1) * k.sizeFor(z) * 1.08 + 30, 66, C.mute, 'center', 900); c.globalAlpha = 1;
  }});
});
