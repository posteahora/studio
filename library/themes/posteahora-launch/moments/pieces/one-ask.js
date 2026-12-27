// One request, and the whole shot is edited while the person goes on talking. For "I only ask", "in one line", a before and after.
// Props: ask (the request, two to four words), title (what is written over the head afterwards), lines (three short captions),
// app (look ui: the chat's name). times: when the request is said, when the shot changes. Lay the entry over a stretch with the face in it.
import {halves} from '../../film.js';
import {H, stage, W} from '../../stage.js';

export const meta = {duration: 4.2, live: true, opens: true, person: true};
export const defaults = {ask: 'Make it a reel', title: '3 mistakes', lines: ['It is edited', 'from the chat', 'in minutes'], app: 'Claude Code'};

export const mount = stage(defaults, {
  // the bolt falls into the request, grows and lets the edited shot through
  bolt: {
    draw(k, p, t) {
      const hit = k.part(t, 1.35, .16), q = k.part(t, 1.5, .7), away = k.part(t, 1.5, .35), here = k.snap(k.part(t, .1, .4));
      const edited = () => k.edit('bolt', {title: p.title, shown: k.part(t, 2.35, .4), lines: p.lines, words: k.part(t, 2.65, .35), settle: k.glide(k.part(t, 2.05, .45)), t});
      if (q >= 1) return edited();
      k.raw();
      if (q > 0) { const h = k.mix(200, 9800, q ** 2.2), y = k.mix(1230, 900, k.snap(q)); k.bolt(540, y, h + 190, k.L, .02); k.insideBolt(540, y, h, .02, edited); }
      if (away < 1) k.move((1 - here) * -1200, away ** 3 * 900, () => { k.poly([[70, 1170], [1010, 1130], [960, 1380], [40, 1400]], k.D); k.bolt(160, 1270, 150, hit > 0 ? k.WH : k.hi(k.D)); k.text(k.typed(p.ask, t, .35), 250, 1310, 112, k.on(k.D), {most: 660, of: p.ask}); });
      if (hit > 0 && hit < 1) k.bolt(560, k.mix(-900, 1230, hit ** 3), 900, k.L, .05);
    },
    beats: [.35, 1.5],
  },
  // the shot is sent as a message, the answer is the reel, and it opens to the whole frame
  talk: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .6)), open = k.glide(k.part(t, 2.45, .75)), up = k.glide(k.part(t, 1.35, .55)) * 760, from = [110, 560, 560];
      const edited = {title: p.title, lines: p.lines, words: 1, t};
      if (open >= 1) return k.edit('talk', edited);
      k.box(0, 0, W, H, k.pale);
      k.move(0, -up, () => {
        if (small >= 1) k.bubble(570, 200, 440, 720, k.V, 1, 1, undefined, 70);
        k.frame(k.grow(small, [0, 0, 1080], [610, 240, 360]), small * 44, k.raw);
        k.bubble(300, 1010, 710, 170, k.V, 1, k.part(t, .7, .35), () => k.text(p.ask, 655, 1125, 92, k.on(k.V), {align: 'center', most: 620}));
      });
      if (t > 1.3 && t < 1.95) k.bubble(70, 1240 - up, 330, 170, k.WH, -1, k.part(t, 1.3, .3), () => k.waiting(235, 1330 - up, t, k.grey(.55)));
      if (t >= 1.95) {
        const box = k.grow(open, from), e = k.mix(44, 0, open);
        k.about(70 * (1 - open), 1640 * (1 - open), {size: k.land(k.part(t, 1.95, .4))}, () => { k.bubbleShape(box[0] - e, box[1] - e, box[2] + 2 * e, box[2] * 16 / 9 + 2 * e, 80 * (1 - open) + .1, -1, k.WH); k.frame(box, 50 * (1 - open), () => k.edit('talk', edited)); });
      }
    },
    beats: [.7, 1.95],
  },
  // the request is typed, the button is pressed, and a bright edge runs down the selected shot
  ui: {
    draw(k, p, t) {
      const open = k.glide(k.part(t, 1.75, 1)), away = k.glide(k.part(t, 2.75, .4)), here = k.snap(k.part(t, .05, .45));
      k.edit('ui', {open, title: p.title, shown: k.part(t, 2.95, .35), lines: p.lines, words: k.part(t, 3.1, .3), settle: k.glide(k.part(t, 2.7, .4)), t});
      if (t > 1.7 && t < 2.9) k.faded(1 - k.part(t, 2.75, .15), () => k.selected([24, 24, 1032, 1872], k.L, 14, 52));
      if (away >= 1) return;
      k.move(0, (1 - here) * 760 + away * 860, () => {
        k.box(50, 1150, 980, 300, k.D, 44); k.text(p.app, 100, 1225, 44, k.grey(.6), {weight: 700, most: 700});
        k.text(k.typed(p.ask, t, .4, 20) + (Math.floor(t * 3) % 2 && t < 1.4 ? '|' : ''), 100, 1370, 86, k.on(k.D), {weight: 700, most: 700, of: `${p.ask}|`});
        k.about(925, 1340, {size: k.pressed(t, 1.55)}, () => { k.box(857, 1272, 136, 136, k.L, 36); k.line([[925, 1374], [925, 1306]], k.on(k.L), 16); k.line([[895, 1334], [925, 1304], [955, 1334]], k.on(k.L), 16); });
        if (t > .9) k.follow(t, [[1200, 1900, .9], [935, 1350, 1.5], [935, 1350, 1.8], [1000, 1800, 2.4]]);
      });
    },
    beats: [.4, 1.75],
  },
  // the request is a note stuck to the shot; the shot is peeled off and the edited one is under it
  cutout: {
    draw(k, p, t) {
      const q = k.glide(k.part(t, 1.35, 1.05)), rows = halves(p.ask);
      const note = () => {
        const here = k.snap(k.part(t, .25, .25)); if (here <= 0) return;
        k.about(540, 1290, {turn: k.mix(.25, -.05, here), size: k.mix(1.6, 1, here)}, () => k.faded(here, () => {
          k.raised(() => k.box(140, 1130, 800, 310, k.L), 30); const typed = k.typed(p.ask, t, .35, 16), first = rows[0].length;
          if (rows[0]) k.text(typed.slice(0, first), 540, 1262, 108, k.on(k.L), {align: 'center', most: 720, of: rows[0]});
          k.text(typed.slice(first ? first + 1 : 0), 540, rows[0] ? 1382 : 1330, 108, k.on(k.L), {align: 'center', most: 720, of: rows[1]});
          k.faded(.7, () => k.box(430, 1095, 220, 70, k.WH));
        }));
      };
      if (q <= 0) { k.raw(); note(); return; }
      k.edit('cutout', {title: p.title, shown: k.part(t, 2.5, .4), lines: p.lines, words: k.part(t, 2.8, .3), settle: k.glide(k.part(t, 2.1, .45)), t});
      if (q < 1) k.peel(q, () => { k.raw(); note(); });
    },
    beats: [.25, 1.35],
  },
});
