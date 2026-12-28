// Three requests in a row, each seen at once on the person: the background, a title, captions. For "ask for one thing after
// another", for what an edit is made of. Props: asks (three, one to three words: the background first, then the title, then the
// captions), title, lines (three short captions). times: when each of the three is said.
import {stage} from '../../stage.js';

export const meta = {duration: 4.2, live: true, opens: true, person: true};
export const defaults = {asks: ['New background', 'Add a title', 'And captions'], title: '3 mistakes', lines: ['It is edited', 'from the chat', 'in minutes']};

/** The edited shot when the three are done at the seconds `at`. */
const done = (k, look, p, t, [a, b, c], long = .55) => k.edit(look, {open: k.glide(k.part(t, a, long)), title: p.title, shown: k.part(t, Math.max(b, a + long + .3), .35), settle: k.glide(k.part(t, a + long, .4)), lines: p.lines, words: k.part(t, c + .45, .3), t});

export const mount = stage(defaults, {
  // each request is a plate, and the bolt strikes it
  bolt: {
    draw(k, p, t) {
      const said = [.75, 1.95, 3]; done(k, 'bolt', p, t, said, .5);
      p.asks.forEach((ask, i) => {
        const at = [.1, 1.35, 2.45][i], hit = said[i], here = k.snap(k.part(t, at, .3)), away = k.part(t, hit + .3, .25) ** 3; if (t < at || away >= 1) return;
        k.move((1 - here) * 1200, away * 800, () => k.tag('bolt', ask, 540, 1380, 150, t > hit ? k.L : k.D, 1));
        if (t > hit - .12 && t < hit + .06) k.bolt(900, 1380 - 600 * (1 - k.part(t, hit - .12, .1)), 420, k.WH, .05);
      });
    },
    beats: [.75, 1.95, 3],
  },
  // each request is a message, and the answer is a tick
  talk: {
    draw(k, p, t) {
      const said = [.75, 1.95, 3]; done(k, 'talk', p, t, said, .65);
      p.asks.forEach((ask, i) => {
        const at = [.15, 1.4, 2.5][i], away = k.part(t, said[i] + .3, .22) ** 3; if (t < at || away >= 1) return;
        k.move(0, away * 800, () => { k.bubble(250, 1180, 740, 160, k.L, 1, k.part(t, at, .35), () => k.text(ask, 620, 1290, 96, k.on(k.L), {align: 'center', most: 640})); k.bubble(90, 1350, 170, 120, k.WH, -1, k.part(t, said[i] - .1, .3), () => k.check(175, 1412, 62, k.V), 44); });
      });
    },
    beats: [.75, 1.95, 3],
  },
  // three switches
  ui: {
    draw(k, p, t) {
      const said = [.85, 1.75, 2.6], away = k.glide(k.part(t, 2.95, .35)), here = k.snap(k.part(t, .05, .4)); done(k, 'ui', p, t, said, .6);
      if (away >= 1) return;
      k.move(0, (1 - here) * 860 + away * 900, () => {
        k.box(60, 1140, 960, 350, k.D, 44);
        p.asks.forEach((ask, i) => { const y = 1160 + i * 104, q = k.glide(k.part(t, said[i] - .1, .16)); k.box(85, y, 910, 96, k.grey(.09), 26); k.text(ask, 130, y + 68, 58, k.on(k.D), {weight: 700, most: 640}); k.box(800, y + 14, 150, 68, q > .5 ? k.L : k.grey(.3), 34); k.dot(k.mix(836, 914, q), y + 48, 26, q > .5 ? k.on(k.L) : k.WH); });
        k.follow(t, [[1150, 1950, .3], [880, 1215, .8], [880, 1215, 1.1], [880, 1319, 1.65], [880, 1319, 1.95], [880, 1423, 2.5], [880, 1423, 2.8], [1000, 1700, 3.2]]);
      });
    },
    beats: [.85, 1.75, 2.6],
  },
  // a list on paper, ticked with a marker
  cutout: {
    draw(k, p, t) {
      const said = [.7, 1.75, 2.7], away = k.part(t, 3.0, .35) ** 3, here = k.snap(k.part(t, .05, .35)); done(k, 'cutout', p, t, said, .5);
      if (away >= 1) return;
      k.move((1 - here) * 900, away * 900, () => k.about(540, 1310, {turn: .03 + (1 - here) * .3}, () => {
        k.leaf(90, 1145, 900, 335, k.WH, 61);
        p.asks.forEach((ask, i) => { const y = 1236 + i * 94, q = k.snap(k.part(t, said[i] - .12, .25)); k.c.strokeStyle = k.D; k.c.lineWidth = 7; k.c.strokeRect(140, y - 54, 62, 62); if (q > 0) k.saved(() => { k.c.beginPath(); k.c.rect(120, y - 84, 130 * q, 112); k.c.clip(); k.check(174, y - 28, 84, k.V); }); k.text(ask, 240, y, 68, k.D, {weight: 700, most: 700}); });
      }));
    },
    beats: [.7, 1.75, 2.7],
  },
});
