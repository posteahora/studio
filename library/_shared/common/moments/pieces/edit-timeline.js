// The shot goes into an editor: the pauses are cut out, captions and music are laid under it, and it comes back edited.
// For video tools, editors, "how I edit". Props: labels (the 3 steps), items (up to 4 pieces of the captions), title (the
// title that appears on the clip), note (the plate when it is done), value (the plate while it works), clips (2 pictures between the takes).
import {moment, SAMPLES, list, plain, out, glide, span, mix, mixAll, range, FULL} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {labels: ['pauses out', 'captions', 'music'], items: ['you do not', 'need to edit', 'to sell', 'today'], title: '3 MISTAKES', value: 'editing', note: 'done', clips: [SAMPLES[2], SAMPLES[5]]};

export const mount = moment(defaults, {beats: [1.1, 1.75, 2.25], leave: 3.3}, (k, p) => {
  const {C} = k, labels = list(p.labels, 3).map(s => plain(s, 26)), said = list(p.items, 4).map(s => plain(s, 18)).filter(Boolean), title = plain(p.title, 18), clips = list(p.clips, 2).map(src => k.show(src)), other = i => clips.length ? clips[i % clips.length] : null, r = k.lean ? 10 : 18;
  const takes = [[null, 150], [null, 90, true], [other(0), 170], [null, 110], [null, 70, true], [other(1), 150], [null, 190]], slots = [[40, 210], [262, 190], [464, 220], [696, 150]];
  return t => ({back(c) {
    const open = glide(span(t, .05, .6)) * (1 - glide(span(t, 3.3, .6))), cut = glide(span(t, 1.15, .45)), music = out(span(t, 2.25, .4)), done = Math.round(100 * glide(span(t, .6, 2.5)));
    k.box(c, 0, 0, 1080, 1920, C.dark); c.save(); c.translate(0, (1 - open) * 900); k.box(c, 0, 1240, 1080, 700, C.floor);
    for (const i of range(22)) k.box(c, 40 + i * 50, 1262, 4, i % 5 ? 14 : 28, C.mute);
    let x = 40; takes.forEach(([show, w, pause], i) => {
      const W = pause ? w * (1 - cut) : w;
      if (W > 2) { k.picture(c, show ? show.picture : k.live, x, 1310, W, 150, Math.min(r, W / 2), .5, .4, show ? 1 : 1 + i * .12); if (pause) { c.globalAlpha = .75 * span(t, .8, .2); k.box(c, x, 1310, W, 150, C.dark, Math.min(r, W / 2)); c.globalAlpha = 1; k.poly(c, [[x, 1310], [x + W * .3, 1310], [x + W, 1460], [x + W * .7, 1460]], C.main); } }
      x += W + (pause ? 8 * (1 - cut) : 8);
    });
    slots.forEach(([X, w], i) => { const e = said[i] ? out(span(t, 1.75 + i * .09, .35)) : 0; if (e <= 0) return; c.save(); c.translate(0, (1 - e) * 120); c.globalAlpha = e; k.box(c, X, 1482, w, 76, C.main, r); k.text(c, said[i], X + w / 2, 1537, 50, C.onMain, 'center', w - 16); c.restore(); });
    for (const i of range(86)) { const h = 14 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53)) * 78 * music; k.box(c, 40 + i * 9.6, 1650 - h / 2, 5, h, music > .05 ? C.light : C.mute); }
    const head = 60 + glide(span(t, .6, 2.6)) * 760; k.box(c, head, 1250, 8, 460, C.light); k.poly(c, [[head - 22, 1244], [head + 30, 1244], [head + 4, 1284]], C.light); c.restore();
    const place = mixAll(FULL, [262, 210, 556, 988], open), on = t > 2.2;
    if (on) k.edited(...place, 26 * open, t, {title, captions: said, open: out(span(t, 2.5, .35)) * (1 - span(t, 3.75, .2)), zoom: mix(1, 1.16, out(span(t, 2.2, .3)) * (1 - glide(span(t, 3.3, .6)))), words: t < 3.7}); else k.lv(...place, 26 * open);
    if (open > .9) {
      const working = done < 100; k.plate(c, working ? `${plain(p.value, 16)} ${done} %`.trim() : plain(p.note, 20), 60, 96, 86, working ? C.edge : C.main, working ? C.on(C.edge) : C.onMain);
      const now = working ? [1.1, 1.75, 2.25].filter(at => t > at).length - 1 : -1; if (now >= 0 && labels[now]) k.plate(c, labels[now], 540, 1070, 120, C.main, C.onMain, out(span(t, [1.1, 1.75, 2.25][now], .25)), 'center');
    }
  }});
});
