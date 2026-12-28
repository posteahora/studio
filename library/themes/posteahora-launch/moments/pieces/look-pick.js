// The same shot in the four looks of the theme, and one is picked: it opens to the whole frame. For "choose a style", "in your
// colours", "the same video, another mood". Props: names (five short ones, a title each: bolt, chat, paper, frame, one more), say
// (what the person answers, look talk), button (look ui), note (look cutout), lines (three short captions for the one that is
// picked). times: when the looks are shown, when one is picked.
import {H, stage, W} from '../../stage.js';

export const meta = {duration: 4.2, live: true, opens: true, person: true};
export const defaults = {names: ['Bolt', 'Chat', 'Paper', 'Frame', 'Thunder'], say: 'That one!', button: 'Use this one', note: 'I keep this one', lines: ['It is edited', 'from the chat', 'in minutes']};
const LOOKS = ['bolt', 'talk', 'cutout', 'ui', 'bolt'];

/** The shot in look i, under that look's name. */
const worn = (k, p, i, t, words = 0) => () => k.edit(LOOKS[i], {title: p.names[i], lines: p.lines, words, t});

export const mount = stage(defaults, {
  // the bolt changes one look for the next, then strikes the one that stays
  bolt: {
    draw(k, p, t) {
      const from = [.3, .75, 1.2, 1.65], away = k.glide(k.part(t, 2.1, .4)), open = k.glide(k.part(t, 3.25, .5));
      if (away <= 0) { const i = from.findLastIndex(at => t >= at); if (i < 0) k.raw(); else worn(k, p, i, t)(); const now = from.find(at => t >= at - .07 && t < at + .07); if (now !== undefined) k.bolt(540, k.mix(-400, 2300, (t - now + .07) / .14), 2300, k.L, .05); return; }
      const g = k.night.g; k.box(0, 0, W, H, g); k.poly([[0, 1100], [1080, 700], [1080, H], [0, H]], k.apart(g, k.V, k.D));
      const boxes = [[70, 170], [560, 130], [40, 1010], [530, 970]];
      for (const i of [1, 2, 3, 0]) {
        const [x, y] = boxes[i], box = [x, y, 450], placed = i === 3 ? k.grow(1 - away, box) : i ? [x + (i % 2 ? 1 : -1) * (1 - away) * 900, y + (i > 1 ? 1 : -1) * (1 - away) * 300, 450] : k.grow(open, [x - (1 - away) * 900, y - (1 - away) * 300, 450]), lean = .06 * (i ? 1 : 1 - open);
        k.saved(() => { k.c.transform(1, 0, -lean, 1, lean * (placed[1] + 400), 0); k.frame(placed, 0, worn(k, p, i, t, i ? 0 : open), {edge: !i && t > 2.75 ? 16 * (1 - open) : 0, colour: k.L}); });
      }
      if (t > 2.55 && open <= 0) k.bolt(300, k.mix(-300, 580, k.snap(k.part(t, 2.55, .2))), 420, k.L);
    },
    beats: [.3, 2.55],
  },
  // four messages round the person, a heart and an answer
  talk: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .6)), open = k.glide(k.part(t, 2.85, .7)); if (open >= 1) return worn(k, p, 1, t, 1)();
      k.box(0, 0, W, H, k.pale);
      [[0, 60, 190, 1, .65, k.L], [3, 700, 150, -1, .85, k.WH], [2, 50, 1090, 1, 1.05, k.V], [1, 690, 1130, -1, 1.25, k.V]].forEach(([i, x, y, side, at, fill], n) => { const sway = y + 10 * Math.sin(t * 3 + n); k.bubble(x - 20, sway - 20, 370, 627, fill, side, k.part(t, at, .4), () => k.frame([x, sway, 330], 44, worn(k, p, i, t)), 60); });
      if (open <= 0) k.frame(k.grow(small, [0, 0, 1080], [330, 500, 420]), small * 50, k.raw, {edge: small * 18});
      if (t > 1.75) {
        k.about(690, 1640, {size: k.land(k.part(t, 1.75, .35))}, () => { k.dot(690, 1640, 84, k.L); const c = k.c; c.translate(690, 1640); c.scale(1.5, 1.5); c.fillStyle = k.on(k.L); c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-60, -8, -28, -52, 0, -20); c.bezierCurveTo(28, -52, 60, -8, 0, 30); c.fill(); });
        const plate = k.apart(k.pale, k.D, k.WH); k.bubble(250, 1330, 420, 150, plate, 1, k.part(t, 2.1, .35), () => k.text(p.say, 460, 1434, 88, k.on(plate), {align: 'center', most: 350}));
      }
      if (open > 0) k.frame(k.grow(open, [690, 1130, 330]), 44 * (1 - open), worn(k, p, 1, t));
    },
    beats: [.65, 1.75],
  },
  // the looks are dragged past like cards; the one in the middle is taken
  ui: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .05, .5)), open = k.glide(k.part(t, 3.1, .6)), at = k.glide(k.part(t, .95, .4)) + k.glide(k.part(t, 1.75, .4)), g = k.night.g, wide = 560; if (open >= 1) return worn(k, p, 2, t, 1)();
      k.box(0, 0, W, H, g); k.c.fillStyle = k.on(g) === k.D ? k.grey(.8) : k.grey(.14); for (let y = 40; y < H; y += 80) for (let x = 40; x < W; x += 80) k.c.fillRect(x, y, 6, 6);
      [[0, null], [3, 3], [1, 1], [2, 2]].forEach(([i, look]) => {
        const away = i - at; if (Math.abs(away) > 1.8) return;
        const w = wide * (1 - .12 * Math.min(1, Math.abs(away))), box = [260 + away * 610 + (wide - w) / 2, 270 + (wide - w) * 8 / 9, w], middle = Math.round(at) === i && open < 1 && small >= 1;
        let placed = i === 2 ? k.grow(open, box) : i ? [box[0] + (i < 2 ? -1 : 1) * open * 900, box[1], w] : k.grow(small, [0, 0, 1080], [box[0] - open * 900, box[1], w]); if (i && small < 1) placed = [placed[0] + (1 - small) * 900, placed[1], placed[2]];
        k.frame(placed, 0, look === null ? k.raw : worn(k, p, look, t)); if (middle) k.selected([placed[0] - 18, placed[1] - 18, placed[2] + 36, placed[2] * 16 / 9 + 36]);
      });
      if (small >= 1) { k.faded(1 - open, () => k.pill(p.button, 310, 1335, 460, 140, t > 2.75 ? k.L : k.WH, k.pressed(t, 2.8))); k.follow(t, [[900, 1900, .4], [900, 860, .85], [260, 860, 1.35], [900, 860, 1.6], [260, 860, 2.15], [600, 1415, 2.65], [600, 1415, 3.1], [700, 2100, 3.5]]); }
    },
    beats: [.95, 2.8],
  },
  // a sheet of prints; a marker goes round one of them
  cutout: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .6)), open = k.glide(k.part(t, 2.8, .7)), g = k.field.g; if (open >= 1) return worn(k, p, 2, t, 1)();
      const places = [[70, 130, 0], [395, 130, 1], [720, 130, 3], [70, 770, null], [395, 770, 2], [720, 770, 4]];
      k.box(0, 0, W, H, g); k.leaf(28, 70, 1024, 1300, k.WH, 71);
      places.forEach(([x, y, look], i) => { if (look === null) { if (small >= 1) k.frame([x, y, 290], 0, k.raw); return; } const q = k.part(t, .5 + i * .09, .3); if (i === 4 && open > 0) return; k.faded(q * 3, () => k.frame([x, y - (1 - k.snap(q)) * 120, 290], 0, worn(k, p, look, t))); });
      const drawn = k.part(t, 1.7, .45); if (drawn > 0) k.line(k.range(Math.floor(60 * drawn) + 1).map(i => { const a = -1.9 + i / 60 * 6.7; return [540 + (212 + i * .3) * Math.cos(a), 1028 + (330 + i * .35) * Math.sin(a)]; }), k.V, 20);
      k.tag('cutout', p.note, 540, 1415, 124, k.L, k.part(t, 2.05, .35), 44);
      if (small < 1) k.frame(k.grow(small, [0, 0, 1080], [70, 770, 290]), 0, k.raw); if (open > 0) k.frame(k.grow(open, [395, 770, 290]), 0, worn(k, p, 2, t));
    },
    beats: [.5, 1.7],
  },
});
