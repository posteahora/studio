// The camera pulls back from the shot: it is one of four, then one of sixteen, each cut and titled its own way. For "one shoot,
// a month of videos". Props: items (up to 8 titles on the tiles), title (the plate at the end).
import {moment, list, plain, out, glide, span, mix, range} from './_kit.js';

export const meta = {duration: 4, live: true, opens: true};
export const defaults = {items: ['3 MISTAKES', 'DO NOT DO IT', 'MY ROUTINE', 'BEFORE', 'THE PRICE', 'WORTH IT?', 'STEP 1', 'FREE'], title: '1 take, 16 videos'};

const LOOKS = [null, 'grayscale(1)', 'sepia(.5) saturate(1.5)', 'contrast(1.25) saturate(1.3)', 'saturate(.4) brightness(1.1)'], GAP = 16;
export const mount = moment(defaults, {beats: [.3, 1.15, 1.95], leave: 3.25}, (k, p) => {
  const {C} = k, titles = list(p.items, 8).map(s => plain(s, 16)).filter(Boolean), tones = [[C.main, C.onMain], [C.light, C.dark], [C.dark, C.light]];
  return t => ({back(c) {
    const four = glide(span(t, .3, .6)), all = glide(span(t, 1.15, .7)), back = glide(span(t, 3.25, .6)), scale = mix(mix(mix(1, .5, four), .25, all), 1, back);
    const x0 = mix(mix(mix(540, 1080 + GAP, four), 2160 + GAP * 2.5, all), 540, back), y0 = mix(mix(mix(960, 1920 + GAP, four), 3840 + GAP * 2.5, all), 960, back);
    k.box(c, 0, 0, 1080, 1920, C.dark); c.save(); c.translate(540, 960); c.scale(scale, scale); c.translate(-x0, -y0);
    for (const y of range(4)) for (const x of range(4)) {
      const i = y * 4 + x; if ((x > 1 || y > 1) && t < 1.1 || i && t < .25) continue;
      const px = x * (1080 + GAP * 2), py = y * (1920 + GAP * 2), tone = tones[i % 3]; c.save(); if (i && LOOKS[i % 5]) c.filter = LOOKS[i % 5]; k.lv(px, py, 1080, 1920, 0, i ? 1 + i * 7 % 4 * .06 : 1); c.restore();
      if (i && titles.length) { c.save(); c.translate(px, py); k.plate(c, titles[i % titles.length], 90, 1270, 220, ...tone); c.restore(); }
    }
    c.restore(); if (back < .02) k.plate(c, plain(p.title, 26), 540, 870, 180, C.main, C.onMain, out(span(t, 1.95, .35)), 'center');
  }});
});
