// One clip goes to every network, or fills the week: cards that fly out of the bolt, the brand's sign sending bubbles out, switches turned on
// by the cursor and one large button, a paper calendar whose doors open. For publishing everywhere, planning, "it runs by itself".
// Props: items (the clip; look cutout shows up to six, one a day), title (the line under it, looks bolt and talk), nets (one to four names), button
// and sent (what the button says before and after the click, look ui), days (six, short) and week (the line under them, look cutout).
// times: when they fly out (bolt, talk), when the button is pressed (ui), when the first door opens (cutout).
import {POSTS} from '/library/_shared/samples.js';
import {networkOf} from '../../charts.js';
import {PI, arrive, clamp, fall, glide, ground, land, mix, part, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true};
export const defaults = {items: POSTS.slice(0, 6).map(src => ({src})), title: 'One clip, four networks', nets: ['Instagram', 'TikTok', 'YouTube', 'Facebook'], button: 'Publish', sent: 'Published', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], week: 'The week is ready'};

/** The sign of a network, or the first letter of one the theme has no sign for. */
const sign = (k, c, name, x, y, size, fill, back) => { const i = networkOf(name); if (i >= 0) k.net(c, i, x, y, size, fill, back); else k.text(c, name.slice(0, 1).toUpperCase(), x, y + size * 15, size * 42, fill, 'center'); };
const PLACES = [[], [[0, -1.2, 0]], [[-2.75, 1.4, .3], [2.75, .9, -.3]], [[-2.75, 4.9, .3], [2.75, 4.4, -.3], [0, -2.1, 0]], [[-2.75, 4.9, .3], [2.75, 4.4, -.3], [-2.75, -2, .3], [2.75, -2.5, -.3]]];

export const mount = solid(defaults, {
  bolt: {
    beats: [.7],
    build(k, p, s) {
      const nets = p.nets.filter(Boolean), places = PLACES[nets.length], bolt = k.bolt(8.6, 1.2, k.L, .12), item = k.item(0), clip = k.map(390, 600, c => k.reel(c, item, 390, 600, false), {live: k.moves(item)}); s.scene.add(bolt); k.wall(-4, .35);
      const cards = nets.map((name, i) => { const card = k.slab(3.9, 6, .5, clip, i % 2 ? k.V3 : k.V, {r: .1}), badge = k.slab(1.7, 1.7, .7, k.map(170, 170, c => { k.box(c, 0, 0, 170, 170, k.D); sign(k, c, name, 85, 85, 2.6, k.L, k.D); }, {q: 1.5}), k.V, {r: .12}); badge.position.set((i % 2 ? 1 : -1) * .95, i < 2 ? -2.2 : 2.2, .7); const one = s.group(card, badge); s.scene.add(one); return {one, badge, at: places[i]}; });
      return (t, now) => {
        s.size(bolt, land(part(t, 0, .5)) * mix(1.25, .62, glide(part(t, .6, .5)))); bolt.rotation.set(0, mix(-3.2, .4, arrive(part(t, 0, 1.1))) + .25 * Math.sin(now * 2), .1); bolt.position.set(0, 1.3, 3.4);
        cards.forEach(({one, badge, at: [x, y, r]}, i) => { const q = land(part(t, .7 + i * .12, .5)), side = i % 2 ? -1 : 1; one.visible = t > .7 + i * .12; one.position.set(x * q, mix(1.3, y, q), mix(-3, 0, q)); s.size(one, .4 + .6 * q); one.rotation.set(0, r - (1 - q) * side * 2 + .08 * Math.sin(now * 1.7 + i), -side * .03); s.size(badge, land(part(t, 1.35 + i * .16, .35))); });
        s.camera.position.z = 28; return {lift: 110, back: ground(k, k.field.g === k.V ? k.V2 : k.field.g, [[[0, 0], [1080, 0], [1080, 560], [560, 900], [660, 640], [0, 1100]], k.field.g === k.V ? k.V : k.grey(.12)]), front: c => k.title(c, p.title, 1405, 122, k.L, arrive(part(t, 2, .35)))};
      };
    },
  },
  talk: {
    beats: [1.1],
    build(k, p, s) {
      const sun = k.logo(7.4, 1.5), looks = [[-3, 6.9, k.V, k.V2, -1], [3, 6.3, k.L, k.L2, 1], [3, -3.1, k.D, k.grey(.2), 1], [-3, -3.6, k.V3, k.V, -1]]; s.scene.add(sun); k.wall(-3, .12);
      const bubbles = p.nets.map((name, i) => { if (!name) return null; const [x, y, fill, dark, side] = looks[i], one = k.solid(k.bubble(2.9, 2.6, .95, side, .9), 2.9, 2.6, .7, k.map(290, 260, c => { k.box(c, 0, 0, 290, 260, fill); sign(k, c, name, 145, 130, 3.9, k.on(fill), fill); }, {q: 1.4}), dark); s.scene.add(one); return {one, x, y, i}; }).filter(Boolean);
      return (t, now) => {
        s.size(sun, mix(.2, 1, land(part(t, 0, .6)))); sun.position.set(0, 1.5, 0); sun.rotation.set(.05, mix(-4.2, .32, arrive(part(t, 0, 1))) - .5 * part(now, 1, 2.6), 0); s.size(sun.bolt, 1 + .14 * Math.sin(part(t, .95, .35) * PI));
        for (const {one, x, y, i} of bubbles) { const q = land(part(t, 1.1 + i * .14, .45)); one.visible = q > 0; s.size(one, q); one.position.set(x * mix(.3, 1, q), 1.5 + (y - 1.5) * mix(.3, 1, q) + .12 * Math.sin(now * 2.4 + i), 2); one.rotation.set(0, (x > 0 ? -.3 : .3) + .12 * Math.sin(now * 2 + i * 2), 0); }
        s.camera.position.z = 30; return {lift: 130, back: ground(k, k.paper.g), front: c => k.title(c, p.title, 1415, 140, k.V, part(t, 1.9, .45))};
      };
    },
  },
  ui: {
    beats: [2.05],
    build(k, p, s) {
      const {T} = s, panel = s.group(), nets = p.nets.filter(Boolean), body = k.slab(8.4, 12.6, 1, k.grey(.12), k.shadow, {r: .9}); body.front.receiveShadow = true; panel.add(body); s.scene.add(panel); k.wall(-5, .35); const rowOf = i => 4.7 - i * 2.1;
      const rows = nets.map((name, i) => {
        const y = rowOf(i), back = k.grey(.2), row = k.slab(7.4, 1.75, .25, k.map(740, 175, c => { k.box(c, 0, 0, 740, 175, back); sign(k, c, name, 90, 88, 2.2, k.WH, back); k.text(c, name, 160, 108, 62, k.WH, 'left', {body: true, fit: 330}); }, {q: 1.4}), k.D, {r: .4}); row.front.receiveShadow = true;
        const off = k.slab(1.9, 1, .2, k.grey(.07), k.D, {r: .5}), on = k.slab(1.9, 1, .2, k.L, k.L2, {r: .5}), knob = new T.Mesh(new T.CylinderGeometry(.44, .44, .55, 32), s.material(k.WH)); knob.rotation.x = PI / 2; knob.castShadow = true;
        panel.add(s.put(row, 0, y, .62), s.put(off, 2.45, y, .85), s.put(on, 2.45, y, .86), s.put(knob, 2.45, y, 1.15)); return {on, off, knob};
      });
      const face = (words, fill, ink, ticked) => k.map(740, 220, c => { k.box(c, 0, 0, 740, 220, fill); k.text(c, words, ticked ? 414 : 370, 146, 100, ink, 'center', {fit: ticked ? 480 : 620}); if (ticked) k.check(c, 110, 112, 80, ink); }, {q: 1.4}), before = face(p.button, k.L, k.on(k.L)), after = face(p.sent, k.WH, k.V, true), button = k.slab(7.4, 2.2, 1.2, before, k.L2, {r: .6}); panel.add(button);
      const arrow = [[0, 0], [0, -3], [.8, -2.3], [1.4, -3.6], [2, -3.3], [1.4, -2.1], [2.4, -2]].map(([x, y]) => [x * .8, y * .8]), tip = k.cover(k.shape(arrow.map(([x, y]) => [x * .8 + .12, y * .8 - .28])), 1, 1, k.D), cursor = s.group(k.solid(k.shape(arrow), 1, 1, .45, null, k.WH, {bevel: .1}), tip); tip.position.z = .24; panel.add(cursor); const last = Math.max(0, nets.length - 1);
      return (t, now) => {
        panel.position.set(0, .9 - (1 - arrive(part(t, 0, .7))) * 17, -.5); panel.rotation.set(-.34, mix(.62, .2, part(now, 0, 3.8)), .03); rows.forEach(({on, off, knob}, i) => { const q = glide(part(t, .75 + i * .25, .2)); on.visible = q > .5; off.visible = q <= .5; knob.position.x = mix(2, 2.9, q); });
        const press = part(t, 2.05, .12) - part(t, 2.25, .2), down = glide(part(t, 1.65, .35)); cursor.visible = t > .35; cursor.position.set(mix(2.6, 1.6, down), mix(rowOf(clamp((t - .6) / .25, 0, last)), -4.4, down) - 9 * fall(part(t, 2.5, .5)), mix(2, 2.3, down) - press * .75);
        button.position.set(0, -4.55, .95 - press * .75); button.front.material.map = t > 2.25 ? after : before; return {back: ground(k, k.field.g)};
      };
    },
  },
  cutout: {
    beats: [.55],
    build(k, p, s) {
      const board = s.group(), sheet = k.sheet(9.2, 13.8, k.print(920, 1380, 40, (c, w, h) => k.box(c, 0, 0, w, h, k.V), {margin: 22, q: 1})); board.add(sheet); s.scene.add(board); k.wall(-1.6, .18);
      const doors = p.days.map((name, i) => {
        if (!name) return null; const side = i % 2 ? 1 : -1, x = side * 2.1, y = 4.35 - Math.floor(i / 2) * 4.25, item = k.item(i), fill = [k.L, k.WH, k.V3][i % 3]; board.add(s.put(k.sheet(3.6, 3.75, k.print(360, 375, i + 20, (c, w, h) => k.photo(c, item, 0, 0, w, h), {margin: 12, q: 1.5, live: k.moves(item)})), x, y, .06));
        const hinge = s.group(), front = k.sheet(3.6, 3.75, k.print(360, 375, i + 30, (c, w, h) => { k.box(c, 0, 0, w, h, fill); k.text(c, name, w / 2, h / 2 + 38, 112, k.on(fill), 'center', {fit: 290}); }, {margin: 12}), .25, 0, {one: true}), back = k.sheet(3.6, 3.75, k.print(360, 375, i + 30, (c, w, h) => { k.box(c, 0, 0, w, h, k.WH); k.bolt2(c, w / 2, h / 2, 190, k.pale); }, {margin: 12, q: 1}), -.25, 0, {one: true});
        back.rotation.y = PI; back.position.x = front.position.x = -side * 1.8; hinge.add(front, back); board.add(s.put(hinge, x + side * 1.8, y, .12)); return {hinge, side, i};
      }).filter(Boolean);
      return (t, now) => {
        const here = arrive(part(t, 0, .6)); board.position.set(0, 2 + (1 - here) * 17, -1); board.scale.setScalar(.8); board.rotation.set(-.05, mix(-.3, .18, part(now, 0, 3.8)), mix(.1, .02, here));
        for (const {hinge, side, i} of doors) { const q = land(part(t, .55 + i * .24, .5)); hinge.rotation.y = side * (q * 2.3 + Math.sin(now * 3 + i) * .04 * q); } return {back: ground(k, k.pale), front: c => k.title(c, p.week, 1420, 122, k.L, part(t, 2.1, .45))};
      };
    },
  },
});
