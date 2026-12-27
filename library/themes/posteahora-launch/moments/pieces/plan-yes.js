// The plan of the video comes first, the person says yes, and the video is there. For "nothing is made before you approve it",
// "you decide". Props: parts (four parts of the video, one word each), at (their times, "0:03"), titles (what is written in the
// last three of them), plan and yes (look talk: the plan's heading, the person's answer), ask and approved (the question or the
// button, and the same after the yes), title and lines (the finished video: over the head, three short captions).
// times: when the plan is shown, when it is approved.
import {H, stage, W} from '../../stage.js';

export const meta = {duration: 4.2, live: true, opens: true, person: true};
export const defaults = {parts: ['Hook', 'Zoom', 'Figure', 'Ending'], at: ['0:00', '0:03', '0:07', '0:12'], titles: ['3 mistakes', 'The result', 'Try it'], plan: 'Your plan', yes: 'Go', ask: 'Approve it?', approved: 'Approved', title: '3 mistakes', lines: ['It is edited', 'from the chat', 'in minutes']};

/** Part i of the plan as a picture: the first is the shot as it was filmed. */
const still = (k, p, i) => i ? () => k.edit(['bolt', 'ui', 'talk'][i - 1], {title: p.titles[i - 1]}) : k.raw;
const video = (k, look, p, t, open) => () => k.edit(look, {title: p.title, lines: p.lines, words: open >= 1 ? 1 : 0, t});

export const mount = stage(defaults, {
  // four plates; the bolt strikes the question and they light up
  bolt: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .6)), open = k.glide(k.part(t, 2.75, .65)), hit = k.part(t, 2.3, .2) ** 3, g = k.night.g, view = k.smaller(.82, 190, 215), first = [130, 194, 162], one = k.apart(g, k.V, k.D), two = one === k.V ? k.V2 : k.grey(.12); if (open >= 1) return video(k, 'bolt', p, t, 1)();
      k.box(0, 0, W, H, g);
      view.draw(() => {
        p.parts.forEach((name, i) => {
          const y = 200 + i * 330, here = k.snap(k.part(t, .45 + i * .14, .35)), lean = i % 2 ? 26 : -26; if (i ? here <= 0 : small < 1) return;
          const fill = hit >= 1 && t < 2.6 + i * .03 ? k.L : i % 2 ? two : one;
          k.move(i ? (1 - here) * 1300 : 0, 0, () => { k.poly([[60 + lean, y], [1040 + lean, y - 30], [1000 - lean, y + 270], [30 - lean, y + 290]], fill); k.text(name, 450, y + 142, 104, k.on(fill), {most: 470}); k.text(p.at[i], 450, y + 222, 62, fill === k.L ? k.on(fill) : k.hi(fill), {weight: 700, most: 470}); k.frame([130, y - 6, 162], 0, still(k, p, i), {edge: 9}); });
        });
        const here = k.snap(k.part(t, 1.35, .35)); if (t > 1.35) k.move((1 - here) * 1200, 0, () => k.tag('bolt', hit >= 1 ? p.approved : p.ask, 540, 1650, 158, hit >= 1 ? k.L : k.WH, 1));
        if (hit > 0 && t < 2.62) k.bolt(860, k.mix(-500, 1440, hit), 560, hit >= 1 ? k.WH : k.L, .05);
      });
      if (small < 1) k.frame(k.grow(small, [0, 0, 1080], view.at(first)), 0, k.raw); if (open > 0) k.frame(k.grow(open, view.at(first)), 0, video(k, 'bolt', p, t, open), {edge: 10 * (1 - open), colour: k.L});
    },
    beats: [.45, 2.3],
  },
  // the plan is a message, the yes is the answer
  talk: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .55)), open = k.glide(k.part(t, 2.8, .7)), up = k.glide(k.part(t, 1.55, .45)) * 130, g = k.field.g, view = k.smaller(.86, 100, 205); if (open >= 1) return video(k, 'talk', p, t, 1)();
      k.box(0, 0, W, H, g);
      view.draw(() => {
        k.move(0, -up, () => k.bubble(60, 230, 900, 1190, k.WH, -1, k.part(t, .45, .45), () => {
          k.text(p.plan, 130, 345, 84, k.D, {most: 760});
          p.parts.forEach((name, i) => { const y = 390 + i * 245, q = k.snap(k.part(t, .7 + i * .13, .3)); k.faded(q, () => k.move((1 - q) * 80, 0, () => { k.box(110, y, 800, 225, i % 2 ? k.tint : k.grey(.95), 36); k.frame([140, y + 8, 118], 18, still(k, p, i)); k.text(name, 310, y + 108, 78, k.on(i % 2 ? k.tint : k.grey(.95)), {most: 560}); k.text(p.at[i], 310, y + 178, 54, k.V, {weight: 700, most: 560}); })); });
        }, 80));
        k.bubble(600, 1490, 400, 200, k.L, 1, k.part(t, 1.75, .35), () => k.text(p.yes, 800, 1628, 128, k.on(k.L), {align: 'center', most: 320}), 80);
        if (t > 2.25) k.bubble(70, 1560, 260, 150, k.WH, -1, k.part(t, 2.25, .25), () => k.waiting(200, 1642, t, k.V), 60);
      });
      if (small < 1) k.frame(k.grow(small, [0, 0, 1080], view.at([140, 398, 118])), small * 16, k.raw); if (open > 0) k.frame(k.grow(open, view.at([140, 268, 118])), 16 * (1 - open), video(k, 'talk', p, t, open));
    },
    beats: [.45, 1.75],
  },
  // the parts are joined by wires, and a button approves them
  ui: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .05, .6)), open = k.glide(k.part(t, 2.85, .7)), yes = t > 1.95, g = k.paper.g, places = [[90, 140], [640, 250], [90, 870], [640, 980]], w = 350, view = k.smaller(.78, 140, 190), c = k.c; if (open >= 1) return video(k, 'ui', p, t, 1)();
      k.box(0, 0, W, H, g); c.fillStyle = k.on(g) === k.D ? k.grey(.82) : k.grey(.16); for (let y = 40; y < H; y += 80) for (let x = 40; x < W; x += 80) c.fillRect(x, y, 6, 6);
      view.draw(() => {
        const wires = k.part(t, .7, .7) * 3;
        ['M440 470C530 470 550 580 640 580', 'M840 872C840 1030 290 710 290 870', 'M440 1200C530 1200 550 1310 640 1310'].forEach((way, i) => { const q = Math.min(1, wires - i); if (q > 0) k.saved(() => { c.strokeStyle = yes ? k.paper.o : k.grey(.55); c.lineWidth = 12; c.setLineDash([800 * q, 2000]); c.stroke(new Path2D(way)); }); });
        places.forEach(([x, y], i) => {
          const q = k.part(t, .45 + i * .13, .35), lit = yes && t > 1.95 + i * .08; if (i ? q <= 0 : small < 1) return;
          k.about(x + w / 2, y + 311, {size: i ? k.land(q) : 1}, () => { k.frame([x, y, w], 26, still(k, p, i), {edge: 12, colour: lit ? k.L : k.on(g)}); k.pill(p.parts[i], x + 20, y + 506, 260, 92, k.D); if (lit) { k.dot(x + w - 50, y + 56, 42, k.L); k.check(x + w - 50, y + 58, 42, k.on(k.L)); } });
        });
        const here = k.snap(k.part(t, 1, .35));
        if (t > 1) { k.faded(1 - open, () => k.pill(yes ? p.approved : p.ask, 230, 1660 + (1 - here) * 700, 620, 170, yes ? k.V : k.apart(g, k.D, k.V), k.pressed(t, 1.88))); k.follow(t, [[1100, 2300, 1.1], [700, 1750, 1.8], [700, 1750, 2.1], [1300, 2300, 2.6]]); }
      });
      if (small < 1) k.frame(k.grow(small, [0, 0, 1080], view.at([90, 140, w])), small * 20, k.raw); if (open > 0) k.frame(k.grow(open, view.at([90, 140, w])), 20 * (1 - open), video(k, 'ui', p, t, open));
    },
    beats: [.45, 1.95],
  },
  // prints on a table, and a stamp
  cutout: {
    draw(k, p, t) {
      const small = k.glide(k.part(t, .1, .6)), open = k.glide(k.part(t, 2.8, .65)), hit = k.part(t, 1.95, .17) ** 3, g = k.field.g === k.V ? k.V3 : k.field.g, view = k.smaller(.79, 90, 195), w = 390, first = [80, 120, w]; if (open >= 1) return video(k, 'cutout', p, t, 1)();
      k.box(0, 0, W, H, g); const shake = t > 2.12 && t < 2.35 ? Math.sin(t * 120) * 14 * (2.35 - t) / .23 : 0;
      k.move(shake, shake * .6, () => view.draw(() => {
        [[80, 120, -.04], [590, 90, .03], [70, 985, .03], [585, 1010, -.035]].forEach(([x, y, turn], i) => {
          const q = k.snap(k.part(t, .45 + i * .17, .3)); if (i ? q <= 0 : small < 1) return;
          k.faded(i ? q * 2 : 1, () => k.about(x + w / 2, y + 345, {turn, size: i ? k.mix(1.5, 1, q) : 1}, () => { k.raised(() => k.box(x - 18, y - 18, w + 36, 818, k.WH)); k.frame([x, y, w], 0, still(k, p, i)); k.box(x - 18, y + 693, w + 36, 107, k.WH); k.text(p.parts[i], x + w / 2, y + 770, 74, k.D, {align: 'center', most: w - 10}); k.about(x + w / 2, y - 14, {turn: .06}, () => k.faded(i % 2 ? .88 : .7, () => k.box(x + w / 2 - 70, y - 40, 140, 52, i % 2 ? k.L : k.WH))); }));
        });
        if (hit > 0) k.faded(hit * 2 * (1 - k.part(t, 2.8, .2)), () => k.about(540, 960, {turn: -.13, size: k.mix(2.6, 1, hit)}, () => { k.box(110, 835, 860, 250, k.V, 24); k.c.strokeStyle = k.on(k.V); k.c.lineWidth = 12; k.c.beginPath(); k.c.roundRect(136, 861, 808, 198, 14); k.c.stroke(); k.text(p.approved.toLocaleUpperCase(), 540, 1010, 142, k.on(k.V), {align: 'center', most: 740}); }));
      }));
      if (small < 1) k.frame(k.grow(small, [0, 0, 1080], view.at(first)), 0, k.raw, {turn: -.04 * small}); if (open > 0) k.frame(k.grow(open, view.at(first)), 0, video(k, 'cutout', p, t, open), {turn: -.04 * (1 - open)});
    },
    beats: [.45, 1.95],
  },
});
