// Many videos at once: a wall split by the bolt, a chat that answers every request with a reel, a timeline as long as the frame, lines
// of prints on pegs. For "a month of videos", "twenty from one clip", an editor's work.
// Props: items (3 to 20 of {src, name, text}: the user's own reels, photos or clips), title (looks bolt and cutout), asks (look talk:
// three short requests). times: when the wall splits (bolt) or when each request is written (talk).
import {PICTURES} from '/library/_shared/scene3d.js';
import {arrive, clamp, fall, glide, ground, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true};
export const defaults = {title: '20 videos from one clip', asks: ['Make three reels', 'One a bit shorter', 'That is the one'], items: ['Three mistakes', 'Before and after', 'How we do it', 'Start today', 'Made by hand', 'A house recipe'].map((text, i) => ({src: PICTURES[i], name: ['north.homes', 'studio.75', 'north.cafe', 'clara.cooks', 'south.bags', 'bread.salt'][i], text}))};

export const mount = solid(defaults, {
  bolt: {
    beats: [1.05],
    build(k, p, s) {
      const left = s.group(), right = s.group(), wall = s.group(left, right), maps = p.items.map(item => k.reelMap(item)), cut = [3, 2, 3, 2], cards = [];
      for (const r of range(4)) for (const c of range(5)) { const card = k.slab(2.5, 4.4, .45, maps[(r * 5 + c + r) % maps.length], (r + c) % 3 ? k.grey1 : k.V, {r: .12}); s.put(card, (c - 2) * 2.68, (1.5 - r) * 4.6); (c < cut[r] ? left : right).add(card); cards.push(card); }
      const bolt = k.bolt(11.5, 1.2, k.L, .12); s.scene.add(wall, bolt); k.wall(-9, .4);
      return t => {
        cards.forEach((card, i) => { card.rotation.y = (1 - arrive(part(t, i % 5 * .05 + Math.floor(i / 5) * .04, .5))) * 1.5; });
        const open = arrive(part(t, 1.05, .7)), struck = land(part(t, 1, .45)); wall.rotation.set(.06, -.22 + .1 * part(t, 0, 3), -.05); wall.scale.setScalar(mix(1.02, 1.1, part(t, 0, 1)) - .26 * open);
        left.position.set(-2.5 * open, .5 * open, open); left.rotation.set(0, .5 * open, .06 * open); right.position.set(2.5 * open, -.5 * open, open); right.rotation.set(0, -.5 * open, .06 * open);
        bolt.position.set(0, .8 + (1 - struck) * 16, 1.5); bolt.rotation.set(0, mix(-.9, .35, arrive(part(t, 1, 1.2))) - .25 * part(t, 1.7, 1.6), .12);
        return {back: ground(k, k.night.g, [[[0, 1980], [0, 1500], [620, 1250], [520, 1450], [1080, 1180], [1080, 1980]], k.V]), front: c => k.title(c, p.title, 1400, 128, k.WH, arrive(part(t, 1.55, .35)))};
      };
    },
  },
  talk: {
    beats: [0, .95, 1.95],
    build(k, p, s) {
      const thread = s.group(), things = []; s.scene.add(thread);
      const add = (thing, w, h, y, side, at) => { const pivot = s.group(thing); pivot.position.set(side * 4.5, y - h / 2, 0); thing.position.set(-side * w / 2, h / 2, 0); thread.add(pivot); things.push({pivot, side, at}); };
      p.asks.forEach((words, i) => { if (words) add(k.said(words, 6.4, 1.7, 1, k.L, k.L2), 6.4, 1.7, [6.4, -3.6, -13.6][i], 1, [0, .95, 1.95][i]); });
      for (const i of range(3)) add(k.solid(k.bubble(5.6, 6.9, .8), 5.6, 6.9, .6, k.map(560, 690, c => k.reel(c, k.item(i), 560, 690), {q: 1.2, live: k.moves(k.item(i))}), k.edge), 5.6, 6.9, [1.6, -8.4, -18.4][i], -1, [.3, 1.25, 2.25][i]);
      k.wall(-1.2, .28, thread); thread.rotation.set(-.42, .3, .06); thread.scale.setScalar(.95);
      return t => {
        thread.position.set(-.75, (glide(part(t, .75, .7)) * 8.6 + glide(part(t, 1.75, .7)) * 9.8) * .93 - 1.7, -2.4);
        for (const {pivot, side, at} of things) { const q = part(t, at, .45); s.size(pivot, land(q)); pivot.visible = q > 0; pivot.rotation.y = (1 - arrive(q)) * side * .8; }
        return {back: ground(k, k.field.g)};
      };
    },
  },
  ui: {
    beats: [],
    build(k, p, s) {
      const table = s.group(), track = s.group(), spans = []; table.scale.setScalar(1.42); table.rotation.x = -.86; s.scene.add(table); table.add(track); let x = 0;
      [5.2, 4.2, 5.6, 4.6, 5.2, 4.4].forEach((w, i) => {
        const item = k.item(i), n = Math.round(w / 1.7), clip = k.slab(w - .14, 3, 1, k.map(w * 90, 270, (c, wide) => { for (const j of range(n)) { c.save(); c.translate(j * wide / n, 0); k.photo(c, item, 0, 0, wide / n + 1, 270); c.restore(); } k.box(c, 0, 0, wide, 40, '#000a'); k.text(c, `clip-0${i + 1}`, 16, 30, 28, k.WH, 'left', {body: true}); }, {q: 1.4, live: k.moves(item)}), i % 2 ? k.V3 : k.V, {r: .2});
        track.add(s.put(clip, x + w / 2, 1.2, .5)); spans.push([x, x + w]);
        if (item.text) track.add(s.put(k.slab(w * .72, .9, .7, k.map(w * 72, 90, (c, wide) => { k.box(c, 0, 0, wide, 90, k.V); k.text(c, item.text, wide / 2, 60, 46, k.on(k.V), 'center', {fit: wide - 24, body: true}); }, {q: 1.6}), k.V2, {r: .2}), x + w * .4, 3.5, .35)); x += w;
      });
      track.add(s.put(k.slab(x, 1.3, .6, k.map(x * 50, 65, (c, w) => { k.box(c, 0, 0, w, 65, k.L); for (const i of range(Math.floor(w / 9))) { const h = 8 + 44 * Math.abs(Math.sin(i * 1.7) * .6 + Math.sin(i * .31) * .4); k.box(c, i * 9 + 2, 32 - h / 2, 5, h, k.on(k.L), 2); } }, {q: 1.6}), k.L2, {r: .2}), x / 2, -1.25, .3));
      const base = k.slab(70, 30, .3, k.grey(.1), k.D, {r: 0}); base.front.receiveShadow = true; table.add(s.put(base, 0, -10.2, -.2), s.put(s.block(.14, 6.4, 1.7, k.WH), 0, 1, .85), s.put(k.slab(1.1, .9, .9, k.WH, k.edge, {r: .2}), 0, 4.35, 1.35));
      const screens = range(6).map(i => k.reelMap(k.item(i), 420, 740, {q: 1.4})), screen = k.slab(5.9, 10.4, .5, screens[0], k.grey1, {r: .4}); s.scene.add(screen);
      return (t, now) => {
        const here = arrive(part(t, 0, .6)), at = mix(1.2, x - 3.6, glide(part(t, .35, 2.9))), i = Math.max(0, spans.findIndex(([, end]) => at < end)), fresh = clamp((at - spans[i][0]) / .7); track.position.x = -at; screen.front.material.map = screens[i];
        screen.position.set(0, 4.1 + (1 - here) * 14, -5.2); screen.scale.setScalar(.88 + .05 * (1 - fresh)); screen.rotation.set(-.04, mix(.3, -.22, part(now, 0, 3.8)), 0); table.position.set(0, -4.4 - (1 - here) * 9, 1);
        s.camera.position.set(mix(-3, 2.5, part(now, 0, 3.8)), 1.5, 26); s.camera.lookAt(0, -.3, 0); return {back: ground(k, k.night.g === k.D ? k.grey(.05) : k.night.g)};
      };
    },
  },
  cutout: {
    beats: [],
    build(k, p, s) {
      const {T} = s, sag = x => .045 * x * x - 1.2, prints = range(15).map(n => k.print(280, 470, n + 1, (c, w, h) => k.reel(c, k.item(n + Math.floor(n / 5)), w, h), {live: k.moves(k.item(n + Math.floor(n / 5)))})); k.wall(-2.6, .17);
      const rows = range(3).map(r => {
        const row = s.group(), rope = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(range(33).map(i => new T.Vector3(-12 + i * .75, sag(-12 + i * .75), 0))), 60, .05, 6), s.material(k.V2)); rope.castShadow = true; row.add(rope);
        const hung = range(5).map(j => { const n = r * 5 + j, x = -6.8 + j * 3.4, print = k.sheet(2.8, 4.7, prints[n], 1.1, .12 * (n % 2 ? 1 : -1)), one = s.group(s.put(print, 0, -2.3), s.put(s.block(.26, .7, .34, k.L), 0, .05, .1)); one.position.set(x, sag(x), 0); row.add(one); return {one, lean: .045 * x}; });
        row.position.set(0, 5.9 - r * 6, r * .5 - 1); s.scene.add(row); return {row, hung};
      });
      return (t, now) => {
        rows.forEach(({row, hung}, r) => { const here = arrive(part(t, r * .18, .8)), side = r % 2 ? -1 : 1; row.position.x = side * (mix(1.6, -1.2, part(now, 0, 3.8)) + (1 - here) * 14); hung.forEach(({one, lean}, j) => { one.rotation.z = lean + Math.sin(now * 3.1 + j * 1.3 + r) * .05 - side * (1 - here) * .5; one.rotation.y = Math.sin(now * 2 + j * 2 + r) * .22; }); });
        const q = glide(part(t, .1, 2.8)); s.camera.position.set(mix(4, -1, q), mix(3, .2, q), mix(19, 26.4, q)); s.camera.lookAt(0, mix(3, 0, q), 0);
        return {back: ground(k, k.pale), front: c => k.title(c, p.title, 380, 130, k.V, part(t, 1.6, .45))};
      };
    },
  },
});
